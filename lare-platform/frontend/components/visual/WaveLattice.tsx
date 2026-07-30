"use client";

import { useEffect, useRef } from "react";

/**
 * LARE hero visual — a luminous lattice receding into perspective.
 *
 * A grid of points on a plane in 3D, projected with a real perspective divide and
 * drawn as horizontal strands. The surface undulates on layered sine waves, and
 * the pointer raises a soft gaussian swell beneath it, so the lattice deforms
 * under the cursor rather than merely shifting.
 *
 * This is deliberately NOT a particle flow field: no advected particles, no trail
 * decay, no ribbons. It is a structured surface — which suits a company selling
 * platforms and infrastructure, and reads as engineered rather than atmospheric.
 *
 * Everything is hand-rolled 2D canvas: the projection is four lines of maths, so
 * there is no 3D library anywhere in the bundle.
 */

// ── Projection ───────────────────────────────────────────────────────────────
// The near row lands at CAM_Y * FOCAL / NEAR pixels below the horizon. Get that
// product wrong and the whole surface falls off the bottom of the frame — these
// values put the band across the lower-middle of the hero.
const FOCAL = 430; // px; larger = flatter, more telephoto
const CAM_Y = 2.2;   // camera height above the plane
const NEAR = 3.4;    // world Z of the closest row
const DEPTH = 30;    // world Z span from near row to far row
const SPAN = 15; // world X half-width
const AMP = 0.34; // global wave amplitude

// ── Grid ─────────────────────────────────────────────────────────────────────
const COLS = 76;
const ROWS = 34;

type Pt = { sx: number; sy: number; h: number; fade: number; ok: boolean };

export default function WaveLattice() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const context = el.getContext("2d");
    if (!context) return;

    const canvas: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = context;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let W = 0;
    let H = 0;
    let t = 0;

    // Pointer in normalised grid space, damped.
    const ptr = { u: 0, v: 0.45, tu: 0, tv: 0.45 };

    // Reused row buffer — allocating 76 objects per row per frame would thrash GC.
    const row: Pt[] = Array.from({ length: COLS }, () => ({
      sx: 0,
      sy: 0,
      h: 0,
      fade: 0,
      ok: false,
    }));

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /** Layered waves + a gaussian swell that follows the pointer. */
    function height(u: number, v: number, time: number): number {
      const x = u * 3.1;
      const z = v * 3.6;

      let h =
        Math.sin(x * 0.9 + time * 0.42) * 0.42 +
        Math.sin(z * 1.15 - time * 0.31) * 0.34 +
        Math.sin((x + z) * 0.62 + time * 0.24) * 0.26 +
        Math.cos((x - z * 0.7) * 0.48 - time * 0.19) * 0.2;

      // Pointer swell — the lattice lifts toward the cursor.
      const du = u - ptr.u;
      const dv = v - ptr.v;
      h += 1.35 * Math.exp(-(du * du * 5.5 + dv * dv * 9.0));

      return h * AMP;
    }

    /** Colour ramp: deep navy in the troughs, periwinkle mid, gold on the crests. */
    function strandColour(h: number, fade: number): string {
      // h is post-AMP, roughly -0.42 .. 0.85 → normalise
      const k = Math.min(Math.max((h + 0.42) / 1.15, 0), 1);

      let r: number, g: number, b: number;
      if (k < 0.62) {
        // navy-700 → periwinkle
        const m = k / 0.62;
        r = 18 + (126 - 18) * m;
        g = 41 + (154 - 41) * m;
        b = 81 + (208 - 81) * m;
      } else {
        // periwinkle → gold, only at the very top of the range
        const m = (k - 0.62) / 0.38;
        r = 126 + (245 - 126) * m;
        g = 154 + (182 - 154) * m;
        b = 208 + (13 - 208) * m;
      }

      const a = fade * (0.35 + k * 0.85);
      return `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${a.toFixed(3)})`;
    }

    function frame() {
      t += 0.016;

      // Damped pointer.
      ptr.u += (ptr.tu - ptr.u) * 0.055;
      ptr.v += (ptr.tv - ptr.v) * 0.055;

      // Solid clear — this visual is crisp geometry, not a decaying trail.
      ctx.fillStyle = "#060D1F";
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.34;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Far rows first, so nearer strands overlap them.
      for (let j = ROWS - 1; j >= 0; j--) {
        const v = j / (ROWS - 1);
        const worldZ = NEAR + v * DEPTH;
        const scale = FOCAL / worldZ;

        // Depth fade + a soft horizon falloff.
        const fade = Math.pow(1 - v, 0.7) * 0.98;
        if (fade < 0.012) continue;

        for (let i = 0; i < COLS; i++) {
          const u = (i / (COLS - 1)) * 2 - 1;
          const h = height(u, v, t);

          const worldX = u * SPAN;
          const sx = cx + worldX * scale;
          const sy = cy + (CAM_Y - h) * scale;

          const p = row[i];
          p.sx = sx;
          p.sy = sy;
          p.h = h;
          p.fade = fade;
          p.ok = sx > -80 && sx < W + 80;
        }

        // Draw each strand as short segments so colour can vary along its length.
        ctx.lineWidth = Math.max(0.55, scale * 0.012);
        for (let i = 0; i < COLS - 1; i++) {
          const a = row[i];
          const b = row[i + 1];
          if (!a.ok && !b.ok) continue;

          ctx.strokeStyle = strandColour((a.h + b.h) * 0.5, fade);
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Crest nodes — only on the nearer rows, and only where the surface peaks.
        if (v < 0.55) {
          for (let i = 0; i < COLS; i += 2) {
            const p = row[i];
            if (!p.ok || p.h < 0.42) continue;
            const glow = Math.min((p.h - 0.42) / 0.42, 1);
            ctx.fillStyle = `rgba(245, 182, 13, ${(glow * fade * 0.9).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, 0.7 + glow * 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Horizon haze — hides the far edge of the grid instead of cutting it off.
      const haze = ctx.createLinearGradient(0, cy - H * 0.10, 0, cy + H * 0.06);
      haze.addColorStop(0, "rgba(6, 13, 31, 1)");
      haze.addColorStop(0.55, "rgba(6, 13, 31, 0.55)");
      haze.addColorStop(1, "rgba(6, 13, 31, 0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, W, cy + H * 0.06);

      // Warm key light, positioned with the pointer.
      const gx = cx + ptr.u * W * 0.3;
      const gy = cy - H * 0.06 - ptr.v * H * 0.1;
      const bloom = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.38);
      bloom.addColorStop(0, "rgba(245, 182, 13, 0.10)");
      bloom.addColorStop(0.4, "rgba(80, 120, 215, 0.05)");
      bloom.addColorStop(1, "rgba(6, 13, 31, 0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, W, H);

      raf = requestAnimationFrame(frame);
    }

    function onPointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      ptr.tu = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.tv = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1) * 0.85;
    }

    // Pause off-screen — a hero animation must not run while the footer is in view.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !raf && !reduced) raf = requestAnimationFrame(frame);
        else if (!entry.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    );

    setup();
    io.observe(canvas);

    if (reduced) {
      // One composed frame, no motion.
      frame();
      cancelAnimationFrame(raf);
      raf = 0;
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      raf = requestAnimationFrame(frame);
    }

    const onResize = () => setup();
    window.addEventListener("resize", onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 h-full w-full"
      style={{ display: "block" }}
    />
  );
}
