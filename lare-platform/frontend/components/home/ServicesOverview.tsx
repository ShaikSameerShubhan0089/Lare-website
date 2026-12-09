import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { parent } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesOverview() {
  return (
    <Section tone="light" backdrop="grid">
      <SectionHeader
        index={2}
        label="Services"
        title="What we actually do."
        intro="Capabilities that stand alone and reinforce one another. Most engagements start with one and expand once the first has proved itself."
        aside={
          <Link href="/cloud-solutions/services" className="link-arrow mt-6">
            All services
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08} variant="scale">
            <Link
              href={service.href}
              className="group glass glass-hover relative flex h-full flex-col overflow-hidden
                         rounded-3xl p-8 md:p-10"
            >
              {/* Number watermark */}
              <span
                className="pointer-events-none absolute -right-3 -top-6 font-display text-[7rem]
                           font-bold leading-none text-fg/[0.035] transition-transform
                           duration-700 ease-premium group-hover:scale-110"
                aria-hidden
              >
                {service.index}
              </span>

              <div className="relative flex items-start justify-between gap-4">
                <h3 className="text-display-4 font-semibold transition-colors group-hover:text-accent">
                  {service.name}
                </h3>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-fg-subtle transition-all duration-300
                             ease-premium group-hover:-translate-y-1 group-hover:translate-x-1
                             group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>

              <p className="relative mt-2 text-lead text-accent">{service.tagline}</p>
              <p className="relative mt-5 flex-1 text-body text-fg-muted">{service.intro}</p>

              <ul className="relative mt-7 flex flex-wrap gap-2 border-t border-hairline pt-6">
                {service.offerings.slice(0, 4).map((o) => (
                  <li key={o.name} className="badge">
                    {o.name}
                  </li>
                ))}
                {service.offerings.length > 4 && (
                  <li className="badge">+{service.offerings.length - 4}</li>
                )}
              </ul>
            </Link>
          </Reveal>
        ))}

        {/* Software work moved to the parent — signpost it rather than lose it. */}
        <Reveal delay={services.length * 0.08} variant="scale">
          <Link
            href="/technologies"
            className="group glass glass-hover relative flex h-full flex-col overflow-hidden
                       rounded-3xl p-8 md:p-10"
          >
            <div className="relative flex items-start justify-between gap-4">
              <h3 className="text-display-4 font-semibold transition-colors group-hover:text-accent">
                Software &amp; engineering
              </h3>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-fg-subtle transition-all duration-300
                           ease-premium group-hover:-translate-y-1 group-hover:translate-x-1
                           group-hover:text-accent"
                strokeWidth={1.5}
                aria-hidden
              />
            </div>
            <p className="relative mt-2 text-lead text-accent">From our parent, {parent.name}.</p>
            <p className="relative mt-5 flex-1 text-body text-fg-muted">
              Custom software, applied AI, cloud, automation and data work is delivered by
              the group&apos;s technology company.
            </p>
            <span className="link-arrow relative mt-7">
              Explore Technologies
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
