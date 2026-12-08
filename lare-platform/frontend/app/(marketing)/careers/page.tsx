import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { related } from "@/content/related";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { parent, site } from "@/content/site";
import { isConfirmedCompany } from "@/content/group";
import type { Job } from "@/content/careers";
import { benefits, culture } from "@/content/careers";
import { visibleJobs as jobs, jobsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = metaFor("/careers");

export default function CareersPage() {
  const groups = [
    { key: "parent", heading: parent.name, jobs: jobs.filter((j) => j.company === "parent") },
    { key: "cloud-solutions", heading: site.name, jobs: jobs.filter((j) => j.company === "cloud-solutions") },
    {
      key: "unconfirmed",
      heading: "Other open roles",
      jobs: jobs.filter((j) => !isConfirmedCompany(j.company)),
    },
  ].filter((g) => g.jobs.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Careers at LARE"
        title="Small teams, wide surface area."
        intro="Everyone here touches delivery — engineers take drive-day rotations, trainers review product changes. It is the cheapest way we know to stop the product drifting from what the field actually needs."
        crumbs={[{ label: "Careers" }]}
        actions={
          jobsLive ? (
            <>
              <Link href="#openings" className="btn-primary">
                {jobs.length} open {jobs.length === 1 ? "role" : "roles"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link href="/careers/apply" className="btn-secondary">
                General application
              </Link>
            </>
          ) : (
            <Link href="/cloud-solutions/services/internships" className="btn-primary">
              Looking for an internship?
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          )
        }
      />

      {/* Openings */}
      <section id="openings" className="section scroll-mt-24">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Open positions"
            title={jobsLive ? "What we're hiring for." : "No open roles right now."}
            intro={
              jobsLive
                ? "Every listing states the experience band and whether it involves travel. We would rather filter honestly at the top of the funnel than waste your interview time."
                : "There are no open roles at the moment. New roles will be listed here when they open."
            }
          />

          {/* Students go to the subsidiary's internship programme, not the job list */}
          <Reveal className="mb-12">
            <Link
              href="/cloud-solutions/services/internships"
              className="group glass glass-hover flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between md:p-8"
            >
              <span className="flex items-start gap-4">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                <span>
                  <span className="block font-display text-lg font-semibold transition-colors group-hover:text-accent">
                    Student or recent graduate?
                  </span>
                  <span className="mt-1 block text-caption text-fg-muted">
                    Internships are run by {site.name}: real work, supervised, with something to
                    show for it.
                  </span>
                </span>
              </span>
              <span className="link-arrow shrink-0">
                See internships
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </Link>
          </Reveal>

          {/* Roles grouped by confirmed company, parent first. Roles whose company is
              not yet confirmed are listed without a company label. */}
          {groups.map((g) => (
            <div key={g.key} className="mb-12 last:mb-0">
              {groups.length > 1 && <p className="eyebrow mb-4">{g.heading}</p>}
              <JobList jobs={g.jobs} />
            </div>
          ))}

          {jobsLive && (
          <Reveal className="mt-10">
            <div className="border border-hairline bg-surface p-8">
              <h3 className="font-display text-xl">Nothing quite right?</h3>
              <p className="prose-editorial mt-3">
                Send a general application. We read all of them, and we have created
                roles for people who made a specific case for why they should exist.
              </p>
              <Link href="/careers/apply" className="btn-secondary mt-6">
                General application
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
          )}
        </div>
      </section>

      {/* Culture */}
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal className="mb-14">
            <p className="section-index mb-6">02 — How we work</p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <h2 className="text-display-3 max-w-headline md:col-span-7">
                Life at LARE, without the gloss.
              </h2>
              <p className="text-lead text-fg-muted md:col-span-5 md:pt-2">
                Including the parts that are genuinely hard. You should know them
                before you interview, not after you join.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-px bg-canvas/15 md:grid-cols-2">
            {culture.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 4) * 0.05}>
                <article className="h-full bg-surface p-8">
                  <h3 className="font-display text-xl">{item.title}</h3>
                  <p className="mt-3 text-body text-fg-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container-grid">
          <SectionHeader index={3} label="Benefits" title="What we offer." />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {benefits.filter((b) => !b.hold).map((b) => (
              <article key={b.name} className="bg-surface p-7">
                <h3 className="font-display text-lg">{b.name}</h3>
                <p className="mt-2.5 text-caption text-fg-muted">{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks links={related["/careers"]} />

      {jobsLive ? (
        <CTABand
          title="Think you'd fit?"
          intro="Apply to a specific role if one matches, or send a general application making the case for what you'd own."
          primaryLabel="Get in touch"
          secondaryHref="/careers/apply"
          secondaryLabel="Apply now"
        />
      ) : (
        <CTABand
          title="Students: start with an internship."
          intro="Internships are run by LARE Cloud Solutions: real work, supervised, with something to show for it."
          primaryLabel="Ask about internships"
          primaryIntent="callback"
          enquiry={{ company: "cloud-solutions", service: "Internships" }}
          secondaryHref="/cloud-solutions/services/internships"
          secondaryLabel="See internships"
        />
      )}
    </>
  );
}

function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ul className="border-t border-hairline">
      {jobs.map((job, i) => (
        <Reveal key={job.slug} as="li" delay={Math.min(i, 6) * 0.04}>
          <Link
            href={`/careers/${job.slug}`}
            className="group grid grid-cols-1 gap-3 border-b border-hairline py-7
                       transition-colors hover:bg-surface md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-5">
              <h3 className="font-display text-xl leading-snug transition-colors group-hover:text-accent">
                {job.title}
              </h3>
              <p className="mt-1.5 text-caption text-fg-muted">{job.summary}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-mono text-eyebrow uppercase text-accent">{job.department}</span>
            </div>
            <div className="md:col-span-2">
              <span className="font-mono text-eyebrow uppercase text-fg-muted">{job.location}</span>
            </div>
            <div className="md:col-span-2">
              <span className="font-mono text-eyebrow uppercase text-fg-muted">
                {job.type} · {job.experience}
              </span>
            </div>
            <div className="flex items-start md:col-span-1 md:justify-end">
              <span className="font-mono text-eyebrow uppercase text-fg-muted">
                {formatDate(job.posted)}
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
