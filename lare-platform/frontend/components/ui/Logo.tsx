import Image from "next/image";
import { cn } from "@/lib/utils";
import { parent } from "@/content/site";

/**
 * Brand mark.
 *
 * Generated from frontend/logos/ into public/ — see the asset notes in
 * TODO-CONTENT.md:
 *   lare-logo.png  828x908  full lockup (peacock + lotus + "LARE / CLOUD SOLUTIONS")
 *   lare-mark.png  352x522  mark only
 *
 * Two constraints shape this component:
 *
 * 1. The lockup is effectively PORTRAIT (aspect 0.91 — the wordmark sits under the
 *    mark). Scaled into a 72px header it is ~44px wide and "CLOUD SOLUTIONS"
 *    collapses to a few pixels, so the horizontal navbar uses the mark plus a
 *    typeset name. `variant="full"` is used where there is vertical room — the
 *    footer and the auth panel.
 *
 * 2. The artwork is navy with no light colourway, so on a dark surface it
 *    disappears. `onInk` sets it on a paper-coloured plate. Swap that for a proper
 *    reversed logo when one exists.
 */
export function Logo({
  className,
  variant = "lockup",
  onInk = false,
  priority = false,
  width = 128,
}: {
  className?: string;
  /** "lockup" = mark + typeset name (horizontal). "full" = the supplied lockup image. */
  variant?: "lockup" | "full" | "mark";
  /** Sitting on a dark surface — puts the artwork on a light plate so it stays legible. */
  onInk?: boolean;
  priority?: boolean;
  /**
   * Rendered width in px for `variant="full"`. The artwork is portrait at roughly
   * 0.91:1, so rendered height is about 1.1x this — keep it modest in tight columns.
   */
  width?: number;
}) {
  // In dark mode the page surface is ink, so the plate is needed there too.
  const plate = onInk
    ? "bg-surface rounded p-1.5"
    : "dark:bg-surface dark:rounded dark:p-1.5";

  if (variant === "full") {
    return (
      <span className={cn("inline-flex", className)}>
        <span className={cn("inline-flex", plate)}>
          <Image
            src="/lare-logo.png"
            alt="LARE Cloud Solutions"
            width={828}
            height={908}
            priority={priority}
            style={{ width }}
            className="h-auto object-contain"
          />
        </span>
      </span>
    );
  }

  if (variant === "mark") {
    return (
      <span className={cn("inline-flex", className)}>
        <span className={cn("inline-flex", plate)}>
          <Image
            src="/lare-mark.png"
            alt="LARE Cloud Solutions"
            width={352}
            height={522}
            priority={priority}
            sizes="28px"
            className="h-9 w-auto object-contain"
          />
        </span>
      </span>
    );
  }

  // Default: mark + typeset name. The header represents the group, so the
  // descriptor is the parent's ("Consulting and Technologies"), not the subsidiary's.
  // — the only treatment that stays legible at header
  // height. The type echoes the real logotype: a geometric sans with open tracking,
  // not the site's display serif, which would fight the brand.
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("inline-flex shrink-0", plate)}>
        <Image
          src="/lare-mark.png"
          alt=""
          width={352}
          height={522}
          priority={priority}
          sizes="28px"
          className="h-9 w-auto object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans text-lg font-semibold leading-none tracking-[0.16em]",
            onInk && "text-fg",
          )}
        >
          LARE
        </span>
        <span
          className={cn(
            "mt-1.5 whitespace-nowrap font-mono text-[0.5rem] uppercase leading-none tracking-[0.1em] text-fg-muted sm:text-[0.5625rem] sm:tracking-[0.14em]",
          )}
        >
          {parent.descriptor}
        </span>
      </span>
    </span>
  );
}
