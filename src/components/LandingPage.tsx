import { Transcriber } from "@/components/Transcriber";
import { ToolPage } from "@/components/ToolPage";
import { FaqSection, HowItWorks, Prose, SisterCta } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { getLanding, LANDINGS } from "@/lib/landings";
import { pageMeta, toolJsonLd } from "@/lib/seo";

export function landingMeta(slug: string) {
  const l = getLanding(slug);
  return pageMeta({ title: l.title, description: l.description, path: `/${slug}/`, absoluteTitle: true });
}

/** One search-phrase page: the same tool, set up for one language or use, with its own guide and FAQ. */
export function LandingPage({ slug }: { slug: string }) {
  const l = getLanding(slug);
  const related = LANDINGS.filter((x) => x.slug !== slug);
  return (
    <>
      <JsonLd data={toolJsonLd({ name: l.h1, description: l.description, path: `/${slug}/` })} />
      <ToolPage eyebrow={l.menu} h1={l.h1} intro={l.intro}>
        <Transcriber defaultLanguage={l.language} />
      </ToolPage>
      <div className="wrap">
        <HowItWorks />
        <Prose sections={l.sections} />
        <FaqSection faqs={l.faqs} />
        <section className="py-10">
          <Reveal className="grid gap-x-12 gap-y-6 border-t border-[color:var(--ink)] pt-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 className="text-[30px] leading-tight sm:text-[36px]">More free tools</h2>
            <ul className="index-links grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {[{ slug: "", menu: "Audio to text" }, { slug: "video-to-text", menu: "Video to text" }, { slug: "extract-audio-from-video", menu: "Extract audio from video" }, ...related].map((x) => (
                <li key={x.slug} className="border-b border-[color:var(--border)]">
                  <a href={`/${x.slug ? `${x.slug}/` : ""}`} className="group flex items-center justify-between py-2.5 text-[14px] font-medium transition-colors">
                    {x.menu}
                    <span className="font-mono text-[12px] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <SisterCta />
      </div>
    </>
  );
}
