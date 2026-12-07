"use client";

import { useEffect, useState } from "react";

/** A small looping preview: a sound wave plays and the lines light up one after another. */
const LINES = [
  { t: "00:00", text: "வணக்கம் எல்லாருக்கும், இன்னைக்கு ஒரு சின்ன tip.", tag: "Tamil" },
  { t: "00:04", text: "inga vaa thambi, enna panra?", tag: "Tanglish" },
  { t: "00:07", text: "Let's start with the most important part.", tag: "English" },
  { t: "00:11", text: "आज हम कुछ नया सीखेंगे।", tag: "Hindi" },
];

export function HeroDemo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % LINES.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="panel relative mx-auto w-full max-w-[520px] overflow-hidden p-4 sm:p-5" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--accent)] text-white shadow-[0_8px_20px_-8px_var(--accent)]">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <div className="flex h-10 flex-1 items-center gap-[3px]">
          {Array.from({ length: 42 }).map((_, k) => (
            <span
              key={k}
              className="wave-bar flex-1 rounded-full"
              style={{
                height: `${30 + Math.abs(Math.sin(k * 0.7)) * 70}%`,
                animationDelay: `${(k % 7) * 0.09}s`,
                background: k / 42 <= (i + 1) / LINES.length ? "var(--accent)" : "var(--border-strong)",
                transition: "background-color .4s",
              }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 space-y-1.5">
        {LINES.map((l, k) => (
          <div key={l.t} className="seg !grid-cols-[auto_1fr_auto] items-center" data-active={k === i} style={{ opacity: k <= i ? 1 : 0.45, transition: "opacity .4s" }}>
            <span className="seg-time">{l.t}</span>
            <span className={`text-[14.5px] leading-snug ${k === i ? "typing" : ""}`} key={k === i ? `on-${i}` : "off"}>
              {l.text}
            </span>
            <span className="chip !px-2 !py-0.5 !text-[10.5px]">{l.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
