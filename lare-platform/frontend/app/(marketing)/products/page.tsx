import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { real } from "@/lib/placeholder";
import { shown } from "@/lib/verified";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { products, roadmap } from "@/content/products";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = metaFor("/products");

/** Comparison matrix. `true` = included, `false` = not applicable to that platform. */
const comparison: { capability: string; lms: boolean; drive: boolean }[] = [
  { capability: "Cohort & batch management", lms: true, drive: false },
  { capability: "Project-based learning tracks", lms: true, drive: false },
  { capability: "Continuous assessment", lms: true, drive: false },
  { capability: "Placement readiness scoring", lms: true, drive: false },
  { capability: "AI mentor (grounded)", lms: true, drive: false },
  // HIDDEN until confirmed (certificate claim): { capability: "Verifiable certificates", lms: true, drive: false },
  { capability: "Drive orchestration", lms: false, drive: true },
  { capability: "AI question generation", lms: false, drive: true },
  { capability: "Real code execution", lms: true, drive: true },
  { capability: "Remote proctoring", lms: false, drive: true },
  { capability: "Interview workflow", lms: false, drive: true },
  { capability: "Mock drives", lms: false, drive: true },
  { capability: "Offline resilience", lms: true, drive: true },
  { capability: "SSO (Google / Entra)", lms: true, drive: true },
  { capability: "REST API & webhooks", lms: true, drive: true },
  { capability: "Institution dashboard", lms: true, drive: true },
];

const integrations = [
  { name: "Google Workspace", kind: "SSO" },
  { name: "Microsoft Entra ID", kind: "SSO" },
  { name: "Institutional ERP", kind: "Student records" },
  { name: "Applicant tracking systems", kind: "Shortlist push" },
  { name: "REST API", kind: "Everything else" },
  { name: "Webhooks", kind: "Event streaming" },
];

