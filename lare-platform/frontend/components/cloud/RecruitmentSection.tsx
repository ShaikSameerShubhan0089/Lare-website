import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getService } from "@/content/services";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { HomeSectionProps } from "@/components/group/types";

/** Recruitment, after the learning services. Capability description only — no figures. */
export function RecruitmentSection({ index, tone }: HomeSectionProps) {
  const svc = getService("recruitment");
  if (!svc) return null;
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "grid"}>
      <SectionHeader
        index={index}
        label="Recruitment"
        title={svc.tagline}
        intro={svc.intro}
        aside={
          <Link href={svc.href} className="link-arrow mt-6">
            How recruitment works
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {svc.offerings.map((o) => (
          <li key={o.name} className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold">{o.name}</h3>
            <p className="mt-2 text-caption text-fg-muted">{o.summary}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
