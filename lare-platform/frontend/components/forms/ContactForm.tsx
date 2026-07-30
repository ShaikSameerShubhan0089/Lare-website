"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { postJSON } from "@/lib/utils";
import { InlineError, SuccessState } from "@/components/ui/States";

const SUBJECTS = [
  "Training for our institution",
  "Internship programmes",
  "Recruitment / hiring drive",
  "Consulting engagement",
  "LARE LMS",
  "LARE Drive",
  "Government programme / tender",
  "Partnership",
  "Careers",
  "Media enquiry",
  "Something else",
];

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);

    const fd = new FormData(e.currentTarget);
    try {
      await postJSON("/api/contact", {
        first_name: fd.get("first_name"),
        last_name: fd.get("last_name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        company: fd.get("company"),
        subject: fd.get("subject"),
        message: fd.get("message"),
      });
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "sent") {
    return (
      <SuccessState
        title="Message received"
        body="It routes straight to whoever handles that subject — not a shared inbox nobody owns. Expect a reply within one working day."
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="first_name" required autoComplete="given-name" />
        <Field label="Last name" name="last_name" required autoComplete="family-name" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <Field
        label="Organisation"
        name="company"
        autoComplete="organization"
        hint="College, department, company — whatever applies"
      />

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-caption font-medium">
          What&apos;s this about?<span className="text-accent"> *</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          required
          defaultValue=""
          className="w-full rounded border border-hairline bg-surface px-3 py-2.5
                     text-sm transition-colors focus:border-accent"
        >
          <option value="" disabled>
            Select a subject
          </option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-caption font-medium">
          Your message<span className="text-accent"> *</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          placeholder="The more specific you are about the outcome you need and the constraints you're under, the more useful our first reply will be."
          className="w-full rounded border border-hairline bg-surface px-3 py-2.5
                     text-sm transition-colors focus:border-accent"
        />
      </div>

      {error && <InlineError>{error}</InlineError>}

      <button type="submit" disabled={state === "sending"} className="btn-primary">
        {state === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
        ) : (
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        )}
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p className="text-caption text-fg-muted">
        We use what you send here only to respond. We don&apos;t add you to a
        mailing list without asking. See our{" "}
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
      <label htmlFor={`contact-${name}`} className="mb-1.5 block text-caption font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-describedby={hint ? `contact-${name}-hint` : undefined}
        className="w-full rounded border border-hairline bg-surface px-3 py-2.5
                   text-sm transition-colors focus:border-accent"
      />
      {hint && (
        <p id={`contact-${name}-hint`} className="mt-1 text-caption text-fg-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
