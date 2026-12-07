import type { Metadata } from "next";
import { Transcriber } from "@/components/Transcriber";
import { ToolPage } from "@/components/ToolPage";
import { EngineCompare, FaqSection, Features, HowItWorks, LanguagesStrip, Prose, SisterCta } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, toolJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { HOME_FAQS } from "@/lib/home";

export const metadata: Metadata = pageMeta({
  title: "Audio to Text Free: Audio & Video to Text Online, Any Language",
  description: SITE.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={toolJsonLd({ name: "Audio to Text", description: SITE.description, path: "/" })} />
      <ToolPage
        eyebrow="Free · 20 languages · Timestamps · TXT, SRT, VTT"
        h1={
          <>
            Audio &amp; video to text, <span className="accent-text">every line with its time</span>
          </>
        }
        intro="Upload a voice note, song, meeting or video. Get back exactly what was said, and the second each line was spoken. Edit it, then download TXT, SRT subtitles or Word."
      >
        <Transcriber />
      </ToolPage>
      <div className="wrap">
        <HowItWorks />
        <Features />
      </div>
      <LanguagesStrip />
      <div className="wrap">
        <EngineCompare />
        <Prose
          sections={[
            {
              h2: "What is audio to text?",
              p: [
                "Audio to text (also called speech to text or transcription) means writing down the words spoken in a recording. A good transcript also tells you when each line was said, so you can find a moment again, make subtitles, or quote someone correctly.",
                "Audio to Text by CodeLove does this in your browser for audio and video files, in 20 languages: English, Hindi, Spanish, Arabic, French, Tamil, Japanese and more. It handles people who mix languages when they talk, and it is for anyone who needs a quick, free, private transcript.",
              ],
            },
            {
              h2: "Transcribe vs translate",
              p: [
                "Transcribing keeps the same language: Hindi speech becomes Hindi text, Spanish speech becomes Spanish text. Translating changes the language: Hindi speech becomes English text. This site transcribes. To translate speech into English text or an English voice, use our sister site Audio Translator.",
              ],
            },
          ]}
        />
        <FaqSection faqs={HOME_FAQS} />
        <SisterCta />
      </div>
    </>
  );
}
