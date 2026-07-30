import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SearchResults } from "@/components/shared/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across LARE services, products, programmes, articles and roles.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Search"
        title="Find it."
        intro="Covers services, products, programmes, articles, case studies, events and open roles. Press ⌘K anywhere on the site for the same thing in a dialog."
        crumbs={[{ label: "Search" }]}
      />

      <section className="section">
        <div className="container-grid">
          <Suspense
            fallback={
              <p className="font-mono text-eyebrow uppercase text-fg-muted">Loading…</p>
            }
          >
            <SearchResults />
          </Suspense>
        </div>
      </section>
    </>
  );
}
