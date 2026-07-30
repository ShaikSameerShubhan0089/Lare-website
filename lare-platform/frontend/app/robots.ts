import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Account areas hold nothing crawlable and shouldn't dilute the index.
        disallow: ["/auth/", "/search"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
