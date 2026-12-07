import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { researchAreas, publications } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Applied work on assessment integrity, grounded educational AI, readiness modelling, low-bandwidth delivery and skills-demand signalling.",
  alternates: { canonical: "/technologies/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title="Problems we're working on."
        intro="This is applied research, not an academic programme. Each area below is something we hit in delivery, could not solve with what existed, and are still working on."
        crumbs={[{ label: "Technologies", href: "/technologies" }, { label: "Research" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Active areas"
            title="Five open questions."
            intro="We publish what we learn where it is useful and admit where we are still guessing. None of these is solved."
          />

          <ol className="border-t border-hairline">
            {researchAreas.map((area, i) => (
              <Reveal key={area.name} as="li" delay={Math.min(i, 5) * 0.05}>
                <div className="grid grid-cols-1 gap-4 border-b border-hairline py-8 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl leading-tight md:col-span-4">
                    {area.name}
                  </h2>
                  <p className="prose-editorial md:col-span-7">{area.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">02 — How we work on this</p>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-6">
                Research that has to survive Tuesday.
              </h2>
              <div className="md:col-span-6">
                <p className="text-lead text-fg-muted">
                  Everything here is tested against live delivery within a term. If an
                  approach to readiness scoring cannot be defended to a head of
                  department who disagrees with its output, it is not finished.
                </p>
                <p className="mt-5 text-body text-fg-muted">
                  That constraint rules out a lot of interesting work. It also means
                  what remains is usable, and that we find out quickly when we are
                  wrong — which happens often enough to be worth designing for.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={3}
            label="Publications"
            title="Written output."
            intro="Nothing formally published yet. Our practitioner writing is on the blog, which is where the current thinking actually lives."
            aside={
              <Link href="/knowledge/blog" className="link-arrow mt-6">
                Read the blog
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          {/* TODO-CONTENT: populate `publications` in content/company.ts or remove. */}
          <div className="border border-hairline bg-surface p-10">
            <p className="prose-editorial">
              No peer-reviewed publications or formal white papers to date. We would
              rather show an empty section than pad it. When there is something worth
              citing it will appear here with a link to the original.
            </p>
            <p className="mt-4 font-mono text-eyebrow uppercase text-fg-muted">
              {publications.length} placeholder{publications.length === 1 ? "" : "s"} in
              the content registry
            </p>
          </div>
        </div>
      </section>

      <CTABand
        title="Working on the same problems?"
        intro="If you are researching assessment integrity, readiness prediction or educational AI, we have data and delivery access, and we are interested in collaborating."
        primaryLabel="Get in touch"
      />
    </>
  );
}
