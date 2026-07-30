import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Zero-padded section markers: 1 -> "01". DESIGN.md §5 */
export function sectionIndex(n: number) {
  return String(n).padStart(2, "0");
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Base for API calls. Same-origin in the browser (next.config rewrites /api). */
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.detail ?? "Something went wrong. Please try again.");
  }
  return data as T;
}
