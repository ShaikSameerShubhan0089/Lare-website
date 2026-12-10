import type { Metadata } from "next";
import { parent, site } from "@/content/site";
import { seo, type SeoEntry, type SeoPath } from "@/content/seo";

/**
 * Per-page metadata. Every indexable page gets its own title, description,
 * self-referencing canonical and social card, named for the company the page
 * belongs to. Next does not derive og:title from `title`, and child pages would
 * otherwise inherit the homepage's social title from the root layout.
 *
 * Title formats:
 *   parent and group pages   "Topic | Lare Consulting and Technologies"   (root layout template)
 *   /cloud-solutions/*       "Topic | LARE Cloud Solutions"               (cloud-solutions layout template)
 *   /products/*              "Product: what it does | LARE"               (absolute; names neither company)
 */

/** Social preview images, one per company plus the neutral product card. */
export const OG = {
  parent: {
    url: "/og-image-group.png",
    alt: `${parent.name} logo: the blue and gold LS mark beside "LARE Consulting and Technologies, Software Development & Engineering"`,
  },
  cloud: {
    url: "/og-image.png",
    alt: `${site.name} logo: the peacock mark above "LARE Cloud Solutions"`,
  },
  neutral: {
    url: "/og-image-lare.png",
    alt: "The word LARE above a short gold line",
  },
} as const;

function social({
  path,
  siteName,
  title,
  description,
  image,
}: {
  path: string;
  siteName: string;
  title: string;
  description?: string;
  image: { url: string; alt: string };
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName,
      title,
      description,
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/**
 * Metadata for every page under /cloud-solutions. The <title> suffix comes from
 * app/(marketing)/cloud-solutions/layout.tsx.
 */
export function cloudMeta({
  title,
  description,
  path,
  socialTitle,
  absolute = false,
}: {
  title?: string;
  description?: string;
  path: string;
  /** Overrides the "<title> | LARE Cloud Solutions" social title. */
  socialTitle?: string;
  /** Use `title` as the whole <title>, without the section suffix. */
  absolute?: boolean;
}): Metadata {
  return {
    title: absolute && title ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...social({
      path,
      siteName: site.name,
      title: socialTitle ?? (title ? (absolute ? title : `${title} | ${site.name}`) : site.name),
      description,
      image: OG.cloud,
    }),
  };
}

/**
 * Metadata for parent and group pages (everything outside /cloud-solutions and
 * /products). The <title> suffix comes from the root layout.
 */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
  absolute = false,
}: {
  title?: string;
  description?: string;
  path: string;
  /** Account, search and form-step pages: kept out of search results. */
  noindex?: boolean;
  /** Use `title` as the whole <title>, without the company suffix. */
  absolute?: boolean;
}): Metadata {
  return {
    title: absolute && title ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...social({
      path,
      siteName: parent.name,
      title: title ? (absolute ? title : `${title} | ${parent.name}`) : parent.name,
      description,
      image: OG.parent,
    }),
    // Pages may only opt OUT of indexing; test builds are noindex site-wide
    // via the root layout, X-Robots-Tag and robots.txt.
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Metadata for /products/*. The site does not state which group company owns
 * or provides each product, so these pages use the neutral "LARE" name and
 * card, and an absolute title that bypasses the parent's title template.
 */
export function productMeta({
  title,
  description,
  path,
}: {
  /** The full title, e.g. "LARE LMS: learning and assessment platform | LARE". */
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...social({ path, siteName: site.shortName, title, description, image: OG.neutral }),
  };
}

/**
 * Metadata for an indexable page from its entry in content/seo.ts, which holds
 * every page's title and description and the company it belongs to.
 */
export function metaFor(path: SeoPath): Metadata {
  const e: SeoEntry = seo[path];
  const args = { title: e.title, description: e.description, path, absolute: e.absolute };
  if (e.kind === "product") return productMeta(args);
  if (e.kind === "cloud") return cloudMeta(args);
  return pageMeta(args);
}
