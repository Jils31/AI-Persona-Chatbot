import { GoogleGenerativeAI } from "@google/generative-ai";
import { getPersona } from "@/lib/personas";

export const runtime = "nodejs";
export const maxDuration = 30;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatRequest = {
  personaId: string;
  messages: ChatMessage[];
};

 const MODEL = "gemini-2.5-flash-lite";  

function isValidMessage(m: unknown): m is ChatMessage {
  return (
    !!m &&
    typeof m === "object" &&
    "role" in m &&
    "content" in m &&
    (m.role === "user" || m.role === "assistant") &&
    typeof m.content === "string" &&
    m.content.trim().length > 0
  );
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: ChatRequest;
  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const { personaId, messages } = body ?? {};

  if (typeof personaId !== "string" || !personaId) {
    return jsonError("personaId is required.", 400);
  }

  const persona = getPersona(personaId);
  if (!persona) {
    return jsonError(`Unknown persona: ${personaId}`, 404);
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return jsonError("messages must be a non-empty array.", 400);
  }

  if (!messages.every(isValidMessage)) {
    return jsonError("messages contain an invalid entry.", 400);
  }

  const last = messages[messages.length - 1];
  if (last.role !== "user") {
    return jsonError("Last message must be from the user.", 400);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonError("Server is missing GEMINI_API_KEY.", 500);
  }

  const history = messages.slice(0, -1).map((m) => ({
    role: m.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: m.content }],
  }));

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: persona.systemPrompt,
    });

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(last.content);
    const reply = result.response.text();

    if (!reply || reply.trim().length === 0) {
      return jsonError("Received empty reply from the model.", 502);
    }

    return Response.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[/api/chat] Gemini error:", message);

    if (/quota|rate|429/i.test(message)) {
      return jsonError(
        "We're hitting rate limits right now — please try again in a moment.",
        429
      );
    }
    if (/api key|401|403/i.test(message)) {
      return jsonError("Authentication with the model provider failed.", 502);
    }
    return jsonError(
      "Something went wrong reaching the model. Please try again.",
      502
    );
  }
}
