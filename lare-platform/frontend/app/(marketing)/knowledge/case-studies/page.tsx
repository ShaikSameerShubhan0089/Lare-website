import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/knowledge";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Detailed accounts of what LARE did on specific engagements and what it produced.",
  alternates: { canonical: "/knowledge/case-studies" },
};

export default function CaseStudiesPage() {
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
            title={`${caseStudies.length} engagements.`}
          />

          <table className="table-editorial">
            <thead>
              <tr>
                <th scope="col">Engagement</th>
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
                  </td>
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

                  <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-6">
                    {study.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <dt className="sr-only">{r.label}</dt>
                        <dd>
                          <span className="nums-tabular block font-display text-2xl leading-none">
                            {r.value.toLocaleString("en-IN")}
                            {r.suffix ?? ""}
                          </span>
                          <span className="mt-1.5 block font-mono text-eyebrow uppercase text-fg-muted">
                            {r.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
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
