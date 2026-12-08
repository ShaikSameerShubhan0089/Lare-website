import Link from "next/link";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { downloadAvailable } from "@/content/availability";
import { real } from "@/lib/placeholder";
import { shown } from "@/lib/verified";
import { ArrowRight, Check } from "lucide-react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/content/products";
import { products } from "@/content/products";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { StatCounter } from "@/components/ui/StatCounter";
import { FaqAccordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { cn } from "@/lib/utils";

/** Resolve a lucide icon by name, falling back to a neutral glyph. */
function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Square;
  return <Cmp className={className} strokeWidth={1.5} aria-hidden />;
}

export function ProductPageTemplate({ product }: { product: Product }) {
  // "The other half" cross-link: pick the next product in the list, wrapping —
  // with four products, always linking to the same one would be odd.
  const idx = products.findIndex((p) => p.slug === product.slug);
  const other = products[(idx + 1) % products.length];

  /**
   * Section numbers are allocated as sections render, not hardcoded. Pre-launch
   * products omit dashboards, journey and pricing, and fixed numbers would leave
   * visible gaps like "03 … 06".
   */
  let sectionNo = 0;
  const next = () => ++sectionNo;
  const stats = shown(product.stats);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <PageHero
        tone="dark"
        eyebrow={`Products — ${product.category}`}
        title={product.tagline}
        intro={product.intro}
        crumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="demo"
              className="btn-primary"
              context={product.name}
              label={
                <>
                  Book a demo
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            {/* Only when the brochure itself is publishable (none are yet) */}
            {downloadAvailable(`${product.slug}-brochure`) && (
              <LeadDialogTrigger
                intent="brochure"
                className="btn-secondary"
                context={`${product.slug}-brochure`}
                label="Download brochure"
              />
            )}
          </>
        }
        aside={
          stats.length > 0 ? (
            <div className="glass grid grid-cols-2 gap-6 rounded-2xl p-6">
              {stats.slice(0, 2).map((s) => (
                <StatCounter key={s.label} {...s} size="sm" />
              ))}
            </div>
          ) : undefined
        }
      />

      {/* Problem */}
      <Section tone="light">
        <SectionHeader index={next()} label="The problem" title={product.problem.title} />
        <Reveal>
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-9 md:col-start-2">
              {product.problem.body.map((p, i) => (
                <p
                  key={i}
                  className={cn(
                    "text-pretty text-fg-muted",
                    i === 0 ? "text-lead" : "mt-5 text-body",
                  )}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Solution */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={next()} label="The solution" title={product.solution.title} />
        <Reveal variant="scale">
          <div className="glass border-gradient rounded-3xl p-8 md:p-12">
            {product.solution.body.map((p, i) => (
              <p
                key={i}
                className={cn(
                  "text-pretty text-fg-muted",
                  i === 0 ? "text-lead" : "mt-5 text-body",
                )}
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Features */}
      <Section tone="light" backdrop="grid">
        <SectionHeader
          index={next()}
          label="Capabilities"
          title="What's in it."
          intro={`${product.features.filter((f) => !f.hold).length} capabilities, each of which exists because something specific went wrong without it.`}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.filter((f) => !f.hold).map((feature, i) => (
            <Reveal key={feature.name} delay={Math.min(i, 8) * 0.05} variant="scale">
              <article className="glass glass-hover h-full rounded-2xl p-7">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl
                             bg-accent/[0.08] text-accent ring-1 ring-accent/15"
                >
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">
                  {feature.name}
                </h3>
                <p className="mt-2.5 text-caption text-fg-muted">{feature.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Dashboards — absent on pre-launch products */}
      {product.dashboards && (
      <Section tone="dark" backdrop="aurora">
        <SectionHeader
          index={next()}
          label="Dashboards"
          title={
            <>
              Three audiences, <span className="text-gradient-gold">three views.</span>
            </>
          }
          intro="Each role sees the question it actually needs answered — not the same dashboard with rows hidden."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {product.dashboards.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.1} variant="scale">
              <TiltCard className="h-full" intensity={6}>
                <article className="glass border-gradient flex h-full flex-col rounded-3xl p-8">
                  <span className="font-mono text-eyebrow uppercase text-gold-300">
                    {d.audience}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{d.name}</h3>
                  <p className="mt-3 text-body text-fg-muted">{d.body}</p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {d.capabilities.map((c) => (
                      <li key={c} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                          strokeWidth={2.5}
                          aria-hidden
                        />
                        <span className="text-sm text-fg-muted">{c}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>
      )}

      {/* Journey — absent on pre-launch products */}
      {product.journey && (
      <Section tone="light">
        <SectionHeader
          index={next()}
          label="How it runs"
          title="End to end."
          intro="The same sequence every time, which is what makes the reporting a query rather than an archaeology project."
        />

        <ol className="grid gap-4">
          {product.journey.filter((s) => !s.hold).map((step, i) => (
            <Reveal key={step.step} as="li" delay={Math.min(i, 7) * 0.05} variant="left">
              <div className="glass glass-hover grid items-start gap-5 rounded-2xl p-6 md:grid-cols-12 md:p-7">
                <div className="flex items-center gap-4 md:col-span-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full
                               bg-accent/[0.08] font-mono text-sm font-semibold text-accent
                               ring-1 ring-accent/15"
                  >
                    {step.step}
                  </span>
                  <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                    {step.actor}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug md:col-span-3">
                  {step.title}
                </h3>
                <p className="text-caption text-fg-muted md:col-span-6">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>
      )}

      {/* Differentiators */}
      <Section tone="dark" backdrop="aurora">
        <SectionHeader index={next()} label="Why this one" title="What makes it different." />
        <div className="grid gap-6 md:grid-cols-2">
          {product.differentiators.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08} variant="scale">
              <div className="glass glass-hover h-full rounded-2xl p-8">
                <h3 className="font-display text-xl font-semibold leading-snug text-gold-300">
                  {d.title}
                </h3>
                <p className="mt-4 text-body text-fg-muted">{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Stats — only verified figures; the section disappears when none are */}
      {stats.length > 0 && (
        <Section tone="light" backdrop="mesh">
          <SectionHeader index={next()} label="In production" title="Where it stands." />
          <div className="glass border-gradient grid grid-cols-2 gap-8 rounded-3xl p-8 md:p-10 lg:grid-cols-4">
            {stats.map((s) => (
              <StatCounter key={s.label} {...s} />
            ))}
          </div>
        </Section>
      )}

      {/* Status callout — shown instead of pricing on pre-launch products */}
      {product.callout && (
        <Section tone="light" backdrop="mesh">
          <Reveal variant="scale">
            <div className="glass border-gradient mx-auto max-w-3xl rounded-3xl p-8 text-center md:p-12">
              <span className="badge-accent">{product.callout.label}</span>
              <h2 className="mt-6 text-display-3 font-bold">{product.callout.title}</h2>
              <p className="mx-auto mt-5 max-w-measure text-lead text-pretty text-fg-muted">
                {product.callout.body}
              </p>
              <LeadDialogTrigger
                intent="callback"
                context={product.name}
                className="btn-primary mt-9"
                label={
                  <>
                    Talk to us about {product.name}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </>
                }
              />
            </div>
          </Reveal>
        </Section>
      )}

      {/* Pricing — absent on pre-launch products */}
      {product.pricing && (
      <Section id="pricing" tone="light" className="scroll-mt-24">
        <SectionHeader
          index={next()}
          label="Pricing"
          title="What it costs."
          intro="Published figures are pending finalisation — request pricing and you'll get a real number against your actual cohort size, not a range."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {product.pricing.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} variant="scale">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-8",
                  tier.featured
                    ? "surface-dark noise border-gradient shadow-float"
                    : "glass glass-hover",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{tier.name}</h3>
                  {tier.featured && <span className="badge-accent">Most common</span>}
                </div>

                <p className="mt-2 text-caption text-fg-muted">{tier.summary}</p>

                {/* Unpriced tiers ("₹—") show no figure until a real price exists */}
                {real(tier.price) && (
                  <p className="mt-8">
                    <span className="font-display text-5xl font-bold leading-none">
                      {tier.price}
                    </span>
                    <span className="ml-2 font-mono text-eyebrow uppercase text-fg-subtle">
                      {tier.unit}
                    </span>
                  </p>
                )}

                <ul className="mt-8 flex-1 space-y-3 border-t border-hairline pt-7">
                  {tier.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      <span className="text-sm text-fg-muted">{inc}</span>
                    </li>
                  ))}
                </ul>

                <LeadDialogTrigger
                  intent="proposal"
                  context={`${product.name} — ${tier.name}`}
                  className="btn-primary mt-8 w-full"
                  label={tier.cta}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      )}

      {/* FAQs */}
      <Section tone="light" backdrop="grid">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-index mb-6">{pad(next())} — Questions</p>
            <h2 className="text-display-4 max-w-headline">The ones that decide it.</h2>
            <p className="prose-editorial mt-5 text-caption">
              Including the uncomfortable ones. If yours isn&apos;t here,{" "}
              <Link href="/contact">ask</Link>.
            </p>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={product.faqs.filter((f) => !f.hold)} />
          </div>
        </div>
      </Section>

      {/* Cross-link */}
      {other && (
        <Section tone="light">
          <p className="section-index mb-8">{pad(next())} — Also from LARE</p>
          <Reveal variant="scale">
            <Link
              href={other.href}
              className="group glass glass-hover grid gap-8 rounded-3xl p-8 md:grid-cols-12 md:p-12"
            >
              <div className="md:col-span-7">
                <span className="badge-accent">{other.status}</span>
                <h3 className="mt-5 text-display-3 font-bold transition-colors group-hover:text-accent">
                  {other.name}
                </h3>
                <p className="mt-3 text-lead text-fg-muted">{other.tagline}</p>
              </div>
              <div className="md:col-span-5">
                <p className="text-body text-fg-muted">{other.intro}</p>
                <span className="link-arrow mt-6">
                  Explore {other.name}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </div>
            </Link>
          </Reveal>
        </Section>
      )}

      {product.href in related && (
        <RelatedLinks links={related[product.href as keyof typeof related]} />
      )}

      <CTABand
        title={`See ${product.name} on your own data.`}
        intro="Thirty minutes in a working environment with your scenario loaded. If it's a bad fit we'll tell you in the call rather than three emails later."
      />
    </>
  );
}
