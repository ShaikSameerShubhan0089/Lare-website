"use client";

import { useMemo, useState } from "react";
import type { PortfolioItem } from "@/content/company";
import { companyName, type CompanyAssignment } from "@/content/group";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { Reveal } from "@/components/ui/Reveal";
import { EmptyState } from "@/components/ui/States";
import { cn } from "@/lib/utils";

const ALL = "All";

/**
 * Client island: only the filters need interactivity.
 *
 * Projects arrive as a prop, already gated on the server (production: verified
 * AND confirmed company), so unpublished projects never reach the browser bundle.
 * The company filter appears only when the visible projects span more than one
 * company, so it never offers an empty or meaningless choice.
 */
export function PortfolioGrid({ projects: portfolio }: { projects: PortfolioItem[] }) {
  const [category, setCategory] = useState(ALL);
  const [company, setCompany] = useState<CompanyAssignment | typeof ALL>(ALL);

  const categories = useMemo(() => count(portfolio.map((p) => p.category)), [portfolio]);
  const companiesPresent = useMemo(() => count(portfolio.map((p) => p.company)), [portfolio]);

  const shown = portfolio.filter(
    (p) => (category === ALL || p.category === category) && (company === ALL || p.company === company),
  );

  return (
    <>
      <div className="mb-10 space-y-4">
        <FilterGroup
          label="Discipline"
          options={categories}
          active={category}
          total={portfolio.length}
          onChange={setCategory}
          display={(c) => c}
        />
        {companiesPresent.length > 1 && (
          <FilterGroup
            label="Company"
            options={companiesPresent}
            active={company}
            total={portfolio.length}
            onChange={(c) => setCompany(c as CompanyAssignment | typeof ALL)}
            display={(c) => companyName(c as CompanyAssignment)}
          />
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <Reveal key={project.title} delay={Math.min(i, 8) * 0.04} variant="scale">
            <article className="glass flex h-full flex-col rounded-2xl p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-eyebrow uppercase text-accent">{project.category}</span>
                <span className="font-mono text-eyebrow uppercase text-fg-muted">{project.year}</span>
              </div>

              <h2 className="mt-4 font-display text-xl leading-snug">{project.title}</h2>
              <p className="mt-1.5 font-mono text-eyebrow uppercase text-fg-muted">{project.sector}</p>
              <p className="prose-editorial mt-4 flex-1 text-caption">{project.body}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <CompanyLabel company={project.company} />
                <UnverifiedBadge item={project} />
              </div>

              <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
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
          title="No projects match both filters"
          body="Clear one of the filters to see more."
        />
      )}
    </>
  );
}

function count(values: string[]) {
  const m = new Map<string, number>();
  for (const v of values) m.set(v, (m.get(v) ?? 0) + 1);
  return [...m.entries()];
}

function FilterGroup({
  label,
  options,
  active,
  total,
  onChange,
  display,
}: {
  label: string;
  options: [string, number][];
  active: string;
  total: number;
  onChange: (v: string) => void;
  display: (v: string) => string;
}) {
  return (
    <div role="group" aria-label={`Filter projects by ${label.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
      <span className="eyebrow mr-2 w-full sm:w-auto">{label}</span>
      {[[ALL, total] as [string, number], ...options].map(([value, n]) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          aria-pressed={active === value}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-eyebrow uppercase transition-colors",
            active === value
              ? "border-accent bg-accent/10 text-accent"
              : "border-hairline text-fg-muted hover:border-fg-subtle hover:text-fg",
          )}
        >
          {value === ALL ? ALL : display(value)}
          <span className="text-fg-subtle">{n}</span>
        </button>
      ))}
    </div>
  );
}
