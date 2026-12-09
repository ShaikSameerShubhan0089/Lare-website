"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { courses, courseAreas, courseFormatLabel, type CourseArea } from "@/content/cloud-solutions";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { cn } from "@/lib/utils";

const ALL = "All courses";

/**
 * The 13 courses with an area filter. Each card shows only what has been
 * supplied — name, area and the standard format — and a request button that
 * records the course with the enquiry (context "detail=<course>").
 */
export function CourseCatalogue() {
  const [area, setArea] = useState<CourseArea | typeof ALL>(ALL);
  const visible = area === ALL ? courses : courses.filter((c) => c.area === area);
  const counts = (a: CourseArea) => courses.filter((c) => c.area === a).length;

  return (
    <div>
      <div role="group" aria-label="Filter courses by area" className="mb-8 flex flex-wrap gap-2">
        {[ALL, ...courseAreas].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setArea(a as CourseArea | typeof ALL)}
            aria-pressed={area === a}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-eyebrow uppercase transition-colors",
              area === a
                ? "border-accent bg-accent/10 text-accent"
                : "border-hairline text-fg-muted hover:border-fg-subtle hover:text-fg",
            )}
          >
            {a}
            <span className="text-fg-subtle">{a === ALL ? courses.length : counts(a as CourseArea)}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "course" : "courses"} shown
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <li key={c.slug} className="glass flex flex-col rounded-2xl p-6">
            <span className="font-mono text-eyebrow uppercase text-accent">{c.area}</span>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{c.name}</h3>
            <p className="mt-2 inline-flex items-center gap-1.5 text-caption text-fg-muted">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
              {courseFormatLabel}
            </p>
            <LeadDialogTrigger
              intent="callback"
              enquiry={{ company: "cloud-solutions", service: "Industry Training", detail: c.name }}
              className="link-arrow mt-5 w-fit"
              label={<>Request this course<span className="sr-only">: {c.name}</span></>}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
