import type { Metadata } from "next";
import { JsonLd, serviceData } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getTechOffering, techOfferings } from "@/content/technologies";
import { getTechServiceDetail } from "@/content/technology-services";
import { parent } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

/**
 * One route per software/engineering service. Only the seven slugs in
 * content/technologies.ts exist; anything else 404s. Page copy lives in
 * content/technology-services.ts.
 *
 * Bands: hero (light) → problem (light) → deliver (dark) → process (light)
 * → receive (dark) → FAQs (light) → related (light) → CTA (dark).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return techOfferings.map((o) => ({ slug: o.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const o = getTechOffering(slug);
  if (!o) return {};
  return pageMeta({ title: o.name, description: `${o.summary} ${o.detail}`, path: o.href });
}

export default async function TechServicePage({ params }: Props) {
  const { slug } = await params;
  const offering = getTechOffering(slug);
  const detail = getTechServiceDetail(slug);
  if (!offering || !detail) notFound();

  const related = detail.related
    .map((s) => getTechOffering(s))
    .filter((o): o is NonNullable<typeof o> => !!o);
  const enquiry = { company: "parent" as const, service: offering.name };

  return (
    <>
      <JsonLd
        data={serviceData({
          name: offering.name,
          description: `${offering.summary} ${offering.detail}`,
          path: offering.href,
          provider: "parent",
        })}
      />
      <PageHero
        eyebrow={`Technologies · ${parent.name}`}
        title={offering.name}
        intro={
          <>
            <span className="block text-fg">{offering.summary}</span>
            <span className="mt-3 block">{offering.detail}</span>
          </>
        }
        crumbs={[{ label: "Technologies", href: "/technologies" }, { label: offering.name }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="proposal"
              className="btn-primary"
              enquiry={enquiry}
              label={
                <>
                  Start a project
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            <Link href="/technologies#approach" className="btn-secondary">
              How we work
            </Link>
          </>
        }
      />

      {/* 01 — Problem */}
      <Section tone="light">
        <SectionHeader index={1} label="The problem" title="What usually goes wrong." />
        <Reveal>
          <div className="grid md:grid-cols-12">
            <p className="text-lead text-pretty text-fg-muted md:col-span-9 md:col-start-2">
              {detail.problem}
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 02 — What we deliver */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={2} label="What we deliver" title="The work itself." />
        <div className="grid gap-5 sm:grid-cols-2">
          {detail.deliver.map((d, i) => (
            <Reveal key={d.name} delay={Math.min(i, 6) * 0.06} variant="scale">
              <article className="glass h-full rounded-2xl p-7">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold">{d.name}</h3>
                <p className="mt-2 text-caption text-fg-muted">{d.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 — How the work runs */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={3}
          label="How the work runs"
          title={`${detail.process.length} stages.`}
          aside={
            <Link href="/technologies#approach" className="link-arrow mt-6">
              Our approach to every engagement
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          }
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {detail.process.map((p, i) => (
            <Reveal key={p.step} as="li" delay={i * 0.07}>
              <div className="glass flex h-full flex-col rounded-2xl p-7">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/[0.08]
                             font-mono text-sm font-semibold text-accent ring-1 ring-accent/20"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{p.step}</h3>
                <p className="mt-2 text-caption text-fg-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 04 — What you receive */}
      <Section tone="dark" backdrop="aurora">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="section-index mb-6">04 — What you receive</p>
            <h2 className="text-display-3 max-w-headline">
              Yours at <span className="text-gradient-gold">handover.</span>
            </h2>
          </div>
          <ul className="space-y-4 md:col-span-7">
            {detail.receive.map((r, i) => (
              <Reveal key={r} as="li" delay={Math.min(i, 6) * 0.05} variant="left">
                <div className="flex items-start gap-4 border-b border-hairline pb-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
                  <span className="text-body text-fg-muted">{r}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* 05 — FAQs */}
      <Section tone="light" backdrop="mesh">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">05 — Questions</p>
            <h2 className="text-display-4 max-w-headline">
              About {offering.name}.
            </h2>
            <p className="prose-editorial mt-5 text-caption">
              More on <Link href="/technologies#faqs">how every engagement works</Link>.
            </p>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={detail.faqs} />
          </div>
        </div>
      </Section>

      {/* 06 — Related */}
      <Section tone="light">
        <p className="section-index mb-8">06 — Related services</p>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((other, i) => (
            <Reveal key={other.slug} delay={i * 0.06} variant="scale">
              <Link
                href={other.href}
                className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
              >
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                  {other.name}
                </h3>
                <p className="mt-2 flex-1 text-caption text-fg-muted">{other.summary}</p>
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
        title={`Talk to us about ${offering.name}.`}
        intro="Tell us the outcome you need and the constraints you're under. The first call is diagnostic, not a pitch."
        primaryLabel="Start a project"
        primaryIntent="proposal"
        enquiry={enquiry}
      />
    </>
  );
}
