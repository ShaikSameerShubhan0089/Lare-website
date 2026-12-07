import type { Metadata } from "next";
import { cloudMeta } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { AudienceMarquee } from "@/components/home/AudienceMarquee";
import { TheChain } from "@/components/home/TheChain";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { PlatformsShowcase } from "@/components/home/PlatformsShowcase";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { OutcomesSection, cloudStories } from "@/components/home/OutcomesSection";
import { PortalsSection } from "@/components/home/PortalsSection";
import { KnowledgePreview } from "@/components/home/KnowledgePreview";
import { CTABand } from "@/components/ui/CTABand";

/**
 * LARE Cloud Solutions — the subsidiary's home. Moved here verbatim from `/`
 * in the group-website restructure; the parent's homepage now owns `/`.
 */
export const metadata: Metadata = {
  // Absolute: the section page carries the full brand line, not "%s | …".
  ...cloudMeta({
    description:
      "We prepare students, empower institutions and enable employers. Training, workshops, internships, recruitment and government programmes.",
    path: "/cloud-solutions",
    socialTitle:
      "LARE Cloud Solutions — Industry × Academia | A Lare Consulting and Technologies Company",
  }),
  title: {
    absolute:
      "LARE Cloud Solutions — Industry × Academia | A Lare Consulting and Technologies Company",
  },
};

/**
 * Section order alternates light and dark so the page has rhythm rather than one
 * flat tone. Dark bands carry the heaviest visuals — the argument, the platforms,
 * the outcomes, the closing CTA.
 */
export default function CloudSolutionsPage() {
  return (
    <>
      <Hero />
      <AudienceMarquee />
      <TheChain />
      <ServicesOverview />
      <PlatformsShowcase />
      <ProgramsSection />
      {/* With no publishable stories, Outcomes drops out: Portals moves up a
          number and takes the dark band so three light bands never stack. */}
      <OutcomesSection />
      <PortalsSection
        index={cloudStories.length ? 6 : 5}
        tone={cloudStories.length ? "light" : "dark"}
      />
      <KnowledgePreview index={cloudStories.length ? 7 : 6} />
      <CTABand />
    </>
  );
}
