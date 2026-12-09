import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courseAreas, courses, courseFormatLabel } from "@/content/cloud-solutions";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { HomeSectionProps } from "@/components/group/types";

/** The full course list at a glance, grouped by area. */
export function CourseStrip({ index, tone }: HomeSectionProps) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Courses"
        title={`${courses.length} courses, one format.`}
        intro={`Every course runs in the standard format: ${courseFormatLabel}.`}
        aside={
          <Link href="/cloud-solutions/services/training#courses" className="link-arrow mt-6">
            Browse and request courses
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {courseAreas.map((area) => (
          <div key={area} className="glass rounded-2xl p-6">
            <h3 className="font-mono text-eyebrow uppercase text-accent">{area}</h3>
            <ul className="mt-4 space-y-2">
              {courses
                .filter((c) => c.area === area)
                .map((c) => (
                  <li key={c.slug} className="text-sm text-fg">
                    {c.name}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
