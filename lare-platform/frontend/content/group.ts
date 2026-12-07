import { parent, site } from "./site";

/** The two companies in the group. Used to label stories, projects and stats. */
export type CompanyKey = "parent" | "cloud-solutions";

/** A company attribution. "unconfirmed" until the company confirms it. */
export type CompanyAssignment = CompanyKey | "unconfirmed";

export const isConfirmedCompany = (c: CompanyAssignment | undefined): c is CompanyKey =>
  c === "parent" || c === "cloud-solutions";

/** Display name, including the development-only "unconfirmed" state. */
export const companyName = (c: CompanyAssignment) =>
  isConfirmedCompany(c) ? companies[c].name : "Company unconfirmed";

export const companies: Record<CompanyKey, { name: string; href: string }> = {
  parent: { name: parent.name, href: "/technologies" },
  "cloud-solutions": { name: site.name, href: "/cloud-solutions" },
};
