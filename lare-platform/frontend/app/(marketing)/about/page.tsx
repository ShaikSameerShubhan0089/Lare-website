import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { shown } from "@/lib/verified";
import { story, vision, values } from "@/content/company";
import { visibleMilestones as milestones, isRouteLive } from "@/content/availability";
import { confirmed, headlineStats, parent, site } from "@/content/site";
import { techOfferings } from "@/content/technologies";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";
import { GroupStructure } from "@/components/group/GroupStructure";

export const metadata: Metadata = pageMeta({
  title: "About LARE",
  description:
    `The LARE group: ${parent.name}, delivering software development and engineering services, and its subsidiary ${site.name}.`,
  path: "/about",
});

/**
 * Group-level About page.
 *
 * Order: group introduction → structure → the two companies → LARE Cloud
 * Solutions' own story, vision and figures (clearly labelled as the
 * subsidiary's, never the parent's) → the existing values → the subsidiary's
 * milestones. The parent has no history here until real facts are supplied.
 */
export default function AboutPage() {
  const stats = shown(headlineStats);
  const parentFacts = [
    ["Legal name", parent.legalName],
    ["Founded", confirmed(parent.founded)],
    ["Registered address", confirmed(parent.address)],
  ].filter((f): f is [string, string] => !!f[1]);
  const subsidiaryFacts: [string, string][] = [
    ["Founded", String(site.founded)],
    ["Registered address", `${site.address.line1}, ${site.address.line2}`],
  ];

  return (
    <>
      <PageHero
        eyebrow="About LARE"
        title="The LARE group."
        crumbs={[{ label: "About" }]}
        intro={`${parent.name} is the parent company and delivers software development and engineering services. ${site.name} is its subsidiary: ${site.tagline} — training, workshops, internships and government programmes.`}
        actions={
          <>
            <Link href="/about/leadership" className="btn-primary">
              Leadership
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link href="/careers" className="btn-secondary">
              Work with us
            </Link>
          </>
        }
      />

      {/* 01 — Structure */}
      <GroupStructure index={1} tone="dark" />

      {/* 02 — The two companies */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader index={2} label="The companies" title="Who does what." />
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal variant="scale">
              <CompanyPanel
                role="Parent company"
                name={parent.name}
                line="Software development and engineering services."
                items={techOfferings.map((o) => o.name)}
                facts={parentFacts}
                href="/technologies"
                cta="Explore Technologies"
              />
            </Reveal>
            <Reveal variant="scale" delay={0.08}>
              <CompanyPanel
                role={`Subsidiary · A ${parent.name} company`}
                name={site.name}
                line={`${site.tagline}.`}
                items={["Industry Training", "Workshops", "Internships", "Recruitment", "Government programmes"]}
                facts={subsidiaryFacts}
                href="/cloud-solutions"
                cta={`Visit ${site.name}`}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — The subsidiary's own story. Labelled so it is never read as the parent's. */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={3}
            label={site.name}
            title="How LARE Cloud Solutions started."
            intro={story.standfirst}
          />
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 md:col-start-3">
                {story.body.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-lead text-pretty text-fg-muted"
                        : "mt-5 text-body text-pretty text-fg-muted"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <p className="eyebrow mb-10">{site.name} — vision and mission</p>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="section-index mb-6">Vision</p>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-snug text-balance">
                {vision.vision}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="section-index mb-6">Mission</p>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-snug text-balance">
                {vision.mission}
              </p>
            </Reveal>
          </div>

          {/* LARE Cloud Solutions figures only — verified items, never the parent's */}
          {stats.length > 0 && (
            <div className="mt-16 border-t border-hairline pt-12">
              <p className="eyebrow mb-8">{site.name} in numbers</p>
              <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                {stats.map((s) => (
                  <StatCounter key={s.label} {...s} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 04 — Values */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={4}
            label="Core values"
            title="What we hold ourselves to."
            intro="These are operational, not aspirational — each one shows up somewhere in how the product or the delivery actually works."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.name} delay={Math.min(i, 6) * 0.05}>
                <article className="h-full bg-surface p-7">
                  <span className="font-mono text-eyebrow uppercase text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl leading-snug">{value.name}</h3>
                  <p className="prose-editorial mt-3 text-caption">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Milestones: LARE Cloud Solutions only, verified only. No parent milestones yet. */}
      {milestones.length > 0 && (
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <SectionHeader
            index={5}
            label={`Milestones · ${site.name}`}
            title="Recent milestones."
            aside={
              <Link href="/about/milestones" className="link-arrow mt-6">
                Full timeline
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          <ol className="border-t border-hairline">
            {milestones.slice(-5).map((m, i) => (
              <Reveal key={m.year + m.title} as="li" delay={i * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-b border-hairline py-6 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-2">
                    {m.year}
                  </span>
                  <h3 className="text-base font-medium md:col-span-4">{m.title}</h3>
                  <p className="text-caption text-fg-muted md:col-span-6">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      )}

      {/* Elsewhere */}
      <section className="section">
        <div className="container-grid">
          <p className="section-index mb-8">{milestones.length > 0 ? "06" : "05"} — More about us</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/about/leadership", title: "Leadership", body: "Who runs what, and what they did before." },
              { href: "/about/milestones", title: "Milestones", body: `The ${site.name} timeline.` },
              { href: "/about/gallery", title: "Gallery", body: "Programmes, campuses and delivery in progress." },
              { href: "/about/media", title: "Media & press", body: "Coverage, boilerplate and the media kit." },
            ].filter((link) => isRouteLive(link.href)).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-surface p-6 transition-colors hover:bg-canvas"
              >
                <h3 className="font-display text-lg transition-colors group-hover:text-accent">
                  {link.title}
                </h3>
                <p className="mt-2 text-caption text-fg-muted">{link.body}</p>
                <span className="link-arrow mt-4 inline-flex">
                  View
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Talk to the right company."
        intro="Software and engineering work goes to Lare Consulting and Technologies; training, workshops and internships to LARE Cloud Solutions. Tell us what you need and we will route it."
        primaryLabel="Start a project"
        primaryIntent="proposal"
        enquiry={{ company: "parent" }}
        secondaryHref="/cloud-solutions"
        secondaryLabel="Training & internships"
      />
    </>
  );
}

function CompanyPanel({
  role,
  name,
  line,
  items,
  facts,
  href,
  cta,
}: {
  role: string;
  name: string;
  line: string;
  items: string[];
  facts: [string, string][];
  href: string;
  cta: string;
}) {
  return (
    <article className="glass flex h-full flex-col rounded-3xl p-8 md:p-10">
      <p className="font-mono text-eyebrow uppercase text-fg-subtle">{role}</p>
      <h3 className="mt-3 text-display-4 font-semibold">{name}</h3>
      <p className="mt-2 text-lead text-fg-muted">{line}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="badge">
            {i}
          </li>
        ))}
      </ul>

      {facts.length > 0 && (
        <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
              <dd className="text-right text-caption">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-auto pt-8">
        <Link href={href} className="link-arrow">
          {cta}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </article>
  );
}
