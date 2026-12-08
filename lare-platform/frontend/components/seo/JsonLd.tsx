import { site } from "@/content/site";

/**
 * Structured data. Every helper here uses only facts visible on the page it is
 * rendered on — no figures, ratings, prices or addresses that the page itself
 * does not show.
 */
export const PARENT_ID = `${site.url}/#organization`;
export const SUBSIDIARY_ID = `${site.url}/cloud-solutions#organization`;

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Static, build-time data — no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumbData(crumbs: { label: string; href?: string }[]) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      // The current page (last crumb) has no link, which schema.org allows.
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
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
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": provider === "parent" ? PARENT_ID : SUBSIDIARY_ID },
  };
}

export function courseListData(courses: { name: string; area: string }[], format: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: `${site.url}${path}`,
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
