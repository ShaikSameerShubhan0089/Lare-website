import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { headlineStats } from "@/content/site";
import { shown, type VerifiableStat } from "@/lib/verified";

/** Proof lines reuse the headline stats, so they inherit their verification flags. */
const stat = (label: string) => headlineStats.find((s) => s.label === label)!;
const fmt = (s: VerifiableStat) => `${s.value.toLocaleString("en-IN")}${s.suffix ?? ""}`;

const links = [
  {
    position: "01",
    actor: "Students",
    verb: "We prepare",
    icon: GraduationCap,
    body: "Training and internships built backwards from live job descriptions, producing reviewed work a hiring manager can inspect — not a certificate of attendance.",
    proof: [
      { stat: stat("Students trained"), text: (s: VerifiableStat) => `${fmt(s)} trained` },
      { stat: stat("Programme completion"), text: (s: VerifiableStat) => `${fmt(s)} completion` },
    ],
    href: "/cloud-solutions/services/training",
    cta: "Training & internships",
  },
  {
    position: "02",
    actor: "Institutions",
    verb: "We empower",
    icon: Building2,
    body: "LARE LMS gives departments the instruments to see what is actually happening in a cohort — readiness, not completion — while there is still time to act on it.",
    proof: [
      { stat: stat("Partner institutions"), text: (s: VerifiableStat) => `${fmt(s)} partner institutions` },
    ],
    href: "/products/lare-lms",
    cta: "LARE LMS",
  },
  {
    position: "03",
    actor: "Employers",
    verb: "We enable",
    icon: Briefcase,
    body: "LARE Drive runs the assessment, proctoring and interview machinery so drives are decided on evidence.", // HIDDEN — no source: "within forty-eight hours instead of three weeks"
    proof: [{ stat: stat("Hiring drives run"), text: (s: VerifiableStat) => `${fmt(s)} drives run` }],
    href: "/products/lare-drive",
    cta: "LARE Drive",
  },
];

export function TheChain({ index = 1, tone = "dark" }: { index?: number; tone?: "light" | "dark" } = {}) {
  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="The argument"
        title={
          <>
            Three positions on <span className="text-gradient-gold">one chain.</span>
          </>
        }
        intro="Training, platforms and hiring are not separate business lines that happen to share a logo. They are positions along the same chain — and the value is in holding all of them at once, because a break at any point wastes the work done at every other."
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

                {/* Figures only when verified; the line disappears otherwise. */}
                {shown(link.proof.map((p) => p.stat)).length > 0 && (
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="font-mono text-eyebrow uppercase text-gold-300">
                      {link.proof
                        .filter((p) => shown([p.stat]).length > 0)
                        .map((p) => p.text(p.stat))
                        .join(" · ")}
                    </p>
                    <UnverifiedBadge
                      item={{ verified: link.proof.every((p) => p.stat.verified) }}
                      className="mt-2"
                    />
                  </div>
                )}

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
