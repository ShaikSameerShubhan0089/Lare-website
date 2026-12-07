import type { Metadata } from "next";
import { downloadAvailable } from "@/content/availability";
import { cloudMeta } from "@/lib/metadata";
import { shown } from "@/lib/verified";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs, collaborationTypes } from "@/content/programs";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = cloudMeta({
  title: "Government & Institutional Programmes",
  description:
    "CITD Hyderabad, MSME RAMP and state skill missions — public programmes delivered to public reporting standards.",
  path: "/cloud-solutions/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Government & institutional"
        title="Public programmes, public standards."
        intro="Working under central and state mandate means the documentation standard is as demanding as the delivery. Milestone contracts, biometric attendance, third-party audit — and outcome figures we can substantiate line by line."
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Programmes" }]}
        actions={
          <>
            <Link href="/contact" className="btn-primary">
              Discuss a programme
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            {downloadAvailable("government-capability") && (
              <Link href="/knowledge/downloads" className="btn-secondary">
                Capability statement
              </Link>
            )}
          </>
        }
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Active programmes"
            title="Where we're currently deployed."
          />

          <div className="space-y-px bg-hairline">
            {programs.map((program, i) => (
              <Reveal key={program.slug} delay={i * 0.06}>
                <article className="bg-surface p-8 md:p-10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="badge-accent">{program.status}</span>
                        {/* Programme period hidden — "active since" dates are unconfirmed */}
                      </div>
                      <h3 className="mt-5 font-display text-display-4">
                        {program.name}
                      </h3>
                      <p className="mt-1.5 text-caption text-fg-muted">
                        {program.fullName}
                      </p>
                      <p className="mt-4 text-sm font-medium text-accent">
                        {program.partner}
                      </p>

                      <Link href={program.href} className="link-arrow mt-6 inline-flex">
                        Full programme detail
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="prose-editorial">{program.summary}</p>

                      {shown(program.outcomes).length > 0 && (
                        <div className="mt-8 grid grid-cols-2 gap-8 border-t border-hairline pt-7 sm:grid-cols-4">
                          {shown(program.outcomes).map((o) => (
                            <StatCounter key={o.label} {...o} note={undefined} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Institutional collaboration"
            title="Who we work with."
            intro="Different institution types need different things from us. These are the six patterns most of our institutional work falls into."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {collaborationTypes.map((type) => (
              <article key={type.name} className="bg-surface p-7">
                <p className="font-mono text-eyebrow uppercase text-accent">
                  {type.count}
                </p>
                <h3 className="mt-3 font-display text-lg">{type.name}</h3>
                <p className="mt-2.5 text-caption text-fg-muted">{type.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">03 — Procurement</p>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-6">
                How to engage us.
              </h2>
              <div className="md:col-span-6">
                <p className="text-lead text-fg-muted">
                  We respond to GeM listings and departmental tenders, deliver
                  against milestone-based contracts, and maintain the documentation
                  trail public audit requires.
                </p>
                <p className="mt-5 text-body text-fg-muted">
                  If your procurement route requires certifications we do not hold,
                  we will tell you at the outset rather than after you have shortlisted
                  us. Send the tender document and we will give you a straight answer
                  on eligibility within a week.
                </p>
                <Link href="/contact" className="btn-primary mt-8">
                  Send us a tender
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Have a programme to place?"
        intro="Tell us the scope, the scale and the reporting requirement. We'll tell you whether we can deliver it, and what it would take."
        primaryLabel="Request a proposal"
      />
    </>
  );
}
