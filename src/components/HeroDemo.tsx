"use client";

import { useEffect, useState } from "react";

/** A looping preview: a transcript sheet typing itself, line by line, with the time in the margin. */
const LINES = [
  { t: "00:00", text: "Let's start with the most important part.", tag: "English" },
  { t: "00:04", text: "Hoy les comparto un truco muy fácil.", tag: "Spanish" },
  { t: "00:07", text: "வணக்கம் எல்லாருக்கும், இன்னைக்கு ஒரு சின்ன tip.", tag: "Tamil" },
  { t: "00:11", text: "आज हम कुछ नया सीखेंगे।", tag: "Hindi" },
];

// split into what the eye sees as letters, so Tamil / Hindi vowel signs never show half-typed
const split = (s: string): string[] => {
  const I = Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment: (s: string) => Iterable<{ segment: string }> } };
  if (I.Segmenter) return Array.from(new I.Segmenter(undefined, { granularity: "grapheme" }).segment(s), (x) => x.segment);
  return Array.from(s);
};
const GLYPHS = LINES.map((l) => split(l.text));
const BARS = 56;

export function HeroDemo() {
  const [line, setLine] = useState(0);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLine(LINES.length);
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    if (line >= LINES.length) {
      t = setTimeout(() => {
        setLine(0);
        setN(0);
      }, 2600);
    } else if (n < GLYPHS[line].length) {
      t = setTimeout(() => setN((x) => x + 1), n === 0 ? 420 : 34 + Math.random() * 40);
    } else {
      t = setTimeout(() => {
        setLine((x) => x + 1);
        setN(0);
      }, 650);
    }
    return () => clearTimeout(t);
  }, [line, n]);

  const done = Math.min(line, LINES.length);
  const frac = line >= LINES.length ? 1 : (line + n / GLYPHS[line].length) / LINES.length;
  const now = LINES[Math.min(line, LINES.length - 1)].t;

  return (
    <div className="relative mr-3 mb-3" aria-hidden="true">
      {/* two sheets under it, like a small stack of paper */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 border border-[#ececef] bg-white" style={{ borderRadius: "var(--radius)" }} />
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-[color:var(--border)] bg-white" style={{ borderRadius: "var(--radius)" }} />
      <div className="sheet overflow-hidden">
        <div className="flex h-10 items-center justify-between border-b border-[color:var(--border)] px-3.5 font-mono text-[11px] text-[color:var(--subtle)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 bg-[color:var(--accent)]" />
            <span className="text-[color:var(--fg)]">voice-note.m4a</span>
            <span>→ transcript.txt</span>
          </span>
          <span className="uppercase tracking-[0.1em]">
            {String(done).padStart(2, "0")} / {String(LINES.length).padStart(2, "0")}
          </span>
        </div>
        <div>
          {LINES.map((l, k) => {
            const state = k < line ? "done" : k === line ? "now" : "todo";
            return (
              <div key={l.t} className="sheet-row" data-state={state}>
                <span className="ln">{k + 1}</span>
                <span className="ts" style={state === "todo" ? { color: "#c9cad0" } : undefined}>
                  {l.t}
                </span>
                <span className="tx">
                  {state === "done" ? l.text : state === "now" ? GLYPHS[k].slice(0, n).join("") : ""}
                  {state === "now" ? <span className="caret" /> : null}
                </span>
                <span className="tg">{l.tag}</span>
              </div>
            );
          })}
        </div>
        <div className="flex h-11 items-center gap-3 border-t border-[color:var(--border)] px-3.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[color:var(--accent)] text-white" style={{ borderRadius: "var(--radius-sm)" }}>
            <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3 fill-current">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <div className="flex h-6 flex-1 items-center gap-[2px]">
            {Array.from({ length: BARS }).map((_, k) => (
              <span
                key={k}
                className="flex-1"
                style={{
                  height: `${22 + Math.abs(Math.sin(k * 0.7) * Math.cos(k * 0.23)) * 78}%`,
                  background: k / BARS <= frac ? "var(--accent)" : "var(--border-strong)",
                  transition: "background-color .25s",
                }}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[color:var(--muted)]">{now} / 00:14</span>
        </div>
      </div>
    </div>
  );
}
