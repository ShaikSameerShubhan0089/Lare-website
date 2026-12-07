import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProgram } from "@/content/programs";
import { ProgramPageTemplate } from "@/components/shared/ProgramPageTemplate";

const program = getProgram("skill-development");

export const metadata: Metadata = {
  title: program?.fullName,
  description: program?.summary,
  alternates: { canonical: "/cloud-solutions/programs/skill-development" },
};

export default function Page() {
  if (!program) notFound();
  return <ProgramPageTemplate program={program} />;
}
