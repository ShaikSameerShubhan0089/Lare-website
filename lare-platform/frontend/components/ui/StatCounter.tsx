"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  note?: string;
};

/** Counts up once on first view. Never loops. */
export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  note,
  className,
  size = "md",
}: Stat & { className?: string; size?: "sm" | "md" | "lg" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setShown(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4); // lands softly rather than stopping dead
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduced]);

  const sizes = {
    sm: "text-[clamp(1.75rem,3vw,2.25rem)]",
    md: "text-[clamp(2.25rem,4.5vw,3.5rem)]",
    lg: "text-[clamp(2.75rem,6vw,4.5rem)]",
  };

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      <span
        className={cn(
          "nums-tabular font-display font-bold leading-none tracking-tight text-fg",
          sizes[size],
        )}
      >
        {prefix}
        {shown.toLocaleString("en-IN")}
        <span className="text-accent">{suffix}</span>
      </span>

      <span className="mt-4 font-mono text-eyebrow uppercase text-fg-subtle">{label}</span>

      {note && <span className="mt-1.5 text-caption text-fg-subtle">{note}</span>}
    </div>
  );
}
