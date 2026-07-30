import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AudienceMarquee } from "@/components/home/AudienceMarquee";
import { TheChain } from "@/components/home/TheChain";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { PlatformsShowcase } from "@/components/home/PlatformsShowcase";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { OutcomesSection } from "@/components/home/OutcomesSection";
import { PortalsSection } from "@/components/home/PortalsSection";
import { KnowledgePreview } from "@/components/home/KnowledgePreview";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "LARE Cloud Solutions — Industry × Academia",
  description:
    "We prepare students, empower institutions and enable employers. Training, internships, recruitment and consulting, powered by LARE LMS and LARE Drive.",
  alternates: { canonical: "/" },
};

/**
 * Section order alternates light and dark so the page has rhythm rather than one
 * flat tone. Dark bands carry the heaviest visuals — the argument, the platforms,
 * the outcomes, the closing CTA.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceMarquee />
      <TheChain />
      <ServicesOverview />
      <PlatformsShowcase />
      <ProgramsSection />
      <OutcomesSection />
      <PortalsSection />
      <KnowledgePreview />
      <CTABand />
    </>
  );
}
