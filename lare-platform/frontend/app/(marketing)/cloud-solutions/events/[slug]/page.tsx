import type { Metadata } from "next";
import { real } from "@/lib/placeholder";
import { cloudMeta } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { visibleEvents, getVisibleEvent, isPastEvent } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

/** Only publishable events get a page. Regenerated hourly for the past/closed state. */
export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return visibleEvents.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const event = getVisibleEvent(slug);
  if (!event) return { title: "Event not found" };

  return cloudMeta({
    title: event.title,
    description: event.metaDescription ?? event.summary,
    path: `/cloud-solutions/events/${event.slug}`,
  });
}

export default async function EventPage({ params }: Params) {
  const { slug } = await params;
  const event = getVisibleEvent(slug);
  if (!event) notFound();

  const past = isPastEvent(event);
  const others = visibleEvents.filter((e) => e.slug !== event.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={past ? `Past event — ${event.type}` : `Events — ${event.type}`}
        title={event.title}
        intro={event.summary}
        crumbs={[{ label: "Cloud Solutions", href: "/cloud-solutions" }, { label: "Events", href: "/cloud-solutions/events" }, { label: event.title }]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {[
              [
                "Dates",
                `${formatDate(event.date)}${event.endDate ? ` — ${formatDate(event.endDate)}` : ""}`,
              ],
              ["Location", event.location],
              ["Mode", event.mode],
              ["For", event.audience],
              ["Seats", String(event.seats)],
              ["Fee", event.fee],
            ]
              .filter(([, v]) => real(v))
              .map(([k, v]) => (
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
              <SectionHeader index={1} label="Agenda" title="What happens." />

              <ol className="border-t border-hairline">
                {event.agenda.map((item, i) => (
                  <Reveal key={i} as="li" delay={Math.min(i, 5) * 0.05}>
                    <div className="grid grid-cols-1 gap-2 border-b border-hairline py-5 sm:grid-cols-12 sm:gap-6">
                      <span className="font-mono text-eyebrow uppercase text-accent sm:col-span-3">
                        {item.time}
                      </span>
                      <p className="text-body text-fg-muted sm:col-span-9">{item.item}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <div className="mt-10 border-l-2 border-accent pl-5">
                <p className="text-caption text-fg-muted">
                  Fee figures are pending finalisation. Register your interest and we
                  will confirm the exact amount before asking for payment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <EventRegistrationForm
                  eventSlug={event.slug}
                  eventTitle={event.title}
                  open={event.registrationOpen && !past}
                  closesAt={`${event.endDate ?? event.date}T23:59:59+05:30`}
                  past={past}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">02 — Other events</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/cloud-solutions/events/${other.slug}`}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="badge-accent">{other.type}</span>
                <h2 className="mt-4 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                  {other.title}
                </h2>
                <p className="mt-2 font-mono text-eyebrow uppercase text-fg-muted">
                  {formatDate(other.date)} · {other.mode}
                </p>
                <span className="link-arrow mt-4 inline-flex">
                  Details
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
