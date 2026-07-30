import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/knowledge";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function OutcomesSection() {
  const featured = caseStudies.slice(0, 3);

  return (
    <Section tone="dark" backdrop="aurora">
      <SectionHeader
        index={5}
        label="Outcomes"
        title={
          <>
            What the work <span className="text-gradient-gold">produced.</span>
          </>
        }
        intro="Clients are anonymised where we do not yet have written permission to name them. The figures are ones we can substantiate — which is why some of them are smaller than the sector average."
        aside={
          <Link href="/success-stories" className="link-arrow mt-6">
            All success stories
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {featured.map((study, i) => (
          <Reveal key={study.slug} delay={i * 0.1} variant="scale">
            <TiltCard className="group h-full" intensity={6}>
              <Link
                href={`/success-stories/${study.slug}`}
                className="glass border-gradient flex h-full flex-col rounded-3xl p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="badge">{study.service}</span>
                  <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                    {study.year}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-gold-300">
                  {study.title}
                </h3>
                <p className="mt-2 text-caption text-fg-subtle">{study.client}</p>
                <p className="mt-5 flex-1 text-caption text-fg-muted">{study.challenge}</p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6">
                  {study.results.slice(0, 4).map((r) => (
                    <div key={r.label}>
                      <dt className="sr-only">{r.label}</dt>
                      <dd>
                        <span className="nums-tabular block font-display text-2xl font-bold leading-none">
                          {r.value.toLocaleString("en-IN")}
                          <span className="text-gold-400">{r.suffix ?? ""}</span>
                        </span>
                        <span className="mt-2 block font-mono text-eyebrow uppercase text-fg-subtle">
                          {r.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
