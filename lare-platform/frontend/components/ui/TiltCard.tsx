"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Pointer-tracking 3D tilt with a spotlight that follows the cursor.
 *
 * Both effects run on motion values, so pointer movement never re-renders the
 * subtree — only the compositor is touched. Springs (rather than fixed
 * transitions) are what make it feel like a physical surface: it carries a little
 * momentum on the way back to rest.
 *
 * Skipped entirely for reduced-motion and for non-mouse pointers.
 */
export function TiltCard({
  children,
  className,
  intensity = 7,
  spotlight = true,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  intensity?: number;
  spotlight?: boolean;
  /** Adds a directional sheen across the surface. */
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const config = { stiffness: 200, damping: 22, mass: 0.7 };
  const rotateX = useSpring(useTransform(my, [0, 1], [intensity, -intensity]), config);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-intensity, intensity]), config);

  // Lifts toward the viewer on hover — the tilt alone reads as flat rotation.
  const z = useSpring(active ? 26 : 0, { stiffness: 240, damping: 26 });

  const px = useTransform(mx, (v) => `${v * 100}%`);
  const py = useTransform(my, (v) => `${v * 100}%`);

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${px} ${py}, rgb(245 182 13 / 0.14), transparent 68%)`;
  const glareBg = useMotionTemplate`linear-gradient(${useTransform(
    mx,
    [0, 1],
    [150, 210],
  )}deg, transparent 30%, rgb(255 255 255 / 0.10) 50%, transparent 70%)`;

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  function handleLeave() {
    setActive(false);
    mx.set(0.5);
    my.set(0.5);
  }

  // Same markup either way (a different tree caused hydration error #418);
  // with reduced motion there is simply no tilt, lift, spotlight or glare.
  return (
    <div className="perspective">
      <m.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerEnter={(e) => !reduced && e.pointerType === "mouse" && setActive(true)}
        onPointerLeave={handleLeave}
        style={reduced ? undefined : { rotateX, rotateY, z }}
        className={cn("preserve-3d relative", className)}
      >
        {spotlight && (
          <m.span
            aria-hidden
            style={{ background: spotlightBg }}
            className={cn(
              "pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-500",
              active ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        {glare && (
          <m.span
            aria-hidden
            style={{ background: glareBg }}
            className={cn(
              "pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit] transition-opacity duration-500",
              active ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        {children}
      </m.div>
    </div>
  );
}
