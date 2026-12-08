import type { Metadata } from "next";
import { cloudMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getService } from "@/content/services";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";

const service = getService("recruitment");

export const metadata: Metadata = cloudMeta({
  title: service?.name,
  description:
    service?.intro,
  path: "/cloud-solutions/services/recruitment",
});

export default function Page() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
