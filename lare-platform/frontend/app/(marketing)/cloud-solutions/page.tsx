import type { Metadata } from "next";
import { cloudMeta } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { AudienceMarquee } from "@/components/home/AudienceMarquee";
import { TheChain } from "@/components/home/TheChain";

import { PlatformsShowcase } from "@/components/home/PlatformsShowcase";
import { LearningSection } from "@/components/cloud/LearningSection";
import { CourseStrip } from "@/components/cloud/CourseStrip";
import { RecruitmentSection } from "@/components/cloud/RecruitmentSection";
import { postsLive } from "@/content/availability";
import type { HomeSectionProps } from "@/components/group/types";
import { Fragment, type ReactNode } from "react";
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

type Entry = { key: string; render: (p: HomeSectionProps) => ReactNode };

/**
 * LARE Cloud Solutions home. Training, workshops and internships lead; the
 * argument and the course list follow; recruitment, programmes and products
 * come after. Gated sections (outcomes, knowledge) join only when they have
 * publishable content, and numbering and light/dark bands are computed from
 * what is actually on the page — so nothing leaves a gap.
 */
const entries: Entry[] = [
  { key: "learning", render: (p) => <LearningSection {...p} /> },
  { key: "chain", render: (p) => <TheChain {...p} /> },
  { key: "courses", render: (p) => <CourseStrip {...p} /> },
  { key: "recruitment", render: (p) => <RecruitmentSection {...p} /> },
  { key: "programmes", render: (p) => <ProgramsSection {...p} /> },
  { key: "platforms", render: (p) => <PlatformsShowcase {...p} /> },
  { key: "portals", render: (p) => <PortalsSection {...p} /> },
  ...(cloudStories.length ? [{ key: "outcomes", render: (p: HomeSectionProps) => <OutcomesSection {...p} /> }] : []),
  ...(postsLive ? [{ key: "knowledge", render: (p: HomeSectionProps) => <KnowledgePreview {...p} /> }] : []),
];

/** Backwards from the dark closing CTA, so the section before it is light. */
const toneFor = (i: number): "light" | "dark" =>
  (entries.length - 1 - i) % 2 === 0 ? "light" : "dark";

export default function CloudSolutionsPage() {
  return (
    <>
      <Hero />
      <AudienceMarquee />
      {entries.map((e, i) => (
        <Fragment key={e.key}>{e.render({ index: i + 1, tone: toneFor(i) })}</Fragment>
      ))}
      <CTABand
        title="Plan training with us."
        intro="Tell us the course, the audience and when you need it. We'll reply to plan it with you."
        primaryLabel="Book a training call"
        primaryIntent="callback"
        enquiry={{ company: "cloud-solutions", service: "Industry Training" }}
        secondaryHref="/cloud-solutions/services/workshops#request"
        secondaryLabel="Request a workshop"
      />
    </>
  );
}
