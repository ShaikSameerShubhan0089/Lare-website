import { cn } from "@/lib/utils";
import { companies, type CompanyKey } from "@/content/group";

/** Which group company an item belongs to. Renders nothing when unknown. */
export function CompanyLabel({ company, className }: { company?: CompanyKey; className?: string }) {
  if (!company) return null;
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 font-mono text-eyebrow uppercase text-fg-muted",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          company === "parent" ? "bg-navy-400" : "bg-gold-500",
        )}
        aria-hidden
      />
      {companies[company].name}
    </span>
  );
}
