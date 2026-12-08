import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { real } from "@/lib/placeholder";
import { FileText, Lock } from "lucide-react";
import { notFound } from "next/navigation";
import { visibleDownloads as downloads, downloadsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Downloads",
  description:
    "Company profile, product brochures, campus programme catalogue, government capability statement and media kit.",
  path: "/knowledge/downloads",
});

export default function DownloadsPage() {
  if (!downloadsLive) notFound();
  return (
    <>
      <PageHero
        eyebrow="Knowledge — Downloads"
        title="Documents you can take away."
        intro="Gated items ask for an email so we know who to follow up with — and so we can tell you when the document changes materially. The media kit is ungated."
        crumbs={[{ label: "Knowledge", href: "/knowledge" }, { label: "Downloads" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Available"
            title={`${downloads.length} documents.`}
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {downloads.map((doc, i) => (
              <Reveal key={doc.id} delay={Math.min(i, 6) * 0.04}>
                <article className="flex h-full flex-col bg-surface p-7">
                  <div className="flex items-start justify-between gap-3">
                    <FileText className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
                    {doc.gated && (
                      <span className="inline-flex items-center gap-1 font-mono text-eyebrow uppercase text-fg-muted">
                        <Lock className="h-3 w-3" strokeWidth={1.5} aria-hidden />
                        Email required
                      </span>
                    )}
                  </div>

                  <h2 className="mt-5 font-display text-lg leading-snug">{doc.title}</h2>
                  <p className="mt-1 font-mono text-eyebrow uppercase text-fg-muted">
                    {[doc.kind, doc.format, real(doc.size)].filter(Boolean).join(" · ")}
                  </p>
                  <p className="prose-editorial mt-3 flex-1 text-caption">{doc.body}</p>

                  <LeadDialogTrigger
                    intent="brochure"
                    context={doc.id}
                    className="btn-secondary mt-6 w-full"
                    label={doc.gated ? "Request document" : "Download"}
                  />
                </article>
              </Reveal>
            ))}
          </div>

          {/*
            The files themselves don't exist yet — /api/downloads returns 404 until
            they're added. The form still captures the request so nothing is lost.
          */}
          <p className="mt-10 border-l-2 border-accent pl-5 text-caption text-fg-muted">
            Documents are being finalised. Requests submitted now are recorded and the
            file is sent as soon as it is published — you will not need to ask twice.
          </p>
        </div>
      </section>

      <CTABand
        title="Need something specific?"
        intro="If you need a tailored capability statement, a compliance annexure or a tender response document, ask — we prepare these regularly."
        primaryLabel="Request a document"
      />
    </>
  );
}
