import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visibleStories } from "@/content/availability";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { StoryResults } from "@/components/shared/StoryResults";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

/**
 * Cloud Solutions page: only this company's publishable stories. Renders nothing
 * when there are none.
 */
export const cloudStories = visibleStories
  .filter((s) => s.company === "cloud-solutions")
  .slice(0, 3);

export function OutcomesSection({ index = 5, tone = "dark" }: { index?: number; tone?: "light" | "dark" } = {}) {
  const featured = cloudStories;
  if (featured.length === 0) return null;

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Outcomes"
        title={
          <>
            What the work <span className="text-gradient-gold">produced.</span>
          </>
        }
        intro="Clients are anonymised where we do not yet have written permission to name them. The figures are ones we can substantiate — which is why some of them are smaller than the sector average."
        aside={
          <Link href="/success-stories" className="link-arrow mt-6">
            All success stories
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {featured.map((study, i) => (
          <Reveal key={study.slug} delay={i * 0.1} variant="scale">
            <TiltCard className="group h-full" intensity={6}>
              <Link
                href={`/success-stories/${study.slug}`}
                className="glass border-gradient flex h-full flex-col rounded-3xl p-8"
              >
                <CompanyLabel company={study.company} className="mb-4" />
                <UnverifiedBadge item={study} className="mb-4" />
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="badge">{study.service}</span>
                  <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                    {study.year}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-gold-300">
                  {study.title}
                </h3>
                <p className="mt-2 text-caption text-fg-subtle">{study.client}</p>
                <p className="mt-5 flex-1 text-caption text-fg-muted">{study.challenge}</p>

                <StoryResults
                  results={study.results}
                  limit={4}
                  className="mt-8 border-white/10"
                  suffixClassName="text-gold-400"
                />
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
