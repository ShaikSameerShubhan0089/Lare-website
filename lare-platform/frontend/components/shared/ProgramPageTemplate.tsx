import Link from "next/link";
import { shown } from "@/lib/verified";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Program } from "@/content/programs";
import { programs } from "@/content/programs";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";

export function ProgramPageTemplate({ program }: { program: Program }) {
  const outcomes = shown(program.outcomes);
  const others = programs.filter((p) => p.slug !== program.slug);

  return (
    <>
      <PageHero
        eyebrow="Government & institutional programmes"
        title={program.fullName}
        intro={program.summary}
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Programmes", href: "/cloud-solutions/programs" }, { label: program.name }]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {[
              ["Partner", program.partner],
              ["Status", program.status],
              // "Period" hidden — "active since" dates are unconfirmed
              ["Location", program.location],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
                <dd className="text-right text-caption">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Context */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader index={1} label="Context" title="Why this programme exists." />
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 md:col-start-3">
                {program.context.map((p, i) => (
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

      {/* Scope */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader index={2} label="Scope" title="What we deliver." />

          <ol className="border-t border-hairline">
            {program.scope.map((item, i) => (
              <Reveal key={item.title} as="li" delay={Math.min(i, 5) * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-b border-hairline py-7 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg leading-snug md:col-span-4">
                    {item.title}
                  </h3>
                  <p className="prose-editorial md:col-span-7">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Delivery + compliance */}
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="section-index mb-6">03 — Delivery model</p>
              <h2 className="text-display-4">How it runs on the ground.</h2>
              <ul className="mt-8 border-t border-hairline">
                {program.delivery.map((d) => (
                  <li
                    key={d}
                    className="border-b border-hairline py-3.5 text-sm text-fg-muted"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="section-index mb-6">04 — Compliance</p>
              <h2 className="text-display-4">The reporting standard.</h2>
              <p className="mt-4 text-body text-fg-muted">
                Public programmes are audited. The documentation trail is part of
                the deliverable, not an afterthought.
              </p>
              <ul className="mt-8 space-y-3">
                {program.compliance.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    <span className="text-sm text-fg-muted">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Outcomes — verified figures only; the section disappears when none are */}
      {outcomes.length > 0 && (
        <section className="section">
          <div className="container-grid">
            <SectionHeader
              index={5}
              label="Outcomes"
              title="Where it stands."
              intro="Figures marked pending verification have not yet been confirmed against the programme's own records. We publish them as provisional rather than rounding up."
            />
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {outcomes.map((o) => (
                <Reveal key={o.label}>
                  <StatCounter {...o} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other programmes */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">{outcomes.length > 0 ? "06" : "05"} — Other programmes</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={other.href}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="badge-accent">{other.status}</span>
                <h3 className="mt-4 font-display text-xl transition-colors group-hover:text-accent">
                  {other.name}
                </h3>
                <p className="mt-1.5 text-caption text-fg-muted">{other.partner}</p>
                <p className="prose-editorial mt-4 text-caption">{other.summary}</p>
                <span className="link-arrow mt-5 inline-flex">
                  Read more
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Running a public skilling programme?"
        intro="We deliver against milestone contracts with audit-ready documentation. Send us the scope and we'll tell you plainly whether we can meet it."
        primaryLabel="Request a proposal"
      />
    </>
  );
}
