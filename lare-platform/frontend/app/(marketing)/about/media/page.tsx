import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = {
  title: "Media & Press",
  description:
    "Press enquiries, approved boilerplate, brand assets and the LARE media kit.",
  alternates: { canonical: "/about/media" },
};

const boilerplate = {
  short:
    "LARE Cloud Solutions is an industry-academia technology company. It builds the platforms, runs the programmes and operates the hiring infrastructure that connect Indian classrooms to Indian industry.",
  long: `LARE Cloud Solutions is an industry-academia technology company headquartered in Hyderabad. Founded in ${site.founded}, it operates across four connected areas: industry training, structured internships, recruitment and assessment services, and technology consulting.

The company builds and runs two production platforms. LARE LMS is learning infrastructure for institutions, organised around placement readiness rather than course completion. LARE Drive is an assessment and hiring-drive engine used to operate campus, walk-in, mass and lateral hiring.

LARE delivers under central and state government mandate, including a technical skilling collaboration with the Central Institute of Tool Design (CITD) Hyderabad under the Ministry of MSME, and digital capability building for MSMEs under the World Bank-supported RAMP programme.`,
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
            <LeadDialogTrigger
              intent="brochure"
              context="media-kit"
              className="btn-secondary"
              label="Download media kit"
            />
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
    </>
  );
}
