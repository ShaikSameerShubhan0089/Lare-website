import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { advisoryCommittee, foundingCommittee } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { PersonCard } from "@/components/shared/PersonCard";

export const metadata: Metadata = pageMeta({
  title: "Leadership",
  description:
    "The founding committee and advisory committee of the LARE group.",
  path: "/about/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="About — Leadership"
        title="The people behind LARE."
        intro="A founding committee that runs the company day to day, and an advisory committee that keeps it honest."
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />

      {/* Founding committee */}
      <Section tone="light" backdrop="mesh">
        <SectionHeader
          index={1}
          label="Founding committee"
          title="Who runs the company."
          intro="Three founders across strategy, AI and technology, and engineering and operations. Everyone here still touches delivery."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foundingCommittee.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1} variant="scale">
              <PersonCard person={person} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Advisory committee */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader
          index={2}
          label="Advisory committee"
          title={
            <>
              Who we <span className="text-gradient-gold">answer to.</span>
            </>
          }
          intro="Both are co-founders of LARE. They sit on the advisory committee because the company is better for having people who will tell it when a call is wrong."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
          {advisoryCommittee.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.12} variant="scale">
              <PersonCard person={person} />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        title="Want to talk to one of them?"
        intro="Say which part of the company your question touches and we'll route it to the person accountable for it."
        primaryLabel="Request a meeting"
      />
    </>
  );
}
