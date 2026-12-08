import type { Metadata } from "next";
import { parent, site } from "@/content/site";

/**
 * Metadata for every page under /cloud-solutions. Next does not derive og:title
 * from `title`, and child pages otherwise inherit the parent's social card from
 * the root layout — so each Cloud Solutions page sets its own, with the
 * LARE Cloud Solutions name and preview image.
 *
 * The <title> suffix comes from app/(marketing)/cloud-solutions/layout.tsx.
 */
export function cloudMeta({
  title,
  description,
  path,
  socialTitle,
}: {
  title?: string;
  description?: string;
  path: string;
  /** Overrides the "<title> | LARE Cloud Solutions" social title. */
  socialTitle?: string;
}): Metadata {
  const social = socialTitle ?? (title ? `${title} | ${site.name}` : site.name);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: social,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: ["/og-image.png"],
    },
  };
}

/**
 * Metadata for parent and group pages (everything outside /cloud-solutions and
 * the homepage). Each page gets its own title, description, canonical and
 * social card — never the homepage's social title, which Next would otherwise
 * inherit from the root layout.
 */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string;
  description?: string;
  path: string;
  /** Account, search and form-step pages: kept out of search results. */
  noindex?: boolean;
}): Metadata {
  const social = title ? `${title} | ${parent.name}` : parent.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: parent.name,
      title: social,
      description,
      images: [{ url: "/og-image-group.png", width: 1200, height: 630, alt: parent.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: ["/og-image-group.png"],
    },
    // Pages may only opt OUT of indexing; test builds are noindex site-wide
    // via the root layout, X-Robots-Tag and robots.txt.
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
