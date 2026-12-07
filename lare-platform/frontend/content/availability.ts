/**
 * What is actually publishable in this build, after the verification gate.
 * Navigation, sitemap, search and pages read these instead of the raw lists,
 * so a hidden item never leaks through a link, an index or a count.
 */
import { publishable, shown } from "@/lib/verified";
import { caseStudies, testimonials } from "./knowledge";
import { portfolio } from "./company";

export const visibleStories = publishable(caseStudies);
export const visibleTestimonials = shown(testimonials);
export const visibleProjects = publishable(portfolio);

export const storiesLive = visibleStories.length > 0;
export const projectsLive = visibleProjects.length > 0;

export const getVisibleStory = (slug: string) => visibleStories.find((c) => c.slug === slug);

/** Pages that exist only while they have publishable content. */
const gatedRoutes: [string, boolean][] = [
  ["/success-stories", storiesLive],
  ["/knowledge/case-studies", storiesLive],
  ["/technologies/portfolio", projectsLive],
];

/** False for a link that would land on a withdrawn page. Use on every link list. */
export function isRouteLive(href: string): boolean {
  const path = href.split(/[?#]/)[0];
  for (const [route, live] of gatedRoutes) {
    if (path === route || path.startsWith(`${route}/`)) return live;
  }
  return true;
}
