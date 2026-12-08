import type { Metadata } from "next";
import { visiblePrograms } from "@/content/availability";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("msme-ramp");

export const metadata: Metadata = cloudMeta({
  title: program?.fullName,
  description:
    program?.summary,
  path: "/cloud-solutions/programs/msme-ramp",
});

export default function Page() {
  if (!program || !visiblePrograms.some((v) => v.slug === program.slug)) notFound();
  return <ProgramPageTemplate program={program} />;
}
