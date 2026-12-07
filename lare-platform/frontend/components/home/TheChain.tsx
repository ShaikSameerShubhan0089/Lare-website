import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

const links = [
  {
    position: "01",
    actor: "Students",
    verb: "We prepare",
    icon: GraduationCap,
    body: "Training and internships built backwards from live job descriptions, producing reviewed work a hiring manager can inspect — not a certificate of attendance.",
    proof: "13,786+ trained · 95% completion",
    href: "/cloud-solutions/services/training",
    cta: "Training & internships",
  },
  {
    position: "02",
    actor: "Institutions",
    verb: "We empower",
    icon: Building2,
    body: "LARE LMS gives departments the instruments to see what is actually happening in a cohort — readiness, not completion — while there is still time to act on it.",
    proof: "6 partner institutions · LARE LMS",
    href: "/products/lare-lms",
    cta: "LARE LMS",
  },
  {
    position: "03",
    actor: "Employers",
    verb: "We enable",
    icon: Briefcase,
    body: "LARE Drive runs the assessment, proctoring and interview machinery so drives are decided on evidence within forty-eight hours instead of three weeks.",
    proof: "10 drives run · LARE Drive",
    href: "/products/lare-drive",
    cta: "LARE Drive",
  },
];

export function TheChain() {
  return (
    <Section tone="dark" backdrop="aurora">
      <SectionHeader
        index={1}
        label="The argument"
        title={
          <>
            Three positions on <span className="text-gradient-gold">one chain.</span>
          </>
        }
        intro="Training, platforms, hiring and consulting are not four business lines that happen to share a logo. They are four positions along the same chain — and the value is in holding all of them at once, because a break at any point wastes the work done at every other."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {links.map((link, i) => (
          <Reveal key={link.position} delay={i * 0.12} variant="scale">
            <TiltCard className="group h-full">
              <article className="glass border-gradient flex h-full flex-col rounded-3xl p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl
                               bg-gold-400/[0.12] text-gold-300 ring-1 ring-gold-400/25"
                  >
                    <link.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                    {link.position} / {link.actor}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold leading-tight">
                  {link.verb}{" "}
                  <span className="text-fg-subtle">{link.actor.toLowerCase()}.</span>
                </h3>

                <p className="mt-4 flex-1 text-body text-fg-muted">{link.body}</p>

                <p className="mt-7 border-t border-white/10 pt-5 font-mono text-eyebrow uppercase text-gold-300">
                  {link.proof}
                </p>

                <Link href={link.href} className="link-arrow mt-5">
                  {link.cta}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
