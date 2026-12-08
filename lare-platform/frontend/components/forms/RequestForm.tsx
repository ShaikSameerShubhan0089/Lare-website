"use client";

import { useId, useState } from "react";
import { Honeypot } from "./FormExtras";
import { usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { postJSON } from "@/lib/utils";
import { InlineError, SuccessState } from "@/components/ui/States";
import { enquiryContext } from "@/content/enquiry";
import type { CompanyKey } from "@/content/group";

/**
 * Inline request form (workshops, internships). Posts to the existing
 * /api/leads endpoint; company, service and the chosen topic are recorded in
 * the lead's `context` field — no backend change.
 */
export function RequestForm({
  company,
  service,
  intent = "callback",
  submitLabel,
  organisationLabel = "College or organisation",
  audiences,
  detailLabel,
  detailOptions,
  messageLabel = "Anything else we should know?",
  messagePlaceholder,
  doneTitle = "Request received",
  doneBody = "We'll reply by email to confirm the details.",
}: {
  company: CompanyKey;
  service: string;
  intent?: "callback" | "proposal" | "meeting";
  submitLabel: string;
  organisationLabel?: string;
  audiences: string[];
  detailLabel: string;
  detailOptions: { group: string; items: string[] }[];
  messageLabel?: string;
  messagePlaceholder?: string;
  doneTitle?: string;
  doneBody?: string;
}) {
  const id = useId();
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);
    const fd = new FormData(e.currentTarget);
    try {
      await postJSON("/api/leads", {
        intent,
        context: enquiryContext(company, service, pathname, String(fd.get("detail") ?? "")),
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        organisation: fd.get("organisation"),
        audience: fd.get("audience"),
        message: fd.get("message"),
        fax_number: fd.get("fax_number"),
      });
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "sent") return <SuccessState title={doneTitle} body={doneBody} />;

  const field =
    "w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10";
  const label = "mb-1.5 block text-caption font-medium";

  return (
    <form onSubmit={onSubmit} className="relative space-y-4">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Full name <span className="text-accent">*</span>
          </label>
          <input id={`${id}-name`} name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email <span className="text-accent">*</span>
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-org`} className={label}>{organisationLabel}</label>
          <input id={`${id}-org`} name="organisation" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-audience`} className={label}>I am</label>
          <select id={`${id}-audience`} name="audience" defaultValue={audiences[0]} className={field}>
            {audiences.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-detail`} className={label}>{detailLabel}</label>
          <select id={`${id}-detail`} name="detail" defaultValue="" className={field}>
            <option value="">Not sure yet</option>
            {detailOptions.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.items.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={label}>
          {messageLabel} <span className="text-fg-muted">(optional)</span>
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} placeholder={messagePlaceholder} className={field} />
      </div>

      {error && <InlineError>{error}</InlineError>}

      <button type="submit" disabled={state === "sending"} className="btn-primary w-full sm:w-auto">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />}
        {state === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-caption text-fg-muted">
        We use this only to respond to your request. See our{" "}
        <a href="/legal/privacy" className="text-accent underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
}
