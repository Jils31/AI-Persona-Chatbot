"use client";

import type { Persona } from "@/lib/personas";

export function EmptyState({ persona }: { persona: Persona }) {
  const firstName = persona.name.split(" ")[0];
  return (
    <div className="animate-fade-in mx-auto flex max-w-xl flex-col items-center px-4 py-6 text-center">
      <div
        className="mb-5 h-16 w-16 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${persona.accentColor}, ${persona.accentColor}55 70%, transparent 100%)`,
        }}
        aria-hidden
      />
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-[34px]">
        Hey, I&apos;m {firstName}.
      </h1>
      <h2 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-[34px]">
        What&apos;s on your mind?
      </h2>
      <p className="mt-3 max-w-md text-sm text-zinc-500 sm:text-[15px]">
        {persona.shortDescription}
      </p>
    </div>
  );
}
