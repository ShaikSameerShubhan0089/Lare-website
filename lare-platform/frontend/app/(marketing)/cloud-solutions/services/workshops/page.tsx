import { JsonLd, serviceData } from "@/components/seo/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { workshops, courseFormatLabel } from "@/content/cloud-solutions";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/Accordion";
import { RequestForm } from "@/components/forms/RequestForm";

export const metadata: Metadata = metaFor("/cloud-solutions/services/workshops");

/**
 * Bands: hero (light) → who (dark) → topics (light) → how to request (dark)
 * → FAQs (light) → request form (light) → footer.
 */
export default function WorkshopsPage() {
  return (
    <>
      <JsonLd data={serviceData({ name: "Workshops", description: `${workshops.tagline} ${workshops.intro}`, path: "/cloud-solutions/services/workshops", provider: "cloud-solutions" })} />
      <PageHero
        eyebrow="Services · LARE Cloud Solutions"
        title="Workshops"
        intro={
          <>
            <span className="block text-fg">{workshops.tagline}</span>
            <span className="mt-3 block">{workshops.intro}</span>
          </>
        }
        crumbs={[
          { label: "Cloud Solutions", href: "/cloud-solutions" },
          { label: "Services", href: "/cloud-solutions/services" },
          { label: "Workshops" },
        ]}
        actions={
          <>
            <a href="#request" className="btn-primary">
              Request a workshop
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </a>
            <Link href="/cloud-solutions/services/training" className="btn-secondary">
              See full courses
            </Link>
          </>
        }
      />

      {/* 01 — Who it is for */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={1} label="Who it is for" title="Students, faculty and colleges." />
        <div className="grid gap-5 md:grid-cols-3">
          {workshops.audiences.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.07} variant="scale">
              <article className="glass h-full rounded-2xl p-7">
                <h3 className="font-display text-xl font-semibold">{a.name}</h3>
                <p className="mt-2 text-caption text-fg-muted">{a.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 — Topics */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={2}
          label="Topics"
          title="Taken from our course areas."
          intro={`Each topic is also taught as a full course (${courseFormatLabel}).`}
          aside={
            <Link href="/cloud-solutions/services/training#courses" className="link-arrow mt-6">
              Compare with courses
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workshops.topics.map((t, i) => (
            <Reveal key={t.area} delay={i * 0.06} variant="scale">
              <article className="glass h-full rounded-2xl p-7">
                <h3 className="font-mono text-eyebrow uppercase text-accent">{t.area}</h3>
                <ul className="mt-4 space-y-2">
                  {t.items.map((item) => (
                    <li key={item} className="text-sm text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 — How a college requests one */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={3} label="How to request one" title="Three steps." />
        <ol className="grid gap-5 md:grid-cols-3">
          {workshops.steps.map((s, i) => (
            <Reveal key={s.step} as="li" delay={i * 0.07}>
              <div className="glass flex h-full flex-col rounded-2xl p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400/[0.12] font-mono text-sm font-semibold text-accent ring-1 ring-gold-400/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.step}</h3>
                <p className="mt-2 text-caption text-fg-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 04 — FAQs */}
      <Section tone="light" backdrop="mesh">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">04 — Questions</p>
            <h2 className="text-display-4 max-w-headline">About workshops.</h2>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={workshops.faqs} />
          </div>
        </div>
      </Section>

      {/* 05 — Request form */}
      <Section tone="light" id="request" className="scroll-mt-24 border-t border-hairline">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">05 — Request</p>
            <h2 className="text-display-4 max-w-headline">Request a workshop.</h2>
            <p className="prose-editorial mt-5 text-caption">
              Tell us the topic, the audience and the dates that suit you. We&apos;ll reply by
              email to confirm the details before anything is booked.
            </p>
          </div>
          <div className="glass rounded-3xl p-6 md:col-span-8 md:p-8">
            <RequestForm
              company="cloud-solutions"
              service="Workshops"
              submitLabel="Send request"
              organisationLabel="College"
              audiences={["College / University", "Faculty member", "Student", "Other"]}
              detailLabel="Topic"
              detailOptions={workshops.topics.map((t) => ({ group: t.area, items: t.items }))}
              messageLabel="Audience size and preferred dates"
              messagePlaceholder="e.g. 60 third-year students, any week in February"
              doneBody="We'll reply by email to confirm the topic, format and dates."
            />
          </div>
        </div>
      </Section>
      <RelatedLinks links={related["/cloud-solutions/services/workshops"]} />
    </>
  );
}
