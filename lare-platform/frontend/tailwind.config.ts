import type { Config } from "tailwindcss";

/**
 * LARE — premium design system.
 *
 * Alternating light <-> dark surfaces, taken from the brand logo: navy #0A1633
 * with a gold accent. Depth is real here — glass, layered elevation, gradient
 * mesh, glow — rather than the hairline-only approach this replaced.
 *
 * Surfaces are explicit rather than theme-flipped: `.surface-light` and
 * `.surface-dark` in globals.css set the token values, so a dark section can sit
 * inside a light page and every component inside it adapts automatically.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surface-aware tokens — resolve differently inside .surface-dark
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          raised: "rgb(var(--surface-raised) / <alpha-value>)",
        },
        fg: {
          DEFAULT: "rgb(var(--fg) / <alpha-value>)",
          muted: "rgb(var(--fg-muted) / <alpha-value>)",
          subtle: "rgb(var(--fg-subtle) / <alpha-value>)",
        },
        hairline: "rgb(var(--hairline) / <alpha-value>)",

        // Brand — fixed, identical on both surfaces
        navy: {
          50: "#EEF2FA",
          100: "#D6E0F2",
          200: "#AEC1E4",
          300: "#7E9AD0",
          400: "#4E71B5",
          500: "#2B4C93",
          600: "#1B3A6B",
          700: "#122951",
          800: "#0F2149",
          900: "#0A1633",
          950: "#060D1F",
        },
        gold: {
          300: "#FFDE8A",
          400: "#FFC94A",
          500: "#F5B60D",
          600: "#D19700",
          700: "#A87700",
          // Text-safe gold for light bands: 6.30:1 on pearl. gold-700 is only
          // 3.75:1 and must not be used for small text.
          800: "#7A5600",
        },
        // Accessible interactive accent. Raw gold is ~1.9:1 on white and fails
        // AA for text, so links and small labels use this instead.
        accent: "rgb(var(--accent) / <alpha-value>)",
      },

      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },

      fontSize: {
        "display-1": ["clamp(2.5rem, 5.4vw, 4.5rem)", { lineHeight: "1.06", letterSpacing: "-0.035em" }],
        "display-2": ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-3": ["clamp(1.875rem, 3.5vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-4": ["clamp(1.5rem, 2.2vw, 2rem)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.0625rem, 1.4vw, 1.3125rem)", { lineHeight: "1.6", letterSpacing: "-0.011em" }],
        body: ["1rem", { lineHeight: "1.7" }],
        caption: ["0.8125rem", { lineHeight: "1.55" }],
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.14em" }],
      },

      maxWidth: {
        grid: "1280px",
        measure: "66ch",
        headline: "20ch",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },

      spacing: {
        gutter: "clamp(1.25rem, 4vw, 3rem)",
        section: "clamp(5rem, 10vw, 9rem)",
      },

      boxShadow: {
        // Multi-layer, low-opacity — reads as depth rather than a drop shadow
        soft: "0 1px 2px rgb(10 22 51 / 0.04), 0 4px 12px rgb(10 22 51 / 0.05)",
        lift: "0 2px 4px rgb(10 22 51 / 0.04), 0 12px 32px rgb(10 22 51 / 0.09)",
        float: "0 8px 16px rgb(10 22 51 / 0.06), 0 32px 64px rgb(10 22 51 / 0.14)",
        glow: "0 0 0 1px rgb(245 182 13 / 0.28), 0 8px 40px rgb(245 182 13 / 0.18)",
        "glow-navy": "0 0 0 1px rgb(78 113 181 / 0.3), 0 12px 48px rgb(43 76 147 / 0.35)",
        inset: "inset 0 1px 0 rgb(255 255 255 / 0.08)",
      },

      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgb(245 182 13 / 0.7), transparent)",
        "sheen": "linear-gradient(105deg, transparent 35%, rgb(255 255 255 / 0.55) 50%, transparent 65%)",
      },

      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-24px) rotate(4deg)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(4%, -6%, 0) scale(1.08)" },
          "66%": { transform: "translate3d(-4%, 4%, 0) scale(0.96)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        skeleton: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
      },

      animation: {
        float: "float 7s cubic-bezier(0.45,0,0.55,1) infinite",
        "float-slow": "float-slow 11s cubic-bezier(0.45,0,0.55,1) infinite",
        aurora: "aurora 22s ease-in-out infinite",
        sheen: "sheen 1.1s cubic-bezier(0.16,1,0.3,1)",
        marquee: "marquee 42s linear infinite",
        "pulse-ring": "pulse-ring 2.6s cubic-bezier(0.16,1,0.3,1) infinite",
        skeleton: "skeleton 1.6s cubic-bezier(0.16,1,0.3,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
