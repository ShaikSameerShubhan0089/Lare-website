import Link from "next/link";
import { shown } from "@/lib/verified";
import { ArrowRight, Check } from "lucide-react";
import { products } from "@/content/products";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { StatCounter } from "@/components/ui/StatCounter";

/** The biggest visual moment on the page — dark, glowing, glass. */
export function PlatformsShowcase() {
  return (
    <Section tone="dark" backdrop="aurora">
      <SectionHeader
        index={3}
        label="Platforms"
        title={
          <>
            Two platforms,{" "}
            <span className="text-gradient-gold">both in production.</span>
          </>
        }
        intro="We built these because the alternatives could not model an Indian academic calendar or survive a campus network. They run our own delivery before they run anyone else's."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {products.map((product, i) => (
          <Reveal key={product.slug} delay={i * 0.14} variant="scale">
            <TiltCard className="group h-full" intensity={5}>
              <article className="glass border-gradient relative flex h-full flex-col overflow-hidden rounded-3xl p-8 md:p-10">
                {/* Corner glow */}
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full
                             opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(circle, rgb(245 182 13 / 0.35), transparent 70%)",
                  }}
                  aria-hidden
                />

                <div className="relative mb-6 flex flex-wrap items-center gap-3">
                  <span className="badge-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                    {product.status}
                  </span>
                  <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                    {product.category}
                  </span>
                </div>

                <h3 className="relative text-display-3 font-bold">{product.name}</h3>
                <p className="relative mt-3 text-lead text-gold-300">{product.tagline}</p>
                <p className="relative mt-6 text-body text-fg-muted">{product.intro}</p>

                <ul className="relative mt-8 grid gap-2.5 border-t border-white/10 pt-7 sm:grid-cols-2">
                  {product.features.filter((f) => !f.hold).slice(0, 6).map((f) => (
                    <li key={f.name} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      <span className="text-sm text-fg-muted">{f.name}</span>
                    </li>
                  ))}
                </ul>

                {shown(product.stats).length > 0 && (
                  <div className="relative mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-7">
                    {shown(product.stats).slice(0, 2).map((s) => (
                      <StatCounter key={s.label} {...s} note={undefined} size="sm" />
                    ))}
                  </div>
                )}

                <div className="relative mt-8">
                  <Link href={product.href} className="btn-primary w-full sm:w-auto">
                    Explore {product.name}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <Link href="/products/roadmap" className="link-arrow">
          What we&apos;re building next
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      </Reveal>
    </Section>
  );
}
