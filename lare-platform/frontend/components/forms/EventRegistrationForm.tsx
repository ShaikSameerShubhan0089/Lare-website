"use client";

import { useEffect, useState } from "react";
import { Honeypot, PrivacyNote } from "./FormExtras";
import { ArrowRight, CalendarX, Loader2 } from "lucide-react";
import { postJSON } from "@/lib/utils";
import { EmptyState, InlineError, SuccessState } from "@/components/ui/States";

export function EventRegistrationForm({
  eventSlug,
  eventTitle,
  open,
  closesAt,
  past = false,
}: {
  eventSlug: string;
  eventTitle: string;
  open: boolean;
  /** ISO timestamp after which registration closes, checked in the browser too. */
  closesAt?: string;
  past?: boolean;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  // The page is regenerated hourly; this closes the form the moment the event
  // ends even on a page served from cache. The backend refuses late entries too.
  const [expired, setExpired] = useState(past);
  useEffect(() => {
    if (closesAt && Date.now() > new Date(closesAt).getTime()) setExpired(true);
  }, [closesAt]);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);

    const fd = new FormData(e.currentTarget);
    try {
      await postJSON("/api/events/register", {
        event_slug: eventSlug,
        fax_number: fd.get("fax_number"),
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        organisation: fd.get("organisation"),
        role: fd.get("role"),
        notes: fd.get("notes"),
      });
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Registration failed.");
    }
  }

  if (expired) {
    return (
      <EmptyState
        icon={<CalendarX className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
        title="This event has finished"
        body="Registration is closed."
      />
    );
  }

  if (!open) {
    return (
      <EmptyState
        icon={<CalendarX className="h-6 w-6" strokeWidth={1.5} aria-hidden />}
        title="Registration closed"
        body="This cohort has closed. Join the newsletter and we'll tell you when the next one opens."
      />
    );
  }

  if (state === "sent") {
    return (
      <SuccessState
        title="You're registered"
        body="A confirmation with joining instructions is on its way. If it hasn't arrived within an hour, check spam then email us."
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass relative rounded-2xl p-7"
      aria-label={`Register for ${eventTitle}`}
    >
      <Honeypot />
      <h2 className="font-display text-xl">Register</h2>
      <p className="mt-2 text-caption text-fg-muted">
        Takes under a minute. We only use this to run the event.
      </p>

      <div className="mt-6 space-y-4">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
        <Field
          label="Institution / organisation"
          name="organisation"
          required
          autoComplete="organization"
        />

        <div>
          <label htmlFor="reg-role" className="mb-1.5 block text-caption font-medium">
            You are a<span className="text-accent"> *</span>
          </label>
          <select
            id="reg-role"
            name="role"
            required
            defaultValue="Student"
            className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
          >
            {["Student", "Faculty", "Working professional", "Placement officer", "Other"].map(
              (r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ),
            )}
          </select>
        </div>

        <div>
          <label htmlFor="reg-notes" className="mb-1.5 block text-caption font-medium">
            Anything we should know? <span className="text-fg-muted">(optional)</span>
          </label>
          <textarea
            id="reg-notes"
            name="notes"
            rows={2}
            className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
            placeholder="Accessibility needs, dietary requirements, prior experience."
          />
        </div>
      </div>

      {error && (
        <div className="mt-4">
          <InlineError>{error}</InlineError>
        </div>
      )}

      <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full">
        {state === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
        ) : (
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        )}
        {state === "sending" ? "Registering…" : "Confirm registration"}
      </button>
      <PrivacyNote purpose="run the event and contact you about it" className="mt-4" />
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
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
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
      />
    </div>
  );
}
