"use client";

import { usePathname } from "next/navigation";
import { JsonLd, breadcrumbData } from "./JsonLd";

/**
 * WebPage + BreadcrumbList for the page hero's visible trail. A client
 * component only so it can read the current path; it is still rendered into
 * the server HTML, so crawlers see it without running JavaScript.
 */
export function BreadcrumbJsonLd({ crumbs }: { crumbs: { label: string; href?: string }[] }) {
  const path = usePathname() || "/";
  return <JsonLd data={breadcrumbData(crumbs, path)} />;
}
