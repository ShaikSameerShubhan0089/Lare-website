import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getTechOffering, techOfferings } from "@/content/technologies";
import { parent } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

/**
 * One route per software/engineering offering. Only the seven slugs in
 * content/technologies.ts exist; anything else 404s.
 * TODO (stage 3): fuller content per offering.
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
  return {
    title: o.name,
    description: `${o.summary} ${o.detail}`,
    alternates: { canonical: o.href },
  };
}

export default async function TechOfferingPage({ params }: Props) {
  const { slug } = await params;
  const offering = getTechOffering(slug);
  if (!offering) notFound();

  const others = techOfferings.filter((o) => o.slug !== offering.slug);

  return (
    <>
      <PageHero
        eyebrow={`Technologies — ${parent.name}`}
        title={offering.name}
        intro={offering.summary}
        crumbs={[{ label: "Technologies", href: "/technologies" }, { label: offering.name }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="proposal"
              className="btn-primary"
              context={`${parent.name} — ${offering.name}`}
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

      <Section tone="light">
        <Reveal>
          <div className="grid md:grid-cols-12">
            <p className="text-lead text-pretty text-fg-muted md:col-span-9 md:col-start-2">
              {offering.detail}
            </p>
          </div>
        </Reveal>
      </Section>

      <Section tone="light">
        <p className="section-index mb-8">Other services</p>
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((other, i) => (
            <Reveal key={other.slug} delay={Math.min(i, 5) * 0.06} variant="scale">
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
        title={`Talk to us about ${offering.name.toLowerCase()}.`}
        intro="Tell us the outcome you need and the constraints you're under. The first call is diagnostic, not a pitch."
        primaryLabel="Start a project"
        primaryIntent="proposal"
      />
    </>
  );
}
