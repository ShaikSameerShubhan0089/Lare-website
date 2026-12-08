import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cloudMeta } from "@/lib/metadata";
import { visiblePrograms } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = cloudMeta({
  title: "Government & Institutional Programmes",
  description:
    "LARE Cloud Solutions delivers training for colleges and public bodies under government and institutional programmes.",
  path: "/cloud-solutions/programs",
});

/**
 * Programmes hub. Supported facts only, and no wording that implies government
 * endorsement. Named programmes appear only once verified against their MoUs
 * (content/programs.ts); named collaborations are held pending approval.
 */
export default function ProgramsPage() {
  const enquiry = { company: "cloud-solutions" as const, service: "Government programmes" };

  return (
    <>
      <PageHero
        eyebrow="Programmes · LARE Cloud Solutions"
        title="Government and institutional programmes."
        intro="Training for colleges and public bodies, delivered as part of government and institutional skilling programmes."
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Programmes" }]}
        actions={
          <LeadDialogTrigger
            intent="proposal"
            enquiry={enquiry}
            className="btn-primary"
            label={
              <>
                Discuss a programme
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </>
            }
          />
        }
      />

      {/* Named programmes — verified only */}
      {visiblePrograms.length > 0 && (
        <Section tone="dark" backdrop="aurora">
          <SectionHeader index={1} label="Programmes" title="Where we deliver." />
          <div className="grid gap-5 md:grid-cols-2">
            {visiblePrograms.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} variant="scale">
                <Link href={p.href} className="group glass glass-hover flex h-full flex-col rounded-2xl p-7">
                  <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                    {p.name}
                  </h3>
                  <p className="mt-3 flex-1 text-caption text-fg-muted">{p.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* What we can deliver — drawn from the course areas, no named partners */}
      {/* Always light: the closing CTA and footer are dark, so this keeps the rhythm */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={visiblePrograms.length > 0 ? 2 : 1}
          label="What we deliver"
          title="Training inside a programme's rules."
          intro="Programmes come with their own requirements for reporting, attendance and documentation. Tell us what yours are and we will tell you whether we can meet them."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Technical training", body: "Courses from our catalogue, delivered to a programme's cohort.", href: "/cloud-solutions/services/training" },
            { title: "Workshops", body: "Hands-on sessions for students or faculty on a chosen topic.", href: "/cloud-solutions/services/workshops" },
            { title: "Internships", body: "Supervised internship tracks for a programme's students.", href: "/cloud-solutions/services/internships" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} variant="scale">
              <Link href={c.href} className="group glass glass-hover flex h-full flex-col rounded-2xl p-7">
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-caption text-fg-muted">{c.body}</p>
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
        title="Have a programme to place?"
        intro="Send us the programme details or tender document, and we will tell you whether we can deliver it."
        primaryLabel="Discuss a programme"
        primaryIntent="proposal"
        enquiry={enquiry}
      />
    </>
  );
}
