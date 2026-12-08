"use client";

import { useState } from "react";
import { Honeypot, PrivacyNote } from "./FormExtras";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { postJSON } from "@/lib/utils";
import { InlineError } from "@/components/ui/States";

/** Surface-aware — inherits its colours from whichever band it lands in. */
export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get("email");
    setState("sending");
    setError(null);
    try {
      await postJSON("/api/newsletter/subscribe", { email, fax_number: fd.get("fax_number") });
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Subscription failed.");
    }
  }

  if (state === "sent") {
    return (
      <p className="flex items-center gap-2.5 text-sm text-fg">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/15">
          <Check className="h-3.5 w-3.5 text-gold-400" strokeWidth={2.5} />
        </span>
        Subscribed. Confirmation is on its way.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md">
      <Honeypot />
      <div className="flex gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@organisation.in"
          className="w-full rounded-full border border-hairline bg-surface/50 px-5 py-3 text-sm
                     backdrop-blur-sm transition-colors placeholder:text-fg-subtle
                     focus:border-accent/50"
        />
        <button type="submit" disabled={state === "sending"} className="btn-primary shrink-0 !px-5">
          {state === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
          ) : (
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          )}
          <span className="sr-only">Subscribe</span>
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-caption text-gold-400">
          {error}
        </p>
      )}
      <PrivacyNote purpose="send you the newsletter, and you can unsubscribe at any time" className="mt-3" />
    </form>
  );
}
