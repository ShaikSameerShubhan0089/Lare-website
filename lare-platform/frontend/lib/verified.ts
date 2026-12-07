/**
 * Verification gate for every stat, portfolio project and success story.
 *
 *   verified: true   — confirmed by the company. Shown everywhere.
 *   verified unset   — not yet confirmed. Shown only in development (`next dev`),
 *                      with an "Unverified" label. Hidden in production builds.
 *   hold: true       — never shown in any environment. Used for placeholder
 *                      figures and for items the company asked to withhold.
 *
 * Production hides by default. A staging preview can opt in to seeing
 * unverified items with NEXT_PUBLIC_SHOW_UNVERIFIED=true.
 *
 * Every list, detail page, search entry, sitemap entry and metadata string that
 * draws on these items must go through `shown()` / `isShown()`, and any section
 * whose list comes back empty must not render at all.
 */

export type Verifiable = {
  verified?: boolean;
  hold?: boolean;
};

export const SHOW_UNVERIFIED =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_SHOW_UNVERIFIED === "true";

export function isShown(item: Verifiable): boolean {
  if (item.hold) return false;
  return item.verified === true || SHOW_UNVERIFIED;
}

export function shown<T extends Verifiable>(items: readonly T[]): T[] {
  return items.filter(isShown);
}

/** True when an item is visible but not confirmed — i.e. it needs the label. */
export const needsLabel = (item: Verifiable) => isShown(item) && item.verified !== true;

/** A headline figure. Every stat on the site uses this shape. */
export type VerifiableStat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
} & Verifiable;
