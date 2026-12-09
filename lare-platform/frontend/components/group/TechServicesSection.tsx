import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { technologies, techOfferings } from "@/content/technologies";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "./types";

/**
 * The seven offerings — the largest section on the page. Software Development
 * leads as a full-width feature; the other six follow in a 3-up grid.
 */
export function TechServicesSection({ index, tone }: HomeSectionProps) {
  const [lead, ...rest] = techOfferings;

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "grid"}>
      <SectionHeader
        index={index}
        label="Software & engineering"
        title="What we build."
        intro="Seven services. Most engagements combine two or three — we will tell you which combination fits, including when the answer is none of them."
        aside={
          <Link href="/technologies" className="link-arrow mt-6">
            All services and how we work
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <Reveal variant="scale">
        <Link
          href={lead.href}
          className="group glass glass-hover border-gradient relative grid gap-8 overflow-hidden rounded-3xl p-8 md:grid-cols-12 md:p-12"
        >
          <div className="md:col-span-7">
            <span className="font-mono text-eyebrow uppercase text-accent">01 — Lead service</span>
            <h3 className="mt-4 text-display-3 transition-colors group-hover:text-accent">
              {lead.name}
            </h3>
            <p className="mt-3 text-lead text-fg-muted">{lead.summary}</p>
          </div>
          <div className="flex flex-col justify-between gap-6 md:col-span-5">
            <p className="text-body text-fg-muted">{lead.detail}</p>
            <span className="link-arrow">
              Explore {lead.name.toLowerCase()}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </div>
        </Link>
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((o, i) => (
          <Reveal key={o.slug} delay={Math.min(i, 6) * 0.06} variant="scale">
            <Link
              href={o.href}
              className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-fg-subtle transition-all duration-300 ease-premium
                             group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                {o.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-fg">{o.summary}</p>
              <p className="mt-3 flex-1 text-caption text-fg-muted">{o.detail}</p>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-hairline pt-8">
        <span className="eyebrow mr-2">Who we work with</span>
        {technologies.audiences.map((a) => (
          <span key={a} className="badge">
            {a}
          </span>
        ))}
      </div>
    </Section>
  );
}
