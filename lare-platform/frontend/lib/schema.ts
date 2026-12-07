import { confirmed, parent, site } from "@/content/site";

export const GROUP_TITLE = "Lare Consulting and Technologies | Software Development & Engineering";
export const GROUP_DESCRIPTION =
  "Lare Consulting and Technologies builds custom software, applied AI, cloud, automation and data systems for MSMEs, enterprises and public-sector programmes. Parent company of LARE Cloud Solutions.";

/**
 * Organization JSON-LD for the parent. Only confirmed facts: founding date,
 * address and phone are still placeholders and are left out, as is the email
 * (it belongs to the subsidiary). The subsidiary carries its own known details.
 */
export const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: parent.name,
  legalName: parent.legalName,
  alternateName: parent.shortName,
  url: site.url,
  logo: `${site.url}/lare-mark.png`,
  description: GROUP_DESCRIPTION,
  // Added automatically once the [PLACEHOLDER] values in content/site.ts are filled in.
  ...(confirmed(parent.founded) ? { foundingDate: parent.founded } : {}),
  ...(confirmed(parent.phone) ? { telephone: parent.phone } : {}),
  ...(confirmed(parent.address) ? { address: parent.address } : {}),
  subOrganization: {
    "@type": "Organization",
    "@id": `${site.url}/cloud-solutions#organization`,
    name: site.name,
    url: `${site.url}/cloud-solutions`,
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
    parentOrganization: { "@id": `${site.url}/#organization` },
  },
};

