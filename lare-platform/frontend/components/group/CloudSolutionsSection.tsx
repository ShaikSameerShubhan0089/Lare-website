import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { parent, site } from "@/content/site";
import { getService } from "@/content/services";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import type { HomeSectionProps } from "./types";

/**
 * The subsidiary, introduced from the parent's homepage. No figures: the
 * subsidiary's stats belong on its own pages, never on `/`.
 *
 * Workshops has no page until stage 4, so it renders as a plain card with no link.
 */
type Card = { name: string; line: string; href?: string };

const CARDS: Card[] = [
  {
    name: "Industry Training",
    line: getService("training")?.tagline ?? "",
    href: "/cloud-solutions/services/training",
  },
  {
    name: "Workshops",
    line: "Hands-on technical sessions for students and faculty — cloud, data and AI tools.",
  },
  {
    name: "Internships",
    line: getService("internships")?.tagline ?? "",
    href: "/cloud-solutions/services/internships",
  },
  {
    name: "Government programmes",
    line: "Public programmes, delivered to public standards.",
    href: "/cloud-solutions/programs",
  },
];

export function CloudSolutionsSection({ index, tone }: HomeSectionProps) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label={site.name}
        title={
          <>
            Industry <span className="text-gradient-gold">×</span> Academia.
          </>
        }
        intro={`${site.name} — a ${parent.name} company — prepares students, works with institutions and helps employers hire.`}
        aside={
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/cloud-solutions" className="link-arrow">
              Visit {site.name}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((c, i) => {
          const body = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c.href && (
                  <ArrowUpRight
                    className="h-4 w-4 text-fg-subtle transition-all duration-300 ease-premium
                               group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                )}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold transition-colors group-hover:text-accent">
                {c.name}
              </h3>
              <p className="mt-3 flex-1 text-caption text-fg-muted">{c.line}</p>
            </>
          );
          return (
            <Reveal key={c.name} delay={i * 0.07} variant="scale">
              {c.href ? (
                <Link href={c.href} className="group glass glass-hover flex h-full flex-col rounded-2xl p-7">
                  {body}
                </Link>
              ) : (
                <div className="glass flex h-full flex-col rounded-2xl p-7">{body}</div>
              )}
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10">
        <LeadDialogTrigger
          intent="callback"
          context={`${site.name} — homepage: training call`}
          className="btn-secondary"
          label="Book a training call"
        />
      </div>
    </Section>
  );
}
