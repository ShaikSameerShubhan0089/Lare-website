import { cn } from "@/lib/utils";

/**
 * Decorative background layers. All are pure CSS — no canvas, no JS, no payload —
 * and all sit at -z-10 behind content with pointer-events disabled.
 */

/** Soft multi-colour blur field. Used on light bands. */
export function GradientMesh({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="absolute -left-[10%] -top-[30%] h-[70vh] w-[70vh] animate-aurora rounded-full opacity-40 blur-[110px]"
        style={{ background: "radial-gradient(circle, rgb(var(--mesh-1)) 0%, transparent 68%)" }}
      />
      <div
        className="absolute -right-[5%] top-[5%] h-[55vh] w-[55vh] animate-aurora rounded-full opacity-30 blur-[110px]"
        style={{
          background: "radial-gradient(circle, rgb(var(--mesh-2)) 0%, transparent 68%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="absolute bottom-[-25%] left-[25%] h-[60vh] w-[60vh] animate-aurora rounded-full opacity-35 blur-[110px]"
        style={{
          background: "radial-gradient(circle, rgb(var(--mesh-3)) 0%, transparent 68%)",
          animationDelay: "-14s",
        }}
      />
    </div>
  );
}

/** Higher-contrast ribbons for dark bands. */
export function Aurora({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="absolute -top-[35%] left-1/2 h-[80vh] w-[130%] -translate-x-1/2 animate-aurora opacity-45 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 30% 50%, rgb(43 76 147) 0%, transparent 65%), radial-gradient(ellipse 40% 50% at 70% 40%, rgb(245 182 13 / 0.55) 0%, transparent 62%)",
        }}
      />
      <div
        className="absolute bottom-[-40%] left-1/2 h-[70vh] w-[120%] -translate-x-1/2 animate-aurora opacity-30 blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 60% 50%, rgb(78 113 181) 0%, transparent 65%)",
          animationDelay: "-11s",
        }}
      />
      {/* Hairline grid, faded at the edges, to give the glow something to sit on */}
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(174 193 228) 1px, transparent 1px), linear-gradient(90deg, rgb(174 193 228) 1px, transparent 1px)",
          backgroundSize: "84px 84px",
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, #000 10%, transparent 72%)",
        }}
      />
    </div>
  );
}

/** Thin gold rule used to separate stacked bands. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-px w-full bg-gold-line opacity-60", className)}
      aria-hidden
    />
  );
}
