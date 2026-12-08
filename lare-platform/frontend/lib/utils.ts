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

/**
 * Readable message from a FastAPI error body. `detail` is a string for errors
 * the API raises itself (409, 410, 429…) but a list of field errors for 422
 * validation failures, which would otherwise render as "[object Object]".
 */
export function apiErrorMessage(data: unknown, fallback = "Something went wrong. Please try again."): string {
  const detail = (data as { detail?: unknown } | null)?.detail;
  if (typeof detail === "string" && detail) return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0] as { loc?: unknown[]; msg?: string };
    const field = Array.isArray(first?.loc) ? String(first.loc[first.loc.length - 1] ?? "") : "";
    const msg = first?.msg ? first.msg.replace(/^Value error, /, "") : "";
    if (msg) return field && field !== "body" ? `${field.replace(/_/g, " ")}: ${msg}` : msg;
  }
  return fallback;
}

export async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(apiErrorMessage(data));
  }
  return data as T;
}
