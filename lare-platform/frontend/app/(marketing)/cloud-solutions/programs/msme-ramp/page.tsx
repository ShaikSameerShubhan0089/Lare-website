import type { Metadata } from "next";
import { visiblePrograms } from "@/content/availability";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("msme-ramp");

export const metadata: Metadata = cloudMeta({
  title: program?.fullName,
  // Search-result length (140–160 characters); the page itself shows the full summary.
  description:
    "Digital capability building for MSMEs under RAMP, the World Bank-supported programme: technology assessment, adoption support and workforce training.",
  path: "/cloud-solutions/programs/msme-ramp",
});

export default function Page() {
  if (!program || !visiblePrograms.some((v) => v.slug === program.slug)) notFound();
  return <ProgramPageTemplate program={program} />;
}
