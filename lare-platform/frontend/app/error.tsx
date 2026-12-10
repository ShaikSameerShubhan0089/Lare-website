"use client";

import Link from "next/link";
import { useEffect } from "react";
import { PageHero } from "@/components/ui/PageHero";

/**
 * Shown when a page throws while rendering. The header and footer stay, so the
 * visitor keeps the site's navigation. "Try again" re-renders the page segment
 * without a full reload.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Shows up in the server and browser logs (Cloud Logging in production).
    console.error(error);
  }, [error]);

  return (
    <PageHero
      eyebrow="Something went wrong"
      title="This page didn't load properly."
      intro={
        <>
          That&apos;s our fault, not yours. Try again, or carry on from one of
          these pages.
          {error.digest && (
            <span className="mt-4 block font-mono text-caption text-fg-subtle">
              Reference: {error.digest}
            </span>
          )}
        </>
      }
      actions={
        <>
          <button type="button" onClick={reset} className="btn-primary">
            Try again
          </button>
          <Link href="/" className="btn-secondary">
            Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact
          </Link>
        </>
      }
    />
  );
}
