import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { real } from "@/lib/placeholder";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "Contact the LARE group: software projects with Lare Consulting and Technologies, or training, workshops and internships with LARE Cloud Solutions.",
  path: "/contact",
});

const departments = [
  {
    name: "Sales & partnerships",
    body: "Platforms, training programmes, recruitment engagements and consulting.",
    email: site.email,
  },
  {
    name: "Institutions",
    body: "Colleges, universities and polytechnics — deployments, campus programmes and placement support.",
    email: site.email,
  },
  {
    name: "Government & tenders",
    body: "Departmental programmes, GeM listings, tender documents and eligibility questions.",
    email: site.email,
  },
  {
    name: "Support",
    body: "Existing LARE LMS and LARE Drive customers. Drive-day issues escalate immediately.",
    email: site.email,
  },
  {
    name: "Careers",
    body: "Applications, internship enquiries and questions about open roles.",
    email: site.email,
  },
  {
    name: "Media",
    body: "Press enquiries, interview requests and the media kit.",
    email: site.email,
  },
];

const quickActions = [
  { intent: "demo" as const, title: "Book a demo", body: "A walkthrough of the platform you're interested in." },
  { intent: "callback" as const, title: "Request a callback", body: "Tell us when suits and roughly what it's about." },
  { intent: "proposal" as const, title: "Request a proposal", body: "Scope, timeline and indicative cost — including what we'd advise against." },
  { intent: "meeting" as const, title: "Schedule a meeting", body: "Pick a rough window and we'll confirm a slot." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're trying to achieve."
        intro="Not what product you think you want — the outcome, and the constraints you're working under. That's the conversation that goes somewhere."
        crumbs={[{ label: "Contact" }]}
        aside={
          <ul className="space-y-3 border-t border-hairline pt-6">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
              <a
                href={`mailto:${site.email}`}
                className="text-sm transition-colors hover:text-accent"
              >
                {site.email}
              </a>
            </li>
            {real(site.phone) && (
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="text-sm transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
              </li>
            )}
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
              <span className="text-sm text-fg-muted">
                {site.address.line1}, {site.address.line2}
              </span>
            </li>
          </ul>
        }
      />

      {/* Form + departments */}
      <section className="section">
        <div className="container-grid">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="section-index mb-6">01 — Send a message</p>
              <h2 className="mb-8 text-display-4">Write to us.</h2>
              <ContactForm />
            </div>

            <div className="lg:col-span-5">
              <p className="section-index mb-6">02 — Or go direct</p>
              <h2 className="mb-8 text-display-4">Who handles what.</h2>

              <div className="divide-y divide-hairline border-y border-hairline">
                {departments.map((dept) => (
                  <div key={dept.name} className="py-5">
                    {/* Response times removed — no source for them */}
                    <h3 className="text-base font-medium">{dept.name}</h3>
                    <p className="mt-1.5 text-caption text-fg-muted">{dept.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-caption text-fg-muted">
                All routes currently arrive at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-accent underline underline-offset-2"
                >
                  {site.email}
                </a>{" "}
                and are triaged internally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={3}
            label="Faster routes"
            title="If you already know what you need."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <div key={action.intent} className="flex flex-col bg-surface p-7">
                <h3 className="font-display text-lg">{action.title}</h3>
                <p className="mt-2 flex-1 text-caption text-fg-muted">{action.body}</p>
                <LeadDialogTrigger
                  intent={action.intent}
                  className="btn-secondary mt-6 w-full"
                  label={action.title}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal>
            <p className="section-index mb-6">04 — Where we are</p>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-display-3">Guntur.</h2>
                <p className="mt-5 text-lead text-fg-muted">
                  The registered address of {site.name}. Parent-company contact
                  details will be added here once confirmed.
                </p>

                <address className="mt-8 space-y-1 border-t border-hairline pt-6 not-italic text-sm text-fg-muted">
                  <p className="font-medium text-fg">{site.name}</p>
                  <p>{site.address.line1}</p>
                  <p>{site.address.line2}</p>
                </address>
              </div>

              <div className="lg:col-span-7">
                {/*
                  Map is a link rather than an embedded iframe: an embed loads
                  third-party trackers on every page view and costs ~300kb.
                */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.line1}, ${site.address.line2}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-hairline p-8 transition-colors hover:border-accent"
                >
                  <div
                    className="grid-fade flex h-56 items-center justify-center opacity-30"
                    aria-hidden
                  >
                    <MapPin className="h-10 w-10 text-fg" strokeWidth={1} />
                  </div>
                  <p className="mt-6 font-display text-xl transition-colors group-hover:text-accent">
                    Open in Google Maps
                  </p>
                  <p className="mt-1.5 text-caption text-fg-muted">
                    Opens in a new tab. We don&apos;t embed the map — it would load
                    third-party trackers on every visit.
                  </p>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
