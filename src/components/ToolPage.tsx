import type { ReactNode } from "react";
import { HeroDemo } from "@/components/HeroDemo";
import { TrustRow } from "@/components/Sections";

/** Top of every tool page, set like the front of a paper: kicker, big serif headline, a double rule, then intro + live transcript sheet. The tool sits right under it. */
export function ToolPage({ eyebrow, h1, intro, children, demo = true }: { eyebrow: string; h1: ReactNode; intro: string; children: ReactNode; demo?: boolean }) {
  return (
    <section className="relative">
      <div className="wrap relative pb-6 pt-8 sm:pt-12">
        {demo ? (
          <>
            <div className="stagger">
              <div className="flex items-center gap-4">
                <p className="eyebrow">{eyebrow}</p>
                <span className="animate-rule hidden h-px flex-1 bg-[color:var(--border)] md:block" style={{ animationDelay: "0.2s" }} />
              </div>
              <h1 className="mt-5 text-[44px] leading-[1.02] sm:text-[64px] lg:text-[78px]">{h1}</h1>
            </div>
            <div className="rule-double animate-rule mt-7 sm:mt-9" style={{ animationDelay: "0.15s" }} />
            <div className="grid gap-10 pt-7 sm:pt-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <div className="stagger">
                <p className="text-[16.5px] leading-[1.7] text-[color:var(--muted)] sm:text-[18px]">{intro}</p>
                <TrustRow />
              </div>
              <div className="animate-fade-up hidden lg:block" style={{ animationDelay: "0.25s" }}>
                <HeroDemo />
              </div>
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-3xl text-center">
            <div className="stagger">
              <p className="eyebrow justify-center">{eyebrow}</p>
              <h1 className="mt-5 text-[42px] leading-[1.04] sm:text-[60px]">{h1}</h1>
            </div>
            <div className="rule-double animate-rule mx-auto mt-7 max-w-xl" style={{ animationDelay: "0.15s" }} />
            <div className="stagger mx-auto max-w-2xl pt-7">
              <p className="text-[16.5px] leading-[1.7] text-[color:var(--muted)] sm:text-[18px]">{intro}</p>
              <div className="mx-auto max-w-xl text-left">
                <TrustRow />
              </div>
            </div>
          </div>
        )}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
