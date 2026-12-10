"use client";

import { usePathname } from "next/navigation";
import { HeroVisual } from "@/components/visual/HeroVisual";
import { isCloudSolutionsPath } from "@/content/site";

/**
 * Animated hero background for PageHero, chosen by section: LARE Cloud Solutions
 * pages get the wave lattice from the Cloud Solutions homepage, every other page
 * gets the parent's circuit.
 */
export function PageHeroVisual({ variant }: { variant?: "lattice" | "circuit" }) {
  const pathname = usePathname() ?? "/";
  const v = variant ?? (isCloudSolutionsPath(pathname) ? "lattice" : "circuit");

  return (
    <HeroVisual
      variant={v}
      // The lattice puts its horizon by canvas height; on a short hero the canvas
      // is made taller than the section (and clipped) so the waves sit as they do
      // on the homepage.
      className={
        v === "lattice"
          ? "bottom-auto h-[calc(100%+420px)] md:h-[calc(100%+380px)] lg:h-[calc(100%+300px)]"
          : undefined
      }
    />
  );
}
