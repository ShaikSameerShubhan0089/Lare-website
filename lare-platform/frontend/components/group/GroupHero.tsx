import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { parent } from "@/content/site";
import { GradientMesh } from "@/components/ui/Backdrops";
import { HeroVisual } from "@/components/visual/HeroVisual";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

/**
 * Parent homepage hero.
 *
 * Visual: the circuit lattice (components/visual/CircuitLattice.tsx) — the
 * Cloud Solutions lattice re-themed for software engineering.
 *
 * Deliberately not the Cloud Solutions hero: that one is a full-bleed dark band
 * over the moving lattice, stacked promise lines and a stat strip. This is a light
 * editorial split — headline left, an engineering "spec sheet" right — with no
 * figures at all. Same tokens, type and motion, so the two read as one family.
 *
 * Every line of the spec comes from the approved /technologies copy (approach and
 * FAQs); nothing here is a new claim.
 */
const SPEC: [string, string][] = [
  ["diagnostic", "Short and priced separately — you can stop after it"],
  ["team", "The people who scope the work build it"],
  ["pairing", "Your team works alongside ours throughout"],
  ["ownership", "Code ownership and licensing agreed in writing before work starts"],
  ["handover", "Documentation, runbooks and training"],
];

export function GroupHero() {
  return (
    <section className="surface-light relative isolate overflow-hidden border-b border-hairline">
      <GradientMesh />
      {/* Circuit lattice — loads after the text (idle time, client only), pauses
          off-screen, and falls back to a still grid for reduced motion or weak
          devices. Same loader and camera as the Cloud Solutions lattice. */}
      <HeroVisual variant="circuit" className="-z-10" />
      {/* Readability scrim in the page's own canvas colour: solid behind the
          headline, clearing toward the right where the lattice shows. */}
      {/* Desktop: text column fully covered, lattice clears in from ~55%. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgb(var(--canvas)) 0%, rgb(var(--canvas)) 46%, rgb(var(--canvas) / 0.55) 58%, rgb(var(--canvas) / 0) 72%)",
        }}
        aria-hidden
      />
      {/* Phones/tablets: text sits above the lattice, so fade top-to-bottom. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgb(var(--canvas)) 0%, rgb(var(--canvas)) 48%, rgb(var(--canvas) / 0.6) 62%, rgb(var(--canvas) / 0.15) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/4 bg-gradient-to-b from-canvas to-canvas/0"
        aria-hidden
      />

      <div className="container-grid relative grid items-center gap-14 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">{parent.name}</p>
          </Reveal>

          <h1 className="mt-7 text-display-1 text-balance">
            <RevealWords text="Software, engineered" delay={0.05} className="block" />
            <RevealWords
              text="to be run by your team."
              delay={0.2}
              className="block text-gradient-navy"
            />
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lead text-pretty text-fg-muted">
              Software development, applied AI, cloud, automation and data work for
              MSMEs, enterprises and public-sector programmes — scoped honestly and
              delivered by the team that scoped it.
            </p>
          </Reveal>

          <Reveal delay={0.4} className="mt-10 flex flex-wrap items-center gap-4">
            <LeadDialogTrigger
              intent="proposal"
              enquiry={{ company: "parent" }}
              className="btn-primary"
              label={
                <>
                  Start a project
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            <Link href="/cloud-solutions" className="btn-secondary">
              <GraduationCap className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              Explore training &amp; internships
            </Link>
          </Reveal>
        </div>

        <Reveal variant="right" delay={0.25} className="lg:col-span-5">
          <figure className="glass border-gradient overflow-hidden rounded-3xl shadow-lift">
            <figcaption className="flex items-center justify-between gap-4 border-b border-hairline px-6 py-4">
              <span className="font-mono text-eyebrow uppercase text-fg-muted">
                How an engagement runs
              </span>
              <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                {String(SPEC.length).padStart(2, "0")} terms
              </span>
            </figcaption>
            <dl className="divide-y divide-hairline font-mono text-[0.8125rem] leading-relaxed">
              {SPEC.map(([key, value], i) => (
                <div key={key} className="grid grid-cols-[2rem_6.5rem_1fr] gap-3 px-6 py-4">
                  <span className="text-fg-subtle" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <dt className="font-medium text-accent">{key}</dt>
                  <dd className="font-sans text-sm text-fg-muted">{value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
