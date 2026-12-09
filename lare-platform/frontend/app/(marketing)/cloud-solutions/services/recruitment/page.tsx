import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getService } from "@/content/services";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";

const service = getService("recruitment");

export const metadata: Metadata = metaFor("/cloud-solutions/services/recruitment");

export default function Page() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
