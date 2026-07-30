import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";

/** Shared frame for login and register — split layout, ink panel on the right. */
export function AuthShell({
  eyebrow,
  title,
  intro,
  children,
  altPrompt,
  altLabel,
  altHref,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
  altPrompt: string;
  altLabel: string;
  altHref: string;
}) {
  return (
    <div className="grid min-h-[calc(100vh-72px)] grid-cols-1 lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-gutter py-16">
        <div className="w-full max-w-md">
          <p className="section-index mb-6">{eyebrow}</p>
          <h1 className="text-display-3">{title}</h1>
          <p className="prose-editorial mt-4 text-caption">{intro}</p>

          <div className="mt-10">{children}</div>

          <p className="mt-8 border-t border-hairline pt-6 text-caption text-fg-muted">
            {altPrompt}{" "}
            <Link href={altHref} className="text-accent underline underline-offset-4">
              {altLabel}
            </Link>
          </p>
        </div>
      </div>

      {/* Ink side — value inversion rather than a stock photograph */}
      <div className="surface-dark noise hidden flex-col justify-between p-12 lg:flex">
        <Logo variant="full" onInk width={150} />

        <div>
          <p className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">
            <span className="text-fg-muted">We prepare students. </span>
            <span className="text-fg-muted">We empower institutions. </span>
            <span className="text-fg">We enable employers.</span>
          </p>
          <p className="mt-8 max-w-md text-body text-fg-muted">
            Six of our current team joined as freshers or interns. If you can show us
            something you built, the rest of your CV matters much less than you think.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 border-t border-hairline pt-6">
          <Link href="/careers" className="font-mono text-eyebrow uppercase text-fg-muted hover:text-accent">
            Open roles
          </Link>
          <Link href="/about" className="font-mono text-eyebrow uppercase text-fg-muted hover:text-accent">
            About LARE
          </Link>
          <Link href="/legal/privacy" className="font-mono text-eyebrow uppercase text-fg-muted hover:text-accent">
            Privacy
          </Link>
        </div>
      </div>
    </div>
  );
}
