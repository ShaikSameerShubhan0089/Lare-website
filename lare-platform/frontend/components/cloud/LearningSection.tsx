import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getService } from "@/content/services";
import { courses, courseFormatLabel } from "@/content/cloud-solutions";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeSectionProps } from "@/components/group/types";

/** Leads the Cloud Solutions page: training, workshops and internships. */
export function LearningSection({ index, tone }: HomeSectionProps) {
  const cards = [
    { svc: getService("training"), meta: `${courses.length} courses · ${courseFormatLabel}` },
    { svc: getService("workshops"), meta: "For students and faculty" },
    { svc: getService("internships"), meta: "Supervised, with work to show" },
  ].filter((c): c is { svc: NonNullable<typeof c.svc>; meta: string } => !!c.svc);

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "grid"}>
      <SectionHeader
        index={index}
        label="Training, workshops & internships"
        title="Where students build real capability."
        intro="Courses in 13 areas, hands-on workshops for students and faculty, and supervised internships."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {cards.map(({ svc, meta }, i) => (
          <Reveal key={svc.slug} delay={i * 0.08} variant="scale">
            <Link
              href={svc.href}
              className="group glass glass-hover relative flex h-full flex-col overflow-hidden rounded-3xl p-8 md:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-fg-subtle transition-all duration-300 ease-premium group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 text-display-4 font-semibold transition-colors group-hover:text-accent">
                {svc.name}
              </h3>
              <p className="mt-2 text-lead text-fg-muted">{svc.tagline}</p>
              <p className="mt-auto pt-8 font-mono text-eyebrow uppercase text-fg-subtle">{meta}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
