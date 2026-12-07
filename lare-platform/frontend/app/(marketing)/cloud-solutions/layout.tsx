import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * Every page under /cloud-solutions is titled for LARE Cloud Solutions rather
 * than the group ("%s | LARE"). Social tags come from lib/metadata.ts.
 */
export const metadata: Metadata = {
  title: {
    template: "%s | LARE Cloud Solutions",
    default: "LARE Cloud Solutions — Industry × Academia | A Lare Consulting and Technologies Company",
  },
};

export default function CloudSolutionsLayout({ children }: { children: ReactNode }) {
  return children;
}
