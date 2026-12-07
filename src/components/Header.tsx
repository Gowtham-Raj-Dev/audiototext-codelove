"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, KeyRound, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { openKeyDialog, useGeminiKey } from "@/components/KeyDialog";
import { NAV_LINKS, SISTER } from "@/lib/site";
import { LANDINGS } from "@/lib/landings";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";
  const key = useGeminiKey();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="no-print sticky top-0 z-50 w-full lg:-top-[33px]">
      {/* solid paper layer on its own div: a backdrop-filter on the header itself would trap the fixed mobile menu inside it */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-white" />

      {/* dateline strip (desktop): scrolls away, the bar below stays */}
      <div className="hidden border-b border-[color:var(--border)] lg:block">
        <div className="wrap flex h-8 items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[color:var(--subtle)]">
          <span>Free transcripts · every line with its time</span>
          <span className="flex items-center gap-4">
            <span>Tamil</span>
            <span>Tanglish</span>
            <span>English</span>
            <span>हिन्दी</span>
            <span className="text-[color:var(--fg)]">+ 16 more</span>
          </span>
        </div>
      </div>

      <div className={`border-b transition-colors duration-300 ${scrolled || open ? "border-[color:var(--ink)]" : "border-[color:var(--border)]"}`}>
        <div className="wrap flex h-14 items-center justify-between gap-3 sm:h-16">
          <a href="/" aria-label="Audio to Text home" className="shrink-0">
            <Logo />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="mr-3 hidden items-center gap-7 lg:flex" aria-label="Main">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`group relative py-1 text-[13.5px] font-medium transition-colors ${active(l.href) ? "text-[color:var(--fg)]" : "text-[color:var(--muted)] hover:text-[color:var(--fg)]"}`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-0 -bottom-[1px] h-[2px] origin-left bg-[color:var(--accent)] transition-transform duration-300 ${active(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </a>
              ))}
            </nav>
            <span className="hidden h-6 w-px bg-[color:var(--border)] lg:block" aria-hidden />
            <button onClick={openKeyDialog} className="btn btn-outline h-9 px-3 text-[13px] sm:px-3.5" aria-label="Gemini key settings">
              <span className="relative flex h-2 w-2">
                {key ? <span className="absolute inline-flex h-full w-full animate-ping bg-emerald-400 opacity-60" /> : null}
                <span className={`relative inline-flex h-2 w-2 ${key ? "bg-emerald-500" : "bg-[color:var(--border-strong)]"}`} />
              </span>
              <KeyRound className="hidden h-3.5 w-3.5 sm:block" />
              {key ? "Gemini on" : "Add free key"}
            </button>
            <button className="icon-btn border border-[color:var(--border-strong)] lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-14 overflow-y-auto bg-white sm:top-16 lg:hidden">
          <div className="wrap animate-sheet grid gap-8 pb-10 pt-6 sm:grid-cols-2">
            <div>
              <p className="label">Tools</p>
              <ul className="mt-3 border-t border-[color:var(--ink)]">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.href} className="border-b border-[color:var(--border)]">
                    <a href={l.href} aria-current={active(l.href) ? "page" : undefined} className={`flex items-baseline gap-4 py-3.5 transition-colors ${active(l.href) ? "text-[color:var(--accent)]" : "hover:text-[color:var(--accent)]"}`}>
                      <span className="w-6 font-mono text-[11px] text-[color:var(--subtle)]">0{i + 1}</span>
                      <span className="font-display text-[26px] leading-none">{l.label}</span>
                      {active(l.href) ? <span className="ml-auto font-mono text-[10.5px] uppercase tracking-[0.1em]">You are here</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label">By language</p>
              <ul className="mt-3 grid grid-cols-2 border-l border-t border-[color:var(--border)]">
                {LANDINGS.filter((l) => l.kind === "language").map((l) => (
                  <li key={l.slug} className="border-b border-r border-[color:var(--border)]">
                    <a href={`/${l.slug}/`} className="block px-3 py-3 text-[13.5px] font-medium transition-colors hover:bg-[color:var(--accent-soft)] hover:text-[color:var(--accent)]">
                      {l.menu}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={SISTER.url} target="_blank" rel="noopener" className="mt-6 flex items-center justify-between border border-l-[3px] border-[color:var(--border)] border-l-[color:var(--sister)] px-4 py-3.5 text-[13.5px]" style={{ borderRadius: "var(--radius)" }}>
                <span>
                  <span className="block font-semibold">Need English from Tamil audio?</span>
                  <span className="text-[color:var(--muted)]">
                    Try <span className="font-semibold text-[color:var(--sister)]">{SISTER.name}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[color:var(--sister)]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
