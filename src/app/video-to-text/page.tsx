import type { Metadata } from "next";
import { Transcriber } from "@/components/Transcriber";
import { ToolPage } from "@/components/ToolPage";
import { FaqSection, HowItWorks, Prose, SisterCta } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, toolJsonLd } from "@/lib/seo";

const DESC = "Convert video to text free online: MP4, MOV, MKV, WebM. Tamil, Tanglish, English, Hindi and more, with timestamps. Download TXT, SRT or the audio as MP3.";

export const metadata: Metadata = pageMeta({ title: "Video to Text Free – Convert Video to Text with Timestamps", description: DESC, path: "/video-to-text/", absoluteTitle: true });

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd({ name: "Video to Text", description: DESC, path: "/video-to-text/" })} />
      <ToolPage
        eyebrow="Video to text · MP4 · MOV · MKV · WebM"
        h1={
          <>
            Video to text, <span className="accent-text">with the time of every line</span>
          </>
        }
        intro="Drop a video and get every spoken line as text, with its time. Make subtitles, notes or a blog post from any video, and download the sound as MP3 if you need it."
      >
        <Transcriber videoFirst />
      </ToolPage>
      <div className="wrap">
        <HowItWorks />
        <Prose
          sections={[
            {
              h2: "How video to text works here",
              p: [
                "Your video stays on your device. The page reads the sound track out of the video (with the browser's own decoder, or a built-in copy of FFmpeg for formats like MKV and AVI), then turns the speech into text with the engine you pick.",
                "The picture is never sent anywhere. With the Gemini engine only the sound goes to Google, using your own key, in one-minute parts.",
              ],
            },
            {
              h2: "What people make with it",
              p: [
                "Subtitles for YouTube videos and Shorts (download SRT and upload it in YouTube Studio), notes from recorded classes and webinars, quotes from interviews and press meets, and blog posts or captions from vlogs. Tamil creators use the Tanglish option for Reels captions.",
              ],
            },
            {
              h2: "Tips for the best result",
              p: [
                "Pick the spoken language instead of Auto. Use the Gemini engine for Tamil and mixed speech. If the video has loud background music or noise, the words are harder to hear for any engine; clean the sound first with our free Noise Remover, then come back.",
              ],
            },
          ]}
        />
        <FaqSection
          faqs={[
            { q: "Which video formats work?", a: "MP4, MOV, MKV, WebM, AVI, M4V, 3GP, MPEG and most others. If your browser can't read a format, the built-in media engine does." },
            { q: "Can I get the audio from the video?", a: "Yes. After the text is ready, press “Download the audio (MP3)”, or use Extract Audio to pick MP3, M4A, WAV or OGG." },
            { q: "Can I paste a YouTube link?", a: "No. This tool works on files you have. Download your own video first (for example from YouTube Studio), then drop it here." },
            { q: "Is there a size limit?", a: "No fixed limit. Very large videos take longer to read; the free engine needs more device memory for long videos than Gemini does." },
          ]}
        />
        <SisterCta />
      </div>
    </>
  );
}
