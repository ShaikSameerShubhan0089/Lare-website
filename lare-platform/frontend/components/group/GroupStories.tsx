import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visibleStories } from "@/content/availability";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { StoryResults } from "@/components/shared/StoryResults";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import type { HomeSectionProps } from "./types";

export const homeStories = visibleStories.slice(0, 3);

/**
 * Success stories from both companies, each labelled with the company it
 * belongs to. Gated: nothing renders until a story passes verification.
 */
export function GroupStories({ index, tone }: HomeSectionProps) {
  if (homeStories.length === 0) return null;

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Success stories"
        title="What the work produced."
        intro="From across the group. Each story is labelled with the company that did the work."
        aside={
          <Link href="/success-stories" className="link-arrow mt-6">
            All success stories
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {homeStories.map((study, i) => (
          <Reveal key={study.slug} delay={i * 0.1} variant="scale">
            <Link
              href={`/success-stories/${study.slug}`}
              className="group glass glass-hover flex h-full flex-col rounded-3xl p-8"
            >
              <CompanyLabel company={study.company} />
              <UnverifiedBadge item={study} className="mt-3" />
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="badge">{study.service}</span>
                <span className="font-mono text-eyebrow uppercase text-fg-subtle">{study.year}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                {study.title}
              </h3>
              <p className="mt-2 text-caption text-fg-subtle">{study.client}</p>
              <p className="mt-4 flex-1 text-caption text-fg-muted">{study.challenge}</p>
              <StoryResults
                results={study.results}
                limit={2}
                className="mt-7 border-hairline"
                suffixClassName="text-accent"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
