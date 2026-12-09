import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { visibleProjects as portfolio, projectsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABand } from "@/components/ui/CTABand";
import { PortfolioGrid } from "@/components/shared/PortfolioGrid";

export const metadata: Metadata = pageMeta({
  title: "Portfolio",
  description:
    "Projects delivered across education, government, manufacturing, healthcare and enterprise — AI, ERP, LMS, cloud, automation, web and mobile.",
  path: "/technologies/portfolio",
});

/** No publishable projects → no page, and every link to it is withdrawn. */
export default function PortfolioPage() {
  if (!projectsLive) notFound();
  // Derived from what is actually visible, so the copy never describes hidden work.
  const sectors = listFormat([...new Set(portfolio.map((p) => p.sector.toLowerCase()))]);
  const companiesShown = new Set(portfolio.map((p) => p.company)).size;

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Projects we've delivered."
        intro="Anonymised where client confidentiality applies. The stack is listed because it tells you more about the work than the description does."
        crumbs={[{ label: "Technologies", href: "/technologies" }, { label: "Portfolio" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Projects"
            title={portfolio.length === 1 ? "One engagement." : `${portfolio.length} engagements.`}
            intro={`Across ${sectors}. Filter by discipline${companiesShown > 1 ? " or company" : ""}.`}
          />

          <PortfolioGrid projects={portfolio} />

          <p className="mt-10 border-l-2 border-accent pl-5 text-caption text-fg-muted">
            Client names are withheld pending permission. Descriptions are accurate;
            identifying details have been removed.
          </p>
        </div>
      </section>

      <CTABand
        title="Have a project in mind?"
        intro="Every engagement starts with a fixed-scope, fixed-price diagnostic. A reasonable number of clients take that and implement internally, which is a legitimate outcome."
        primaryLabel="Request a proposal"
        primaryIntent="proposal"
        enquiry={{ company: "parent" }}
      />
    </>
  );
}

function listFormat(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
