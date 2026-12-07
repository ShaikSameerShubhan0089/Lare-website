import type { Metadata } from "next";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("skill-development");

export const metadata: Metadata = cloudMeta({
  title: program?.fullName,
  description:
    program?.summary,
  path: "/cloud-solutions/programs/skill-development",
});

export default function Page() {
  if (!program) notFound();
  return <ProgramPageTemplate program={program} />;
}
