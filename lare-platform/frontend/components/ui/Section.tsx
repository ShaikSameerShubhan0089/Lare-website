import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Aurora, GradientMesh } from "./Backdrops";

/**
 * The alternation primitive.
 *
 * Stamps `.surface-light` or `.surface-dark`, which rebinds the colour tokens for
 * everything inside — so cards, buttons and stats adapt to the band they land in
 * without any per-component props.
 */
export function Section({
  children,
  tone = "light",
  backdrop = "none",
  className,
  id,
  as: Tag = "section",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  /** Decorative layer behind the content. */
  backdrop?: "none" | "mesh" | "aurora" | "grid";
  className?: string;
  id?: string;
  as?: "section" | "div" | "header" | "footer";
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "section relative isolate overflow-hidden",
        tone === "dark" ? "surface-dark noise" : "surface-light",
        className,
      )}
    >
      {backdrop === "mesh" && <GradientMesh />}
      {backdrop === "aurora" && <Aurora />}
      {backdrop === "grid" && (
        <div className="grid-fade pointer-events-none absolute inset-0 -z-10" aria-hidden />
      )}

      <div className="container-grid relative">{children}</div>
    </Tag>
  );
}
