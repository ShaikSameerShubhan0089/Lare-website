import { companies } from "@/content/group";
import { leadership, personSlug, type Person } from "@/content/company";
import { visibleStories } from "@/content/availability";
import type { StoryPhoto } from "@/content/knowledge";

/** A leader's own profile page. */
export const profilePath = (p: Pick<Person, "name">) => `/about/leadership/${personSlug(p)}`;

export const findPerson = (slug: string) => leadership.find((p) => personSlug(p) === slug);

/** Visible success stories the person led (from each story's `people` list). */
export const storiesLedBy = (p: Person) =>
  visibleStories.filter((s) => s.people?.includes(personSlug(p)));

/**
 * Every published story photograph whose alt text or caption names the person.
 * Only photos where the caption already says who is in them, so the profile
 * never claims someone appears in a photo they were not credited in.
 */
export function photosOf(p: Person): StoryPhoto[] {
  const seen = new Set<string>();
  return visibleStories
    .flatMap((s) => [s.cover, ...(s.gallery ?? [])])
    .filter((ph): ph is StoryPhoto => !!ph)
    .filter((ph) => `${ph.alt} ${ph.caption ?? ""}`.includes(p.name))
    .filter((ph) => (seen.has(ph.src) ? false : (seen.add(ph.src), true)));
}

/** "Lare Consulting and Technologies and LARE Cloud Solutions", parent first. */
export const companyNames = (p: Person) => p.companies.map((c) => companies[c].name).join(" and ");

/** Alt text for the person's headshot, as used everywhere it appears. */
export const headshotAlt = (p: Person) => `Mr. ${p.name}, ${p.role}, ${companyNames(p)}`;
