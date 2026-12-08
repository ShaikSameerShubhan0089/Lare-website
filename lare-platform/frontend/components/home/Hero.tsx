"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { headlineStats, site } from "@/content/site";
import { StatCounter } from "@/components/ui/StatCounter";
import { shown } from "@/lib/verified";
import { RevealWords } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { HeroVisual } from "@/components/visual/HeroVisual";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Full-bleed dark hero over the flow field.
 *
 * The field needs a dark ground to read as light, so the hero opens on the dark
 * band and the page alternates from there. Content sits above it with its own
 * gradient scrim so type contrast never depends on where the ribbons happen to be.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const stats = shown(headlineStats);

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    // -mt-[72px] pulls the hero up under the sticky header, which otherwise
    // occupies layout space and leaves a pale strip above the dark band.
    <section className="surface-dark relative isolate -mt-[72px] min-h-[92vh] overflow-hidden">
      {/*
        The lattice places its horizon relative to the canvas height. On main the
        stat strip made the hero taller (measured: 459 / 424 / 315px at
        mobile / md / lg). With the strip withheld, the canvas keeps that height —
        overflowing the section, which clips it — so the wave band sits exactly
        where it did originally instead of riding up behind the headline.
      */}
      <HeroVisual
        className={
          stats.length > 0
            ? undefined
            : "bottom-auto h-[calc(100%+459px)] md:h-[calc(100%+424px)] lg:h-[calc(100%+315px)]"
        }
      />

      {/* Scrim: guarantees text contrast independently of the animation beneath. */}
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
          <m.div {...fade(0)}>
            <span className="badge-accent">
              <Sparkles className="h-3 w-3" strokeWidth={2} aria-hidden />
              Industry × Academia
            </span>
          </m.div>

          <h1 className="mt-8 text-display-1">
            {/* Opacities kept high enough to clear AA against navy-950 — the
                stepped hierarchy must not cost contrast. */}
            <RevealWords
              text="We prepare students."
              delay={0.1}
              className="block text-white/60"
            />
            <RevealWords
              text="We empower institutions."
              delay={0.25}
              className="block text-white/80"
            />
            <RevealWords
              text="We enable employers."
              delay={0.4}
              className="block text-gradient-gold"
            />
          </h1>

          <m.p
            {...fade(0.75)}
            className="mt-8 max-w-xl text-lead text-pretty text-white/75"
          >
            {site.name} runs training, workshops and internships that connect
            Indian classrooms to Indian industry, and helps employers hire.
          </m.p>

          <m.div {...fade(0.88)} className="mt-10 flex flex-wrap items-center gap-4">
            <LeadDialogTrigger
              intent="callback"
              enquiry={{ company: "cloud-solutions", service: "Industry Training" }}
              className="btn-primary"
              label={
                <>
                  Book a training call
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            <Link href="/cloud-solutions/services/training#courses" className="btn-secondary">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
              Explore courses
            </Link>
          </m.div>
        </div>

        {/* Stat strip — LARE Cloud Solutions figures, verified only */}
        {stats.length > 0 && (
          <m.div {...fade(1.05)} className="mt-16 md:mt-24">
            <div className="glass border-gradient grid grid-cols-2 gap-8 rounded-3xl p-8 md:p-10 lg:grid-cols-4">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} size="md" />
              ))}
            </div>
          </m.div>
        )}
      </div>
    </section>
  );
}
