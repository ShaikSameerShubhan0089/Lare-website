import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "./types";

/**
 * "How an engagement runs" — moved out of the hero so it no longer covers the
 * animation. Text unchanged; every term comes from the approved /technologies
 * copy.
 */
const SPEC: [string, string][] = [
  ["diagnostic", "Short and priced separately — you can stop after it"],
  ["team", "The people who scope the work build it"],
  ["pairing", "Your team works alongside ours throughout"],
  ["ownership", "Code ownership and licensing agreed in writing before work starts"],
  ["handover", "Documentation, runbooks and training"],
];

export function EngagementSection({ index, tone }: HomeSectionProps) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "grid"}>
      <SectionHeader
        index={index}
        label="How an engagement runs"
        title="Five terms."
        aside={
          <Link href="/technologies#approach" className="link-arrow mt-6">
            How we work
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />
      <Reveal variant="scale">
        <figure className="glass border-gradient overflow-hidden rounded-3xl shadow-lift">
          <figcaption className="flex items-center justify-between gap-4 border-b border-hairline px-6 py-4 md:px-8">
            <span className="font-mono text-eyebrow uppercase text-fg-muted">How an engagement runs</span>
            <span className="font-mono text-eyebrow uppercase text-fg-subtle">
              {String(SPEC.length).padStart(2, "0")} terms
            </span>
          </figcaption>
          <dl className="grid divide-y divide-hairline font-mono text-[0.8125rem] leading-relaxed md:grid-cols-5 md:divide-x md:divide-y-0">
            {SPEC.map(([key, value], i) => (
              <div key={key} className="grid grid-cols-[2rem_6.5rem_1fr] gap-3 px-6 py-5 md:block md:px-6 md:py-7">
                <span className="text-fg-subtle md:block" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="font-medium text-accent md:mt-3">{key}</dt>
                <dd className="font-sans text-sm text-fg-muted md:mt-2">{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </Reveal>
    </Section>
  );
}
