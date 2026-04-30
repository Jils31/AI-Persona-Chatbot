"use client";

import { useEffect, useRef, useState } from "react";
import type { Persona, PersonaId } from "@/lib/personas";

type Props = {
  personas: Persona[];
  active: Persona;
  onSelect: (id: PersonaId) => void;
};

export function PersonaSelect({ personas, active, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/70 py-1.5 pl-1.5 pr-3 text-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur transition hover:border-black/10 hover:bg-white"
      >
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white"
          style={{ backgroundColor: active.accentColor }}
        >
          {active.avatar}
        </span>
        <span className="font-medium text-zinc-800">{active.name.split(" ")[0]}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className={`h-3.5 w-3.5 text-zinc-500 transition ${open ? "rotate-180" : ""}`}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 8 10 12 14 8" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="animate-fade-in absolute bottom-full left-0 z-20 mb-2 w-72 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/95 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md"
        >
          {personas.map((p) => {
            const selected = p.id === active.id;
            return (
              <button
                key={p.id}
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onSelect(p.id);
                  setOpen(false);
                }}
                className={`flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition ${
                  selected ? "bg-zinc-50" : "hover:bg-zinc-50"
                }`}
              >
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white shadow-sm"
                  style={{ backgroundColor: p.accentColor }}
                >
                  {p.avatar}
                </span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="text-[13px] font-semibold text-zinc-900">
                    {p.name}
                  </span>
                  <span className="truncate text-[11px] text-zinc-500">
                    {p.title}
                  </span>
                </span>
                {selected && (
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mt-1.5 h-4 w-4 shrink-0 text-zinc-700"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="4 10 8.5 14.5 16 6" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
