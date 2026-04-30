"use client";

import { useEffect, useRef } from "react";
import type { Persona } from "@/lib/personas";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Props = {
  persona: Persona;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
};

export function MessageList({ persona, messages, loading, error }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <div className="flex flex-col gap-4 px-3 py-6 sm:px-0">
      {messages.map((m, i) => (
        <Bubble key={i} message={m} persona={persona} />
      ))}
      {loading && <TypingIndicator persona={persona} />}
      {error && (
        <div className="animate-fade-in self-start max-w-[85%] rounded-2xl border border-rose-200/60 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm backdrop-blur">
          {error}
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}

function Bubble({
  message,
  persona,
}: {
  message: ChatMessage;
  persona: Persona;
}) {
  const isUser = message.role === "user";
  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}>
      {!isUser && (
        <div
          className="mr-2.5 mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white shadow-sm sm:flex"
          style={{ backgroundColor: persona.accentColor }}
          aria-hidden
        >
          {persona.avatar}
        </div>
      )}
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[14px] leading-relaxed sm:text-[15px] ${
          isUser
            ? "rounded-br-md bg-zinc-900 text-white shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
            : "rounded-bl-md border border-black/[0.05] bg-white/80 text-zinc-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] backdrop-blur"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

function TypingIndicator({ persona }: { persona: Persona }) {
  return (
    <div className="flex w-full justify-start animate-fade-in">
      <div
        className="mr-2.5 mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white shadow-sm sm:flex"
        style={{ backgroundColor: persona.accentColor }}
        aria-hidden
      >
        {persona.avatar}
      </div>
      <div
        className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-black/[0.05] bg-white/80 px-4 py-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] backdrop-blur"
        aria-label={`${persona.name} is typing`}
      >
        <Dot delay="0ms" />
        <Dot delay="150ms" />
        <Dot delay="300ms" />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400"
      style={{ animationDelay: delay }}
    />
  );
}
