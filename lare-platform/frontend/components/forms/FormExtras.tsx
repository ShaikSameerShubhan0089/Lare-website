/**
 * Shared form pieces.
 *
 * Honeypot — an input people never see or reach: off-screen, hidden from
 * assistive technology, out of the tab order, autofill off. Bots that fill
 * every field fill it; the API then replies "received" and stores nothing.
 * Send its value as `fax_number` (see backend/security.py).
 *
 * PrivacyNote — the short notice every form that collects personal data shows.
 */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0">
      <label>
        Fax number
        <input type="text" name="fax_number" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function PrivacyNote({ purpose = "respond to you", className = "" }: { purpose?: string; className?: string }) {
  return (
    <p className={`text-caption text-fg-muted ${className}`}>
      We use what you send only to {purpose}. See our{" "}
      <a href="/legal/privacy" className="text-accent underline underline-offset-2">
        privacy policy
      </a>
      .
    </p>
  );
}
