import type { Metadata } from "next";
import { visiblePrograms } from "@/content/availability";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("skill-development");

export const metadata: Metadata = cloudMeta({
  title: program?.fullName,
  // Search-result length (140–160 characters); the page itself shows the full summary.
  description:
    "Large-cohort skilling under state skill missions and sector skill councils: programme design, multi-centre trainers, assessment and compliance reporting.",
  path: "/cloud-solutions/programs/skill-development",
});

export default function Page() {
  if (!program || !visiblePrograms.some((v) => v.slug === program.slug)) notFound();
  return <ProgramPageTemplate program={program} />;
}
