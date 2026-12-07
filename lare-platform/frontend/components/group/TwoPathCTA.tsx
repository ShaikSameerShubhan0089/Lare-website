import { ArrowRight, Code2, GraduationCap } from "lucide-react";
import { parent, site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

/**
 * Closing call to action with two paths. Each opens the existing lead form with
 * the matching enquiry type, so the backend records which path was taken:
 *   I need software → "proposal" (same as the header's Start a project)
 *   I need training → "callback" (same as Book a training call)
 */
const PATHS = [
  {
    heading: "I need software",
    body: "Custom software, applied AI, cloud, automation or data work.",
    company: parent.name,
    intent: "proposal" as const,
    enquiry: { company: "parent" as const },
    cta: "Start a project",
    Icon: Code2,
  },
  {
    heading: "I need training",
    body: "Training, workshops, internships or a government programme.",
    company: site.name,
    intent: "callback" as const,
    enquiry: { company: "cloud-solutions" as const, service: "Industry Training" },
    cta: "Book a training call",
    Icon: GraduationCap,
  },
];

export function TwoPathCTA() {
  return (
    <Section tone="dark" backdrop="aurora">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-display-2 text-balance">
          Where should we <span className="text-gradient-gold">start?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lead text-fg-muted">
          Pick the path that fits. The first conversation is free and specific to your situation.
        </p>
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {PATHS.map(({ heading, body, company, intent, enquiry, cta, Icon }, i) => (
          <Reveal key={heading} delay={i * 0.1} variant="scale">
            <div className="glass border-gradient flex h-full flex-col rounded-3xl p-8 md:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-400/[0.12] ring-1 ring-gold-400/25">
                <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mt-6 text-display-4 font-semibold">{heading}</h3>
              <p className="mt-3 flex-1 text-body text-fg-muted">{body}</p>
              <p className="mt-6 font-mono text-eyebrow uppercase text-fg-subtle">{company}</p>
              <LeadDialogTrigger
                intent={intent}
                enquiry={enquiry}
                className="btn-primary mt-4 w-full sm:w-auto"
                label={
                  <>
                    {cta}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </>
                }
              />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
