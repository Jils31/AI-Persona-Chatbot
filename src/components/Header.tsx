"use client";

export function Header() {
  return (
    <header className="flex items-center px-4 py-4 sm:px-8">
      <Logo />
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] backdrop-blur-sm">
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <rect x="4" y="9" width="3" height="6" rx="1.5" fill="#2563eb" />
          <rect x="10.5" y="5" width="3" height="14" rx="1.5" fill="#7c3aed" />
          <rect x="17" y="11" width="3" height="2" rx="1" fill="#0d9488" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
          Persona
        </span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-zinc-400">
          three voices · one chat
        </span>
      </div>
    </div>
  );
}
