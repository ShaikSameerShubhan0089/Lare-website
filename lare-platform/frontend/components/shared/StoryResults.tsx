import { cn } from "@/lib/utils";
import { shown, type VerifiableStat } from "@/lib/verified";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";

/**
 * A success story's figures, after the verification gate. Renders nothing —
 * not even its divider — when no figure is publishable.
 */
export function StoryResults({
  results,
  limit,
  className,
  valueClassName = "text-2xl",
  suffixClassName,
}: {
  results: VerifiableStat[];
  limit?: number;
  className?: string;
  valueClassName?: string;
  suffixClassName?: string;
}) {
  const items = shown(results).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6", className)}>
      {items.map((r) => (
        <div key={r.label}>
          <dt className="sr-only">{r.label}</dt>
          <dd>
            <span className={cn("nums-tabular block font-display font-bold leading-none", valueClassName)}>
              {r.value.toLocaleString("en-IN")}
              <span className={suffixClassName}>{r.suffix ?? ""}</span>
            </span>
            <span className="mt-2 block font-mono text-eyebrow uppercase text-fg-subtle">
              {r.label}
            </span>
            <UnverifiedBadge item={r} className="mt-2" />
          </dd>
        </div>
      ))}
    </dl>
  );
}
