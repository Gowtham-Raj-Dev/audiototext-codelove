import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { SISTER } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "About Audio to Text", description: "Audio to Text is a free tool by CodeLove that turns audio and video into text with timestamps, made for Tamil, Tanglish, English and Indian languages.", path: "/about/" });

export default function Page() {
  return (
    <SimplePage eyebrow="About" title="About Audio to Text" intro="A free, private way to turn speech into text, built for people who talk in more than one language.">
      <h2>Why we built it</h2>
      <p>
        Most speech-to-text tools are made for English. Tamil speech comes out in the wrong letters, Tanglish isn&apos;t an option, and good tools want a monthly plan. We wanted something simple: drop a file, see every line with its time, fix a word, download. Free, and without sending recordings to yet another server.
      </p>
      <h2>How it works</h2>
      <p>
        Everything runs in your browser. The <strong>Free engine</strong> is OpenAI&apos;s open Whisper model running on your device through WebGPU or WebAssembly. The <strong>Gemini engine</strong> sends the sound straight from your browser to Google&apos;s Gemini API with your own free key. The page then cleans up the text (Tamil letters, broken vowel marks, made-up lines over music) and gives you an editor and downloads.
      </p>
      <h2>Who makes it</h2>
      <p>
        Audio to Text is part of <a href="https://codelove.in">CodeLove</a>, a set of free web tools, apps and games made by{" "}
        <a href="https://gowtham.codelove.in">Gowtham</a> in Tamil Nadu, India. Its sister site <a href={SISTER.url}>{SISTER.name}</a> translates speech into English text and English voice.
      </p>
      <h2>Contact</h2>
      <p>
        Found a bug, a wrong Tamil word pattern, or want a new language? Write to <a href="mailto:gowtham@codelove.in">gowtham@codelove.in</a>.
      </p>
    </SimplePage>
  );
}
