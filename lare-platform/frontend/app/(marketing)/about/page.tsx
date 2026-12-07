import type { Metadata } from "next";
import { shown } from "@/lib/verified";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { story, vision, values, milestones } from "@/content/company";
import { headlineStats } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "About LARE",
  description:
    "Why LARE exists, how we work, and what we hold ourselves to. An industry-academia technology company built around making capability legible.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About LARE"
        title={story.standfirst}
        crumbs={[{ label: "About" }]}
        intro="We are a technology company that also trains people, and a training company that also builds software. That combination is deliberate."
        actions={
          <>
            <Link href="/about/leadership" className="btn-primary">
              Leadership
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link href="/careers" className="btn-secondary">
              Work with us
            </Link>
          </>
        }
      />

      {/* Story */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader index={1} label="Our story" title="How we got here." />
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 md:col-start-3">
                {story.body.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-lead text-pretty text-fg-muted"
                        : "mt-5 text-body text-pretty text-fg-muted"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="section-index mb-6">02 — Vision</p>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-snug text-balance">
                {vision.vision}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="section-index mb-6">03 — Mission</p>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-snug text-balance">
                {vision.mission}
              </p>
            </Reveal>
          </div>

          {shown(headlineStats).length > 0 && (
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-hairline pt-12 lg:grid-cols-4">
              {shown(headlineStats).map((s) => (
                <StatCounter key={s.label} {...s} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={4}
            label="Core values"
            title="What we hold ourselves to."
            intro="These are operational, not aspirational — each one shows up somewhere in how the product or the delivery actually works."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.name} delay={Math.min(i, 6) * 0.05}>
                <article className="h-full bg-surface p-7">
                  <span className="font-mono text-eyebrow uppercase text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl leading-snug">
                    {value.name}
                  </h3>
                  <p className="prose-editorial mt-3 text-caption">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey preview */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={5}
            label="Journey"
            title="Milestones."
            aside={
              <Link href="/about/milestones" className="link-arrow mt-6">
                Full timeline
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          <ol className="border-t border-hairline">
            {milestones.slice(-5).map((m, i) => (
              <Reveal key={m.year + m.title} as="li" delay={i * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-b border-hairline py-6 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-2">
                    {m.year}
                  </span>
                  <h3 className="text-base font-medium md:col-span-4">{m.title}</h3>
                  <p className="text-caption text-fg-muted md:col-span-6">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Elsewhere */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">06 — More about us</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/about/leadership", title: "Leadership", body: "Who runs what, and what they did before." },
              { href: "/about/milestones", title: "Milestones", body: "The full timeline since 2019." },
              { href: "/about/gallery", title: "Gallery", body: "Programmes, campuses and delivery in progress." },
              { href: "/about/media", title: "Media & press", body: "Coverage, boilerplate and the media kit." },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-surface p-6 transition-colors hover:bg-canvas"
              >
                <h3 className="font-display text-lg transition-colors group-hover:text-accent">
                  {link.title}
                </h3>
                <p className="mt-2 text-caption text-fg-muted">{link.body}</p>
                <span className="link-arrow mt-4 inline-flex">
                  View
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
