"use client";

import { useMemo, useState } from "react";
import { visibleProjects as portfolio } from "@/content/availability";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { Reveal } from "@/components/ui/Reveal";
import { EmptyState } from "@/components/ui/States";
import { cn } from "@/lib/utils";

/** Client island: only the filter needs interactivity, so only this is client-side. */
export function PortfolioGrid() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(portfolio.map((p) => p.category)))],
    [],
  );
  const [active, setActive] = useState("All");

  const shown =
    active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={cn(
              "rounded border px-3 py-1.5 font-mono text-eyebrow uppercase transition-colors",
              active === cat
                ? "border-accent bg-accent/10 text-accent"
                : "border-hairline text-fg-muted hover:border-fg hover:text-fg",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <Reveal key={project.title} delay={Math.min(i, 8) * 0.04}>
            <article className="flex h-full flex-col bg-surface p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {project.category}
                </span>
                <span className="font-mono text-eyebrow uppercase text-fg-muted">
                  {project.year}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl leading-snug">
                {project.title}
              </h2>
              <p className="mt-1.5 font-mono text-eyebrow uppercase text-fg-muted">
                {project.sector}
              </p>
              <p className="prose-editorial mt-4 flex-1 text-caption">{project.body}</p>

              {/* Delivering company appears only once confirmed. */}
              <CompanyLabel company={project.deliveredBy} className="mt-4" />
              <UnverifiedBadge item={project} className="mt-4" />

              <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                {project.stack.map((s) => (
                  <li key={s} className="badge">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      {shown.length === 0 && (
        <EmptyState
          className="mt-6"
          title="No projects in this category yet"
          body="Try another discipline, or view all engagements."
          actions={
            <button type="button" onClick={() => setActive("All")} className="btn-secondary">
              Show all projects
            </button>
          }
        />
      )}
    </>
  );
}
