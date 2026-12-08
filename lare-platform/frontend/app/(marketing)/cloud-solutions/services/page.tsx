import type { Metadata } from "next";
import { cloudMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = cloudMeta({
  title: "Services",
  description:
    "Industry training, workshops, internships and recruitment from LARE Cloud Solutions — four services that stand alone and reinforce one another.",
  path: "/cloud-solutions/services",
});

const audienceRoutes = [
  { audience: "You run a college or university", need: "Placement readiness across a batch", href: "/cloud-solutions/services/training", label: "Industry Training" },
  { audience: "You run a placement cell", need: "Drives that don't collapse on logistics", href: "/cloud-solutions/services/recruitment", label: "Recruitment" },
  { audience: "You're hiring at volume", need: "Assessment and interview infrastructure", href: "/cloud-solutions/services/recruitment", label: "Recruitment" },
  { audience: "You want a hands-on session for a class or department", need: "A workshop on one topic", href: "/cloud-solutions/services/workshops", label: "Workshops" },
  { audience: "You're a student", need: "Real work, supervised, with something to show", href: "/cloud-solutions/services/internships", label: "Internships" },
  { audience: "You run an MSME", need: "One bottleneck removed, affordably", href: "/technologies", label: "Software & engineering" },
  { audience: "You run a government programme", need: "Delivery at scale with audit-ready reporting", href: "/cloud-solutions/programs", label: "Programmes" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four capabilities. One chain."
        intro="Each of these stands on its own. Together they cover the full distance from a student's first module to an employer's signed offer — which is the point."
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Services" }]}
        actions={
          <>
            <Link href="/contact" className="btn-primary">
              Talk to our team
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link href="/products" className="btn-secondary">
              See the platforms
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Capabilities"
            title="What we do, in detail."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i, 4) * 0.06}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col bg-surface p-8 transition-colors hover:bg-canvas md:p-10"
                >
                  <div className="mb-8 flex items-baseline justify-between gap-4">
                    <span className="font-mono text-eyebrow uppercase text-accent">
                      {service.index}
                    </span>
                    <span className="font-mono text-eyebrow uppercase text-fg-muted">
                      {service.offerings.length} offerings
                    </span>
                  </div>

                  <h3 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight transition-colors group-hover:text-accent">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-lead text-fg-muted">{service.tagline}</p>
                  <p className="prose-editorial mt-5 flex-1">{service.intro}</p>

                  <ul className="mt-7 flex flex-wrap gap-2 border-t border-hairline pt-5">
                    {service.offerings.slice(0, 4).map((o) => (
                      <li key={o.name} className="badge">
                        {o.name}
                      </li>
                    ))}
                    {service.offerings.length > 4 && (
                      <li className="badge">+{service.offerings.length - 4} more</li>
                    )}
                  </ul>

                  <span className="link-arrow mt-6 inline-flex">
                    Explore {service.name}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Route-by-need — eleven audiences need a way in */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Start here"
            title="Find your way in."
            intro="The service names are ours. What you actually need is probably phrased differently — start from that instead."
          />

          <table className="table-editorial">
            <thead>
              <tr>
                <th scope="col">If this is you</th>
                <th scope="col">What you probably need</th>
                <th scope="col" className="text-right">
                  Go to
                </th>
              </tr>
            </thead>
            <tbody>
              {audienceRoutes.map((route) => (
                <tr key={route.audience + route.href}>
                  <td>{route.audience}</td>
                  <td>{route.need}</td>
                  <td className="text-right">
                    <Link href={route.href} className="link-arrow">
                      {route.label}
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CTABand
        title="Not sure which one fits?"
        intro="Describe the outcome you need in a sentence or two. We'll tell you which engagement maps to it — and if none does, we'll say that too."
        primaryLabel="Request a proposal"
      />
    </>
  );
}
