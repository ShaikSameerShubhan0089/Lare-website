import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { real } from "@/lib/placeholder";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { roadmap, products } from "@/content/products";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Product roadmap",
  description:
    "What LARE is building next — matching, credentialing, workforce analytics and remote lab infrastructure.",
  path: "/products/roadmap",
});

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Products — Roadmap"
        title="What we're building next."
        intro="Dates here are deliberately imprecise. We have watched enough vendors announce a quarter and miss it by a year, and we would rather under-promise than join them."
        crumbs={[{ label: "Products", href: "/products" }, { label: "Roadmap" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="In the pipeline"
            title="Four things, at two levels of confidence."
            intro="“In development” means work is underway and we expect to ship. “Exploring” means we think the problem is real and are not yet sure we are the ones to solve it."
          />

          <ol className="border-t border-hairline">
            {roadmap.map((item, i) => (
              <Reveal key={item.name} as="li" delay={Math.min(i, 4) * 0.05}>
                <div className="grid grid-cols-1 gap-4 border-b border-hairline py-8 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <h3 className="font-display text-2xl leading-tight">{item.name}</h3>
                    <p className="mt-1.5 font-mono text-eyebrow uppercase text-accent">
                      {item.category}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <span className="badge">{item.status}</span>
                    {real(item.eta) && (
                      <p className="mt-2 font-mono text-eyebrow uppercase text-fg-muted">
                        Target {item.eta}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-7">
                    <p className="prose-editorial">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">02 — How we decide</p>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-6">
                We build what our own delivery needs first.
              </h2>
              <div className="md:col-span-6">
                <p className="text-lead text-fg-muted">
                  Both shipping platforms started as internal tools. LARE LMS existed
                  because we could not report properly on our own training. LARE Drive
                  existed because our own campus drives kept failing on logistics.
                </p>
                <p className="mt-5 text-body text-fg-muted">
                  That is still the filter. If a proposed product would not change how
                  we deliver, we are probably the wrong company to build it — and a
                  roadmap assembled from feature requests rather than felt problems
                  tends to produce software nobody uses.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-grid">
          <p className="section-index mb-8">03 — Available now</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={p.href}
                className="group bg-surface p-8 transition-colors hover:bg-canvas"
              >
                <span className="badge-accent">{p.status}</span>
                <h3 className="mt-4 font-display text-display-4 transition-colors group-hover:text-accent">
                  {p.name}
                </h3>
                <p className="mt-2 text-lead text-fg-muted">{p.tagline}</p>
                <span className="link-arrow mt-6 inline-flex">
                  Explore {p.name}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Want to shape what we build?"
        intro="If one of these solves a problem you actually have, we want to hear about it in detail. Early conversations change what ships."
      />
    </>
  );
}
