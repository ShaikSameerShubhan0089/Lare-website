import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ApplyForm } from "@/components/forms/ApplyForm";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to a role at LARE Cloud Solutions.",
  alternates: { canonical: "/careers/apply" },
  robots: { index: false, follow: true },
};

export default function ApplyPage() {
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
            <ApplyForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
