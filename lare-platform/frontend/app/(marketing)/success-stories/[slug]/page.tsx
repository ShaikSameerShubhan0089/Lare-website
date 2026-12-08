import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { visibleStories, getVisibleStory } from "@/content/availability";
import { companyName } from "@/content/group";
import { needsLabel, shown } from "@/lib/verified";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";

type Params = { params: Promise<{ slug: string }> };

/** Only publishable stories get a page; any other slug 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleStories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getVisibleStory(slug);
  if (!study) return { title: "Case study not found" };

  return pageMeta({ title: study.title, description: study.challenge, path: `/success-stories/${study.slug}` });
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getVisibleStory(slug);
  if (!study) notFound();

  const others = visibleStories.filter((c) => c.slug !== study.slug).slice(0, 3);
  const results = shown(study.results);
  const quote = study.quote && !study.quote.hold ? study.quote : undefined;
  const hasResults = results.length > 0 || !!quote;

  return (
    <>
      <PageHero
        eyebrow={`Case study — ${study.service}`}
        title={study.title}
        intro={study.challenge}
        crumbs={[
          { label: "Success stories", href: "/success-stories" },
          { label: study.client },
        ]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {[
              ["Company", companyName(study.company)],
              ["Client", study.client],
              ["Sector", study.sector],
              ["Service", study.service],
              ["Year", study.year],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
                <dd className="text-right text-caption">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Development builds only — production never reaches an unverified story. */}
      {needsLabel(study) && (
        <div className="container-grid pt-6">
          <UnverifiedBadge item={study} />
        </div>
      )}

      <section className="section">
        <div className="container-grid">
          <SectionHeader index={1} label="Approach" title="What we did." />
          <ol className="border-t border-hairline">
            {study.approach.map((step, i) => (
              <Reveal key={i} as="li" delay={Math.min(i, 5) * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-b border-hairline py-6 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-body text-fg-muted md:col-span-11">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {hasResults && (
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal className="mb-12">
            <p className="section-index mb-6">02 — Results</p>
            <h2 className="text-display-3">What it produced.</h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {results.map((r) => (
              <StatCounter key={r.label} {...r} />
            ))}
          </div>

          {quote && (
            <Reveal className="mt-16">
              <figure className="border-t border-hairline pt-10">
                <blockquote>
                  <p className="max-w-3xl font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-snug text-balance">
                    &ldquo;{quote.text}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 font-mono text-eyebrow uppercase text-fg-muted">
                  {quote.attribution}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>
      )}

      {others.length > 0 && (
      <section className="section">
        <div className="container-grid">
          <p className="section-index mb-8">{hasResults ? "03" : "02"} — More case studies</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/success-stories/${other.slug}`}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="badge">{other.service}</span>
                <span className="mt-3 block font-mono text-eyebrow uppercase text-fg-muted">
                  {companyName(other.company)}
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                  {other.title}
                </h3>
                <p className="mt-2 text-caption text-fg-muted">{other.client}</p>
                <span className="link-arrow mt-4 inline-flex">
                  Read
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      <CTABand
        title="Facing something similar?"
        intro="Describe your situation and we'll tell you whether this approach transfers — and where it wouldn't."
      />
    </>
  );
}
