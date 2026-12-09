"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { VerifiableStat } from "@/lib/verified";
import { UnverifiedBadge } from "./UnverifiedBadge";

export type Stat = VerifiableStat;

/** Counts up once on first view. Never loops. */
export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  note,
  verified,
  hold,
  className,
  size = "md",
}: Stat & { className?: string; size?: "sm" | "md" | "lg" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  /**
   * Starts at the FINAL value so the server-rendered HTML (crawlers, no-JS, slow
   * hydration) always carries the real number, never 0. After hydration, a counter
   * that is still off-screen is reset to 0 out of sight and counts up when it
   * scrolls in. One already on screen at load is left alone rather than flashing.
   */
  const [shown, setShown] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const visible = r.top < window.innerHeight && r.bottom > 0;
    if (!visible) {
      armed.current = true;
      setShown(0);
    }
  }, [reduced]);

  useEffect(() => {
    if (!inView) return;
    if (reduced || !armed.current) {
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

      <UnverifiedBadge item={{ verified, hold }} className="mt-2" />
    </div>
  );
}
