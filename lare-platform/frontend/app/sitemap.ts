import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { techOfferings } from "@/content/technologies";
import { products } from "@/content/products";
import { programs } from "@/content/programs";
import { posts, events } from "@/content/knowledge";
import { visibleStories, isRouteLive } from "@/content/availability";
import { jobs } from "@/content/careers";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${site.url}${path}`;

  const staticRoutes: [string, number][] = [
    ["/", 1],
    ["/technologies", 0.9],
    ["/cloud-solutions", 0.9],
    ["/cloud-solutions/services", 0.9],
    ["/products", 0.9],
    ["/cloud-solutions/programs", 0.9],
    ["/about", 0.8],
    ["/contact", 0.8],
    ["/careers", 0.8],
    ["/success-stories", 0.7],
    ["/technologies/portfolio", 0.7],
    ["/partners", 0.6],
    ["/cloud-solutions/events", 0.7],
    ["/technologies/research", 0.6],
    ["/knowledge", 0.7],
    ["/knowledge/blog", 0.7],
    ["/knowledge/case-studies", 0.7],
    ["/knowledge/downloads", 0.6],
    ["/products/roadmap", 0.6],
    ["/about/leadership", 0.6],
    ["/about/milestones", 0.5],
    ["/about/gallery", 0.4],
    ["/about/media", 0.5],
    ["/portals", 0.6],
    ["/legal/privacy", 0.3],
    ["/legal/terms", 0.3],
  ];

  return [
    ...staticRoutes.filter(([path]) => isRouteLive(path)).map(([path, priority]) => ({
      url: url(path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...services.map((s) => ({
      url: url(s.href),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...techOfferings.map((o) => ({
      url: url(o.href),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: url(p.href),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...programs.map((p) => ({
      url: url(p.href),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: url(`/knowledge/blog/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...visibleStories.map((c) => ({
      url: url(`/success-stories/${c.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...events.map((e) => ({
      url: url(`/cloud-solutions/events/${e.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...jobs.map((j) => ({
      url: url(`/careers/${j.slug}`),
      lastModified: new Date(j.posted),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
