import { confirmed, parent, site } from "@/content/site";
import { PARENT_ID, SUBSIDIARY_ID, WEBSITE_ID } from "@/components/seo/JsonLd";

export const GROUP_TITLE = "Lare Consulting and Technologies | Software & AI Engineering";
export const GROUP_DESCRIPTION =
  "Lare Consulting and Technologies builds custom software, applied AI, cloud, automation and data systems for MSMEs, enterprises and public-sector teams.";

/**
 * The site-wide structured-data graph, rendered once in the root layout: the
 * parent Organization, LARE Cloud Solutions as its subOrganization, and the
 * WebSite. Page-level nodes (WebPage, BreadcrumbList, Service, Course, Person)
 * point back to these by `@id`.
 *
 * Only confirmed facts. The parent's founding date, address and phone are
 * still placeholders and are left out until supplied. The Guntur address and
 * the email belong to the subsidiary only.
 */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": PARENT_ID,
      name: parent.name,
      legalName: parent.legalName,
      alternateName: parent.shortName,
      url: site.url,
      logo: `${site.url}/lct-mark.png`,
      description: GROUP_DESCRIPTION,
      // Added automatically once the [PLACEHOLDER] values in content/site.ts are filled in.
      ...(confirmed(parent.founded) ? { foundingDate: parent.founded } : {}),
      ...(confirmed(parent.phone) ? { telephone: parent.phone } : {}),
      ...(confirmed(parent.address) ? { address: parent.address } : {}),
      subOrganization: { "@id": SUBSIDIARY_ID },
    },
    {
      "@type": "Organization",
      "@id": SUBSIDIARY_ID,
      name: site.name,
      url: `${site.url}/cloud-solutions`,
      logo: `${site.url}/cloud-mark.png`,
      slogan: site.tagline,
      email: site.email,
      foundingDate: String(site.founded),
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.line1,
        addressLocality: "Guntur",
        addressRegion: "Andhra Pradesh",
        postalCode: "522007",
        addressCountry: site.address.country,
      },
      parentOrganization: { "@id": PARENT_ID },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: parent.name,
      alternateName: parent.shortName,
      inLanguage: "en-IN",
      publisher: { "@id": PARENT_ID },
    },
  ],
};
