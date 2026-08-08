import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import {
  Accounts,
  Approach,
  BrandingWall,
  CampaignScreens,
  Services,
  Speciality,
  WhoWeAre,
  WhyUs,
} from "@/components/site/sections";
import { Enquire } from "@/components/site/enquire";
import { SiteFooter } from "@/components/site/footer";
import {
  CustomCursor,
  Marquee,
  useSmoothScroll,
} from "@/components/site/motion-primitives";
import { MARQUEE_WORDS } from "@/lib/site-data";

const TITLE = "The Backstory Studios — Branding & Growth Marketing Agency";
const DESCRIPTION =
  "Every brand has a backstory. A branding and growth marketing agency born from NIFT — identity, packaging, content and social media management for premium brands.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useSmoothScroll();

  return (
    <div className="bg-cream">
      <CustomCursor />
      <SiteNav />
      <main>
        <Hero />
        <Marquee words={MARQUEE_WORDS} />
        <WhoWeAre />
        <Approach />
        <Services />
        <Speciality />
        <Marquee words={MARQUEE_WORDS} />
        <Accounts />
        <BrandingWall />
        <CampaignScreens />
        <WhyUs />
        <Enquire />
      </main>
      <SiteFooter />
    </div>
  );
}
