"use client";

import { useEffect, useRef, useState } from "react";
import type { Persona, PersonaId } from "@/lib/personas";
import { PERSONAS } from "@/lib/personas";
import { PersonaSelect } from "./PersonaSelect";

type Props = {
  persona: Persona;
  showChips: boolean;
  loading: boolean;
  onSend: (text: string) => void;
  onPersonaChange: (id: PersonaId) => void;
};

export function Composer({
  persona,
  showChips,
  loading,
  onSend,
  onPersonaChange,
}: Props) {
  const [text, setText] = useState("");
  const taRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  }, [text]);

  function submit(value: string) {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <div className="px-3 pb-4 pt-2 sm:px-0 sm:pb-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
        className="rounded-3xl border border-black/[0.06] bg-white/80 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md transition focus-within:border-black/15 focus-within:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
      >
        <textarea
          ref={taRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(text);
            }
          }}
          placeholder={`Ask ${persona.name.split(" ")[0]} anything…`}
          rows={1}
          disabled={loading}
          className="block w-full resize-none bg-transparent px-2 pb-2 pt-1.5 text-[15px] leading-relaxed text-zinc-900 placeholder:text-zinc-400 outline-none disabled:opacity-60"
        />
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <PersonaSelect
            personas={PERSONAS}
            active={persona}
            onSelect={onPersonaChange}
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            {loading ? (
              <span className="block h-2 w-2 animate-pulse rounded-full bg-white" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            )}
          </button>
        </div>
      </form>

      {showChips && (
        <div className="animate-fade-in mt-3 flex flex-wrap gap-2 px-1">
          {persona.suggestionChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => submit(chip)}
              disabled={loading}
              className="rounded-full border border-black/[0.06] bg-white/70 px-3.5 py-1.5 text-[12.5px] text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur transition hover:border-black/15 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <p className="mt-3 px-1 text-[11px] text-zinc-400">
        Switching personas resets this conversation. Press{" "}
        <kbd className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[10px] text-zinc-600">
          shift + return
        </kbd>{" "}
        for a new line.
      </p>
    </div>
  );
}
