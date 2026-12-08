"use client";

import { useRef, type ReactNode, Fragment } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

/**
 * Motion primitives.
 *
 * Two systems, used deliberately:
 *  - `SPRING` for anything a user directly causes (hover, tap, layout change).
 *    Physics feels responsive because it has no fixed duration.
 *  - `EASE` for entrances, where a predictable duration keeps a staggered group
 *    reading as one movement rather than a scatter.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export const SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;
export const SPRING_SOFT = { type: "spring", stiffness: 140, damping: 24, mass: 1.1 } as const;
export const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 34, mass: 0.6 } as const;

const VARIANTS: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, y: 24, scale: 0.965 }, show: { opacity: 1, y: 0, scale: 1 } },
  left: { hidden: { opacity: 0, x: -36 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 }, show: { opacity: 1, x: 0 } },
  blur: {
    hidden: { opacity: 0, y: 24, filter: "blur(12px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  rise: { hidden: { opacity: 0, y: 56, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1 } },
};

export function Reveal({
  children,
  delay = 0,
  duration = 0.75,
  variant = "up",
  className,
  as = "div",
  spring = false,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  variant?: keyof typeof VARIANTS;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
  /** Use spring physics instead of a fixed duration. */
  spring?: boolean;
}) {
  const reduced = useReducedMotion();
  const MotionTag = m[as];

  // Same markup on server and client whatever the motion preference: swapping
  // to a plain tag when `reduced` resolved caused hydration mismatches, and on
  // pages that hydrated cleanly it left content stuck at opacity 0 for people
  // who prefer reduced motion. Visibility under that preference is now
  // guaranteed by CSS ([data-reveal] in globals.css); `reduced` only zeroes
  // the duration.
  return (
    <MotionTag
      data-reveal=""
      className={className}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
      transition={
        reduced
          ? { duration: 0 }
          : spring
            ? { ...SPRING_SOFT, delay }
            : { duration, delay, ease: EASE }
      }
    >
      {children}
    </MotionTag>
  );
}

export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  cap = 8,
  variant = "up",
}: {
  children: ReactNode[];
  className?: string;
  stagger?: number;
  cap?: number;
  variant?: keyof typeof VARIANTS;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={Math.min(i, cap) * stagger} variant={variant}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/** Word-by-word rise for hero headlines. */
export function RevealWords({
  text,
  className,
  delay = 0,
  wordClassName,
}: {
  text: string;
  className?: string;
  delay?: number;
  wordClassName?: string;
}) {
  // CSS-driven (see .word-in in globals.css): the words paint with the first
  // frame instead of after hydration. Same markup on server and client, and
  // reduced motion simply disables the animation.
  // The space sits between the word boxes, not inside them: a trailing space
  // inside an inline-block is trimmed, which ran the words together.
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom">
            <span
              className={`word-in ${wordClassName ?? ""}`}
              style={{ animationDelay: `${delay + i * 0.05}s` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Scroll-linked parallax. Driven by a spring so it lags the scroll slightly
 * rather than tracking it rigidly, which is what makes parallax read as depth
 * instead of as jitter.
 */
export function Parallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels of travel across the full scroll range. Negative moves against scroll. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [distance, -distance]);

  // Same markup either way (a different tree caused hydration error #418);
  // reduced motion just drops the scroll-linked offset.
  return (
    <div ref={ref} className={className}>
      <m.div style={reduced ? undefined : { y }}>{children}</m.div>
    </div>
  );
}

/** Thin progress bar bound to page scroll. Used in the header. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className={
        className ??
        "absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-gold-400 to-accent"
      }
    />
  );
}
