"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Briefcase, LogOut } from "lucide-react";
import { EmptyState, ErrorState, SkeletonTable } from "@/components/ui/States";
import { useAuth } from "@/context/AuthContext";
import { API_BASE, cn, formatDate } from "@/lib/utils";

type Application = {
  id: number;
  status: string;
  applied_at: string;
  job_title: string;
  cover_letter: string | null;
};

/** Status → visual weight. `submitted` is neutral; terminal states are emphasised. */
const STATUS_STYLE: Record<string, string> = {
  submitted: "border-hairline text-fg-muted",
  reviewing: "border-accent/40 bg-accent/10 text-accent",
  shortlisted: "border-accent/40 bg-accent/10 text-accent",
  hired: "border-accent bg-accent text-fg",
  rejected: "border-hairline text-fg-muted",
};

export function DashboardClient() {
  const { user, token, isLoading, logout } = useAuth();
  const router = useRouter();
  const [apps, setApps] = useState<Application[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/api/jobs/my-applications`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        logout();
        router.push("/auth/login?next=/auth/dashboard");
        return;
      }
      if (!res.ok) throw new Error("Couldn't load your applications.");
      setApps((await res.json()) as Application[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, [token, logout, router]);

  useEffect(() => {
    if (isLoading) return;
    if (!user || !token) {
      router.push("/auth/login?next=/auth/dashboard");
      return;
    }
    void load();
  }, [isLoading, user, token, router, load]);

  if (isLoading || !user) {
    return (
      <div className="container-grid py-24">
        {/* The only thing in the server HTML: no account data before sign-in. */}
        <h1 className="font-mono text-eyebrow uppercase text-fg-muted">Loading your applications…</h1>
      </div>
    );
  }

  return (
    <div className="container-grid py-16 md:py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <p className="section-index mb-4">Careers account</p>
          <h1 className="text-display-3">
            {user.first_name} {user.last_name}
          </h1>
          <p className="mt-2 text-caption text-fg-muted">{user.email}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            router.push("/");
          }}
          className="btn-secondary"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.5} />
          Sign out
        </button>
      </div>

      <h2 className="mb-6 font-display text-display-4">Your applications</h2>

      {error && <ErrorState body={error} onRetry={() => void load()} />}

      {/* Skeleton mirrors the real table's shape, so the layout doesn't shift
          when the data lands. */}
      {!error && apps === null && <SkeletonTable rows={3} />}

      {!error && apps?.length === 0 && (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
          title="No applications yet"
          body="Have a look at what's open — every listing states the experience band and whether it involves travel."
          actions={
            <Link href="/careers" className="btn-primary">
              Browse open roles
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          }
        />
      )}

      {!error && apps && apps.length > 0 && (
        <div className="overflow-x-auto">
          <table className="table-editorial min-w-[560px]">
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Applied</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app.id}>
                  <td>{app.job_title}</td>
                  <td>{formatDate(app.applied_at)}</td>
                  <td>
                    <span
                      className={cn(
                        "inline-flex rounded-sm border px-2 py-1 font-mono text-eyebrow uppercase",
                        STATUS_STYLE[app.status] ?? "border-hairline text-fg-muted",
                      )}
                    >
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-10 border-t border-hairline pt-6 text-caption text-fg-muted">
        We reply to every application, including rejections. If it has been more than
        three weeks,{" "}
        <Link href="/contact" className="text-accent underline underline-offset-4">
          chase us
        </Link>{" "}
        — that is a failure on our side, not an imposition on yours.
      </p>
    </div>
  );
}
