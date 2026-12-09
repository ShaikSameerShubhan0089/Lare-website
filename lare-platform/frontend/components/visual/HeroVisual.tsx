"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

/**
 * Gate + lazy loader for the hero flow field.
 *
 * Far lighter than the WebGL scene this replaced: a 2D canvas with no Three.js,
 * no shader compilation and no GPU context. It still loads behind a capability
 * check and a static poster, because the animation is continuous and costs
 * battery on weak hardware.
 *
 * Skipped when: reduced-motion is set (the component itself also renders a single
 * static frame in that case), the device reports <=4 cores, or Save-Data / 2g-3g
 * is signalled. Phone viewports still get it — unlike the WebGL version, it is
 * cheap enough — but at reduced density via the area-based particle count.
 */

const WaveLattice = dynamic(() => import("./WaveLattice"), {
  ssr: false,
  loading: () => null,
});

/** Parent homepage variant — same gate and loader, software-engineering theme. */
const CircuitLattice = dynamic(() => import("./CircuitLattice"), {
  ssr: false,
  loading: () => null,
});

function deviceCanRender(): boolean {
  if (typeof window === "undefined") return false;

  const nav = navigator as Navigator & {
    hardwareConcurrency?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if ((nav.hardwareConcurrency ?? 8) <= 4) return false;

  const conn = nav.connection;
  if (conn?.saveData) return false;
  if (conn?.effectiveType && /^(slow-2g|2g)$/.test(conn.effectiveType)) return false;

  return true;
}

/**
 * `variant="lattice"` — the original Cloud Solutions visual, unchanged.
 * `variant="circuit"` — the parent homepage visual: same navy poster, a
 *  transparent circuit canvas, and a static perspective grid as its still image.
 */
export function HeroVisual({
  className,
  variant = "lattice",
}: {
  className?: string;
  variant?: "lattice" | "circuit";
}) {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!deviceCanRender()) return;

    const ric = (
      window as Window &
        typeof globalThis & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          cancelIdleCallback?: (h: number) => void;
        }
    ).requestIdleCallback;

    // Start only after the page has finished loading and the main thread is
    // idle, so the WebGL chunk never competes with the text's first paint or
    // with hydration. The still poster covers the gap.
    let idle: number | undefined;
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => {
        if (ric) idle = ric(() => setEnabled(true), { timeout: 2500 });
        else setEnabled(true);
      }, 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (timer !== undefined) window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const id = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(id);
  }, [enabled]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden>
      {variant === "lattice" ? (
        <Poster dimmed={ready} />
      ) : (
        <>
          {/* The circuit canvas is transparent: the original navy poster stays
              beneath it, and the still grid fades out once the canvas is up. */}
          <Poster dimmed={false} />
          <CircuitPoster dimmed={ready} />
        </>
      )}
      {enabled && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-[1600ms] ease-premium",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          {variant === "lattice" ? <WaveLattice /> : <CircuitLattice />}
        </div>
      )}
    </div>
  );
}

/**
 * Static stand-in: the same composition — navy field, warm off-centre bloom,
 * vignette — without the ribbons. Matches the palette and light direction so the
 * cross-fade is invisible.
 */
function Poster({ dimmed }: { dimmed: boolean }) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-navy-950 transition-opacity duration-1000",
        dimmed ? "opacity-0" : "opacity-100",
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 62% 44%, rgba(245,182,13,0.10) 0%, rgba(90,130,220,0.09) 34%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 animate-aurora opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 45% 40% at 28% 62%, rgba(43,76,147,0.5) 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 78% at 50% 50%, transparent 20%, rgba(6,13,31,0.82) 100%)",
        }}
      />
    </div>
  );
}

/**
 * Still image for the circuit variant — shown before the canvas loads, and on
 * its own when the device check fails (low core count, Save-Data, 2g). A
 * receding grid in the theme's foreground colour, matching the canvas camera.
 */
function CircuitPoster({ dimmed }: { dimmed: boolean }) {
  return (
    <div
      className={cn(
        "absolute inset-x-0 bottom-0 top-[30%] transition-opacity duration-1000 [perspective:520px]",
        dimmed ? "opacity-0" : "opacity-100",
      )}
    >
      <div
        className="absolute inset-x-[-40%] bottom-[-10%] top-0 origin-top [transform:rotateX(62deg)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(126,154,208,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(126,154,208,0.22) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, transparent, #000 35%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 35%)",
        }}
      />
    </div>
  );
}
