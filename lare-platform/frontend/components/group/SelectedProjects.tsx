import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visibleProjects, projectsLive } from "@/content/availability";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CompanyLabel } from "@/components/shared/CompanyLabel";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import type { HomeSectionProps } from "./types";

/**
 * Projects on the parent's homepage: never ones credited to the subsidiary.
 * In production only confirmed-parent projects pass the gate at all.
 */
export const homeProjects = visibleProjects
  .filter((p) => p.company !== "cloud-solutions")
  .slice(0, 3);

/**
 * Selected work. Gated: renders nothing when no project has passed verification,
 * and the page skips its number and band (see app/(marketing)/page.tsx).
 */
export function SelectedProjects({ index, tone }: HomeSectionProps) {
  if (homeProjects.length === 0) return null;

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Selected projects"
        title="Recent work."
        intro="Anonymised where client confidentiality applies. The stack is listed because it tells you more about the work than the description does."
        aside={
          projectsLive ? (
            <Link href="/technologies/portfolio" className="link-arrow mt-6">
              Full portfolio
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          ) : undefined
        }
      />

      <div className="grid gap-5 md:grid-cols-3">
        {homeProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} variant="scale">
            <article className="glass flex h-full flex-col rounded-2xl p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-eyebrow uppercase text-accent">{p.category}</span>
                <span className="font-mono text-eyebrow uppercase text-fg-subtle">{p.year}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1.5 font-mono text-eyebrow uppercase text-fg-muted">{p.sector}</p>
              <p className="mt-4 flex-1 text-caption text-fg-muted">{p.body}</p>
              <CompanyLabel company={p.company} className="mt-4" />
              <UnverifiedBadge item={p} className="mt-4" />
              <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                {p.stack.map((s) => (
                  <li key={s} className="badge">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
