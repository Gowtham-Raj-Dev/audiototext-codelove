import { LandingPage, landingMeta } from "@/components/LandingPage";

export const metadata = landingMeta("song-to-lyrics");

export default function Page() {
  return <LandingPage slug="song-to-lyrics" />;
}
