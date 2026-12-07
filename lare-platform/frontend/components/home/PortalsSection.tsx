import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portals } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function PortalsSection({
  index = 6,
  tone = "light",
}: { index?: number; tone?: "light" | "dark" } = {}) {
  const publicPortals = portals.filter((p) => !p.internal);

  return (
    <Section tone={tone} backdrop={tone === "dark" ? "aurora" : "mesh"}>
      <SectionHeader
        index={index}
        label="Portals"
        title="Already working with us?"
        intro="The marketing site ends here. Everything past this point is the product."
        align="center"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {publicPortals.map((portal, i) => (
          <Reveal key={portal.label} delay={i * 0.08} variant="scale">
            <a
              href={portal.href}
              className="group glass glass-hover flex h-full flex-col rounded-2xl p-6"
            >
              <div className="mb-6 flex items-start justify-between gap-3">
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {portal.audience}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-fg-subtle transition-all duration-300
                             ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5
                             group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>

              <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-accent">
                {portal.label}
              </h3>
              <p className="mt-2 flex-1 text-caption text-fg-muted">{portal.desc}</p>
              <p className="mt-5 border-t border-hairline pt-4 font-mono text-eyebrow uppercase text-fg-subtle">
                {portal.product}
              </p>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 text-center">
        <Link href="/portals" className="link-arrow">
          All portals, including internal
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      </Reveal>
    </Section>
  );
}
