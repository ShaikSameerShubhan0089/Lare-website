import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { parent, site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "./types";

/** Parent above, subsidiary below, one line each — drawn as a two-node tree. */
const NODES = [
  {
    role: "Parent company",
    name: parent.name,
    line: "Software development and engineering services.",
    href: "/technologies",
  },
  {
    role: `Subsidiary · A ${parent.name} company`,
    name: site.name,
    line: `${site.tagline} — training, workshops, internships and government programmes.`,
    href: "/cloud-solutions",
  },
];

export function GroupStructure({ index, tone }: HomeSectionProps) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "none"}>
      <SectionHeader index={index} label="Our group" title="Two companies, one group." />

      <ol className="mx-auto max-w-4xl">
        {NODES.map((n, i) => (
          <Reveal key={n.name} as="li" delay={i * 0.12} className={i === 1 ? "relative mt-6 pl-14 md:pl-24" : "relative"}>
            {/* Elbow connector from the parent's node down into the subsidiary card */}
            {i === 1 && (
              <span
                className="pointer-events-none absolute -top-6 left-10 h-[calc(50%+1.5rem)] w-4 rounded-bl-xl
                           border-b border-l border-accent/40 md:left-[3.25rem] md:w-11"
                aria-hidden
              />
            )}
            <Link
              href={n.href}
              className="group glass glass-hover relative flex items-center gap-5 rounded-2xl p-6 md:gap-7 md:p-8"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/40
                           bg-canvas font-mono text-eyebrow text-accent md:h-10 md:w-10"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-eyebrow uppercase text-fg-subtle">{n.role}</span>
                <span className="mt-1.5 block font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent md:text-2xl">
                  {n.name}
                </span>
                <span className="mt-1.5 block text-caption text-fg-muted md:text-body">{n.line}</span>
              </span>
              <ArrowUpRight
                className="hidden h-5 w-5 shrink-0 text-fg-subtle transition-all duration-300 ease-premium
                           group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
                strokeWidth={1.5}
                aria-hidden
              />
            </Link>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
