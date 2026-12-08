/**
 * Enquiry routing. The lead form records which company and service an enquiry
 * is for by writing them into the existing `context` field (backend: Lead.context,
 * free text, max 255) — no backend or database change.
 *
 *   context = "company=<name>; service=<service>; page=<path>"
 */
import { techOfferings } from "./technologies";
import { companies, type CompanyKey } from "./group";

export const NOT_SURE = "Not sure yet";

export const serviceOptions: Record<CompanyKey, string[]> = {
  parent: [...techOfferings.map((o) => o.name), NOT_SURE],
  "cloud-solutions": [
    "Industry Training",
    "Workshops",
    "Internships",
    "Recruitment",
    "Government programmes",
    NOT_SURE,
  ],
};

export type Enquiry = {
  company: CompanyKey;
  /** Preselected in the form; must be one of serviceOptions[company]. */
  service?: string;
  /** Extra detail recorded with the enquiry, e.g. a course or workshop topic. */
  detail?: string;
};

export function enquiryContext(company: CompanyKey, service: string, path: string, detail?: string) {
  const parts = [
    `company=${companies[company].name}`,
    `service=${service}`,
    ...(detail ? [`detail=${detail}`] : []),
    `page=${path}`,
  ];
  return parts.join("; ").slice(0, 255);
}
