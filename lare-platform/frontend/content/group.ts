import { parent, site } from "./site";

/** The two companies in the group. Used to label stories, projects and stats. */
export type CompanyKey = "parent" | "cloud-solutions";

export const companies: Record<CompanyKey, { name: string; href: string }> = {
  parent: { name: parent.name, href: "/technologies" },
  "cloud-solutions": { name: site.name, href: "/cloud-solutions" },
};
