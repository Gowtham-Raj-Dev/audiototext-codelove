import type { Metadata } from "next";
import ContactPanel from "@/components/ContactPanel";
import { SimplePage } from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Contact", description: "Contact the maker of Audio to Text: bug reports, language requests and feedback.", path: "/contact/" });

export default function Page() {
  return (
    <SimplePage eyebrow="Contact" title="Talk to us" intro="Bug, wrong words in a language, a feature you want? We read every message.">
      <div style={{ color: "var(--fg)", marginTop: 32 }}>
        <ContactPanel
          site="audiototext.codelove.in"
          email={SITE.email}
          accent="var(--accent)"
          accentInk="#ffffff"
          bugHint="The language, the engine (Free or Gemini), your browser, and what went wrong."
        />
      </div>
      <h2>Never send</h2>
      <p>Your Gemini API key or private recordings. We never need them to help you.</p>
    </SimplePage>
  );
}
