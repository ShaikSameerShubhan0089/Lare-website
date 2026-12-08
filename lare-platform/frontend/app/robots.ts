import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { IS_PRODUCTION_SITE } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Test, preview and staging builds must never be indexed.
  if (!IS_PRODUCTION_SITE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Only the API is blocked. Account and search pages are NOT blocked:
        // they carry a noindex meta tag, which crawlers can only see if they
        // are allowed to fetch the page.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
