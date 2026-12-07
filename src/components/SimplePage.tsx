import type { ReactNode } from "react";

/** Plain text pages (guide, about, privacy, terms, contact), set like an article. */
export function SimplePage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="relative">
      <div className="wrap relative max-w-3xl pb-16 pt-10 sm:pt-14">
        <div className="stagger">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[40px] leading-[1.04] sm:text-[58px]">{title}</h1>
          {intro ? <p className="mt-5 text-[17px] leading-[1.7] text-[color:var(--muted)] sm:text-[18px]">{intro}</p> : null}
        </div>
        <div className="rule-double animate-rule mt-8" style={{ animationDelay: "0.15s" }} />
        <div className="prose-seo animate-fade-up mt-2" style={{ animationDelay: "0.15s" }}>
          {children}
        </div>
      </div>
    </section>
  );
}