const security = [
  { name: "Data residency in India", body: "All student and candidate data stored in Indian regions." },
  { name: "Encrypted in transit and at rest", body: "TLS 1.3 on the wire, AES-256 at rest." },
  { name: "Role-based access control", body: "Student, faculty, department, institution and admin scopes, separately auditable." },
  { name: "Audit logging", body: "Every administrative action recorded with actor, timestamp and prior value." },
  { name: "Contractual data exit", body: "Full export in open formats and deletion of our copy, written into the contract." },
  { name: "Retention windows", body: "Candidate and proctoring data retained for an agreed period, then deleted." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software we run before we sell."
        intro="Two platforms, both in production. They exist because the alternatives could not model an Indian academic calendar or survive a campus network."
        crumbs={[{ label: "Products" }]}
        actions={
          <>
            <LeadDialogTrigger
              intent="demo"
              className="btn-primary"
              label={
                <>
                  Book a demo
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </>
              }
            />
            <Link href="#compare" className="btn-secondary">
              Compare platforms
            </Link>
          </>
        }
      />

      {/* The two platforms */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader index={1} label="Platforms" title="In production today." />

          <div className="space-y-px bg-hairline">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={i * 0.08}>
                <article className="bg-surface p-8 md:p-12">
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="badge-accent">{product.status}</span>
                        <span className="font-mono text-eyebrow uppercase text-fg-muted">
                          {product.category}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-display-3">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-lead text-fg-muted">{product.tagline}</p>

                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href={product.href} className="btn-primary">
                          Explore {product.name}
                          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                        <LeadDialogTrigger
                          intent="demo"
                          context={product.name}
                          className="btn-secondary"
                          label="Book a demo"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="prose-editorial">{product.intro}</p>

                      <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {product.features.filter((f) => !f.hold).slice(0, 6).map((f) => (
                          <li key={f.name} className="flex items-start gap-3">
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                              strokeWidth={2}
                              aria-hidden
                            />
                            <span className="text-sm text-fg-muted">{f.name}</span>
                          </li>
                        ))}
                      </ul>

                      {shown(product.stats).length > 0 && (
                        <div className="mt-9 grid grid-cols-2 gap-8 border-t border-hairline pt-7 sm:grid-cols-4">
                          {shown(product.stats).map((s) => (
                            <StatCounter key={s.label} {...s} note={undefined} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="section border-t border-hairline scroll-mt-24">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Compare"
            title="Which platform does what."
            intro="They overlap deliberately at the edges — a student assessed in LMS and a candidate assessed in Drive should meet the same standard — but they answer different questions."
          />

          <div className="overflow-x-auto">
            <table className="table-editorial min-w-[560px]">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col" className="text-center">
                    LARE LMS
                  </th>
                  <th scope="col" className="text-center">
                    LARE Drive
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.capability}>
                    <td>{row.capability}</td>
                    <td className="text-center">
                      {row.lms ? (
                        <>
                          <Check
                            className="inline h-4 w-4 text-accent"
                            strokeWidth={2}
                            aria-hidden
                          />
                          <span className="sr-only">Included</span>
                        </>
                      ) : (
                        <>
                          <Minus
                            className="inline h-4 w-4 text-fg-subtle"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                          <span className="sr-only">Not included</span>
                        </>
                      )}
                    </td>
                    <td className="text-center">
                      {row.drive ? (
                        <>
                          <Check
                            className="inline h-4 w-4 text-accent"
                            strokeWidth={2}
                            aria-hidden
                          />
                          <span className="sr-only">Included</span>
                        </>
                      ) : (
                        <>
                          <Minus
                            className="inline h-4 w-4 text-fg-subtle"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                          <span className="sr-only">Not included</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="section border-t border-hairline scroll-mt-24">
        <div className="container-grid">
          <SectionHeader
            index={3}
            label="Integrations"
            title="Fits what you already run."
            intro="We assume you have an ERP, an ATS and an identity provider, and that replacing them is not on your roadmap."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((int) => (
              <div key={int.name} className="bg-surface p-6">
                <p className="font-mono text-eyebrow uppercase text-accent">
                  {int.kind}
                </p>
                <p className="mt-2 font-display text-lg">{int.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="surface-dark noise scroll-mt-24">
        <div className="container-grid py-20 md:py-section">
          <Reveal className="mb-12">
            <p className="section-index mb-6">04 — Security & compliance</p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-7">
                What we commit to in writing.
              </h2>
              <p className="text-lead text-fg-muted md:col-span-5 md:pt-2">
                We hold student and candidate data, some of it about minors and much
                of it consequential. These are contract terms, not marketing claims.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-px bg-canvas/15 sm:grid-cols-2 lg:grid-cols-3">
            {security.map((s) => (
              <div key={s.name} className="bg-surface p-7">
                <h3 className="font-display text-lg">{s.name}</h3>
                <p className="mt-2.5 text-caption text-fg-muted">{s.body}</p>
              </div>
            ))}
          </div>

          <Reveal className="mt-10">
            <p className="max-w-measure text-caption text-fg-muted">
              We are not currently SOC 2 or ISO 27001 certified and do not claim to
              be. If your procurement requires it, tell us early — we will say
              honestly whether we can meet the timeline.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Roadmap preview */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={5}
            label="Roadmap"
            title="What's next."
            intro="Dates are deliberately vague. We would rather ship late than announce a date we cannot hold."
            aside={
              <Link href="/products/roadmap" className="link-arrow mt-6">
                Full roadmap
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((item) => (
              <article key={item.name} className="bg-surface p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge">{item.status}</span>
                  <span className="font-mono text-eyebrow uppercase text-fg-muted">
                    {real(item.eta)}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg">{item.name}</h3>
                <p className="mt-1 font-mono text-eyebrow uppercase text-accent">
                  {item.category}
                </p>
                <p className="mt-3 text-caption text-fg-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks links={related["/products"]} />
      <CTABand />
    </>
  );
}
