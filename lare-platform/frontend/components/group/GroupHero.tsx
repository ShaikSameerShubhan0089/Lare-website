import Link from "next/link";
import { ArrowRight, Code2, GraduationCap } from "lucide-react";
import { parent } from "@/content/site";
import { RevealWords } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { HeroVisual } from "@/components/visual/HeroVisual";


/**
 * Parent homepage hero — built on the original "We prepare students" hero
 * (components/home/Hero.tsx): the same full-bleed `surface-dark` navy band,
 * the same scrim gradient, the same headline steps (white/60 → white/80 → gold
 * gradient), the same white/75 paragraph and the same gold / navy buttons. It
 * stays dark in both themes, exactly like the original.
 *
 * What differs is the content and the animation: the parent's headline, and the
 * circuit lattice (software theme) instead of the wave lattice. The
 * "How an engagement runs" card now lives in its own section below
 * (EngagementSection) so nothing covers the animation.
 */
export function GroupHero() {

  return (
    // -mt-[72px] pulls the hero under the sticky header (as on the original).
    <section className="surface-dark relative isolate -mt-[72px] min-h-[92vh] overflow-hidden">
      <HeroVisual variant="circuit" />

      {/* Same scrim as the original hero: text contrast never depends on the animation. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(6,13,31,0.94) 0%, rgba(6,13,31,0.78) 38%, rgba(6,13,31,0.30) 66%, rgba(6,13,31,0.12) 100%)",
        }}
        aria-hidden
      />

      <div className="container-grid relative flex min-h-[92vh] flex-col justify-center pb-20 pt-28 md:pb-28">
        <div className="max-w-3xl">
          <div className="hero-in" style={{ animationDelay: "0s" }}>
            <span className="badge-accent">
              <Code2 className="h-3 w-3" strokeWidth={2} aria-hidden />
              {parent.name}
            </span>
          </div>

          <h1 className="mt-8 text-display-1">
            <RevealWords text="Software," delay={0.1} className="block text-white/60" />
            <RevealWords text="engineered to be" delay={0.25} className="block text-balance text-white/80" />
            <RevealWords text="run by your team." delay={0.4} className="block" wordClassName="text-gradient-gold" />
          </h1>

          <p className="hero-in mt-8 max-w-xl text-lead text-pretty text-white/75" style={{ animationDelay: "0.75s" }}>
            Software development, applied AI, cloud, automation and data work for MSMEs,
            enterprises and public-sector programmes — scoped honestly and delivered by the
            team that scoped it.
          </p>

          <div className="hero-in mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.88s" }}>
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
          </div>
        </div>
      </div>
    </section>
  );
}
