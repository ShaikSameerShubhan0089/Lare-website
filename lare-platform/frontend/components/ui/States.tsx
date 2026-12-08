"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { AlertCircle, Check, Inbox, Loader2, RefreshCw, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { SPRING, SPRING_SNAPPY } from "./Reveal";

/**
 * Shared feedback states.
 *
 * Every async surface in the app resolves into one of these, so loading, empty,
 * error and success look like one system rather than being improvised per form.
 */

// ── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Shimmer placeholder. Uses a masked gradient sweep rather than a pulsing
 * opacity — a pulse reads as "broken", a sweep reads as "loading".
 */
export function Skeleton({
  className,
  rounded = "rounded-xl",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden bg-fg/[0.06]",
        rounded,
        className,
      )}
    >
      <div
        className="absolute inset-0 -translate-x-full animate-[skeleton_1.6s_cubic-bezier(0.16,1,0.3,1)_infinite]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgb(var(--fg) / 0.09), transparent)",
        }}
      />
    </div>
  );
}

/** Card-shaped skeleton, matching the real card's padding and rhythm. */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("glass rounded-2xl p-7", className)}>
      <Skeleton className="h-11 w-11" rounded="rounded-2xl" />
      <Skeleton className="mt-5 h-5 w-3/5" />
      <Skeleton className="mt-3 h-3.5 w-full" />
      <Skeleton className="mt-2 h-3.5 w-4/5" />
      <Skeleton className="mt-6 h-3 w-1/3" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="border-b border-hairline p-5">
        <Skeleton className="h-3 w-32" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-6 border-b border-hairline p-5 last:border-0"
        >
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-6 w-20" rounded="rounded-full" />
        </div>
      ))}
    </div>
  );
}

// ── Spinner ──────────────────────────────────────────────────────────────────

export function Spinner({
  className,
  label = "Loading",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span role="status" aria-live="polite" className={cn("inline-flex items-center gap-2.5", className)}>
      <Loader2 className="h-4 w-4 animate-spin text-accent" strokeWidth={2.5} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Full-panel loading state. */
export function LoadingState({
  title = "Loading",
  body,
  className,
}: {
  title?: string;
  body?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("glass flex flex-col items-center rounded-2xl px-8 py-16 text-center", className)}
    >
      <span className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent/20" />
        <Loader2 className="h-6 w-6 animate-spin text-accent" strokeWidth={2.5} aria-hidden />
      </span>
      <p className="mt-6 font-display text-lg font-semibold">{title}</p>
      {body && <p className="mt-2 max-w-sm text-caption text-fg-muted">{body}</p>}
    </div>
  );
}

// ── Empty / error / success ──────────────────────────────────────────────────

function StateShell({
  icon,
  tone,
  title,
  body,
  actions,
  className,
  role,
}: {
  icon: ReactNode;
  tone: "neutral" | "danger" | "success";
  title: string;
  body?: ReactNode;
  actions?: ReactNode;
  className?: string;
  role?: "alert" | "status";
}) {
  const reduced = useReducedMotion();

  const ring = {
    neutral: "bg-fg/[0.05] text-fg-subtle ring-hairline",
    danger: "bg-red-500/10 text-red-500 ring-red-500/25",
    success: "bg-emerald-500/10 text-emerald-500 ring-emerald-500/25",
  }[tone];

  return (
    <m.div
      role={role}
      aria-live={role === "alert" ? "assertive" : undefined}
      initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={SPRING}
      className={cn(
        "glass flex flex-col items-center rounded-2xl px-8 py-14 text-center",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-2xl ring-1",
          ring,
        )}
      >
        {icon}
      </span>
      <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
      {body && <div className="mt-3 max-w-md text-body text-fg-muted">{body}</div>}
      {actions && <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>}
    </m.div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  body,
  actions,
  icon,
  className,
}: {
  title?: string;
  body?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <StateShell
      tone="neutral"
      role="status"
      icon={icon ?? <Inbox className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
      title={title}
      body={body}
      actions={actions}
      className={className}
    />
  );
}

export function NoResultsState({
  query,
  actions,
  className,
}: {
  query?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <StateShell
      tone="neutral"
      role="status"
      icon={<SearchX className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
      title={query ? `No matches for “${query}”` : "No matches"}
      body="Try a broader term — a service name, a product like Drive, or a course like Data Science."
      actions={actions}
      className={className}
    />
  );
}

export function ErrorState({
  title = "That didn't work",
  body,
  onRetry,
  className,
}: {
  title?: string;
  body?: ReactNode;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <StateShell
      tone="danger"
      role="alert"
      icon={<AlertCircle className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
      title={title}
      body={body ?? "Something went wrong on our side. Nothing you entered has been lost."}
      actions={
        onRetry && (
          <button type="button" onClick={onRetry} className="btn-secondary">
            <RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden />
            Try again
          </button>
        )
      }
      className={className}
    />
  );
}

export function SuccessState({
  title,
  body,
  actions,
  className,
}: {
  title: string;
  body?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <StateShell
      tone="success"
      role="status"
      icon={<Check className="h-6 w-6" strokeWidth={2.5} aria-hidden />}
      title={title}
      body={body}
      actions={actions}
      className={className}
    />
  );
}

// ── Inline field error ───────────────────────────────────────────────────────

/** Compact error for use inside a form, below the submit button. */
export function InlineError({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <m.p
      role="alert"
      initial={reduced ? false : { opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={SPRING_SNAPPY}
      className="flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/[0.07]
                 px-4 py-3 text-caption text-red-500"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
      <span>{children}</span>
    </m.p>
  );
}
