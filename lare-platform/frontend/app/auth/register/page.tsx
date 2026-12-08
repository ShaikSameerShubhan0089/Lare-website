import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Suspense } from "react";
import { AuthShell } from "@/components/forms/AuthShell";
import { RegisterForm } from "@/components/forms/RegisterForm";

export const metadata: Metadata = pageMeta({
  title: "Create an account",
  description: "Create a LARE careers account to apply for roles and track applications.",
  path: "/auth/register",
  noindex: true,
});

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Careers account"
      title="Create an account."
      intro="So you can track applications and reuse your details next time. It gives you no access to LARE LMS or LARE Drive — those are provisioned by your institution or employer."
      altPrompt="Already have an account?"
      altLabel="Sign in"
      altHref="/auth/login"
    >
      <Suspense fallback={<p className="text-caption text-fg-muted">Loading…</p>}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
