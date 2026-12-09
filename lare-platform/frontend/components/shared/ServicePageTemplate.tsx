import { JsonLd, serviceData } from "@/components/seo/JsonLd";
import type { ReactNode } from "react";
import Link from "next/link";
import { shown } from "@/lib/verified";
import { sectionIndex } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import { services } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { FaqAccordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

/** One layout for all four service pages — they share a structure, so they share code. */
/**
 * `lead` adds a section straight after the hero (e.g. the course catalogue on
 * Training); every later section number shifts to stay continuous.
 */
export function ServicePageTemplate({
  service,
  lead,
}: {
  service: Service;
  lead?: { label: string; title: ReactNode; intro?: ReactNode; content: ReactNode; id?: string };
}) {
  const o = lead ? 1 : 0;
  const others = services.filter((s) => s.slug !== service.slug);
  const outcomes = shown(service.outcomes);
  const hasOutcomes = outcomes.length > 0;

  return (
    <>
      <JsonLd
        data={serviceData({ name: service.name, description: service.intro, path: service.href, provider: "cloud-solutions" })}
      />
      <PageHero
        eyebrow={`Services · LARE Cloud Solutions`}
        title={service.tagline}
        intro={service.intro}
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Services", href: "/cloud-solutions/services" }, { label: service.name }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="proposal"
              className="btn-primary"
              enquiry={{ company: "cloud-solutions", service: service.name }}
              label={
                <>
                  Request a proposal
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            <Link href="/contact" className="btn-secondary">
              Talk to us first
            </Link>
          </>
        }
        aside={
          <div className="flex flex-wrap gap-2">
            {service.audiences.map((a) => (
              <span key={a} className="badge">
                {a}
              </span>
            ))}
          </div>
        }
      />

      {lead && (
        <Section tone="dark" backdrop="aurora" id={lead.id}>
          <SectionHeader index={1} label={lead.label} title={lead.title} intro={lead.intro} />
          {lead.content}
        </Section>
      )}

      {/* Problem */}
      <Section tone="light">
        <SectionHeader index={1 + o} label="The problem" title="What's actually broken." />
        <Reveal>
          <div className="grid md:grid-cols-12">
            <p className="text-lead text-pretty text-fg-muted md:col-span-9 md:col-start-2">
              {service.problem}
            </p>
          </div>
        </Reveal>
      </Section>

      {/* Approach */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader
          index={2 + o}
          label="Our approach"
          title={
            <>
              How we <span className="text-gradient-gold">work.</span>
            </>
          }
        />

        <ol className="grid gap-4">
          {service.approach.map((step, i) => (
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

      {/* Offerings */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={3 + o}
          label="Offerings"
          title={`${service.offerings.length} ways we deliver this.`}
          intro="Most engagements combine two or three. We will tell you which combination we think fits, including when the answer is none of them."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.offerings.map((offering, i) => (
            <Reveal key={offering.name} delay={Math.min(i, 6) * 0.06} variant="scale">
              <article className="glass glass-hover flex h-full flex-col rounded-2xl p-7">
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {offering.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-accent">{offering.summary}</p>
                <p className="mt-4 flex-1 text-caption text-fg-muted">{offering.detail}</p>

                {(offering.duration || offering.format) && (
                  <dl className="mt-6 space-y-2 border-t border-hairline pt-5">
                    {offering.duration && (
                      <div className="flex justify-between gap-4">
                        <dt className="font-mono text-eyebrow uppercase text-fg-subtle">
                          Duration
                        </dt>
                        <dd className="text-caption text-fg">{offering.duration}</dd>
                      </div>
                    )}
                    {offering.format && (
                      <div className="flex justify-between gap-4">
                        <dt className="font-mono text-eyebrow uppercase text-fg-subtle">
                          Format
                        </dt>
                        <dd className="text-caption text-fg">{offering.format}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Outcomes — verified figures only; the section disappears when none are */}
      {hasOutcomes && (
        <Section tone="dark" backdrop="aurora">
          <SectionHeader
            index={4 + o}
            label="Outcomes"
            title="The numbers, with their caveats."
            intro="Figures marked as pending verification are exactly that. We would rather show you the gap than fill it in generously."
          />

          <div className="glass border-gradient grid grid-cols-2 gap-8 rounded-3xl p-8 md:p-10 lg:grid-cols-4">
            {outcomes.map((o) => (
              <StatCounter key={o.label} {...o} />
            ))}
          </div>
        </Section>
      )}

      {/* FAQs — takes the dark band when Outcomes is hidden, so three light bands never stack */}
      <Section tone={hasOutcomes ? "light" : "dark"} backdrop={hasOutcomes ? "mesh" : "aurora"}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">{sectionIndex((hasOutcomes ? 5 : 4) + o)} — Questions</p>
            <h2 className="text-display-4 max-w-headline">
              What people ask before signing.
            </h2>
            <p className="prose-editorial mt-5 text-caption">
              If yours isn&apos;t here, <Link href="/contact">ask us directly</Link> — we
              answer these in writing.
            </p>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={service.faqs.filter((f) => !f.hold)} />
          </div>
        </div>
      </Section>

      {/* Cross-links */}
      <Section tone="light">
        <p className="section-index mb-8">{sectionIndex((hasOutcomes ? 6 : 5) + o)} — Also relevant</p>
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((other, i) => (
            <Reveal key={other.slug} delay={i * 0.08} variant="scale">
              <Link
                href={other.href}
                className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
              >
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {other.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold transition-colors group-hover:text-accent">
                  {other.name}
                </h3>
                <p className="mt-2 flex-1 text-caption text-fg-muted">{other.tagline}</p>
                <span className="link-arrow mt-5">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        title={`Ready to talk about ${service.name.toLowerCase()}?`}
        intro="Tell us the outcome you need and the constraints you're under. The first call is diagnostic, not a pitch."
      />
    </>
  );
}
