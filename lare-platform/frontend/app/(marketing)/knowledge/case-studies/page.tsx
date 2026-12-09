import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { visibleStories as caseStudies, storiesLive } from "@/content/availability";
import { companyName } from "@/content/group";
import { StoryResults } from "@/components/shared/StoryResults";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Case studies",
  description:
    "Detailed accounts of what LARE did on specific engagements and what it produced.",
  path: "/knowledge/case-studies",
});

/** Same stories as /success-stories, same gate: no publishable stories, no page. */
export default function CaseStudiesPage() {
  if (!storiesLive) notFound();

  return (
    <>
      <PageHero
        eyebrow="Knowledge — Case studies"
        title="What we did, specifically."
        intro="Each of these names the constraint, the decision, and the result — including the engagements where the right answer was to do less than the client originally asked for."
        crumbs={[
          { label: "Knowledge", href: "/knowledge" },
          { label: "Case studies" },
        ]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Studies"
            title={caseStudies.length === 1 ? "One engagement." : `${caseStudies.length} engagements.`}
          />

          <table className="table-editorial">
            <thead>
              <tr>
                <th scope="col">Engagement</th>
                <th scope="col">Company</th>
                <th scope="col">Sector</th>
                <th scope="col">Service</th>
                <th scope="col">Year</th>
                <th scope="col" className="text-right">
                  Read
                </th>
              </tr>
            </thead>
            <tbody>
              {caseStudies.map((study) => (
                <tr key={study.slug}>
                  <td>
                    <Link
                      href={`/success-stories/${study.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {study.title}
                    </Link>
                    <span className="mt-1 block text-caption font-normal text-fg-muted">
                      {study.client}
                    </span>
                    <UnverifiedBadge item={study} className="mt-1.5" />
                  </td>
                  <td>{companyName(study.company)}</td>
                  <td>{study.sector}</td>
                  <td>{study.service}</td>
                  <td>{study.year}</td>
                  <td className="text-right">
                    <Link
                      href={`/success-stories/${study.slug}`}
                      className="link-arrow"
                      aria-label={`Read case study: ${study.title}`}
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">02 — Full detail</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {caseStudies.map((study, i) => (
              <Reveal key={study.slug} delay={Math.min(i, 4) * 0.05}>
                <Link
                  href={`/success-stories/${study.slug}`}
                  className="group flex h-full flex-col bg-surface p-8 transition-colors hover:bg-canvas"
                >
                  <span className="mb-3 font-mono text-eyebrow uppercase text-fg-muted">
                    {companyName(study.company)}
                  </span>
                  <div className="flex items-center justify-between gap-3">
                    <span className="badge">{study.service}</span>
                    <span className="font-mono text-eyebrow uppercase text-fg-muted">
                      {study.year}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl leading-tight transition-colors group-hover:text-accent">
                    {study.title}
                  </h2>
                  <p className="mt-2 text-caption text-fg-muted">{study.client}</p>
                  <p className="prose-editorial mt-4 flex-1">{study.challenge}</p>

                  <StoryResults results={study.results} limit={2} className="mt-7 border-hairline" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
