import Image from "next/image";
import { cn } from "@/lib/utils";
import { parent, site } from "@/content/site";

/**
 * Brand marks, one per company. Generated from frontend/logos/ into public/ by
 * tools/make_brand_assets.py:
 *
 *   Lare Consulting and Technologies   lct-mark.png   357x452  the "LS" mark
 *                                      lct-logo.png   956x861  mark + "LARE / CONSULTING & TECHNOLOGIES PVT. LTD."
 *   LARE Cloud Solutions               cloud-mark.png 352x522  the peacock mark
 *                                      cloud-logo.png 828x908  mark + "LARE / CLOUD SOLUTIONS"
 *
 * `company` picks the set. Use "parent" for the group and parent pages and
 * "cloud" only under /cloud-solutions.
 *
 * - "lockup" (default): mark + typeset name. The supplied full logos put the
 *   wordmark under the mark, which collapses to a few pixels at header height,
 *   so the horizontal header uses the mark with the name set in type.
 * - "full": the supplied full logo, where there is vertical room. The parent's
 *   full logo includes "PVT. LTD.", so it belongs only where the legal name may
 *   appear (the footer).
 * - "mark": the mark alone.
 *
 * The artwork has no reversed colourway, so on a dark surface `onInk` sets it on
 * a light plate to keep the navy legible.
 */
const ASSETS = {
  parent: {
    mark: { src: "/lct-mark.png", width: 357, height: 452 },
    full: { src: "/lct-logo.png", width: 956, height: 861 },
    name: parent.name,
    descriptor: parent.descriptor,
  },
  cloud: {
    mark: { src: "/cloud-mark.png", width: 352, height: 522 },
    full: { src: "/cloud-logo.png", width: 828, height: 908 },
    name: site.name,
    descriptor: "Cloud Solutions",
  },
} as const;

export function Logo({
  className,
  company = "parent",
  variant = "lockup",
  onInk = false,
  priority = false,
  width = 128,
}: {
  className?: string;
  company?: "parent" | "cloud";
  variant?: "lockup" | "full" | "mark";
  /** Sitting on a dark surface: puts the artwork on a light plate so it stays legible. */
  onInk?: boolean;
  priority?: boolean;
  /** Rendered width in px for `variant="full"`. */
  width?: number;
}) {
  const a = ASSETS[company];
  // The plate is a fixed light colour, not the surface token: inside a dark
  // section `bg-surface` resolves to navy, which would hide the navy artwork.
  // In dark mode the page surface is ink, so the plate is needed there too.
  const plate = onInk
    ? "rounded-md bg-[#FAF8F4] p-1 shadow-sm"
    : "dark:rounded-md dark:bg-[#FAF8F4] dark:p-1";

  if (variant === "full") {
    return (
      <span className={cn("inline-flex", className)}>
        <span
          className={cn(
            "inline-flex",
            onInk ? "rounded-xl bg-[#FAF8F4] p-3 shadow-sm" : plate,
          )}
        >
          <Image
            src={a.full.src}
            alt={a.name}
            width={a.full.width}
            height={a.full.height}
            priority={priority}
            style={{ width }}
            className="h-auto object-contain"
          />
        </span>
      </span>
    );
  }

  const mark = (
    <span className={cn("inline-flex shrink-0", plate)}>
      <Image
        src={a.mark.src}
        alt={variant === "mark" ? a.name : ""}
        width={a.mark.width}
        height={a.mark.height}
        priority={priority}
        sizes="32px"
        className="h-9 w-auto object-contain"
      />
    </span>
  );

  if (variant === "mark") return <span className={cn("inline-flex", className)}>{mark}</span>;

  // The type echoes the real logotype: a geometric sans with open tracking.
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {mark}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans text-lg font-semibold leading-none tracking-[0.16em]",
            onInk && "text-fg",
          )}
        >
          LARE
        </span>
        <span className="mt-1.5 whitespace-nowrap font-mono text-[0.5rem] uppercase leading-none tracking-[0.1em] text-fg-muted sm:text-[0.5625rem] sm:tracking-[0.14em]">
          {a.descriptor}
        </span>
      </span>
    </span>
  );
}
