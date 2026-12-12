import type { NextConfig } from "next";

/**
 * Where the FastAPI backend lives, for the server-side /api proxy.
 *
 * Deliberately separate from NEXT_PUBLIC_API_URL: this one is read on the server
 * and may point at localhost, while NEXT_PUBLIC_API_URL is baked into the browser
 * bundle and must be reachable *by the visitor*. Behind a tunnel they are not the
 * same address — see .env.example.
 */
const BACKEND_URL =
  process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/**
 * Origins allowed to load /_next/* in development.
 *
 * Note the `**`. Next matches these with its own matcher (server/app-render/
 * csrf-protection.js), where a single `*` matches exactly ONE label — so
 * `*.devtunnels.ms` does NOT match `abc-3000.inc1.devtunnels.ms`, which has two
 * labels below the domain. `**` is the recursive wildcard and must be the
 * left-most segment.
 *
 * Setting this key at all switches Next from "warn" to "block" mode for
 * cross-origin /_next/* requests, so the patterns have to be right — an
 * unmatched origin becomes a hard 403.
 */
const allowedDevOrigins = [
  "localhost",
  "127.0.0.1",
  "**.devtunnels.ms", // VS Code dev tunnels (e.g. abc-3000.inc1.devtunnels.ms)
  "**.ngrok-free.app",
  "**.ngrok.io",
  "**.trycloudflare.com",
  "**.loca.lt",
  ...(process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN] : []),
];

const IS_PROD_SITE = process.env.NEXT_PUBLIC_SITE_ENV === "production";
const IS_DEV = process.env.NODE_ENV === "development";

/** The browser's API origin, when the browser calls the backend directly. */
const apiOrigin = (() => {
  try {
    return process.env.NEXT_PUBLIC_API_URL ? new URL(process.env.NEXT_PUBLIC_API_URL).origin : "";
  } catch {
    return "";
  }
})();

/**
 * Content-Security-Policy. The site loads nothing from other servers (fonts are
 * self-hosted by next/font, images are local, /api is proxied), so everything
 * is limited to our own origin.
 *
 * 'unsafe-inline' for scripts is required by Next.js's inline bootstrap scripts
 * unless every page is rendered per request with a nonce, which would give up
 * static rendering. The rest of the policy still blocks scripts, frames,
 * plugins and form posts from anywhere else. Dev adds 'unsafe-eval' and
 * websockets for hot reload.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${IS_DEV ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${apiOrigin ? ` ${apiOrigin}` : ""}${IS_DEV ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(IS_PROD_SITE ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets a verification build run beside a live `next dev` without both writing
  // to .next (e.g. NEXT_DIST_DIR=.next-verify). Unset in normal use.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  allowedDevOrigins,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /**
   * Group-website restructure. Every old URL goes to its final address in one
   * hop — no chains. Order matters: specific rules before the catch-alls.
   * Query strings (e.g. /events?type=hackathon) are carried over by Next.
   * Internal links already point at the new URLs; these are for bookmarks,
   * search engines and inbound links only.
   */
  async redirects() {
    const moved: [string, string][] = [
      ["/services/consulting", "/technologies"],
      ["/services/:path*", "/cloud-solutions/services/:path*"],
      // /programs[/…] is handled in middleware.ts (each programme page may be withdrawn).
      // /events[/…] is handled in middleware.ts (destination depends on whether
      // any event is publishable).
      // /portfolio is handled in middleware.ts: its target depends on whether
      // the portfolio currently has publishable projects.
      ["/research", "/technologies/research"],
      // Headshot renamed to match the name order people search for.
      ["/team/sameer-shaik.jpg", "/team/shaik-sameer.jpg"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // HTTPS only, remembered for a year. Live site only: a browser that
          // saw it on localhost would refuse plain http there afterwards. No
          // includeSubDomains, so other subdomains of the domain are not forced.
          ...(IS_PROD_SITE
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
          // Non-production builds (local, preview, staging) are never indexed.
          ...(IS_PROD_SITE ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
        ],
      },
    ];
  },
};

export default nextConfig;
