import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/metadata";

/**
 * Canonical and social tags for this legal page. They live here, not in
 * page.tsx, because the legal pages themselves are not edited until the
 * lawyer has reviewed them. Title and description match the page's own.
 */
export const metadata: Metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms governing use of the LARE Cloud Solutions website and platforms.",
  path: "/legal/terms",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
