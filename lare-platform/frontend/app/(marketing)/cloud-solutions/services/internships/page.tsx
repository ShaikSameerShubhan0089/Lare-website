import { JsonLd, serviceData } from "@/components/seo/JsonLd";
import type { Metadata } from "next";
import { ArrowDown, Check } from "lucide-react";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { internships, courses, courseAreas } from "@/content/cloud-solutions";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/Accordion";
import { RequestForm } from "@/components/forms/RequestForm";

export const metadata: Metadata = metaFor("/cloud-solutions/services/internships");

/**
 * Internships. No promise of jobs, placement or stipends anywhere on this page.
 * Bands: hero (light) → who (dark) → domains + tracks (light) → how it works
 * (dark) → what students do (light) → FAQs (dark) → apply (light) → footer.
 */
export default function InternshipsPage() {
  const domainGroups = courseAreas
    .filter((a) => a !== "Career readiness")
    .map((area) => ({
      group: area,
      items: courses.filter((c) => c.area === area).map((c) => c.name),
    }));

  return (
    <>
      <JsonLd data={serviceData({ name: "Internships", description: `${internships.tagline} ${internships.intro}`, path: "/cloud-solutions/services/internships", provider: "cloud-solutions" })} />
      <PageHero
        eyebrow="Services · LARE Cloud Solutions"
        title="Internships"
        intro={
          <>
            <span className="block text-fg">{internships.tagline}</span>
            <span className="mt-3 block">{internships.intro}</span>
          </>
        }
        crumbs={[
          { label: "Cloud Solutions", href: "/cloud-solutions" },
          { label: "Services", href: "/cloud-solutions/services" },
          { label: "Internships" },
        ]}
        actions={
          <a href="#apply" className="btn-primary">
            How to apply
            <ArrowDown className="h-4 w-4" strokeWidth={2} />
          </a>
        }
      />

      {/* 01 — Who it is for */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={1} label="Who it is for" title="Students, graduates and colleges." />
        <div className="grid gap-5 md:grid-cols-3">
          {internships.audiences.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.07} variant="scale">
              <article className="glass h-full rounded-2xl p-7">
                <h3 className="font-display text-xl font-semibold">{a.name}</h3>
                <p className="mt-2 text-caption text-fg-muted">{a.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 — Domains and tracks */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={2}
          label="Domains"
          title={`${internships.domains.length} domains.`}
          intro="Internships run in the same areas as our courses."
        />
        <ul className="flex flex-wrap gap-2">
          {internships.domains.map((d) => (
            <li key={d} className="badge">
              {d}
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-mono text-eyebrow uppercase text-fg-muted">Tracks</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {internships.tracks.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} variant="scale">
              <article className="glass h-full rounded-2xl p-6">
                <h4 className="font-display text-lg font-semibold">{t.name}</h4>
                <p className="mt-2 text-caption text-fg-muted">{t.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 — How it works */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={3} label="How it works" title="From application to evidence." />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {internships.steps.map((s, i) => (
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

      {/* 04 — What students do */}
      <Section tone="light">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="section-index mb-6">04 — What students do</p>
            <h2 className="text-display-3 max-w-headline">Real work, reviewed.</h2>
          </div>
          <ul className="space-y-4 md:col-span-7">
            {internships.studentsDo.map((item) => (
              <li key={item} className="flex items-start gap-4 border-b border-hairline pb-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
                <span className="text-body text-fg-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 05 — FAQs */}
      <Section tone="dark" backdrop="aurora">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">05 — Questions</p>
            <h2 className="text-display-4 max-w-headline">Before you apply.</h2>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={internships.faqs} />
          </div>
        </div>
      </Section>

      {/* 06 — Apply */}
      <Section tone="light" id="apply" className="scroll-mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">06 — How to apply</p>
            <h2 className="text-display-4 max-w-headline">Apply for an internship.</h2>
            <p className="prose-editorial mt-5 text-caption">
              Tell us your college, year, the domain you are interested in and when you are
              available. We&apos;ll reply by email. Colleges arranging internships for a batch
              can use the same form.
            </p>
          </div>
          <div className="glass rounded-3xl p-6 md:col-span-8 md:p-8">
            <RequestForm
              company="cloud-solutions"
              service="Internships"
              submitLabel="Send application"
              organisationLabel="College"
              audiences={["Student", "Recent graduate", "College / University"]}
              detailLabel="Domain of interest"
              detailOptions={domainGroups}
              messageLabel="Year of study and when you are available"
              messagePlaceholder="e.g. Third year B.Tech, available May to July"
              doneTitle="Application received"
              doneBody="We'll reply by email about the next step."
            />
          </div>
        </div>
      </Section>
      <RelatedLinks links={related["/cloud-solutions/services/internships"]} />
    </>
  );
}
