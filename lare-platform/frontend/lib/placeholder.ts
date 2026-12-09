/**
 * Known placeholder values ("—", "₹—", "Name pending", "[PHONE]" …). They are
 * kept in the content files so the gaps stay visible to editors, and filtered
 * out of every rendered page with `real()`.
 */
export function isPlaceholder(value: string | null | undefined): boolean {
  if (value == null) return true;
  const v = value.trim();
  return (
    v === "" ||
    v === "—" ||
    v === "₹—" ||
    /^\[.*\]$/.test(v) ||
    /\bpending\b/i.test(v) ||
    /^placeholder\b/i.test(v)
  );
}

/** The value, or undefined when it is a placeholder. */
export const real = (value: string | null | undefined) =>
  isPlaceholder(value) ? undefined : (value as string);
