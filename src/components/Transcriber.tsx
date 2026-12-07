"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, AudioLines, FileAudio, FileVideo, Loader2, Music2, RefreshCw, Sparkles, Users, X, Zap } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { Player } from "@/components/Player";
import { TranscriptView } from "@/components/TranscriptView";
import { Select, Segmented } from "@/components/Select";
import { openKeyDialog, useGeminiKey } from "@/components/KeyDialog";
import { toast } from "@/components/Toast";
import { LANGUAGES, getLanguage, languageName } from "@/lib/engine/languages";
import { decodeSpeech, extractAudio, isVideoFile, peaks as makePeaks, RATE } from "@/lib/engine/media";
import { geminiTranscribe } from "@/lib/engine/gemini";
import { freeTranscribe, pickModel, type FreeQuality } from "@/lib/engine/whisper";
import { cleanCaptionText, hasTamil, indicToTamil, toTanglish } from "@/lib/engine/indic-text";
import { bytes, clock, baseName, download } from "@/lib/engine/format";
import type { Engine, Segment } from "@/lib/engine/types";

type Stage = "pick" | "ready" | "working" | "done";

export function Transcriber({ defaultLanguage = "auto", videoFirst = false, initialFile }: { defaultLanguage?: string; videoFirst?: boolean; initialFile?: File }) {
  const key = useGeminiKey();
  const [stage, setStage] = useState<Stage>("pick");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [duration, setDuration] = useState(0);
  const [language, setLanguage] = useState(defaultLanguage);
  const [engine, setEngine] = useState<Engine>("free");
  const [quality, setQuality] = useState<FreeQuality>("accurate");
  const [speakers, setSpeakers] = useState(false);
  const [progress, setProgress] = useState({ pct: 0, stage: "" });
  const [segments, setSegments] = useState<Segment[]>([]);
  const [error, setError] = useState("");
  const [peaks, setPeaks] = useState<number[] | null>(null);
  const [detected, setDetected] = useState("");
  const [time, setTime] = useState(0);
  const [extracting, setExtracting] = useState(-1);
  const media = useRef<HTMLMediaElement | null>(null);
  const abort = useRef<AbortController | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const userPickedEngine = useRef(false);
  const partial = useRef<Segment[]>([]);

  // Gemini is the default once a key is saved (unless the visitor picked an engine themselves)
  useEffect(() => {
    if (!userPickedEngine.current) setEngine(key ? "gemini" : "free");
  }, [key]);

  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  const video = file ? isVideoFile(file) : false;

  useEffect(() => {
    if (initialFile) pick(initialFile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFile]);

  const pick = (f: File) => {
    setFile(f);
    setUrl(URL.createObjectURL(f));
    setSegments([]);
    setPeaks(null);
    setError("");
    setDetected("");
    setDuration(0);
    setStage("ready");
    const probe = document.createElement(isVideoFile(f) ? "video" : "audio");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => Number.isFinite(probe.duration) && setDuration(probe.duration);
    probe.src = URL.createObjectURL(f);
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const reset = () => {
    abort.current?.abort();
    setFile(null);
    setUrl("");
    setSegments([]);
    setStage("pick");
    setError("");
  };

  const start = async () => {
    if (!file) return;
    if (engine === "gemini" && !key) return openKeyDialog();
    const ac = new AbortController();
    abort.current = ac;
    setStage("working");
    setError("");
    setSegments([]);
    partial.current = [];
    setProgress({ pct: 2, stage: "Reading the file…" });
    try {
      const samples = await decodeSpeech(file, (s, pct) => setProgress({ pct: pct ?? 6, stage: s }));
      if (ac.signal.aborted) throw new DOMException("Stopped", "AbortError");
      setDuration(samples.length / RATE);
      setPeaks(makePeaks(samples, 72));
      setProgress({ pct: 11, stage: engine === "gemini" ? "Sending to Gemini…" : "Starting the free speech model…" });
      const onProgress = (pct: number, s: string) => setProgress({ pct, stage: s });
      const onPartial = (segs: Segment[]) => {
        partial.current = polish(segs, language);
        setSegments(partial.current);
      };
      let out: Segment[];
      if (engine === "gemini") {
        const r = await geminiTranscribe(samples, { key, language, mode: "transcribe", speakers, signal: ac.signal, onProgress, onPartial });
        out = r.segments;
        if (r.language) setDetected(languageName(r.language));
      } else {
        const r = await freeTranscribe(samples, { language, quality, signal: ac.signal, onProgress, onPartial });
        out = r.segments;
      }
      out = polish(out, language);
      if (!out.length) throw new Error("No speech was found in this file. Is the sound very quiet, or only music?");
      setSegments(out);
      setStage("done");
      toast("Your text is ready");
      requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (e) {
      if ((e as Error)?.name === "AbortError") {
        setStage("ready");
        return;
      }
      setError(e instanceof Error ? e.message : "Something went wrong.");
      // keep the lines that were already done
      setStage(partial.current.length ? "done" : "ready");
    }
  };

  const seek = useCallback((t: number) => {
    const el = media.current;
    if (!el) return;
    el.currentTime = t + 0.01;
    el.play().catch(() => {});
  }, []);

  const active = useMemo(() => {
    let a = -1;
    for (let i = 0; i < segments.length; i++) {
      if (segments[i].start <= time + 0.05) a = i;
      else break;
    }
    return a >= 0 && time <= segments[a].end + 1.5 ? a : -1;
  }, [segments, time]);

  const saveAudio = async () => {
    if (!file) return;
    setExtracting(0);
    try {
      const blob = await extractAudio(file, "mp3", 192, (p) => setExtracting(Math.round(p * 100)));
      download(blob, `${baseName(file.name)}.mp3`);
      toast("MP3 downloaded");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't make the MP3");
    } finally {
      setExtracting(-1);
    }
  };

  const freeModel = pickModel(language, quality);

  return (
    <div ref={top} className="scroll-mt-24">
      {stage === "pick" && (
        <div className="panel animate-fade-up p-2.5 sm:p-3">
          <DropZone
            onFile={pick}
            accept={videoFirst ? "video/*,audio/*,.mkv,.opus,.ogg" : undefined}
            title={videoFirst ? "Drop a video to get its text" : "Drop audio or video here"}
            subtitle={videoFirst ? "MP4, MOV, MKV, WebM and more. We pull the sound out and write down every line with its time." : "Voice notes, songs, meetings, lectures, interviews or any video. Every line comes with its time."}
            formats="MP3 · WAV · M4A · OPUS · OGG · FLAC · MP4 · MOV · MKV · WebM — any length"
          />
        </div>
      )}

      {stage === "ready" && file && (
        <div className="panel animate-pop p-4 sm:p-6">
          <FileRow file={file} duration={duration} onRemove={reset} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <p className="label mb-2">Spoken language</p>
              <Select
                label="Spoken language"
                value={language}
                onChange={setLanguage}
                searchable
                options={LANGUAGES.map((l) => ({ value: l.id, label: l.label, hint: l.id === "auto" || l.native === l.label ? undefined : l.native }))}
              />
              <p className="mt-2 text-[12.5px] text-[color:var(--subtle)]">
                {language === "tanglish" ? "Tamil speech, written in English letters." : language === "auto" ? "Picking the language gives better results." : `Text comes in ${getLanguage(language).label}${getLanguage(language).script ? " script" : ""}.`}
              </p>
            </div>
            <div>
              <p className="label mb-2">Engine</p>
              <Segmented<Engine>
                value={engine}
                onChange={(v) => {
                  userPickedEngine.current = true;
                  setEngine(v);
                  if (v === "gemini" && !key) openKeyDialog();
                }}
                options={[
                  { value: "free", label: <><Zap className="h-3.5 w-3.5" /> Free · on device</> },
                  { value: "gemini", label: <><Sparkles className="h-3.5 w-3.5 text-[color:var(--accent)]" /> Gemini · best</> },
                ]}
              />
              <p className="mt-2 text-[12.5px] text-[color:var(--subtle)]">
                {engine === "free"
                  ? `Runs in your browser, nothing uploaded. First time downloads the model (about ${freeModel.mb} MB).`
                  : key
                    ? "Most accurate for Tamil, Tanglish and mixed speech. Uses your own free key."
                    : "Needs your free Google key (1 minute to get)."}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[5px] border border-dashed border-[color:var(--border-strong)] px-4 py-3">
            {engine === "free" ? (
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold">Model</span>
                <div className="w-[220px]">
                  <Segmented<FreeQuality> value={quality} onChange={setQuality} options={[{ value: "fast", label: "Fast" }, { value: "accurate", label: "Accurate" }]} />
                </div>
              </div>
            ) : (
              <label className="flex items-center gap-3 text-[13px] font-semibold">
                <button type="button" className="switch" data-on={speakers} onClick={() => setSpeakers((s) => !s)} aria-pressed={speakers} aria-label="Who is speaking" />
                <Users className="h-4 w-4 text-[color:var(--muted)]" /> Who is speaking (Speaker 1, 2…)
              </label>
            )}
            {engine === "gemini" && !key ? (
              <button className="text-[13px] font-semibold text-[color:var(--accent)] underline underline-offset-2" onClick={openKeyDialog}>
                Add your free key →
              </button>
            ) : null}
          </div>

          {error ? <ErrorBox text={error} /> : null}

          <button className="btn btn-primary mt-6 h-13 w-full py-3.5 text-[16px]" onClick={start}>
            <AudioLines className="h-5 w-5" /> Convert to text <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {stage === "working" && file && (
        <div className="panel animate-pop p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <Equalizer />
            <div className="min-w-0 flex-1">
              <p className="font-display truncate text-[24px] leading-tight">{progress.stage || "Working…"}</p>
              <p className="mt-0.5 truncate font-mono text-[11.5px] text-[color:var(--subtle)]">
                {file.name} · {engine === "gemini" ? "Gemini" : `Free engine (${quality})`} · {getLanguage(language).label}
              </p>
            </div>
            <span className="font-mono text-[22px] font-bold tabular-nums text-[color:var(--accent)]">{Math.round(progress.pct)}%</span>
          </div>
          <div className="progress mt-5">
            <span style={{ width: `${Math.max(3, progress.pct)}%` }} />
          </div>
          <div className="mt-5 max-h-[280px] space-y-1 overflow-y-auto">
            {segments.length ? (
              segments.slice(-40).map((s) => (
                <div key={s.id} className="animate-fade-up flex gap-3 border-b border-[color:var(--rule-blue)] px-1 py-2">
                  <span className="seg-time !px-0">{clock(s.start)}</span>
                  <span className="text-[14.5px] leading-relaxed">{s.text}</span>
                </div>
              ))
            ) : (
              <div className="space-y-2.5 py-1">
                {[90, 70, 82].map((w, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="shimmer h-5 w-12 rounded-[3px]" />
                    <span className="shimmer h-5 rounded-[3px]" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="btn btn-secondary mt-5 h-10 px-4 text-[13px]" onClick={() => abort.current?.abort()}>
            <X className="h-4 w-4" /> Cancel
          </button>
        </div>
      )}

      {stage === "done" && file && (
        <div className="animate-fade-up grid items-start gap-4 lg:grid-cols-[380px_1fr]">
          <div className="space-y-3 lg:sticky lg:top-20">
            <Player url={url} video={video} peaks={peaks} media={media} onTime={setTime} marks={segments.map((s) => s.start)} />
            <div className="rounded-[8px] border border-[color:var(--border-strong)] bg-white p-4">
              <FileRow file={file} duration={duration} small />
              <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                <span className="chip">{engine === "gemini" ? "Gemini" : "Free engine"}</span>
                <span className="chip">{detected || getLanguage(language).label}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="btn btn-secondary h-10 text-[13px]" onClick={() => setStage("ready")}>
                  <RefreshCw className="h-4 w-4" /> Redo
                </button>
                <button className="btn btn-secondary h-10 text-[13px]" onClick={reset}>
                  <FileAudio className="h-4 w-4" /> New file
                </button>
                {video ? (
                  <button className="btn btn-dark col-span-2 h-10 text-[13px]" onClick={saveAudio} disabled={extracting >= 0}>
                    {extracting >= 0 ? <Loader2 className="h-4 w-4 animate-spin" /> : <Music2 className="h-4 w-4" />}
                    {extracting >= 0 ? `Making MP3… ${extracting}%` : "Download the audio (MP3)"}
                  </button>
                ) : null}
              </div>
            </div>
            {error ? <ErrorBox text={error} /> : null}
          </div>
          <TranscriptView segments={segments} onChange={setSegments} active={active} onSeek={seek} fileName={file.name} />
        </div>
      )}
    </div>
  );
}

/** Final clean-up for every engine: stray marks out, Tamil letters fixed, Tanglish really in English letters. */
function polish(segs: Segment[], language: string): Segment[] {
  return segs
    .map((s) => {
      let t = cleanCaptionText(s.text);
      if (language === "tamil") t = indicToTamil(t);
      if (language === "tanglish" && hasTamil(t)) t = toTanglish(t);
      return { ...s, text: t };
    })
    .filter((s) => s.text);
}

function FileRow({ file, duration, onRemove, small }: { file: File; duration: number; onRemove?: () => void; small?: boolean }) {
  const Icon = isVideoFile(file) ? FileVideo : FileAudio;
  return (
    <div className="flex items-center gap-3">
      <span className={`flex shrink-0 items-center justify-center rounded-[5px] border border-[color:var(--accent-line)] bg-white text-[color:var(--accent)] ${small ? "h-10 w-10" : "h-12 w-12"}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className={`truncate font-semibold ${small ? "text-[14px]" : "text-[15.5px]"}`}>{file.name}</p>
        <p className="text-[12.5px] text-[color:var(--subtle)]">
          {bytes(file.size)}
          {duration ? ` · ${clock(duration)}` : ""}
          {isVideoFile(file) ? " · video" : " · audio"}
        </p>
      </div>
      {onRemove ? (
        <button className="icon-btn" onClick={onRemove} aria-label="Remove file">
          <X className="h-5 w-5" />
        </button>
      ) : null}
    </div>
  );
}

function ErrorBox({ text }: { text: string }) {
  return (
    <div className="animate-pop mt-5 flex gap-3 rounded-[5px] border border-l-[3px] border-red-200 border-l-red-600 bg-red-50/60 p-4 text-[13.5px] text-red-800">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

function Equalizer() {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center gap-[3px] rounded-[5px] border border-[color:var(--accent-line)] bg-white">
      {[0, 0.15, 0.3, 0.45, 0.2].map((d, i) => (
        <span key={i} className="wave-bar h-6 w-[3px] bg-[color:var(--accent)]" style={{ animationDelay: `${d}s` }} />
      ))}
    </span>
  );
}
