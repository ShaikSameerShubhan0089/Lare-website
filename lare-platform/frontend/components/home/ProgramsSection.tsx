import Link from "next/link";
import { shown } from "@/lib/verified";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { programs } from "@/content/programs";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";

export function ProgramsSection() {
  return (
    <Section tone="light" backdrop="mesh">
      <SectionHeader
        index={4}
        label="Government & institutional"
        title="Public programmes, delivered to public standards."
        intro="Working under central and state mandate means the reporting standard is as demanding as the delivery. Milestone contracts, biometric attendance, audit-ready documentation — and outcome numbers we can substantiate."
        aside={
          <Link href="/cloud-solutions/programs" className="link-arrow mt-6">
            All programmes
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {programs.map((program, i) => (
          <Reveal key={program.slug} delay={i * 0.1} variant="scale">
            <article className="glass glass-hover flex h-full flex-col rounded-3xl p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="badge-accent">
                  <ShieldCheck className="h-3 w-3" strokeWidth={2} aria-hidden />
                  {program.status}
                </span>
                <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                  {program.period}
                </span>
              </div>

              <h3 className="text-display-4 font-semibold">{program.name}</h3>
              <p className="mt-2 text-caption font-medium text-accent">{program.partner}</p>
              <p className="mt-5 flex-1 text-body text-fg-muted">{program.summary}</p>

              {shown(program.outcomes).length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-hairline pt-6">
                  {shown(program.outcomes).slice(0, 2).map((o) => (
                    <StatCounter key={o.label} {...o} note={undefined} size="sm" />
                  ))}
                </div>
              )}

              <Link href={program.href} className="link-arrow mt-6">
                Read more
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
