"use client";

import { useState, type ReactNode } from "react";
import { Honeypot } from "./FormExtras";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Loader2, X } from "lucide-react";
import { cn, postJSON } from "@/lib/utils";
import { InlineError, SuccessState } from "@/components/ui/States";
import { companies } from "@/content/group";
import { NOT_SURE, enquiryContext, serviceOptions, type Enquiry } from "@/content/enquiry";

export type LeadIntent = "demo" | "callback" | "proposal" | "meeting" | "brochure";

const INTENT: Record<
  LeadIntent,
  { title: string; blurb: string; submit: string; done: string }
> = {
  demo: {
    title: "Book a demo",
    blurb:
      "A working environment with your own scenario, not a slide deck. Thirty minutes, and we will tell you if it is a bad fit.",
    submit: "Request demo",
    done: "We'll be in touch within one working day to schedule it.",
  },
  callback: {
    title: "Request a callback",
    blurb: "Tell us when suits and roughly what it's about. We'll call.",
    submit: "Request callback",
    done: "We'll call you at the time you indicated.",
  },
  proposal: {
    title: "Request a proposal",
    blurb:
      "Describe the outcome you need. We'll send scope, timeline and indicative cost — including what we'd advise against.",
    submit: "Request proposal",
    done: "We'll come back with questions first, then a written proposal.",
  },
  meeting: {
    title: "Schedule a meeting",
    blurb: "Pick a rough window and we'll confirm a slot.",
    submit: "Request meeting",
    done: "We'll confirm a slot by email.",
  },
  brochure: {
    title: "Download",
    blurb: "Tell us where to send it and it'll be in your inbox shortly.",
    submit: "Send it to me",
    done: "Check your inbox — it's on the way.",
  },
};

const AUDIENCES = [
  "College / University",
  "Government department",
  "Enterprise",
  "MSME / Startup",
  "Student",
  "Other",
];

export function LeadDialogTrigger({
  intent,
  label,
  className,
  context,
  enquiry,
}: {
  intent: LeadIntent;
  label: ReactNode;
  className?: string;
  /** e.g. "LARE Drive" or a download id — recorded with the lead. */
  context?: string;
  /**
   * Company (and optionally a preselected service) this enquiry is for. Adds a
   * service picker to the form and records "company=…; service=…; page=…" as
   * the lead's context. Takes precedence over `context`.
   */
  enquiry?: Enquiry;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={cn(className ?? "btn-primary")}>
        {label}
      </Dialog.Trigger>
      <LeadDialogContent
        intent={intent}
        context={context}
        enquiry={enquiry}
        onDone={() => setOpen(false)}
      />
    </Dialog.Root>
  );
}

function LeadDialogContent({
  intent,
  context,
  enquiry,
  onDone,
}: {
  intent: LeadIntent;
  context?: string;
  enquiry?: Enquiry;
  onDone: () => void;
}) {
  const copy = INTENT[intent];
  const pathname = usePathname();
  const options = enquiry ? serviceOptions[enquiry.company] : [];
  const preselected =
    enquiry?.service && options.includes(enquiry.service) ? enquiry.service : NOT_SURE;
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);

    const fd = new FormData(e.currentTarget);
    try {
      if (intent === "brochure") {
        // Document requests go to the downloads endpoint so the file (or a
        // "not published yet" note) is emailed and the request is attributed
        // to a specific document.
        await postJSON("/api/downloads/request", {
          document_id: context ?? "company-profile",
          email: fd.get("email"),
          name: fd.get("name"),
          organisation: fd.get("organisation"),
          fax_number: fd.get("fax_number"),
        });
      } else {
        await postJSON("/api/leads", {
          intent,
          context: enquiry
            ? enquiryContext(enquiry.company, String(fd.get("service") ?? NOT_SURE), pathname, enquiry.detail)
            : (context ?? null),
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          organisation: fd.get("organisation"),
          audience: fd.get("audience"),
          message: fd.get("message"),
          fax_number: fd.get("fax_number"),
        });
      }
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/60" />
      <Dialog.Content
        className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100vw-2rem)] max-w-lg
                   -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl
                   border border-hairline bg-surface p-6 shadow-float sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <Dialog.Title className="font-display text-2xl">{copy.title}</Dialog.Title>
            <Dialog.Description className="mt-2 text-caption text-fg-muted">
              {state === "sent" ? copy.done : copy.blurb}
            </Dialog.Description>
          </div>
          <Dialog.Close
            className="-mr-2 -mt-2 rounded p-2 text-fg-muted transition-colors hover:text-fg"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </Dialog.Close>
        </div>

        {state === "sent" ? (
          <SuccessState
            title="Request received"
            body={copy.done}
            actions={
              <button type="button" onClick={onDone} className="btn-primary">
                Close
              </button>
            }
          />
        ) : (
          <form onSubmit={handleSubmit} className="relative space-y-4">
            <Honeypot />
            <Field label="Full name" name="name" required autoComplete="name" />
            <Field label="Work email" name="email" type="email" required autoComplete="email" />

            {enquiry && (
              <div>
                <label htmlFor="lead-service" className="mb-1.5 block text-caption font-medium">
                  Service
                </label>
                <select
                  id="lead-service"
                  name="service"
                  defaultValue={preselected}
                  className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
                >
                  {options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-caption text-fg-muted">
                  Enquiry for {companies[enquiry.company].name}
                </p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
              <Field label="Organisation" name="organisation" autoComplete="organization" />
            </div>

            <div>
              <label htmlFor="lead-audience" className="mb-1.5 block text-caption font-medium">
                I&apos;m enquiring as
              </label>
              <select
                id="lead-audience"
                name="audience"
                defaultValue={AUDIENCES[0]}
                className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
              >
                {AUDIENCES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="lead-message" className="mb-1.5 block text-caption font-medium">
                What are you trying to achieve?{" "}
                <span className="text-fg-muted">(optional)</span>
              </label>
              <textarea
                id="lead-message"
                name="message"
                rows={3}
                className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
                placeholder="The more specific, the more useful our first reply will be."
              />
            </div>

            {error && <InlineError>{error}</InlineError>}

            <button
              type="submit"
              disabled={state === "sending"}
              className="btn-primary w-full"
            >
              {state === "sending" && (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              )}
              {state === "sending" ? "Sending…" : copy.submit}
            </button>

            <p className="text-caption text-fg-muted">
              We use this only to respond to your enquiry. See our{" "}
              <a href="/legal/privacy" className="text-accent underline underline-offset-2">
                privacy policy
              </a>
              .
            </p>
          </form>
        )}
      </Dialog.Content>
    </Dialog.Portal>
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
      <label htmlFor={`lead-${name}`} className="mb-1.5 block text-caption font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={`lead-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-sm transition-all duration-200 placeholder:text-fg-subtle focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
      />
    </div>
  );
}
