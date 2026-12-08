"use client";

import { useEffect, useRef } from "react";

/**
 * Parent-homepage hero visual — the Cloud Solutions lattice, re-themed for
 * software engineering.
 *
 * Same camera and projection as WaveLattice (a plane receding in perspective,
 * swelling gently under the pointer), but instead of continuous wave strands
 * the surface carries a circuit: nodes joined by orthogonal traces, with gold
 * pulses travelling toward the viewer like builds moving down a pipeline.
 *
 * Differences that matter for the page it sits on:
 *  - transparent background, so it works on the light band and in dark mode;
 *  - colours come from the theme tokens (--fg, --accent) and update on toggle;
 *  - lighter than the lattice: a coarse node grid, ~30 pulses, DPR capped.
 *
 * Pauses off-screen and when the tab is hidden. With reduced motion it draws a
 * single composed frame (a still image) and stops.
 */

// ── Projection (same camera as WaveLattice) ─────────────────────────────────
const FOCAL = 430;
const CAM_Y = 2.2;
const NEAR = 3.4;
const DEPTH = 26;
const SPAN = 14;
const AMP = 0.2;

type Edge = { a: number; b: number };
type Pulse = { edge: number; t: number; speed: number; fwd: boolean };

/** Deterministic hash → [0,1): the same circuit on every load and every theme. */
function rand(i: number, j: number, k = 0) {
  const x = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function CircuitLattice() {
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
    let fg = "10 22 51";
    let accent = "27 58 107";
    let dark = false;

    const ptr = { u: 0.3, v: 0.4, tu: 0.3, tv: 0.4 };

    // Grid density follows the viewport so phones draw far less.
    let COLS = 30;
    let ROWS = 16;
    let edges: Edge[] = [];
    let adj: number[][] = [];
    let degree: number[] = [];
    let pulses: Pulse[] = [];
    // Projected positions, refreshed every frame.
    let sx = new Float32Array(0);
    let sy = new Float32Array(0);
    let fade = new Float32Array(0);
    let ok = new Uint8Array(0);

    const idx = (i: number, j: number) => j * COLS + i;

    function buildCircuit() {
      edges = [];
      adj = Array.from({ length: COLS * ROWS }, () => []);
      for (let j = 0; j < ROWS; j++) {
        for (let i = 0; i < COLS; i++) {
          // Mostly horizontal traces with occasional vertical vias — reads as a
          // routed board rather than a uniform mesh.
          if (i < COLS - 1 && rand(i, j, 1) > 0.32) addEdge(idx(i, j), idx(i + 1, j));
          if (j < ROWS - 1 && rand(i, j, 2) > 0.62) addEdge(idx(i, j), idx(i, j + 1));
        }
      }
      degree = adj.map((a) => a.length);
      const count = Math.round((COLS * ROWS) / 16);
      pulses = Array.from({ length: count }, (_, k) => spawn(k, true));
    }

    function addEdge(a: number, b: number) {
      adj[a].push(edges.length);
      adj[b].push(edges.length);
      edges.push({ a, b });
    }

    /** New pulse on a far-ish edge; `scatter` distributes the initial set. */
    function spawn(k: number, scatter = false): Pulse {
      const e = Math.floor(rand(k, t * 10 + k, 3) * edges.length);
      return { edge: e, t: scatter ? rand(k, 5, 4) : 0, speed: 0.35 + rand(k, 9, 5) * 0.55, fwd: rand(k, 7, 6) > 0.5 };
    }

    /** At a node, continue along another edge, preferring rows nearer the viewer. */
    function nextEdge(p: Pulse, k: number) {
      const e = edges[p.edge];
      const node = p.fwd ? e.b : e.a;
      const options = adj[node].filter((x) => x !== p.edge);
      if (options.length === 0 || Math.floor(node / COLS) === 0) {
        pulses[k] = spawn(k + Math.floor(t * 7));
        return;
      }
      // Weight edges that lead to a lower row index (nearer the camera).
      let best = options[0];
      let bestScore = -1;
      for (const o of options) {
        const oe = edges[o];
        const other = oe.a === node ? oe.b : oe.a;
        const score = (Math.floor(node / COLS) - Math.floor(other / COLS) + 1) * 0.6 + rand(o, k, Math.floor(t)) ;
        if (score > bestScore) {
          bestScore = score;
          best = o;
        }
      }
      const be = edges[best];
      p.edge = best;
      p.fwd = be.a === node;
      p.t = 0;
    }

    function readTheme() {
      const cs = getComputedStyle(canvas);
      fg = cs.getPropertyValue("--fg").trim() || fg;
      accent = cs.getPropertyValue("--accent").trim() || accent;
      dark = document.documentElement.classList.contains("dark");
    }

    function setup() {
      const small = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = small ? 18 : 30;
      const rows = small ? 12 : 16;
      if (cols !== COLS || rows !== ROWS || edges.length === 0) {
        COLS = cols;
        ROWS = rows;
        sx = new Float32Array(COLS * ROWS);
        sy = new Float32Array(COLS * ROWS);
        fade = new Float32Array(COLS * ROWS);
        ok = new Uint8Array(COLS * ROWS);
        buildCircuit();
      }
      readTheme();
    }

    function height(u: number, v: number, time: number) {
      let h =
        Math.sin(u * 2.4 + time * 0.35) * 0.4 +
        Math.sin(v * 3.2 - time * 0.27) * 0.3 +
        Math.cos((u - v) * 1.6 + time * 0.2) * 0.25;
      const du = u - ptr.u;
      const dv = v - ptr.v;
      h += 1.2 * Math.exp(-(du * du * 5 + dv * dv * 8));
      return h * AMP;
    }

    function project() {
      const cx = W * 0.62;
      const cy = H * 0.3;
      for (let j = 0; j < ROWS; j++) {
        const v = j / (ROWS - 1);
        const z = NEAR + v * DEPTH;
        const scale = FOCAL / z;
        const f = Math.pow(1 - v, 0.8);
        for (let i = 0; i < COLS; i++) {
          const u = (i / (COLS - 1)) * 2 - 1;
          const k = idx(i, j);
          const x = cx + u * SPAN * scale;
          const y = cy + (CAM_Y - height(u, v, t)) * scale;
          sx[k] = x;
          sy[k] = y;
          fade[k] = f;
          ok[k] = x > -60 && x < W + 60 && y < H + 60 ? 1 : 0;
        }
      }
    }

    function frame() {
      t += 0.016;
      ptr.u += (ptr.tu - ptr.u) * 0.05;
      ptr.v += (ptr.tv - ptr.v) * 0.05;

      ctx.clearRect(0, 0, W, H);
      project();
      ctx.lineCap = "round";

      // Traces.
      const traceAlpha = dark ? 0.55 : 0.42;
      for (const e of edges) {
        if (!ok[e.a] && !ok[e.b]) continue;
        const f = (fade[e.a] + fade[e.b]) * 0.5;
        if (f < 0.02) continue;
        ctx.strokeStyle = `rgb(${fg} / ${(f * traceAlpha).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, f * 1.3);
        ctx.beginPath();
        ctx.moveTo(sx[e.a], sy[e.a]);
        ctx.lineTo(sx[e.b], sy[e.b]);
        ctx.stroke();
      }

      // Nodes: junctions (3+ traces) drawn as small square pads, like vias.
      for (let k = 0; k < degree.length; k++) {
        if (!ok[k] || degree[k] < 3) continue;
        const s = 1 + fade[k] * 2.6;
        ctx.fillStyle = `rgb(${accent} / ${(fade[k] * 0.75).toFixed(3)})`;
        ctx.fillRect(sx[k] - s / 2, sy[k] - s / 2, s, s);
      }

      // Pulses — gold packets with a short trail.
      for (let k = 0; k < pulses.length; k++) {
        const p = pulses[k];
        if (!reduced) {
          p.t += p.speed * 0.016 * 1.6;
          if (p.t >= 1) nextEdge(p, k);
        }
        const e = edges[pulses[k].edge];
        if (!e) continue;
        const from = pulses[k].fwd ? e.a : e.b;
        const to = pulses[k].fwd ? e.b : e.a;
        if (!ok[from] && !ok[to]) continue;
        const tt = pulses[k].t;
        const x = sx[from] + (sx[to] - sx[from]) * tt;
        const y = sy[from] + (sy[to] - sy[from]) * tt;
        const f = fade[from] + (fade[to] - fade[from]) * tt;
        if (f < 0.04) continue;

        const tail = Math.max(0, tt - 0.35);
        const tx = sx[from] + (sx[to] - sx[from]) * tail;
        const ty = sy[from] + (sy[to] - sy[from]) * tail;
        const grad = ctx.createLinearGradient(tx, ty, x, y);
        grad.addColorStop(0, "rgba(245, 182, 13, 0)");
        grad.addColorStop(1, `rgba(245, 182, 13, ${(f * 0.95).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1 + f * 1.8;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 201, 74, ${Math.min(1, f * 1.1).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.2 + f * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(frame);
    }

    function onPointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      ptr.tu = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.tv = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1) * 0.8;
    }

    // Pause off-screen and in background tabs.
    let onScreen = true;
    const start = () => {
      if (!raf && !reduced && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    const onVisibility = () => (document.hidden ? stop() : start());

    // Theme toggle: re-read the tokens (and redraw the still frame if reduced).
    const mo = new MutationObserver(() => {
      readTheme();
      if (reduced) frame();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    setup();
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      // One composed frame — a still image — and no loop.
      t = 4;
      frame();
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      start();
    }

    const onResize = () => {
      setup();
      if (reduced) frame();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" style={{ display: "block" }} />
  );
}
