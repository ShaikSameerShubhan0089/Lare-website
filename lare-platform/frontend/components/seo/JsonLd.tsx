import { site } from "@/content/site";
import type { CompanyKey } from "@/content/group";

/**
 * Structured data. Every helper here uses only facts visible on the page it is
 * rendered on — no figures, ratings, prices or addresses that the page itself
 * does not show.
 *
 * All nodes share stable `@id`s so the site-wide graph (lib/schema.ts) and the
 * page-level nodes below connect into one graph:
 *   Organization (parent) ── subOrganization ─▶ Organization (LARE Cloud Solutions)
 *   WebSite ── publisher ─▶ parent
 *   WebPage ── isPartOf ─▶ WebSite, breadcrumb ─▶ BreadcrumbList
 *   Service / Course ── provider ─▶ the company that offers it
 *   Person ── worksFor ─▶ the company confirmed for them
 */
export const PARENT_ID = `${site.url}/#organization`;
export const SUBSIDIARY_ID = `${site.url}/cloud-solutions#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Absolute URL of a site path, as used for canonical URLs and `@id`s. */
export const pageUrl = (path: string) => (path === "/" ? `${site.url}/` : `${site.url}${path}`);

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Static, build-time data — no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * WebPage + BreadcrumbList for one page. The crumbs are the visible trail shown
 * in the page hero; the last crumb is the current page.
 */
export function breadcrumbData(crumbs: { label: string; href?: string }[], path: string) {
  const url = pageUrl(path);
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: items.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: i === items.length - 1 ? url : c.href ? pageUrl(c.href) : undefined,
        })),
      },
    ],
  };
}

export function serviceData({
  name,
  description,
  path,
  provider,
}: {
  name: string;
  description: string;
  path: string;
  provider: "parent" | "cloud-solutions";
}) {
  const url = pageUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    mainEntityOfPage: { "@id": url },
    provider: { "@id": provider === "parent" ? PARENT_ID : SUBSIDIARY_ID },
  };
}

export function courseListData(courses: { name: string; area: string }[], format: string, path: string) {
  const url = pageUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#courses`,
    url,
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: c.name,
        description: `${c.name} (${c.area}). Standard format: ${format}.`,
        provider: { "@id": SUBSIDIARY_ID },
      },
    })),
  };
}

/**
 * A person shown on the leadership page. Only the visible name and title, and
 * the company the person's role is confirmed for — nothing else.
 */
export function personData({
  id,
  name,
  jobTitle,
  companies,
  image,
  committee,
  sameAs,
}: {
  id: string;
  name: string;
  jobTitle: string;
  companies: CompanyKey[];
  image?: string;
  /** e.g. "Founding Committee", exactly as on the card. */
  committee?: string;
  sameAs?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    // The @id stays on the leadership page so every story that names the
    // person points at the same node; the url is their own profile page.
    "@id": `${pageUrl("/about/leadership")}#${id}`,
    url: pageUrl(`/about/leadership/${id}`),
    name,
    jobTitle,
    ...(committee ? { description: `${committee}, ${jobTitle}` } : {}),
    ...(sameAs?.length ? { sameAs } : {}),
    ...(image ? { image: `${site.url}${image}` } : {}),
    worksFor: companies.map((c) => ({ "@id": c === "parent" ? PARENT_ID : SUBSIDIARY_ID })),
  };
}
