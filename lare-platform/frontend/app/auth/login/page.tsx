import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Suspense } from "react";
import { AuthShell } from "@/components/forms/AuthShell";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = pageMeta({
  title: "Sign in",
  description: "Sign in to your LARE careers account.",
  path: "/auth/login",
  noindex: true,
});

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Careers account"
      title="Sign in."
      intro="This is your careers account — it tracks job applications. Product access to LARE LMS or LARE Drive is provisioned separately by your institution or employer."
      altPrompt="Don't have an account?"
      altLabel="Create one"
      altHref="/auth/register"
    >
      <Suspense fallback={<p className="text-caption text-fg-muted">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
