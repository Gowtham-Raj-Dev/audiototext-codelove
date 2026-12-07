import type { Metadata } from "next";
import { ExtractAudio } from "@/components/ExtractAudio";
import { ToolPage } from "@/components/ToolPage";
import { FaqSection, Prose, SisterCta } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, toolJsonLd } from "@/lib/seo";

const DESC = "Extract audio from video free: MP4, MOV, MKV to MP3, M4A, WAV or OGG in your browser. No upload, no sign-up. Then turn the audio into text in one click.";

export const metadata: Metadata = pageMeta({ title: "Extract Audio from Video – Video to MP3 Free Online", description: DESC, path: "/extract-audio-from-video/", absoluteTitle: true });

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd({ name: "Extract Audio from Video", description: DESC, path: "/extract-audio-from-video/" })} />
      <ToolPage
        eyebrow="Video to MP3 · M4A · WAV · OGG"
        h1={
          <>
            Extract audio from video, <span className="accent-text">right in your browser</span>
          </>
        }
        intro="Pull the sound out of any video as MP3, M4A, WAV or OGG. The video never leaves your device. Want the words too? One click turns it into text."
        demo={false}
      >
        <div className="mx-auto max-w-3xl">
          <ExtractAudio />
        </div>
      </ToolPage>
      <div className="wrap">
        <Prose
          sections={[
            {
              h2: "Which format should I pick?",
              p: [
                "MP3 plays on every phone, car and computer: pick it when unsure. M4A (AAC) is a little smaller for the same quality and is the native format on iPhone. WAV is uncompressed: perfect quality for editing, but about ten times bigger. OGG is a small, open format used by many web players.",
                "For speech, 128 kbps is plenty. For music, 192 kbps sounds great and 320 kbps is the highest MP3 quality.",
              ],
            },
            {
              h2: "Private and fast",
              p: [
                "The audio is copied out by FFmpeg running inside your browser, so even a 2 GB video isn't uploaded anywhere. Big files are read straight from your disk, which keeps memory use low.",
              ],
            },
          ]}
        />
        <FaqSection
          faqs={[
            { q: "Does it lower the audio quality?", a: "WAV keeps the full quality. MP3, M4A and OGG are compressed; at 192 kbps or more most people can't hear a difference." },
            { q: "Can I extract audio on my phone?", a: "Yes, in Chrome or Safari. Very large videos are faster on a computer." },
            { q: "What if the video has no sound?", a: "You'll see “This file has no sound track”. Some screen recordings are saved without audio." },
          ]}
        />
        <SisterCta />
      </div>
    </>
  );
}
