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

/**
 * Company decision, 2026-12-10: publish every item that is not on hold, as
 * confirmed, without the "Unverified" label. The `verified` fields still
 * record what has actually been checked. Set back to false to restore the
 * approval gate (the next build hides unconfirmed items again).
 * Items marked `hold` (placeholders, withheld names) stay hidden regardless.
 */
export const PUBLISH_ALL = true;

export const SHOW_UNVERIFIED =
  PUBLISH_ALL ||
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_SHOW_UNVERIFIED === "true";

export function isShown(item: Verifiable): boolean {
  if (item.hold) return false;
  return item.verified === true || SHOW_UNVERIFIED;
}

export function shown<T extends Verifiable>(items: readonly T[]): T[] {
  return items.filter(isShown);
}

/**
 * Stories and projects need two confirmations before production shows them:
 * verified = true AND a confirmed company (not "unconfirmed"). Development
 * shows them regardless, labelled.
 */
export function isPublishable(item: Verifiable & { company?: string }): boolean {
  if (item.hold) return false;
  if (SHOW_UNVERIFIED) return true;
  return item.verified === true && !!item.company && item.company !== "unconfirmed";
}

export function publishable<T extends Verifiable & { company?: string }>(items: readonly T[]): T[] {
  return items.filter(isPublishable);
}

/** Visible, but missing verification or a confirmed company — needs the label. */
export const needsCompanyLabel = (item: Verifiable & { company?: string }) =>
  !PUBLISH_ALL &&
  isPublishable(item) && (item.verified !== true || !item.company || item.company === "unconfirmed");

/** True when an item is visible but not confirmed — i.e. it needs the label. */
export const needsLabel = (item: Verifiable) =>
  !PUBLISH_ALL && isShown(item) && item.verified !== true;

/** A headline figure. Every stat on the site uses this shape. */
export type VerifiableStat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
} & Verifiable;
