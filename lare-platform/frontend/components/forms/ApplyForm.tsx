"use client";

import { useState } from "react";
import { PrivacyNote } from "./FormExtras";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Loader2, Upload } from "lucide-react";
import { InlineError, LoadingState, SuccessState } from "@/components/ui/States";
import { useAuth } from "@/context/AuthContext";
import type { Job } from "@/content/careers";

/** Only what the form shows; the page passes open roles, already gated on the server. */
export type ApplyJob = Pick<Job, "slug" | "title" | "department" | "location">;
import { API_BASE, apiErrorMessage, cn } from "@/lib/utils";

const STEPS = ["Personal", "Education", "Experience", "Application"] as const;
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export function ApplyForm({ jobs }: { jobs: ApplyJob[] }) {
  const { user, token, isLoading } = useAuth();
  const searchParams = useSearchParams();
  const jobSlug = searchParams.get("job");
  const targetJob = jobs.find((j) => j.slug === jobSlug);

  const [step, setStep] = useState(0);
  const [isFresher, setIsFresher] = useState(true);
  const [resume, setResume] = useState<File | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  if (isLoading) {
    return <LoadingState className="mx-auto max-w-xl" title="Checking your session" />;
  }

  // Auth gate. Applications are tied to an account so candidates can track them.
  if (!user || !token) {
    const next = jobSlug ? `/careers/apply?job=${jobSlug}` : "/careers/apply";
    return (
      <div className="glass mx-auto max-w-xl rounded-2xl p-8">
        <h2 className="font-display text-2xl">Sign in to apply</h2>
        <p className="prose-editorial mt-3">
          Applications are tied to an account so you can track their status and reuse
          your details next time. It takes a minute to create one.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/auth/register?next=${encodeURIComponent(next)}`}
            className="btn-primary"
          >
            Create an account
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link
            href={`/auth/login?next=${encodeURIComponent(next)}`}
            className="btn-secondary"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  if (state === "sent") {
    return (
      <SuccessState
        className="mx-auto max-w-xl"
        title="Application submitted"
        body="We reply to every application, including rejections. Expect to hear from us within about two weeks."
        actions={
          <>
            <Link href="/auth/dashboard" className="btn-primary">
              Track your application
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link href="/careers" className="btn-secondary">
              Other openings
            </Link>
          </>
        }
      />
    );
  }

  function handleResume(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setError(null);

    if (!file) {
      setResume(null);
      return;
    }
    // Validate client-side too — the backend enforces the same rules, but failing
    // here saves the candidate a wasted upload on a slow connection.
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Your résumé must be a PDF.");
      setResume(null);
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setError("Your résumé must be under 5 MB.");
      setResume(null);
      return;
    }
    setResume(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!resume) {
      setError("Please attach your résumé as a PDF.");
      return;
    }

    setState("sending");
    setError(null);

    // Multipart, because of the file. Field names match the FastAPI /api/jobs/apply
    // signature exactly.
    const fd = new FormData(e.currentTarget);
    fd.set("is_fresher", String(isFresher));
    fd.set("resume", resume);
    // The API looks the role up by slug. (Previously this sent the list position
    // as job_id, which the API rejected because it expects a UUID.)
    if (targetJob) fd.set("job_slug", targetJob.slug);

    // Strip empty optional fields so FastAPI doesn't coerce "" into a number.
    for (const [key, value] of Array.from(fd.entries())) {
      if (value === "") fd.delete(key);
    }

    try {
      const res = await fetch(`${API_BASE}/api/jobs/apply`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(apiErrorMessage(data, "Submission failed."));
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Submission failed.");
    }
  }

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Step rail */}
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          {targetJob && (
            <div className="glass mb-8 rounded-2xl p-5">
              <p className="eyebrow mb-2">Applying for</p>
              <p className="font-display text-lg leading-snug">{targetJob.title}</p>
              <p className="mt-1 font-mono text-eyebrow uppercase text-fg-muted">
                {targetJob.department} · {targetJob.location}
              </p>
            </div>
          )}

          <ol className="space-y-0">
            {STEPS.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  className={cn(
                    "flex w-full items-center gap-3 border-l-2 py-3 pl-4 text-left transition-colors",
                    i === step
                      ? "border-accent text-fg"
                      : "border-hairline text-fg-muted hover:text-fg",
                  )}
                >
                  <span className="font-mono text-eyebrow uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm">{label}</span>
                  {i < step && (
                    <Check className="ml-auto h-3.5 w-3.5 text-accent" strokeWidth={2} />
                  )}
                </button>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-caption text-fg-muted">
            Signed in as{" "}
            <span className="text-fg">
              {user.first_name} {user.last_name}
            </span>
          </p>
        </div>
      </div>

      {/* Form — all steps stay mounted so nothing is lost when navigating back */}
      <form onSubmit={handleSubmit} className="lg:col-span-9">
        <fieldset className={step === 0 ? "block" : "hidden"}>
          <legend className="mb-6 font-display text-display-4">Personal details</legend>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Date of birth" name="dob" type="date" />
              <Select label="Gender" name="gender" options={["Prefer not to say", "Female", "Male", "Other"]} />
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="City" name="city" required />
              <Field label="State" name="state" required />
              <Field label="Country" name="country" defaultValue="India" required />
            </div>
          </div>
        </fieldset>

        <fieldset className={step === 1 ? "block" : "hidden"}>
          <legend className="mb-6 font-display text-display-4">Education</legend>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Highest degree" name="degree" required placeholder="B.Tech, M.Tech, MCA…" />
              <Field label="Branch / specialisation" name="branch" placeholder="Computer Science" />
            </div>
            <Field label="Institution" name="institution" required />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Graduation year" name="graduation_year" type="number" required />
              <Field label="CGPA or percentage" name="gpa" placeholder="8.4 or 78%" />
            </div>
          </div>
        </fieldset>

        <fieldset className={step === 2 ? "block" : "hidden"}>
          <legend className="mb-6 font-display text-display-4">Experience</legend>

          <div className="mb-6 flex gap-2" role="group" aria-label="Experience level">
            {[
              { label: "I'm a fresher", value: true },
              { label: "I have experience", value: false },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setIsFresher(opt.value)}
                aria-pressed={isFresher === opt.value}
                className={cn(
                  "rounded border px-4 py-2 text-sm transition-colors",
                  isFresher === opt.value
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-hairline text-fg-muted hover:border-fg hover:text-fg",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {!isFresher && (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Current company" name="current_company" />
                <Field label="Current role" name="current_role" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Years of experience" name="experience_years" type="number" step="0.5" />
                <Field label="Notice period (days)" name="notice_period" type="number" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Current CTC (₹ lakh p.a.)" name="current_ctc" type="number" step="0.1" />
                <Field label="Expected CTC (₹ lakh p.a.)" name="expected_ctc" type="number" step="0.1" />
              </div>
            </div>
          )}

          {isFresher && (
            <p className="prose-editorial text-caption">
              Nothing more needed here. Six of our current team joined as freshers or
              interns — the portfolio section on the next step matters far more than
              this one.
            </p>
          )}
        </fieldset>

        <fieldset className={step === 3 ? "block" : "hidden"}>
          <legend className="mb-6 font-display text-display-4">Your application</legend>
          <div className="space-y-5">
            <div>
              <label htmlFor="apply-skills" className="mb-1.5 block text-caption font-medium">
                Skills<span className="text-accent"> *</span>
              </label>
              <textarea
                id="apply-skills"
                name="skills"
                required
                rows={3}
                placeholder="Comma-separated. Be honest about level — we will ask about anything listed here."
                className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="LinkedIn URL" name="linkedin_url" type="url" placeholder="https://linkedin.com/in/…" />
              <Field label="Portfolio / GitHub URL" name="portfolio_url" type="url" placeholder="https://github.com/…" />
            </div>

            <Select
              label="How did you hear about us?"
              name="how_heard"
              options={["Website", "LinkedIn", "Campus programme", "Referral", "Job board", "Other"]}
            />

            {/* Résumé */}
            <div>
              <label htmlFor="apply-resume" className="mb-1.5 block text-caption font-medium">
                Résumé (PDF, max 5 MB)<span className="text-accent"> *</span>
              </label>
              <label
                htmlFor="apply-resume"
                className="flex cursor-pointer items-center gap-3 rounded border border-dashed
                           border-hairline bg-surface px-4 py-5 transition-colors hover:border-accent"
              >
                <Upload className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.5} aria-hidden />
                <span className="text-sm text-fg-muted">
                  {resume ? (
                    <span className="text-fg">{resume.name}</span>
                  ) : (
                    "Choose a PDF file"
                  )}
                </span>
              </label>
              <input
                id="apply-resume"
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResume}
                className="sr-only"
              />
            </div>

            <div>
              <label htmlFor="apply-cover" className="mb-1.5 block text-caption font-medium">
                Anything you want to tell us <span className="text-fg-muted">(optional)</span>
              </label>
              <textarea
                id="apply-cover"
                name="cover_letter"
                rows={6}
                placeholder="We read these. A specific paragraph about why this role and what you'd own beats a page of generalities."
                className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
              />
            </div>
          </div>
        </fieldset>

        {error && (
          <div className="mt-6">
            <InlineError>{error}</InlineError>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-hairline pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="btn-secondary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="btn-primary"
            >
              Continue
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          ) : (
            <button type="submit" disabled={state === "sending"} className="btn-primary">
              {state === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              ) : (
                <Check className="h-4 w-4" strokeWidth={1.5} />
              )}
              {state === "sending" ? "Submitting…" : "Submit application"}
            </button>
          )}
        </div>
        <PrivacyNote
          purpose="assess your application. Your résumé is stored privately and is never publicly accessible"
          className="mt-6"
        />
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  defaultValue,
  step,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
  step?: string;
}) {
  return (
    <div>
      <label htmlFor={`apply-${name}`} className="mb-1.5 block text-caption font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={`apply-${name}`}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        step={step}
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label htmlFor={`apply-${name}`} className="mb-1.5 block text-caption font-medium">
        {label}
      </label>
      <select
        id={`apply-${name}`}
        name={name}
        defaultValue={options[0]}
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
