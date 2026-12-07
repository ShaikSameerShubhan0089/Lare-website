import { cn } from "@/lib/utils";
import { companyName, isConfirmedCompany, type CompanyAssignment } from "@/content/group";

/**
 * Which group company an item belongs to. "unconfirmed" only ever renders in
 * development, because production does not publish unconfirmed items.
 */
export function CompanyLabel({
  company,
  className,
}: {
  company?: CompanyAssignment;
  className?: string;
}) {
  if (!company) return null;
  const confirmed = isConfirmedCompany(company);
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
          !confirmed && "border border-dashed border-fg-subtle",
          company === "parent" && "bg-navy-400",
          company === "cloud-solutions" && "bg-gold-500",
        )}
        aria-hidden
      />
      {companyName(company)}
    </span>
  );
}
