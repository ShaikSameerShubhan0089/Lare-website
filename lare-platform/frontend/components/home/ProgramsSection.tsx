import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visiblePrograms } from "@/content/availability";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "@/components/group/types";

/**
 * Programmes teaser. Names only verified programmes (none yet) and never implies
 * government endorsement; otherwise describes the work and links to the hub.
 */
export function ProgramsSection({ index, tone }: HomeSectionProps) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Government & institutional"
        title="Training inside public and institutional programmes."
        intro="For colleges and public bodies running skilling programmes with their own reporting and documentation rules."
        aside={
          <Link href="/cloud-solutions/programs" className="link-arrow mt-6">
            About programmes
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />
      {visiblePrograms.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-3">
          {visiblePrograms.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1} variant="scale">
              <Link href={p.href} className="group glass glass-hover flex h-full flex-col rounded-3xl p-8">
                <h3 className="text-display-4 font-semibold transition-colors group-hover:text-accent">{p.name}</h3>
                <p className="mt-5 flex-1 text-body text-fg-muted">{p.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
