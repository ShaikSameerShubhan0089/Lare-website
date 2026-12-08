"use client";

import { useState } from "react";
import { Honeypot } from "./FormExtras";
import { ArrowRight, Loader2 } from "lucide-react";
import { postJSON } from "@/lib/utils";
import { InlineError, SuccessState } from "@/components/ui/States";
import { serviceOptions } from "@/content/enquiry";

/**
 * Step 1 picks the path; step 2 shows only that path's subjects. The contact
 * API has no `context` field, so company and service are recorded in its
 * existing `subject` field in the same format the lead forms use:
 *   "company=<name>; service=<subject>; page=/contact"
 */
const PATHS = {
  software: {
    label: "Software project",
    company: "Lare Consulting and Technologies",
    subjects: serviceOptions.parent,
  },
  training: {
    label: "Training, workshop or internship",
    company: "LARE Cloud Solutions",
    subjects: serviceOptions["cloud-solutions"],
  },
  other: {
    label: "Something else",
    company: "LARE group",
    subjects: ["Partnership", "Media enquiry", "Careers", "Website feedback", "Something else"],
  },
} as const;
type PathKey = keyof typeof PATHS;

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [path, setPath] = useState<PathKey | null>(null);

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
        subject: path
          ? `company=${PATHS[path].company}; service=${fd.get("subject")}; page=/contact`.slice(0, 255)
          : fd.get("subject"),
        message: fd.get("message"),
        fax_number: fd.get("fax_number"),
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
        body="It goes to the team that handles that subject. We'll reply by email."
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5">
      <Honeypot />
      <fieldset>
        <legend className="mb-2 block text-caption font-medium">
          What do you need?<span className="text-accent"> *</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(PATHS) as PathKey[]).map((key) => (
            <label
              key={key}
              className={
                "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm transition-colors " +
                (path === key ? "border-accent bg-accent/[0.06] text-fg" : "border-hairline text-fg-muted hover:border-fg-subtle")
              }
            >
              <input
                type="radio"
                name="path"
                value={key}
                required
                checked={path === key}
                onChange={() => setPath(key)}
                className="accent-[rgb(var(--accent))]"
              />
              {PATHS[key].label}
            </label>
          ))}
        </div>
      </fieldset>

      {path && (
        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-caption font-medium">
            Subject<span className="text-accent"> *</span>
          </label>
          <select
            key={path}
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
            {PATHS[path].subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {path !== "other" && (
            <p className="mt-1.5 text-caption text-fg-muted">Goes to {PATHS[path].company}</p>
          )}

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


        </div>
      )}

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
