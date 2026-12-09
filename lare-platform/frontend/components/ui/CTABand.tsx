import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { LeadDialogTrigger, type LeadIntent } from "@/components/forms/LeadDialog";
import type { Enquiry } from "@/content/enquiry";

/** Closing CTA. Always a dark band, so every page ends on the same note. */
export function CTABand({
  title = "Let's build the bridge.",
  intro = "Whether you run a campus, a department, or a hiring pipeline, the first conversation is free and specific to your situation.",
  primaryLabel = "Book a demo",
  primaryIntent = "demo",
  enquiry,
  secondaryHref = "/contact",
  secondaryLabel = "Talk to our team",
}: {
  title?: string;
  intro?: string;
  primaryLabel?: string;
  primaryIntent?: LeadIntent;
  /** Company/service the primary button's enquiry is for. */
  enquiry?: Enquiry;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <Section tone="dark" backdrop="aurora">
      <Reveal variant="scale">
        <div className="glass border-gradient relative overflow-hidden rounded-[2rem] px-8 py-16 text-center md:px-16 md:py-24">
          {/* Centre glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 -translate-y-1/2 blur-3xl"
            style={{
              background: "radial-gradient(ellipse, rgb(245 182 13 / 0.28), transparent 70%)",
            }}
            aria-hidden
          />

          <h2 className="relative mx-auto max-w-headline text-display-2 font-bold text-balance">
            {title}
          </h2>

          <p className="relative mx-auto mt-6 max-w-2xl text-lead text-pretty text-fg-muted">
            {intro}
          </p>

          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <LeadDialogTrigger
              intent={primaryIntent}
              enquiry={enquiry}
              className="btn-primary"
              label={
                <>
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </>
              }
            />
            <Link href={secondaryHref} className="btn-secondary">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
