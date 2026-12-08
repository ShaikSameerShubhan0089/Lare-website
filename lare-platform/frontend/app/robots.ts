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
        // Account areas, search results and the API hold nothing to index.
        disallow: ["/auth/", "/search", "/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
