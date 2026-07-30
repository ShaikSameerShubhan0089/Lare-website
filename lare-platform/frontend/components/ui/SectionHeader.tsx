import type { ReactNode } from "react";
import { cn, sectionIndex } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Section opener. Heading left, supporting copy right — asymmetry is the default. */
export function SectionHeader({
  index,
  label,
  title,
  intro,
  aside,
  className,
  align = "split",
}: {
  index: number;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
  align?: "split" | "stack" | "center";
}) {
  return (
    <Reveal className={cn("mb-14 md:mb-20", className)} variant="blur">
      <p
        className={cn(
          "section-index mb-6",
          align === "center" && "justify-center",
        )}
      >
        {sectionIndex(index)} — {label}
      </p>

      <div
        className={cn(
          align === "split" && "grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12",
          align === "center" && "mx-auto max-w-3xl text-center",
        )}
      >
        <h2
          className={cn(
            "text-display-3 text-balance",
            align === "split" && "md:col-span-7 max-w-headline",
            align === "center" && "mx-auto",
          )}
        >
          {title}
        </h2>

        {(intro || aside) && (
          <div
            className={cn(
              align === "split" && "md:col-span-5 md:pt-2",
              align !== "split" && "mt-6",
            )}
          >
            {intro && (
              <p
                className={cn(
                  "text-lead text-pretty text-fg-muted",
                  align === "center" && "mx-auto",
                )}
              >
                {intro}
              </p>
            )}
            {aside}
          </div>
        )}
      </div>
    </Reveal>
  );
}
