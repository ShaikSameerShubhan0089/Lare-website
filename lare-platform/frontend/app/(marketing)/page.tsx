import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { parent } from "@/content/site";
import { GROUP_TITLE, GROUP_DESCRIPTION } from "@/lib/schema";
import { GroupHero } from "@/components/group/GroupHero";
import { EngagementSection } from "@/components/group/EngagementSection";
import { TechServicesSection } from "@/components/group/TechServicesSection";
import { SelectedProjects, homeProjects } from "@/components/group/SelectedProjects";
import { ProductsSection } from "@/components/group/ProductsSection";
import { GroupStructure } from "@/components/group/GroupStructure";
import { CloudSolutionsSection } from "@/components/group/CloudSolutionsSection";
import { GroupStories, homeStories } from "@/components/group/GroupStories";
import { KnowledgePreview } from "@/components/home/KnowledgePreview";
import { postsLive } from "@/content/availability";
import { TwoPathCTA } from "@/components/group/TwoPathCTA";
import type { HomeSectionProps } from "@/components/group/types";

const TITLE = GROUP_TITLE;
const DESCRIPTION = GROUP_DESCRIPTION;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: parent.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image-group.png", width: 1200, height: 630, alt: parent.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image-group.png"],
  },
};

type Entry = { key: string; render: (p: HomeSectionProps) => ReactNode };

/**
 * Sections 2–8 in the approved order. Gated sections (projects, stories) are
 * dropped here when empty, so numbering stays continuous and the light/dark
 * rhythm is computed from what is actually on the page.
 */
const entries: Entry[] = [
  // Directly below the hero (moved out of it so the animation is uncovered).
  { key: "engagement", render: (p) => <EngagementSection {...p} /> },
  { key: "services", render: (p) => <TechServicesSection {...p} /> },
  ...(homeProjects.length ? [{ key: "projects", render: (p: HomeSectionProps) => <SelectedProjects {...p} /> }] : []),
  { key: "products", render: (p) => <ProductsSection {...p} /> },
  { key: "group", render: (p) => <GroupStructure {...p} /> },
  { key: "cloud", render: (p) => <CloudSolutionsSection {...p} /> },
  ...(homeStories.length ? [{ key: "stories", render: (p: HomeSectionProps) => <GroupStories {...p} /> }] : []),
  ...(postsLive ? [{ key: "knowledge", render: (p: HomeSectionProps) => <KnowledgePreview {...p} /> }] : []),
];

/**
 * Tones are assigned backwards from the closing CTA (always dark, followed by
 * the dark footer), so the section before it is always light and no three
 * same-tone bands ever stack, whichever gated sections are present.
 */
function toneFor(i: number): "light" | "dark" {
  const fromEnd = entries.length - 1 - i;
  return fromEnd % 2 === 0 ? "light" : "dark";
}

export default function HomePage() {
  return (
    // theme-gold: gold accent for buttons, labels and highlights (see globals.css).
    <div className="theme-gold">
      <GroupHero />
      {entries.map((e, i) => (
        <Fragment key={e.key}>{e.render({ index: i + 1, tone: toneFor(i) })}</Fragment>
      ))}
      <TwoPathCTA />
    </div>
  );
}
