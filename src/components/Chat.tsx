"use client";

import { useState } from "react";
import { PERSONAS_BY_ID, type PersonaId } from "@/lib/personas";
import { Header } from "./Header";
import { EmptyState } from "./EmptyState";
import { MessageList, type ChatMessage } from "./MessageList";
import { Composer } from "./Composer";

export function Chat() {
  const [personaId, setPersonaId] = useState<PersonaId>("anshuman");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persona = PERSONAS_BY_ID[personaId];
  const isEmpty = messages.length === 0;

  function switchPersona(id: PersonaId) {
    if (id === personaId) return;
    setPersonaId(id);
    setMessages([]);
    setError(null);
  }

  async function send(text: string) {
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId, messages: next }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setError("Couldn't reach the server. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {isEmpty ? (
        <main className="flex flex-1 flex-col">
          <div className="flex flex-1 items-center justify-center">
            <EmptyState persona={persona} />
          </div>
          <div className="mx-auto w-full max-w-2xl">
            <Composer
              persona={persona}
              showChips
              loading={loading}
              onSend={send}
              onPersonaChange={switchPersona}
            />
          </div>
        </main>
      ) : (
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <MessageList
              persona={persona}
              messages={messages}
              loading={loading}
              error={error}
            />
          </div>
          <Composer
            persona={persona}
            showChips={false}
            loading={loading}
            onSend={send}
            onPersonaChange={switchPersona}
          />
        </main>
      )}
    </div>
  );
}
