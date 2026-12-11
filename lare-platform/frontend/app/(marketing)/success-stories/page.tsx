import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { visibleStories, visibleTestimonials, storiesLive } from "@/content/availability";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { StoryResults } from "@/components/shared/StoryResults";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Success stories",
  description:
    "What the work produced — for students, institutions, employers and government programmes.",
  path: "/success-stories",
});

/**
 * Shared page: stories from both companies, each labelled. Only stories that pass
 * the verification gate appear; with none, the page 404s and every link to it
 * (nav, footer, sitemap, search) is withdrawn.
 */
export default function SuccessStoriesPage() {
  if (!storiesLive) notFound();
  const count = visibleStories.length;

  return (
    <>
      <PageHero
        eyebrow="Outcomes"
        title="What the work produced."
        intro="Clients are anonymised where we do not yet hold written permission to name them. Figures are ones we can substantiate, which is why some are smaller than the sector norm."
        crumbs={[{ label: "Success stories" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Case studies"
            title={count === 1 ? "One engagement, in detail." : `${count} engagements, in detail.`}
          />

          <div className="space-y-px bg-hairline">
            {visibleStories.map((study, i) => (
              <Reveal key={study.slug} delay={Math.min(i, 4) * 0.05}>
                <Link
                  href={`/success-stories/${study.slug}`}
                  className="group block bg-surface p-8 transition-colors hover:bg-canvas md:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <CompanyLabel company={study.company} className="w-full" />
                        <span className="badge">{study.service}</span>
                        <UnverifiedBadge item={study} />
                        <span className="font-mono text-eyebrow uppercase text-fg-muted">
                          {study.sector} · {study.year}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-display-4 leading-tight transition-colors group-hover:text-accent">
                        {study.title}
                      </h2>
                      <p className="mt-2 text-caption text-fg-muted">{study.client}</p>

                      <span className="link-arrow mt-6 inline-flex">
                        Read the story
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div className="lg:col-span-7">
                      {study.cover && (
                        <div className="mb-7 overflow-hidden rounded-2xl border border-hairline">
                          <Image
                            src={study.cover.src}
                            alt={study.cover.alt}
                            width={study.cover.width}
                            height={study.cover.height}
                            sizes="(min-width: 1024px) 55vw, 100vw"
                            className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-premium group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                      <p className="prose-editorial">{study.challenge}</p>

                      <StoryResults
                        results={study.results}
                        className="mt-8 gap-x-8 border-hairline pt-7 sm:grid-cols-4"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {visibleTestimonials.length > 0 && (
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal className="mb-12">
            <p className="section-index mb-6">02 — In their words</p>
            <h2 className="text-display-3 max-w-headline">Testimonials.</h2>
            <p className="mt-4 max-w-measure text-caption text-fg-muted">
              Every quote below is a placeholder. We publish testimonials only with
              written consent and full attribution — an anonymous glowing quote is
              worth nothing to you as a reader.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-px bg-canvas/15 md:grid-cols-2">
            {visibleTestimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <figure className="flex h-full flex-col bg-surface p-8">
                  <blockquote className="flex-1">
                    <p className="font-display text-xl leading-snug text-fg-muted">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-hairline pt-4">
                    <p className="text-sm font-medium text-fg">{t.name}</p>
                    <p className="mt-0.5 font-mono text-eyebrow uppercase text-fg-muted">
                      {t.role} · {t.org}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      <CTABand
        title="Want a reference call?"
        intro="For serious evaluations we will connect you with an existing customer in a comparable situation. Ask, and we'll arrange it."
      />
    </>
  );
}
