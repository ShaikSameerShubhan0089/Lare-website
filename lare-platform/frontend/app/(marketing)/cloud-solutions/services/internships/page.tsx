import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/content/services";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";

const service = getService("internships");

export const metadata: Metadata = {
  title: service?.name,
  description: service?.intro,
  alternates: { canonical: "/cloud-solutions/services/internships" },
};

export default function Page() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
