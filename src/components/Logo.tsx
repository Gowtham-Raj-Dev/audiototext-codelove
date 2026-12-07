/** The mark: sound bars turning into lines of text. Same drawing as public/icon.svg (squarer corners here, to match the page). */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="8" fill="var(--accent, #2563EB)" />
      <rect x="11" y="25" width="5" height="14" rx="1.5" fill="#fff" />
      <rect x="19.5" y="18" width="5" height="28" rx="1.5" fill="#fff" />
      <rect x="28" y="27" width="5" height="10" rx="1.5" fill="#fff" />
      <rect x="37" y="21" width="16" height="4.5" rx="1" fill="#fff" />
      <rect x="37" y="29.75" width="11" height="4.5" rx="1" fill="#fff" opacity=".85" />
      <rect x="37" y="38.5" width="14" height="4.5" rx="1" fill="#fff" opacity=".7" />
    </svg>
  );
}

export function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="group flex items-center gap-2.5">
      <span className="transition-transform duration-500 group-hover:-translate-y-0.5">
        <LogoMark className="h-8 w-8 sm:h-9 sm:w-9" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[21px] leading-none sm:text-[23px]">
          Audio <span className="italic text-[color:var(--accent)]">to</span> Text
        </span>
        {sub ? <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[color:var(--subtle)]">by CodeLove</span> : null}
      </span>
    </span>
  );
}
