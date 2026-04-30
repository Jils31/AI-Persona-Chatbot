# Persona — Three Voices, One Chat

A persona-based AI chatbot that lets you have real conversations with three Scaler / InterviewBit personalities — **Anshuman Singh**, **Abhimanyu Saxena**, and **Kshitij Mishra** — each grounded in their public talks, LinkedIn writing, and podcast appearances.

> Built for the Scaler **Prompt Engineering** assignment. Powered by Google Gemini 2.5 Flash Lite + Next.js 16 + Tailwind v4.

**🌐 Live demo:** https://ai-persona-chatbot-phi.vercel.app/

---

## What it does

- Pick a persona from the dropdown inside the composer.
- Chat naturally — every message is sent to Gemini with the persona's full system prompt, including chain-of-thought reasoning rules, few-shot examples, and constraints.
- Switch personas any time — the conversation resets cleanly so each voice starts fresh.
- Quick-start suggestion chips per persona on the empty state.
- Typing indicator while waiting for the model.
- Friendly inline error messages on rate-limit / network / model failures.
- Mobile-responsive (try resizing your browser).

## Screenshots

<img width="1512" height="860" alt="image" src="https://github.com/user-attachments/assets/96699c30-e497-4b0f-aa8e-8bd861905900" />


| Empty state | Active conversation |
| --- | --- |
| _screenshot_ | _screenshot_ |

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Google Gemini API** via `@google/generative-ai` — model: `gemini-2.5-flash-lite`
- Deployed on **Vercel**

## Project structure

```
src/
├── app/
│   ├── api/chat/route.ts     # POST endpoint — validates input, calls Gemini, returns reply
│   ├── layout.tsx            # Root layout, metadata, fonts
│   ├── page.tsx              # Mounts the Chat component
│   └── globals.css           # Tailwind + gradient background
├── components/
│   ├── Chat.tsx              # Orchestrator — state, persona switching, API call
│   ├── Header.tsx            # Logo lock-up
│   ├── EmptyState.tsx        # Centered greeting hero
│   ├── MessageList.tsx       # Bubbles + typing indicator + error banner
│   ├── Composer.tsx          # Textarea + persona dropdown + send button + chips
│   └── PersonaSelect.tsx     # Custom dropdown inside the composer
└── lib/personas/
    ├── types.ts              # Shared Persona type
    ├── anshuman.ts           # System prompt + metadata
    ├── abhimanyu.ts
    ├── kshitij.ts
    └── index.ts              # Persona registry + getPersona helper
```

## Setup

### 1. Clone and install

```bash
git clone <this-repo-url>
cd ai-chatbot
npm install
```

### 2. Get a Gemini API key

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Click **Create API key** → **Create API key in new project** (a fresh project ensures the free tier is active).
3. Copy the key.

### 3. Configure environment

```bash
cp .env.example .env
```

Open `.env` and paste your key:

```
GEMINI_API_KEY=your_key_here
```

> **Never commit `.env`.** Only `.env.example` (without the real key) is tracked.

### 4. Run dev server

```bash
npm run dev
```

Open <http://localhost:3000>.

## Documentation

- **[`prompts.md`](./prompts.md)** — all three system prompts with inline annotations explaining each design choice. Reads as a product-decision document, not just a copy-paste.
- **[`reflection.md`](./reflection.md)** — 300–500 word post-build reflection covering what worked, how the GIGO principle showed up in practice, and what I would improve.

## API contract (`POST /api/chat`)

**Request**

```json
{
  "personaId": "anshuman" | "abhimanyu" | "kshitij",
  "messages": [{ "role": "user" | "assistant", "content": "..." }]
}
```

**Response (success)**

```json
{ "reply": "..." }
```

**Response (error)**

```json
{ "error": "user-friendly message" }
```

Error cases handled:
- `400` — invalid input shape, missing `personaId`, empty messages, last message not from user
- `404` — unknown `personaId`
- `429` — Gemini rate-limit or quota hit
- `500` — server missing `GEMINI_API_KEY`
- `502` — Gemini auth failure or generic upstream error

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import into [vercel.com/new](https://vercel.com/new).
3. In **Environment Variables**, add `GEMINI_API_KEY` with your key.
4. Deploy. Vercel auto-detects Next.js.

## Acknowledgments

System prompts grounded in public material from:
- LinkedIn posts by Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra.
- Podcast appearances on Raj Shamani, Prateek Singh, Love Babbar, Arnav Singhvi, and others.
- Scaler's own published interviews and lectures.

Personas represent real people and aim to capture their public stances faithfully. They do not reflect any private views, and outputs should not be cited as direct statements.

## License

Educational / assignment use. Not affiliated with Scaler or InterviewBit.
