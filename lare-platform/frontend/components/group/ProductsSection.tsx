import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "@/content/products";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "./types";

/**
 * The four products with their status. Intentionally says nothing about which
 * company built or owns them — that is unconfirmed — and shows no figures.
 */
const ORDER = ["lare-lms", "lare-drive", "vidya-verse", "sarkari-quest"];

export function ProductsSection({ index, tone }: HomeSectionProps) {
  const items = ORDER.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => !!p,
  );

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Products"
        title="Platforms, live and in the pipeline."
        aside={
          <Link href="/products" className="link-arrow mt-6">
            All products &amp; roadmap
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.07} variant="scale">
            <Link
              href={p.href}
              className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    p.status === "Live" ? "badge-accent" : "badge",
                    "whitespace-nowrap",
                  )}
                >
                  {p.status === "Live" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                  )}
                  {p.status}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-fg-subtle transition-all duration-300 ease-premium
                             group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold transition-colors group-hover:text-accent">
                {p.name}
              </h3>
              <p className="mt-1 font-mono text-eyebrow uppercase text-fg-subtle">{p.category}</p>
              <p className="mt-4 flex-1 text-caption text-fg-muted">{p.tagline}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
