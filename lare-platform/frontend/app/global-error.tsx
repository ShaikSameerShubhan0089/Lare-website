"use client";

import { useEffect } from "react";

/**
 * Last resort: shown only if the root layout itself fails, so nothing from the
 * site (styles, header, fonts) can be relied on. Kept self-contained with inline
 * styles in the brand navy and gold.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#060D1F",
          color: "#F4F6FB",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px" }}>
          <p
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#F5B700",
              margin: 0,
            }}
          >
            LARE — Something went wrong
          </p>
          <h1 style={{ fontSize: 40, lineHeight: 1.1, margin: "20px 0 16px" }}>
            The site didn&apos;t load properly.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: "#B8C2D9", margin: 0 }}>
            That&apos;s our fault, not yours. Please try again in a moment.
          </p>
          {error.digest && (
            <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 13, color: "#7F8BA8" }}>
              Reference: {error.digest}
            </p>
          )}
          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                background: "#F5B700",
                color: "#060D1F",
                border: 0,
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A plain <a> on purpose: a full reload, since the app shell is broken. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                color: "#F4F6FB",
                border: "1px solid rgba(244,246,251,0.3)",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
