import { PUBLISH_ALL } from "@/lib/verified";
import { parent, site } from "./site";

/** The two companies in the group. Used to label stories, projects and stats. */
export type CompanyKey = "parent" | "cloud-solutions";

/** A company attribution. "unconfirmed" until the company confirms it. */
export type CompanyAssignment = CompanyKey | "unconfirmed";

export const isConfirmedCompany = (c: CompanyAssignment | undefined): c is CompanyKey =>
  c === "parent" || c === "cloud-solutions";

/**
 * Display name. Items without a confirmed company are shown under the group
 * name while everything is published (PUBLISH_ALL); otherwise the
 * development-only "Company unconfirmed" marker.
 */
export const companyName = (c: CompanyAssignment) =>
  isConfirmedCompany(c) ? companies[c].name : PUBLISH_ALL ? "LARE" : "Company unconfirmed";

export const companies: Record<CompanyKey, { name: string; href: string }> = {
  parent: { name: parent.name, href: "/technologies" },
  "cloud-solutions": { name: site.name, href: "/cloud-solutions" },
};
