"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAuth, type AuthUser } from "@/context/AuthContext";
import { postJSON } from "@/lib/utils";
import { InlineError } from "@/components/ui/States";

type LoginResponse = { access_token: string; user: AuthUser };

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/auth/dashboard";

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const fd = new FormData(e.currentTarget);
    try {
      const data = await postJSON<LoginResponse>("/api/auth/login", {
        email: fd.get("email"),
        password: fd.get("password"),
      });
      login(data.access_token, data.user);
      router.push(next);
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : "Sign in failed.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="login-email" className="mb-1.5 block text-caption font-medium">
          Email<span className="text-accent"> *</span>
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="mb-1.5 block text-caption font-medium">
          Password<span className="text-accent"> *</span>
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
        />
      </div>

      {error && <InlineError>{error}</InlineError>}

      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
        ) : (
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        )}
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
