/**
 * What is actually publishable in this build, after the verification gate.
 * Navigation, footer, sitemap, search, middleware and pages read these instead
 * of the raw lists, so a hidden item never leaks through a link, an index, a
 * count or a redirect.
 *
 * Every list here is unverified sample content today, so production shows none
 * of it and the routes below redirect (307) until items are confirmed.
 */
import { publishable, shown } from "@/lib/verified";
import { caseStudies, testimonials, posts, events, downloads, type LareEvent } from "./knowledge";
import { portfolio, milestones } from "./company";
import { jobs } from "./careers";
import { programs } from "./programs";

export const visibleStories = publishable(caseStudies);
export const visibleTestimonials = shown(testimonials);
export const visibleProjects = publishable(portfolio);
export const visiblePosts = shown(posts);
export const visibleEvents = shown(events);
export const visibleDownloads = shown(downloads);
/** Jobs follow the stories/projects rule: verified AND a confirmed company. */
export const visibleJobs = publishable(jobs);
export const visibleMilestones = shown(milestones);
/** Programme detail pages — unverified until checked against the MoUs. */
export const visiblePrograms = shown(programs);

export const storiesLive = visibleStories.length > 0;
export const projectsLive = visibleProjects.length > 0;
export const postsLive = visiblePosts.length > 0;
export const eventsLive = visibleEvents.length > 0;
export const downloadsLive = visibleDownloads.length > 0;
export const jobsLive = visibleJobs.length > 0;
export const milestonesLive = visibleMilestones.length > 0;
/** No photographs yet — the gallery page is a shot list (placeholder). */
export const galleryLive = false;
/** The /knowledge hub exists only while one of its libraries has content. */
export const knowledgeLive = postsLive || downloadsLive || storiesLive;

export const getVisibleStory = (slug: string) => visibleStories.find((c) => c.slug === slug);
export const getVisiblePost = (slug: string) => visiblePosts.find((p) => p.slug === slug);
export const getVisibleEvent = (slug: string) => visibleEvents.find((e) => e.slug === slug);
export const getVisibleJob = (slug: string) => visibleJobs.find((j) => j.slug === slug);

/**
 * An event is past once its last day has ended (IST). Past events stay listed,
 * marked past, with registration closed; the backend refuses them as well.
 */
export function isPastEvent(e: Pick<LareEvent, "date" | "endDate">, now = new Date()) {
  const last = new Date(`${e.endDate ?? e.date}T23:59:59+05:30`);
  return now > last;
}

/**
 * Pages that exist only while they have publishable content, and where each
 * one sends visitors meanwhile (temporary 307 — see middleware.ts).
 *   match "exact"    — the path itself only
 *   match "children" — anything below it, not the path itself
 *   match "tree"     — the path and everything below it
 */
type Gate = { path: string; match: "exact" | "children" | "tree"; live: boolean; fallback: string };

export const gates: Gate[] = [
  { path: "/success-stories", match: "tree", live: storiesLive, fallback: "/" },
  { path: "/knowledge/case-studies", match: "tree", live: storiesLive, fallback: "/" },
  { path: "/knowledge/blog", match: "tree", live: postsLive, fallback: "/" },
  { path: "/knowledge/downloads", match: "tree", live: downloadsLive, fallback: "/" },
  { path: "/knowledge", match: "exact", live: knowledgeLive, fallback: "/" },
  { path: "/technologies/portfolio", match: "tree", live: projectsLive, fallback: "/technologies" },
  { path: "/cloud-solutions/events", match: "tree", live: eventsLive, fallback: "/cloud-solutions" },
  { path: "/careers", match: "children", live: jobsLive, fallback: "/careers" },
  { path: "/about/milestones", match: "tree", live: milestonesLive, fallback: "/about" },
  // Gallery is a photo shot-list placeholder until real photographs exist.
  { path: "/about/gallery", match: "tree", live: galleryLive, fallback: "/about" },
  // Each programme page on its own: the hub stays live and is where they fall back to.
  ...programs.map((p) => ({
    path: p.href,
    match: "tree" as const,
    live: visiblePrograms.some((v) => v.slug === p.slug),
    fallback: "/cloud-solutions/programs",
  })),
];

function matches(g: Gate, path: string) {
  const below = path.startsWith(`${g.path}/`);
  if (g.match === "exact") return path === g.path;
  if (g.match === "children") return below;
  return path === g.path || below;
}

/** The fallback for a withdrawn path, or null when the path is live. */
export function withdrawnTo(href: string): string | null {
  const path = href.split(/[?#]/)[0];
  for (const g of gates) if (matches(g, path)) return g.live ? null : g.fallback;
  return null;
}

/** False for a link that would land on a withdrawn page. Use on every link list. */
export const isRouteLive = (href: string) => withdrawnTo(href) === null;

/** A document request button shows only if that document is publishable. */
export const downloadAvailable = (id: string) => visibleDownloads.some((d) => d.id === id);
