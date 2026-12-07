import type { Metadata } from "next";
import { site } from "@/content/site";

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
