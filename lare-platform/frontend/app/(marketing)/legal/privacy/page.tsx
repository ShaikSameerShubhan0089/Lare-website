import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LARE Cloud Solutions collects, uses and protects personal data.",
  alternates: { canonical: "/legal/privacy" },
};

/**
 * TODO-CONTENT: this is a good-faith draft, not legal advice. It MUST be reviewed
 * by counsel before publication, particularly the DPDP Act 2023 obligations
 * (consent notice, grievance officer, children's data) which apply to LARE because
 * it processes student data including minors.
 */
const sections = [
  {
    heading: "What we collect",
    body: [
      "Through this website: your name, email address, phone number, organisation and whatever you write in a form, when you submit a contact enquiry, request a demo or proposal, subscribe to the newsletter, register for an event, or apply for a role.",
      "If you create a careers account we additionally store the education, experience, skills and résumé details you enter, so you do not have to re-enter them for a later application.",
      "We collect basic technical data — IP address, browser type, pages visited — for security and aggregate analytics. We do not run advertising trackers, and we do not embed third-party maps or video players that would set cookies on your behalf.",
    ],
  },
  {
    heading: "Why we collect it",
    body: [
      "To respond to your enquiry. To send you the document you asked for. To run an event you registered for. To assess a job application. To send the newsletter, if you asked for it.",
      "We do not sell personal data. We do not share it with third parties for their own marketing.",
    ],
  },
  {
    heading: "Student and candidate data in our platforms",
    body: [
      "LARE LMS and LARE Drive process data about students and candidates on behalf of the institution or employer who engaged us. In that relationship the institution or employer determines the purpose, and we process on their instruction under contract.",
      "That data is stored in India, encrypted in transit and at rest, retained for a contractually agreed period, and deleted on written instruction. Assessment and proctoring recordings are subject to a stated retention window disclosed to candidates before they are recorded.",
      "Candidates are told before an assessment exactly what is monitored. Automated proctoring flags are reviewed by a person before they affect any decision about a candidate.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Website enquiries: up to 24 months from your last interaction with us, then deleted.",
      "Newsletter subscription: until you unsubscribe, which you can do from any email we send.",
      "Careers accounts and applications: up to 24 months from your last application, unless you ask us to delete them sooner.",
      "Platform data: per the contract with the institution or employer concerned.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask us what personal data we hold about you, ask us to correct it, ask us to delete it, or withdraw consent for anything you previously consented to.",
      "Write to us and we will respond within thirty days. If you are unsatisfied with our response you have the right to escalate to the relevant data protection authority.",
    ],
  },
  {
    heading: "Security",
    body: [
      "Access to personal data is restricted to staff who need it, logged, and reviewed. Data is encrypted in transit and at rest. We will notify affected individuals and the relevant authority of a personal data breach without undue delay.",
      "No system is perfectly secure. If you believe you have found a vulnerability in our platforms, please write to us before disclosing it publicly and we will work with you on a fix.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "If we change this policy materially we will say so on this page and, where we hold your email address for that purpose, notify you directly. We will not quietly broaden how we use data you gave us under an earlier version.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="What we collect, why, how long we keep it, and what you can require of us."
        crumbs={[{ label: "Privacy" }]}
      />

      <article className="section">
        <div className="container-grid">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-3">
              <div className="mb-12 border-l-2 border-accent pl-5">
                <p className="text-caption text-fg-muted">
                  <strong className="text-fg">Draft pending legal review.</strong> This
                  is a good-faith description of our practice, not a lawyer-approved
                  document. It must be reviewed against the Digital Personal Data
                  Protection Act 2023 — including the consent notice, grievance officer
                  designation and children&apos;s-data provisions — before publication.
                </p>
              </div>

              {sections.map((s, i) => (
                <section key={s.heading} className={i > 0 ? "mt-12" : undefined}>
                  <h2 className="font-display text-2xl leading-snug">
                    <span className="mr-3 font-mono text-eyebrow uppercase text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </h2>
                  <div className="mt-4">
                    {s.body.map((p, j) => (
                      <p
                        key={j}
                        className={j > 0 ? "mt-4 text-body text-fg-muted" : "text-body text-fg-muted"}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <section className="mt-12 border-t border-hairline pt-8">
                <h2 className="font-display text-2xl">Contact us about privacy</h2>
                <p className="mt-4 text-body text-fg-muted">
                  Write to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-accent underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                  . A named grievance officer will be designated here as required under
                  the DPDP Act.
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
