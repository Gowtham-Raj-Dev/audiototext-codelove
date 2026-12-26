import type { Metadata } from "next";
import { Transcriber } from "@/components/Transcriber";
import { ToolPage } from "@/components/ToolPage";
import { EngineCompare, FaqSection, Features, HowItWorks, LanguagesStrip, Prose, SisterCta } from "@/components/Sections";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, toolJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { HOME_FAQS } from "@/lib/home";
import { LANDINGS } from "@/lib/landings";

export const metadata: Metadata = pageMeta({
  title: "Audio to Text Converter – Free Online | CodeLove",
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
        <section className="pb-6">
          <div className="grid gap-x-12 gap-y-6 border-t border-[color:var(--ink)] pt-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 className="text-[30px] leading-tight sm:text-[36px]">Popular uses</h2>
            <ul className="index-links grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {LANDINGS.filter((l) => l.kind === "use").map((l) => (
                <li key={l.slug} className="border-b border-[color:var(--border)]">
                  <a href={`/${l.slug}/`} className="block py-2.5 text-[14px] font-medium transition-colors">
                    {l.menu}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FaqSection faqs={HOME_FAQS} />
        <SisterCta />
      </div>
    </>
  );
}
