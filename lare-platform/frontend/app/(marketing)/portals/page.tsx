import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { portals } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = metaFor("/portals");

export default function PortalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portals"
        title="Sign in."
        intro="Five entry points across two platforms. If you're not sure which is yours, your institution's placement cell or your LARE contact will know."
        crumbs={[{ label: "Portals" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Entry points"
            title="Where to go."
            intro="Portal URLs are placeholders until the platforms are behind their production domains."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {portals.map((portal, i) => (
              <Reveal key={portal.label} delay={Math.min(i, 5) * 0.05}>
                <a
                  href={portal.href}
                  className="group flex h-full flex-col bg-surface p-7 transition-colors hover:bg-canvas"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-eyebrow uppercase text-accent">
                      {portal.audience}
                    </span>
                    {portal.internal ? (
                      <Lock className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl transition-colors group-hover:text-accent">
                    {portal.label}
                  </h2>
                  <p className="mt-2 flex-1 text-caption text-fg-muted">{portal.desc}</p>

                  <p className="mt-6 border-t border-hairline pt-4 font-mono text-eyebrow uppercase text-fg-muted">
                    {portal.product}
                    {portal.internal && " · Staff only"}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="section-index mb-6">02 — Careers account</p>
              <h2 className="text-display-4">Applying for a job?</h2>
              <p className="prose-editorial mt-4">
                That&apos;s a separate account from the product portals — it exists so
                you can track applications and reuse your details. It gives you no
                access to LMS or Drive.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/auth/login" className="btn-primary">
                  Sign in
                </Link>
                <Link href="/auth/register" className="btn-secondary">
                  Create an account
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="section-index mb-6">03 — Access problems</p>
              <h2 className="text-display-4">Can&apos;t get in?</h2>
              <p className="prose-editorial mt-4">
                Students and faculty: your institution provisions accounts, so start
                with your placement cell or department. Employers: contact your LARE
                success manager. Anything urgent on a drive day escalates immediately.
              </p>
              <Link href="/contact" className="btn-secondary mt-7">
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks links={related["/portals"]} />
      <CTABand
        title="Not a customer yet?"
        intro="The portals are for existing institutions and employers. If you'd like to become one, start with a demo."
      />
    </>
  );
}
