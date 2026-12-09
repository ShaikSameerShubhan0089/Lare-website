import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { companies, isConfirmedCompany } from "@/content/group";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { visibleJobs as jobs, getVisibleJob as getJob } from "@/content/availability";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

/** Only publishable jobs get a page; middleware sends the rest to /careers. */
export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Role not found" };

  return pageMeta({ title: job.title, description: job.summary, path: `/careers/${job.slug}` });
}

export default async function JobPage({ params }: Params) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const others = jobs.filter((j) => j.slug !== job.slug).slice(0, 3);

  const jobSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.posted,
    employmentType: job.type.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: isConfirmedCompany(job.company) ? companies[job.company].name : site.name,
      sameAs: site.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.line1,
        addressRegion: site.address.line2,
        addressCountry: site.address.country,
      },
    },
  };

  return (
    <>
      {/* JobPosting data is published only once the hiring company is confirmed,
          so job search engines never index a role under the wrong company. */}
      {isConfirmedCompany(job.company) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
        />
      )}

      <PageHero
        eyebrow={
          isConfirmedCompany(job.company)
            ? `Careers — ${job.department} · ${companies[job.company].name}`
            : `Careers — ${job.department}`
        }
        title={job.title}
        intro={job.summary}
        crumbs={[{ label: "Careers", href: "/careers" }, { label: job.title }]}
        actions={
          <Link href={`/careers/apply?job=${job.slug}`} className="btn-primary">
            Apply for this role
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        }
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {[
              ["Department", job.department],
              ["Location", job.location],
              ["Type", job.type],
              ["Experience", job.experience],
              ["Posted", formatDate(job.posted)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
                <dd className="text-right text-caption">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="section">
        <div className="container-grid">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeader
                index={1}
                label="The role"
                title="What you'd do."
                align="stack"
              />
              <ul className="space-y-3 border-t border-hairline pt-6">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-body text-fg-muted">{r}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 font-display text-display-4">What we need.</h2>
              <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-body text-fg-muted">{r}</span>
                  </li>
                ))}
              </ul>

              {job.niceToHave && job.niceToHave.length > 0 && (
                <>
                  <h2 className="mt-14 font-display text-display-4">
                    Useful, not required.
                  </h2>
                  <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                    {job.niceToHave.map((n) => (
                      <li key={n} className="text-body text-fg-muted">
                        {n}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <div className="border border-hairline bg-surface p-7">
                  <h2 className="font-display text-xl">Apply</h2>
                  <p className="prose-editorial mt-3 text-caption">
                    You will need an account so you can track the application and so we
                    are not asking you to re-enter everything if you apply again later.
                  </p>
                  <Link
                    href={`/careers/apply?job=${job.slug}`}
                    className="btn-primary mt-6 w-full"
                  >
                    Apply for this role
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                  <p className="mt-4 text-caption text-fg-muted">
                    We reply to every application, including rejections. Expect roughly
                    two weeks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">02 — Other openings</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/careers/${other.slug}`}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {other.department}
                </span>
                <h2 className="mt-3 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                  {other.title}
                </h2>
                <p className="mt-2 font-mono text-eyebrow uppercase text-fg-muted">
                  {other.location}
                </p>
                <span className="link-arrow mt-4 inline-flex">
                  View role
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
