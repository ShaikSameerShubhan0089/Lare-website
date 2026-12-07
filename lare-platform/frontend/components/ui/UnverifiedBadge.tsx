import { cn } from "@/lib/utils";
import { needsLabel, type Verifiable } from "@/lib/verified";

/**
 * Marks an item that is visible only because this is a development build.
 * Renders nothing for verified items, and nothing at all in production (where
 * unverified items are filtered out before they reach the page).
 */
export function UnverifiedBadge({ item, className }: { item: Verifiable; className?: string }) {
  if (!needsLabel(item)) return null;
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border border-dashed border-fg-subtle px-2 py-0.5",
        "font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fg-muted",
        className,
      )}
      title="Not yet verified — hidden in production"
    >
      Unverified
    </span>
  );
}
