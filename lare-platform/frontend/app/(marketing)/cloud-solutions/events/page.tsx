import type { Metadata } from "next";
import { real } from "@/lib/placeholder";
import { cloudMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { notFound } from "next/navigation";
import { visibleEvents, eventsLive, isPastEvent } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = cloudMeta({
  title: "Events",
  description:
    "Bootcamps, hackathons, workshops, seminars and faculty development programmes run by LARE.",
  path: "/cloud-solutions/events",
});

/** Regenerated hourly so an event flips to "past" without a redeploy. */
export const revalidate = 3600;

export default function EventsPage() {
  if (!eventsLive) notFound();
  const sorted = [...visibleEvents].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Where to find us."
        intro="Bootcamps, hackathons, workshops and faculty development programmes. Most are open to students from any institution — a few are partner-only, and that's stated on each."
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Events" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Events"
            title={`${sorted.length} events.`}
            intro="Registration is handled here. Seats are real numbers, not scarcity theatre — when a cohort fills we close it."
          />

          <div className="space-y-px bg-hairline">
            {sorted.map((event, i) => (
              <Reveal key={event.slug} delay={Math.min(i, 5) * 0.05}>
                <article className="bg-surface p-8 transition-colors hover:bg-canvas">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="badge-accent">{event.type}</span>
                        {isPastEvent(event) ? (
                          <span className="badge">Past event · Registration closed</span>
                        ) : event.registrationOpen ? (
                          <span className="badge">Registration open</span>
                        ) : (
                          <span className="badge">Closed</span>
                        )}
                      </div>

                      <h2 className="mt-5 font-display text-display-4 leading-tight">
                        <Link
                          href={`/cloud-solutions/events/${event.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {event.title}
                        </Link>
                      </h2>

                      <p className="prose-editorial mt-4">{event.summary}</p>

                      <Link
                        href={`/cloud-solutions/events/${event.slug}`}
                        className="link-arrow mt-6 inline-flex"
                      >
                        Details & registration
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>

                    <div className="lg:col-span-5">
                      <dl className="divide-y divide-hairline border-y border-hairline">
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-muted">
                            <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                            Dates
                          </dt>
                          <dd className="text-right text-caption">
                            {formatDate(event.date)}
                            {event.endDate && ` — ${formatDate(event.endDate)}`}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-muted">
                            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                            Location
                          </dt>
                          <dd className="text-right text-caption">{event.location}</dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-fg-muted">
                            <Users className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                            Seats
                          </dt>
                          <dd className="text-right text-caption">{event.seats}</dd>
                        </div>
                        {real(event.fee) && (
                          <div className="flex items-start justify-between gap-4 py-3">
                            <dt className="font-mono text-eyebrow uppercase text-fg-muted">
                              Fee
                            </dt>
                            <dd className="text-right text-caption">{event.fee}</dd>
                          </div>
                        )}
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="font-mono text-eyebrow uppercase text-fg-muted">
                            For
                          </dt>
                          <dd className="text-right text-caption">{event.audience}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Want an event on your campus?"
        intro="We run bootcamps, hackathons and faculty development programmes at partner institutions. Tell us your semester dates and cohort size."
        primaryLabel="Request an event"
      />
    </>
  );
}
