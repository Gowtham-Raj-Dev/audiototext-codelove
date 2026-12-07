"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Download, FileVideo, Loader2, Music2, X } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { Transcriber } from "@/components/Transcriber";
import { Segmented } from "@/components/Select";
import { toast } from "@/components/Toast";
import { AUDIO_FORMATS, extractAudio, type AudioFormat } from "@/lib/engine/media";
import { baseName, bytes, download } from "@/lib/engine/format";

const BITRATES = [128, 192, 320];

/** Video → MP3 / M4A / WAV / OGG, all inside the browser. Then, if wanted, the same file → text. */
export function ExtractAudio() {
  const [file, setFile] = useState<File | null>(null);
  const [fmt, setFmt] = useState<AudioFormat>("mp3");
  const [kbps, setKbps] = useState(192);
  const [pct, setPct] = useState(-1);
  const [out, setOut] = useState<{ blob: Blob; url: string } | null>(null);
  const [err, setErr] = useState("");
  const [toText, setToText] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      if (out) URL.revokeObjectURL(out.url);
    },
    [out],
  );

  if (toText && file) return <Transcriber initialFile={file} videoFirst />;

  const run = async () => {
    if (!file) return;
    setErr("");
    setOut(null);
    setPct(0);
    try {
      const blob = await extractAudio(file, fmt, kbps, (p) => setPct(Math.round(p * 100)));
      setOut({ blob, url: URL.createObjectURL(blob) });
      toast("Audio is ready");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Couldn't pull the audio out.");
    } finally {
      setPct(-1);
    }
  };

  return (
    <div ref={top}>
      {!file ? (
        <div className="panel animate-fade-up p-2.5 sm:p-3">
          <DropZone
            onFile={(f) => {
              setFile(f);
              setOut(null);
            }}
            accept="video/*,audio/*,.mkv"
            title="Drop a video to get its audio"
            subtitle="MP4, MOV, MKV, WebM, AVI and more. The sound is copied out on your device: nothing is uploaded."
            formats="Out: MP3 · M4A · WAV · OGG"
            record={false}
          />
        </div>
      ) : (
        <div className="panel animate-pop p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-[5px] border border-[color:var(--accent-line)] text-[color:var(--accent)]">
              <FileVideo className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15.5px] font-semibold">{file.name}</p>
              <p className="text-[12.5px] text-[color:var(--subtle)]">{bytes(file.size)}</p>
            </div>
            <button
              className="icon-btn"
              aria-label="Remove file"
              onClick={() => {
                setFile(null);
                setOut(null);
              }}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <p className="label mb-2">Format</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2">
                {AUDIO_FORMATS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFmt(f.id)}
                    className={`rounded-[5px] border px-3 py-2.5 text-left transition-all ${fmt === f.id ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)]" : "border-[color:var(--border-strong)] hover:border-[color:var(--ink)]"}`}
                  >
                    <span className={`block text-[14px] font-bold ${fmt === f.id ? "text-[color:var(--accent)]" : ""}`}>{f.label}</span>
                    <span className="block text-[11px] leading-tight text-[color:var(--subtle)]">{f.note}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className={fmt === "wav" ? "pointer-events-none opacity-40" : ""}>
              <p className="label mb-2">Quality</p>
              <Segmented<string> value={String(kbps)} onChange={(v) => setKbps(+v)} options={BITRATES.map((b) => ({ value: String(b), label: `${b} kbps` }))} />
              <p className="mt-2 text-[12.5px] text-[color:var(--subtle)]">192 kbps is great for voice and music. 320 for the best music quality.</p>
            </div>
          </div>

          {err ? <p className="animate-fade-in mt-4 rounded-[5px] border border-l-[3px] border-red-200 border-l-red-600 bg-red-50/60 p-3 text-[13.5px] text-red-700">{err}</p> : null}

          {pct >= 0 ? (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[13px] font-semibold">
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-[color:var(--accent)]" /> {pct === 0 ? "Loading the media engine…" : "Pulling the audio out…"}
                </span>
                <span className="font-mono text-[color:var(--accent)]">{pct}%</span>
              </div>
              <div className="progress mt-3">
                <span style={{ width: `${Math.max(3, pct)}%` }} />
              </div>
            </div>
          ) : out ? (
            <div className="animate-pop mt-6 rounded-[5px] border border-l-[3px] border-emerald-200 border-l-emerald-600 bg-emerald-50/40 p-4">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" /> {fmt.toUpperCase()} ready · {bytes(out.blob.size)}
              </p>
              <audio src={out.url} controls className="mt-3 w-full" />
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button className="btn btn-primary h-11 text-[14px]" onClick={() => download(out.blob, `${baseName(file.name)}.${fmt}`)}>
                  <Download className="h-4 w-4" /> Download {fmt.toUpperCase()}
                </button>
                <button className="btn btn-secondary h-11 text-[14px]" onClick={() => setToText(true)}>
                  Now get the text <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary mt-6 h-12 w-full text-[15px]" onClick={run}>
              <Music2 className="h-5 w-5" /> Extract audio
            </button>
          )}
        </div>
      )}
    </div>
  );
}
