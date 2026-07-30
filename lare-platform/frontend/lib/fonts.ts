import { Sora, Inter_Tight, JetBrains_Mono } from "next/font/google";

/**
 * All three families are loaded as VARIABLE fonts — `weight` is deliberately
 * omitted, which is what makes next/font fetch the variable axis file.
 *
 * Pinning explicit weights previously produced ten separate static files
 * (Sora ×5, Inter Tight ×3, JetBrains Mono ×2). Three variable files cover the
 * same range for less total bytes, and any intermediate weight becomes available
 * without adding another request.
 *
 * `display: "swap"` keeps text visible during load; next/font also generates a
 * size-adjusted local fallback, which is why CLS measures at ~0.
 */

export const display = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  preload: true,
});

export const sans = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  // Labels and eyebrows only — not needed for first paint.
  preload: false,
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
