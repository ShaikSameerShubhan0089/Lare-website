import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import { downloadAvailable } from "@/content/availability";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = metaFor("/about/media");

/**
 * Boilerplate. Ownership of the products is unconfirmed, the location is the
 * registered address (Guntur), and government relationships are not described
 * here until confirmed. Earlier wording kept in git history (commit cc77df4).
 */
const boilerplate = {
  short:
    "LARE Cloud Solutions is an industry-academia company and a subsidiary of Lare Consulting and Technologies. It runs training, workshops, internships and hiring support that connect Indian classrooms to Indian industry.",
  long: `LARE Cloud Solutions is an industry-academia company based in Guntur, Andhra Pradesh, and a subsidiary of Lare Consulting and Technologies. Founded in ${site.founded}, it works across industry training, workshops, structured internships, and recruitment and assessment services.

Software development and engineering services are delivered by its parent, Lare Consulting and Technologies.`,
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="About — Media & press"
        title="For journalists and analysts."
        intro="Approved boilerplate, brand assets and a named route for press enquiries. We answer media questions within two working days."
        crumbs={[{ label: "About", href: "/about" }, { label: "Media" }]}
        actions={
          <>
            <a href={`mailto:${site.email}?subject=Press%20enquiry`} className="btn-primary">
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Press enquiry
            </a>
            {downloadAvailable("media-kit") && (
              <LeadDialogTrigger
                intent="brochure"
                context="media-kit"
                className="btn-secondary"
                label="Download media kit"
              />
            )}
          </>
        }
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Boilerplate"
            title="Approved descriptions."
            intro="Use these verbatim. If you need something tailored to your angle, ask — we'd rather write it with you than be paraphrased inaccurately."
          />

          <div className="space-y-10">
            <Reveal>
              <div className="border border-hairline bg-surface p-8">
                <p className="eyebrow mb-4">Short — one paragraph</p>
                <p className="prose-editorial max-w-none">{boilerplate.short}</p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="border border-hairline bg-surface p-8">
                <p className="eyebrow mb-4">Long — three paragraphs</p>
                <div className="prose-editorial max-w-none">
                  {boilerplate.long.split("\n\n").map((p, i) => (
                    <p key={i} className={i > 0 ? "mt-5" : undefined}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Coverage"
            title="In the press."
            intro="Nothing to list yet. When there is, it will appear here with links to the original."
          />
          {/* TODO-CONTENT: populate with real coverage, or leave this honest empty state. */}
          <Reveal>
            <div className="border border-hairline bg-surface p-10 text-center">
              <p className="prose-editorial mx-auto">
                No press coverage to date. If you are writing about industry-academia
                skilling, campus hiring or public skilling programmes, we are happy to
                talk on the record.
              </p>
              <Link href="/contact" className="btn-secondary mt-6">
                Get in touch
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">03 — Brand usage</p>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-6">
                Using our name and mark.
              </h2>
              <div className="md:col-span-6">
                <ul className="space-y-4 border-t border-hairline pt-6 text-sm text-fg-muted">
                  <li>
                    Write the company name as <strong className="text-fg">LARE Cloud Solutions</strong> on
                    first mention and <strong className="text-fg">LARE</strong> thereafter.
                    Not &ldquo;Lare&rdquo;, not &ldquo;LARE-IT&rdquo;.
                  </li>
                  <li>
                    Product names are <strong className="text-fg">LARE LMS</strong> and{" "}
                    <strong className="text-fg">LARE Drive</strong> — both words capitalised.
                  </li>
                  <li>
                    Do not alter the mark&apos;s proportions, recolour it, or place it on a
                    background that reduces contrast below 3:1.
                  </li>
                  <li>
                    Do not imply endorsement or partnership without written agreement.
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <RelatedLinks links={related["/about/media"]} />
    </>
  );
}
