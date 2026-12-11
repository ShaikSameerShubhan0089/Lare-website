import type { Metadata } from "next";
import { visiblePrograms } from "@/content/availability";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("citd-hyderabad");

export const metadata: Metadata = cloudMeta({
  title: program?.fullName,
  // Search-result length (140–160 characters); the page itself shows the full summary.
  description:
    "Technical skilling with CITD, a Government of India institute under the Ministry of MSME: applied software, cloud and data skills for engineering cohorts.",
  path: "/cloud-solutions/programs/citd-hyderabad",
});

export default function Page() {
  if (!program || !visiblePrograms.some((v) => v.slug === program.slug)) notFound();
  return <ProgramPageTemplate program={program} />;
}
