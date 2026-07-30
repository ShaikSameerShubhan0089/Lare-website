import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal scroller. The children are rendered twice and the track
 * translates -50%, so the loop is seamless. Pure CSS — no JS, no rAF.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  speed = 42,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  /** Seconds for one full pass. */
  speed?: number;
}) {
  return (
    <div
      className={cn("group relative flex overflow-hidden", className)}
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div
        className="flex min-w-full shrink-0 animate-marquee items-center gap-12
                   group-hover:[animation-play-state:paused]"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
        {/* Duplicate for the seamless wrap — hidden from assistive tech */}
        <span className="contents" aria-hidden>
          {children}
        </span>
      </div>
    </div>
  );
}
