import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { researchAreas, type ResearchArea } from "@/content/company";
import { sectionIndex } from "@/lib/utils";
import { isRouteLive, postsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Research & Innovation",
  description:
    "Applied work on assessment integrity, grounded educational AI, readiness modelling, low-bandwidth delivery and skills-demand signalling.",
  path: "/technologies/research",
});

export default function ResearchPage() {
  const done = researchAreas.filter((a) => a.status === "done");
  const interests = researchAreas.filter((a) => a.status === "interest");
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title="Problems we're working on."
        intro="This is applied research, not an academic programme. Each area below is something we hit in delivery, could not solve with what existed, and are still working on."
        crumbs={[{ label: "Technologies", href: "/technologies" }, { label: "Research" }]}
      />

      {/* Finished work — only areas confirmed as done, with a result. None yet. */}
      {done.length > 0 && (
        <section className="section">
          <div className="container-grid">
            <SectionHeader index={next()} label="Work done" title="Finished, with a result." />
            <AreaList areas={done} />
          </div>
        </section>
      )}

      <section className={done.length > 0 ? "section border-t border-hairline" : "section"}>
        <div className="container-grid">
          <SectionHeader
            index={next()}
            label="Areas of interest"
            title={`${countWord(interests.length)} open questions.`}
            intro={
              postsLive
                ? "These are questions we are working on, not results. Where we have written about one, the article is linked — it is thinking in progress, not a finding."
                : "These are questions we are working on, not results."
            }
          />
          <AreaList areas={interests} />
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">{sectionIndex(next())} — How we work on this</p>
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
            index={next()}
            label="Publications"
            title="Written output."
            intro={
              postsLive
                ? "Nothing formally published yet. Our practitioner writing is on the blog, which is where the current thinking actually lives."
                : "Nothing formally published yet."
            }
            aside={
              isRouteLive("/knowledge/blog") ? (
                <Link href="/knowledge/blog" className="link-arrow mt-6">
                  Read the blog
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              ) : undefined
            }
          />

          {/* TODO-CONTENT: populate `publications` in content/company.ts or remove. */}
          <div className="border border-hairline bg-surface p-10">
            <p className="prose-editorial">
              No peer-reviewed publications or formal white papers to date. We would
              rather show an empty section than pad it. When there is something worth
              citing it will appear here with a link to the original.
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

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const countWord = (n: number) => WORDS[n] ?? String(n);

function AreaList({ areas }: { areas: ResearchArea[] }) {
  return (
    <ol className="border-t border-hairline">
      {areas.map((area, i) => (
        <Reveal key={area.name} as="li" delay={Math.min(i, 5) * 0.05}>
          <div className="grid grid-cols-1 gap-4 border-b border-hairline py-8 md:grid-cols-12 md:gap-8">
            <span className="font-mono text-eyebrow uppercase text-accent md:col-span-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl leading-tight md:col-span-4">{area.name}</h3>
            <div className="md:col-span-7">
              <p className="prose-editorial">{area.body}</p>
              {area.writeup && isRouteLive(area.writeup.href) && (
                <p className="mt-4 text-caption text-fg-muted">
                  Related writing:{" "}
                  <Link href={area.writeup.href} className="link-arrow inline-flex">
                    {area.writeup.title}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </p>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
