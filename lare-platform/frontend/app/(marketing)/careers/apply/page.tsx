import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { jobsLive, visibleJobs } from "@/content/availability";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ApplyForm } from "@/components/forms/ApplyForm";

export const metadata: Metadata = pageMeta({
  title: "Apply",
  description:
    "Apply to a role in the LARE group.",
  path: "/careers/apply",
  noindex: true,
});

export default function ApplyPage() {
  // No publishable jobs → no application form (middleware redirects to /careers).
  if (!jobsLive) notFound();
  return (
    <>
      <PageHero
        eyebrow="Careers — Application"
        title="Tell us about yourself."
        intro="Four steps, roughly eight minutes. Everything is saved to your account, so applying to a second role later takes under a minute."
        crumbs={[{ label: "Careers", href: "/careers" }, { label: "Apply" }]}
      />

      <section className="section">
        <div className="container-grid">
          {/* useSearchParams needs a Suspense boundary during static generation */}
          <Suspense
            fallback={
              <p className="font-mono text-eyebrow uppercase text-fg-muted">Loading…</p>
            }
          >
            <ApplyForm
              jobs={visibleJobs.map(({ slug, title, department, location }) => ({ slug, title, department, location }))}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
