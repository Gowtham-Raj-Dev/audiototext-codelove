import { ArrowUpRight, Check, Clock3, Download, FileVideo, KeyRound, Languages, Lock, Minus, MousePointerClick, Pencil, Search, ShieldCheck, Sparkles, Upload, Users, Zap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { LANGUAGES } from "@/lib/engine/languages";
import { LANDINGS, type Faq } from "@/lib/landings";
import { SISTER } from "@/lib/site";

/** Section head set like a newspaper section: ink rule on top, small kicker, big serif title, the note on the right. */
export function SectionHead({ eyebrow, title, sub, stacked = false }: { eyebrow: string; title: string; sub?: string; stacked?: boolean }) {
  return (
    <Reveal className={`border-t border-[color:var(--ink)] pt-5 ${stacked ? "" : "grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end"}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 text-[34px] leading-[1.06] sm:text-[46px]">{title}</h2>
      </div>
      {sub ? <p className={`text-[15.5px] leading-relaxed text-[color:var(--muted)] ${stacked ? "mt-4" : "lg:pb-2"}`}>{sub}</p> : null}
    </Reveal>
  );
}

export function HowItWorks() {
  const steps = [
    { icon: Upload, t: "Upload or record", d: "Drop any audio or video file, or record your voice right here. Any length." },
    { icon: Languages, t: "Pick the language", d: "English, Hindi, Spanish, Arabic, Tamil and 15 more, or Auto detect. Free engine, or Gemini for the best accuracy." },
    { icon: MousePointerClick, t: "Read, fix, download", d: "Every line has its time. Click to listen, edit any word, then download TXT, SRT, VTT or Word." },
  ];
  return (
    <section className="py-16 sm:py-24">
      <SectionHead eyebrow="How it works" title="Three steps. No sign-up." />
      <Reveal className="timeline mt-12">
        <span className="tl-rule" aria-hidden />
        <ol className="relative grid gap-9 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <li key={s.t} className="relative pl-12 md:pl-0 md:pr-6">
              <span className="tl-num absolute left-0 top-0 md:static">0{i + 1}</span>
              <div className="md:mt-6">
                <h3 className="flex items-center gap-2.5 text-[18px] font-semibold">
                  <s.icon className="h-4 w-4 text-[color:var(--accent)]" />
                  {s.t}
                </h3>
                <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-[color:var(--muted)]">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

export function Features() {
  const items = [
    { icon: Clock3, t: "Time for every line", d: "See exactly which second each sentence was said. Click a time to jump there." },
    { icon: Languages, t: "Every script done right", d: "Each language in its own letters (हिन्दी, தமிழ், العربية, 日本語), mixed speech kept as spoken, and one-click Tanglish for Tamil captions." },
    { icon: FileVideo, t: "Video to text", d: "MP4, MOV, MKV, WebM: the sound is pulled out automatically. Download it as MP3 too." },
    { icon: Users, t: "Who is speaking", d: "Speaker 1, Speaker 2 labels for interviews and meetings. Rename them in a click." },
    { icon: Pencil, t: "Edit in place", d: "Fix any word right on the line. Your edits go into every download." },
    { icon: Search, t: "Search & follow", d: "Find any word. The playing line stays highlighted and in view." },
    { icon: Download, t: "TXT, SRT, VTT, Word", d: "Subtitles for YouTube and editors, clean text for notes, Word for reports." },
    { icon: Lock, t: "Private", d: "No account. Your files never reach our server. The free engine works fully offline after the first load." },
  ];
  return (
    <section className="py-16 sm:py-24">
      <SectionHead eyebrow="Features" title="Everything you need from a transcript" sub="Built for creators, students, reporters and anyone with a recording to read." />
      <div className="spec mt-10 grid sm:grid-cols-2 sm:border-l sm:border-l-[color:var(--border)] lg:grid-cols-4">
        {items.map((f, i) => (
          <Reveal key={f.t} delay={(i % 4) * 0.05} className="spec-cell group">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[color:var(--subtle)]">{String(i + 1).padStart(2, "0")}</span>
              <f.icon className="h-4 w-4 text-[color:var(--subtle)] transition-colors group-hover:text-[color:var(--accent)]" />
            </div>
            <h3 className="mt-5 text-[16px] font-semibold">{f.t}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[color:var(--muted)]">{f.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

type Cell = { ok: boolean | null; t: string };
const ENGINE_ROWS: { k: string; free: Cell; gemini: Cell }[] = [
  { k: "Where it runs", free: { ok: true, t: "No key, no account, nothing uploaded" }, gemini: { ok: true, t: "Audio goes from your browser straight to Google" } },
  { k: "Mixed & less common languages", free: { ok: null, t: "Accuracy: medium" }, gemini: { ok: true, t: "Best for mixed speech and every language" } },
  { k: "English & Hindi", free: { ok: true, t: "Good for clear English and Hindi" }, gemini: { ok: true, t: "Most accurate" } },
  { k: "Speakers, songs, fast talk", free: { ok: false, t: "" }, gemini: { ok: true, t: "Speaker labels, songs, fast talk" } },
  { k: "Speed", free: { ok: null, t: "Slower on old phones" }, gemini: { ok: true, t: "Fast on any phone, any length" } },
  { k: "Offline", free: { ok: true, t: "Model downloads once (80–560 MB), then works offline" }, gemini: { ok: false, t: "Needs the internet" } },
  { k: "Cost", free: { ok: true, t: "Free" }, gemini: { ok: true, t: "Uses your own free Google key (we never pay, you never pay)" } },
];

function Mark({ c }: { c: Cell }) {
  if (c.ok === true) return <Check className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent)]" strokeWidth={2.5} />;
  if (c.ok === false) return <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--border-strong)]" />;
  return <span className="mt-[7px] h-[5px] w-[5px] shrink-0 bg-[color:var(--subtle)]" />;
}

export function EngineCompare() {
  return (
    <section className="py-16 sm:py-24" id="engines">
      <SectionHead eyebrow="Two engines" title="Free on your device, or best with Gemini" sub="Both are free for you. Pick what suits the file." />
      <Reveal className="mt-10">
        <div className="cmp" role="table" aria-label="Free engine compared with Gemini engine">
          <div className="cmp-row hidden sm:grid" role="row">
            <span className="k label !font-medium" role="columnheader">
              Compare
            </span>
            <div className="v !block" role="columnheader">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-[color:var(--fg)]">
                <Zap className="h-3.5 w-3.5 text-amber-500" /> Free engine
              </span>
              <h3 className="font-display mt-1 text-[26px] leading-tight text-[color:var(--fg)]">Runs in your browser</h3>
            </div>
            <div className="v best !block" role="columnheader">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-[color:var(--fg)]">
                <Sparkles className="h-3.5 w-3.5 text-[color:var(--accent)]" /> Gemini engine
                <span className="ml-1 bg-[color:var(--accent)] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white" style={{ borderRadius: "var(--radius-sm)" }}>
                  Recommended
                </span>
              </span>
              <h3 className="font-display mt-1 text-[26px] leading-tight text-[color:var(--fg)]">Most accurate</h3>
            </div>
          </div>
          {/* phone: short column names above the rows */}
          <div className="cmp-row sm:hidden" aria-hidden>
            <span className="v !pt-3 text-[12px] font-semibold !text-[color:var(--fg)]">
              <Zap className="h-3.5 w-3.5 text-amber-500" /> Free engine
            </span>
            <span className="v !pt-3 text-[12px] font-semibold !text-[color:var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" /> Gemini · best
            </span>
          </div>
          {ENGINE_ROWS.map((r) => (
            <div key={r.k} className="cmp-row" role="row">
              <span className="k" role="rowheader">
                {r.k}
              </span>
              <span className="v" role="cell">
                <Mark c={r.free} />
                {r.free.t ? <span>{r.free.t}</span> : null}
              </span>
              <span className="v best" role="cell">
                <Mark c={r.gemini} />
                <span className="text-[color:var(--fg)]">{r.gemini.t}</span>
              </span>
            </div>
          ))}
          <div className="cmp-row" role="row">
            <span className="k hidden sm:block" />
            <span className="v hidden sm:flex" />
            <span className="v best col-span-2 !pr-0 sm:col-span-1 sm:!pr-4 !py-4">
              <a href="/free-gemini-api-key/" className="btn btn-primary h-11 w-full px-5 text-[14px] sm:w-auto">
                <KeyRound className="h-4 w-4" /> Get a free key in 1 minute
              </a>
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function LanguagesStrip() {
  const list = LANGUAGES.filter((l) => l.id !== "auto");
  return (
    <section className="wrap py-16 sm:py-20">
      <Reveal className="grid gap-x-12 gap-y-6 border-t border-[color:var(--ink)] pt-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <p className="eyebrow">Languages</p>
          <p className="font-display mt-4 text-[34px] leading-[1.06] sm:text-[46px]">
            20+ languages<span className="text-[color:var(--accent)]">.</span>
          </p>
          <div className="index-links mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13.5px] font-medium">
            {LANDINGS.filter((l) => l.kind === "language").map((l) => (
              <a key={l.slug} href={`/${l.slug}/`} className="ulink">
                {l.menu}
              </a>
            ))}
          </div>
        </div>
        <ul className="toc columns-1 gap-x-10 sm:columns-2 lg:columns-3">
          {list.map((l) => (
            <li key={l.id}>
              <span className="text-[16px] font-medium text-[color:var(--fg)]">{l.native}</span>
              {l.native !== l.label ? (
                <>
                  <span className="lead" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[color:var(--subtle)]">{l.label}</span>
                </>
              ) : (
                <span className="lead invisible" />
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function FaqSection({ faqs, title = "Questions people ask" }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead eyebrow="FAQ" title={title} stacked />
        </div>
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 0.04} className="faq-wrap">
              <details className={`faq group ${i === 0 ? "!border-t !border-t-[color:var(--ink)]" : ""}`}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                  <span className="flex gap-4">
                    <span className="mt-[3px] w-6 shrink-0 font-mono text-[11px] text-[color:var(--subtle)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="faq-q text-[16px] font-semibold leading-snug transition-colors">{f.q}</span>
                  </span>
                  <span className="faq-icon mt-1.5 text-[color:var(--fg)]" aria-hidden />
                </summary>
                <p className="faq-body -mt-1 max-w-[64ch] pb-6 pl-10 text-[15px] leading-relaxed text-[color:var(--muted)]">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  );
}

export function SisterCta() {
  return (
    <section className="py-12">
      <Reveal className="flex flex-col gap-5 border border-l-[3px] border-[color:var(--border)] border-l-[color:var(--sister)] px-5 py-5 sm:px-7 rounded-[5px] md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[color:var(--sister)]">Sister tool</p>
          <h2 className="mt-1.5 text-[26px] leading-tight sm:text-[30px]">Need it in English? Translate the audio.</h2>
          <p className="mt-1.5 max-w-2xl text-[14.5px] leading-relaxed text-[color:var(--muted)]">
            {SISTER.name} turns speech in any of 20 languages into English text, English subtitles and even an English voice you can download.
          </p>
        </div>
        <a href={SISTER.url} target="_blank" rel="noopener" className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-[color:var(--sister)]">
          <span className="ulink">Open {SISTER.name}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  );
}

export function TrustRow() {
  const items = [
    { icon: ShieldCheck, t: "No uploads to us" },
    { icon: Lock, t: "No sign-up" },
    { icon: Zap, t: "Free forever" },
    { icon: Clock3, t: "Time for every line" },
  ];
  return (
    <ul className="mt-8 grid grid-cols-2 border-t border-[color:var(--ink)]">
      {items.map((x, i) => (
        <li key={x.t} className={`flex items-center gap-2.5 border-b border-[color:var(--border)] py-3 text-[13.5px] font-medium ${i % 2 === 0 ? "pr-3" : "border-l pl-4"}`}>
          <x.icon className="h-4 w-4 shrink-0 text-[color:var(--accent)]" /> {x.t}
        </li>
      ))}
    </ul>
  );
}

/** Long-form text for a page, kept under the tool. Set like an article. */
export function Prose({ sections }: { sections: { h2: string; p: string[] }[] }) {
  return (
    <section className="py-16">
      <Reveal className="prose-seo prose-article mx-auto max-w-[68ch] border-t border-[color:var(--border)] pt-4">
        {sections.map((s) => (
          <div key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
