"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAuth, type AuthUser } from "@/context/AuthContext";
import { postJSON } from "@/lib/utils";
import { InlineError } from "@/components/ui/States";

type RegisterResponse = { access_token: string; user: AuthUser };

const MIN_PASSWORD = 8;

export function RegisterForm() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/auth/dashboard";

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") ?? "");
    const confirm = String(fd.get("confirm") ?? "");

    // Check locally first — a round trip to be told the passwords differ is rude.
    if (password.length < MIN_PASSWORD) {
      setError(`Password must be at least ${MIN_PASSWORD} characters.`);
      return;
    }
    if (password !== confirm) {
      setError("Passwords don't match.");
      return;
    }

    setBusy(true);
    try {
      const data = await postJSON<RegisterResponse>("/api/auth/register", {
        first_name: fd.get("first_name"),
        last_name: fd.get("last_name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        password,
      });
      login(data.access_token, data.user);
      router.push(next);
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : "Registration failed.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="first_name" required autoComplete="given-name" />
        <Field label="Last name" name="last_name" required autoComplete="family-name" />
      </div>

      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />

      <Field
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
        hint={`At least ${MIN_PASSWORD} characters.`}
      />
      <Field
        label="Confirm password"
        name="confirm"
        type="password"
        required
        autoComplete="new-password"
      />

      {error && <InlineError>{error}</InlineError>}

      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
        ) : (
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        )}
        {busy ? "Creating account…" : "Create account"}
      </button>

      <p className="text-caption text-fg-muted">
        By creating an account you agree to our{" "}
        <a href="/legal/terms" className="text-accent underline underline-offset-2">
          terms
        </a>{" "}
        and{" "}
        <a href="/legal/privacy" className="text-accent underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={`reg-${name}`} className="mb-1.5 block text-caption font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={`reg-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-describedby={hint ? `reg-${name}-hint` : undefined}
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
      />
      {hint && (
        <p id={`reg-${name}-hint`} className="mt-1 text-caption text-fg-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
