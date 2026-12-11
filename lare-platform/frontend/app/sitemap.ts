import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { techOfferings } from "@/content/technologies";
import { products } from "@/content/products";
import { leadership } from "@/content/company";
import { photosOf, profilePath } from "@/lib/people";
import {
  visibleStories,
  visiblePosts as posts,
  visibleEvents as events,
  visibleJobs as jobs,
  visiblePrograms as programs,
  isRouteLive,
} from "@/content/availability";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Image sitemap entries: the photographs and logos that appear on a page, so
 * image search can find them and tie them to that page.
 */
const IMAGES: Record<string, string[]> = {
  "/": [`${site.url}/lct-logo.png`, `${site.url}/cloud-logo.png`],
  "/cloud-solutions": [`${site.url}/cloud-logo.png`],
  "/about/leadership": leadership.flatMap((p) => (p.photo ? [`${site.url}${p.photo}`] : [])),
  // Each leader's profile: their headshot, then every photo that names them.
  ...Object.fromEntries(
    leadership
      .filter((p) => p.companies.length > 0)
      .map((p) => [
        profilePath(p),
        [...(p.photo ? [p.photo] : []), ...photosOf(p).map((ph) => ph.src)].map((src) => `${site.url}${src}`),
      ]),
  ),
  ...Object.fromEntries(
    visibleStories
      .filter((c) => c.cover || c.gallery?.length)
      .map((c) => [
        `/success-stories/${c.slug}`,
        [...new Set([c.cover, ...(c.gallery ?? [])].flatMap((p) => (p ? [`${site.url}${p.src}`] : [])))],
      ]),
  ),
};

/**
 * Only canonical, indexable pages that return 200. Every path goes through
 * `isRouteLive`, so a withdrawn route (which redirects) never appears, and
 * account, search and form-step pages (noindex) are never listed.
 *
 * `lastModified` is set only where the content carries a real date (articles,
 * job postings). A build timestamp on every URL would tell crawlers that every
 * page changed on every deploy, which is not true.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    priority: number,
    changeFrequency: Entry["changeFrequency"],
    lastModified?: string,
  ): Entry => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
    ...(IMAGES[path] ? { images: IMAGES[path] } : {}),
    changeFrequency,
    priority,
  });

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

  const all: Entry[] = [
    ...staticRoutes.map(([path, priority]) => entry(path, priority, "monthly")),
    ...services.map((s) => entry(s.href, 0.8, "monthly")),
    ...techOfferings.map((o) => entry(o.href, 0.8, "monthly")),
    ...products.map((p) => entry(p.href, 0.9, "monthly")),
    ...programs.map((p) => entry(p.href, 0.7, "monthly")),
    ...posts.map((p) => entry(`/knowledge/blog/${p.slug}`, 0.6, "yearly", p.date)),
    ...visibleStories.map((c) => entry(`/success-stories/${c.slug}`, 0.6, "yearly")),
    ...leadership.filter((p) => p.companies.length > 0).map((p) => entry(profilePath(p), 0.6, "monthly")),
    ...events.map((e) => entry(`/cloud-solutions/events/${e.slug}`, 0.5, "weekly")),
    ...jobs.map((j) => entry(`/careers/${j.slug}`, 0.6, "weekly", j.posted)),
  ];

  return all.filter((e) => isRouteLive(e.url.slice(site.url.length) || "/"));
}
