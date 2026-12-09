import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { technologies, techOfferings } from "@/content/technologies";
import { parent } from "@/content/site";
import { projectsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = metaFor("/technologies");

/**
 * Hub for the parent's software and engineering services. Replaces the former
 * /services/consulting page, whose process and FAQs now live here.
 * Former consulting outcome stats stay off (pending verification).
 */
export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow={parent.name}
        title={technologies.tagline}
        intro={technologies.intro}
        crumbs={[{ label: "Technologies" }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="proposal"
              className="btn-primary"
              enquiry={{ company: "parent" }}
              label={
                <>
                  Start a project
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            {projectsLive && (
              <Link href="/technologies/portfolio" className="btn-secondary">
                See our work
              </Link>
            )}
          </>
        }
        aside={
          <div className="flex flex-wrap gap-2">
            {technologies.audiences.map((a) => (
              <span key={a} className="badge">
                {a}
              </span>
            ))}
          </div>
        }
      />

      {/* Offerings — Software Development first */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={1}
          label="What we build"
          title={`${techOfferings.length} services.`}
          intro="Most engagements combine two or three. We will tell you which combination we think fits, including when the answer is none of them."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {techOfferings.map((o, i) => (
            <Reveal key={o.slug} delay={Math.min(i, 6) * 0.06} variant="scale">
              <Link
                href={o.href}
                className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
              >
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                  {o.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-accent">{o.summary}</p>
                <p className="mt-4 flex-1 text-caption text-fg-muted">{o.detail}</p>
                <span className="link-arrow mt-5">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Problem */}
      <Section tone="light">
        <SectionHeader index={2} label="The problem" title="What's usually broken." />
        <Reveal>
          <div className="grid md:grid-cols-12">
            <p className="text-lead text-pretty text-fg-muted md:col-span-9 md:col-start-2">
              {technologies.problem}
            </p>
          </div>
        </Reveal>
      </Section>

      {/* Process */}
      <Section tone="dark" backdrop="aurora" id="approach">
        <SectionHeader
          index={3}
          label="How we work"
          title={
            <>
              Our <span className="text-gradient-gold">process.</span>
            </>
          }
        />
        <ol className="grid gap-4">
          {technologies.approach.map((step, i) => (
            <Reveal key={i} as="li" delay={Math.min(i, 6) * 0.07} variant="left">
              <div className="glass glass-hover flex items-start gap-6 rounded-2xl p-6 md:p-7">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full
                             bg-gold-400/[0.12] font-mono text-sm font-semibold text-gold-300
                             ring-1 ring-gold-400/25"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="pt-2.5 text-body text-fg-muted">{step}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* FAQs */}
      <Section tone="light" backdrop="mesh" id="faqs">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">04 — Questions</p>
            <h2 className="text-display-4 max-w-headline">What people ask before signing.</h2>
            <p className="prose-editorial mt-5 text-caption">
              If yours isn&apos;t here, <Link href="/contact">ask us directly</Link> — we answer
              these in writing.
            </p>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={technologies.faqs} />
          </div>
        </div>
      </Section>

      <RelatedLinks links={related["/technologies"]} />
      <CTABand
        title="Have something to build?"
        intro="Tell us the outcome you need and the constraints you're under. The first call is diagnostic, not a pitch."
        primaryLabel="Start a project"
        primaryIntent="proposal"
        enquiry={{ company: "parent" }}
      />
    </>
  );
}
