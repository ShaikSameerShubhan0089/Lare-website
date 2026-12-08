import type { Metadata } from "next";
import { JsonLd, courseListData } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { cloudMeta } from "@/lib/metadata";
import { getService } from "@/content/services";
import { courses, courseFormatLabel } from "@/content/cloud-solutions";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";
import { CourseCatalogue } from "@/components/cloud/CourseCatalogue";

const service = getService("training");

export const metadata: Metadata = cloudMeta({
  title: service?.name,
  description: service?.intro,
  path: "/cloud-solutions/services/training",
});

export default function Page() {
  if (!service) notFound();
  return (
    <>
    <JsonLd data={courseListData(courses, courseFormatLabel, "/cloud-solutions/services/training")} />
    <ServicePageTemplate
      service={service}
      lead={{
        id: "courses",
        label: "Courses",
        title: `${courses.length} courses.`,
        intro: `Standard format: ${courseFormatLabel}. Filter by area, then request the course you want — we'll reply to plan it with you.`,
        content: <CourseCatalogue />,
      }}
    />
    </>
  );
}
