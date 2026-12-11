import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { leadership, personSlug, advisoryCommittee, financeCommittee, foundingCommittee } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { PersonCard } from "@/components/shared/PersonCard";
import { JsonLd, personData, pageUrl } from "@/components/seo/JsonLd";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visibleStories } from "@/content/availability";

/**
 * Person structured data, using exactly the name, title and companies shown on
 * each card (content/company.ts).
 */
/** Success stories each person led, from the stories' `people` lists. */
const ledStories = visibleStories.filter((s) => s.people?.length);
const storiesBy = (slug: string) => ledStories.filter((s) => s.people?.includes(slug));

const people = leadership
  .filter((p) => p.companies.length > 0)
  .map((p) => ({
    ...personData({
      id: personSlug(p),
      name: p.name,
      jobTitle: p.role,
      companies: p.companies,
      image: p.photo,
      committee: p.sub,
      sameAs: p.sameAs,
    }),
    ...(storiesBy(personSlug(p)).length
      ? { subjectOf: storiesBy(personSlug(p)).map((s) => ({ "@id": `${pageUrl(`/success-stories/${s.slug}`)}#article` })) }
      : {}),
  }));

export const metadata: Metadata = metaFor("/about/leadership");

export default function LeadershipPage() {
  return (
    <>
      {people.map((data) => (
        <JsonLd key={data["@id"]} data={data} />
      ))}
      <PageHero
        eyebrow="About — Leadership"
        title="The people behind LARE."
        intro="A founding committee that runs the company day to day, a finance committee that looks after its money, and an advisory committee that keeps it honest."
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />

      {/* Founding committee */}
      <Section tone="light" backdrop="mesh">
        <SectionHeader
          index={1}
          label="Founding committee"
          title="Who runs the company."
          intro="Three founders across company strategy; software engineering, AI and technology; and people, operations and business development. Everyone here still touches delivery."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foundingCommittee.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1} variant="scale">
              <PersonCard person={person} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Finance committee */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={2}
          label="Finance committee"
          title="Who looks after the money."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {financeCommittee.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1} variant="scale">
              <PersonCard person={person} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Advisory committee */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader
          index={3}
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

      {ledStories.length > 0 && (
        <Section tone="light" backdrop="mesh">
          <SectionHeader
            index={4}
            label="On campus"
            title="Programmes our directors led."
            intro="Workshops, training programmes and talks delivered in person by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development."
          />
          <ul className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {ledStories.map((s) => (
              <li key={s.slug} className="md:[&:last-child:nth-child(odd)]:col-span-2">
                <Link href={`/success-stories/${s.slug}`} className="group flex h-full flex-col bg-surface p-7 transition-colors hover:bg-canvas">
                  <span className="font-mono text-eyebrow uppercase text-fg-muted">
                    {s.client} · {s.year}
                  </span>
                  <span className="mt-3 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                    {s.title}
                  </span>
                  <span className="mt-2 text-caption text-fg-muted">
                    Led by{" "}
                    {s.people!
                      .map((slug) => leadership.find((p) => personSlug(p) === slug))
                      .filter((p) => !!p)
                      .map((p) => `Mr. ${p.name}, ${p.role}`)
                      .join("; ")}
                  </span>
                  <span className="link-arrow mt-4 inline-flex">
                    Read the story
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <RelatedLinks links={related["/about/leadership"]} />
      <CTABand
        title="Want to talk to one of them?"
        intro="Say which part of the company your question touches and we'll route it to the person accountable for it."
        primaryLabel="Request a meeting"
      />
    </>
  );
}
