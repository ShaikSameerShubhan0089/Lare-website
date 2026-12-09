import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { visibleMilestones as milestones, milestonesLive } from "@/content/availability";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Milestones",
  description:
    "LARE's timeline from a three-college training practice to a platform company.",
  path: "/about/milestones",
});

export default function MilestonesPage() {
  if (!milestonesLive) notFound();
  return (
    <>
      <PageHero
        eyebrow={`About — Milestones · ${site.name}`}
        title="Milestones."
        intro="Each of these changed what the company could do next. The platforms in particular exist because the previous stage ran into a wall."
        crumbs={[{ label: "About", href: "/about" }, { label: "Milestones" }]}
      />

      <section className="section">
        <div className="container-grid">
          {/* Every existing milestone belongs to LARE Cloud Solutions. Parent
              milestones get their own section once real ones are supplied. */}
          <p className="eyebrow mb-10">{site.name}</p>
          <ol className="relative border-l border-hairline pl-8 md:pl-12">
            {milestones.map((m, i) => (
              <Reveal key={m.year + m.title} as="li" delay={Math.min(i, 8) * 0.04}>
                <div className="relative pb-12 last:pb-0">
                  {/* Node on the spine */}
                  <span
                    className="absolute -left-[calc(2rem+4.5px)] top-2 h-2 w-2 rounded-full
                               bg-accent md:-left-[calc(3rem+4.5px)]"
                    aria-hidden
                  />
                  <p className="font-mono text-eyebrow uppercase text-accent">
                    {m.year} <span className="text-fg-subtle">· {site.name}</span>
                  </p>
                  <h2 className="mt-3 font-display text-2xl leading-tight">{m.title}</h2>
                  <p className="prose-editorial mt-3">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-4">
            <p className="border-l-2 border-accent pl-5 text-caption text-fg-muted">
              Dates are placeholders pending confirmation against company records.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
