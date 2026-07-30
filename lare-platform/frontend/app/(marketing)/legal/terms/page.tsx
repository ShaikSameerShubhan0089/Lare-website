import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the LARE Cloud Solutions website and platforms.",
  alternates: { canonical: "/legal/terms" },
};

/** TODO-CONTENT: draft pending legal review. Not legal advice. */
const sections = [
  {
    heading: "Scope",
    body: [
      "These terms govern your use of this website and any careers account you create on it. Use of LARE LMS or LARE Drive is governed by the separate agreement between us and the institution or employer that provisioned your access — not by this page.",
    ],
  },
  {
    heading: "Using this site",
    body: [
      "You may read, share and quote from this site. You may not scrape it at a rate that degrades service for others, misrepresent its content as your own, or use our name or mark in a way that implies a partnership or endorsement we have not agreed to in writing.",
    ],
  },
  {
    heading: "Careers accounts",
    body: [
      "You are responsible for the accuracy of what you submit and for keeping your credentials secure. Material misrepresentation in an application is grounds for us to reject it and to decline future applications.",
      "You can delete your account at any time by writing to us. We will confirm deletion and remove the associated application data, subject to any retention we are legally required to maintain.",
    ],
  },
  {
    heading: "Content and accuracy",
    body: [
      "We work to keep this site accurate, but figures marked as pending verification are exactly that, and pricing shown here is indicative rather than an offer. Nothing on this site constitutes a binding commitment on our part until it is in a signed agreement.",
      "Where we state a metric, we will correct it publicly if we find it was wrong rather than quietly amending it.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The content, design and code of this site are ours. The LARE name and mark are ours. Client work delivered under a consulting engagement belongs to the client on payment, as set out in that engagement's contract — we do not retain licensing hooks over client deliverables.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "We link to external sites where useful. We do not control them and are not responsible for their content or their privacy practices.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "This site is provided as it is. To the extent permitted by law we are not liable for indirect or consequential loss arising from your use of it. Nothing here limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of India, and the courts at Hyderabad, Telangana have exclusive jurisdiction over any dispute arising from them.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        intro="What you can expect from us, and what we ask in return."
        crumbs={[{ label: "Terms" }]}
      />

      <article className="section">
        <div className="container-grid">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-3">
              <div className="mb-12 border-l-2 border-accent pl-5">
                <p className="text-caption text-fg-muted">
                  <strong className="text-fg">Draft pending legal review.</strong> Written
                  in plain language in good faith. Have counsel review it before
                  publication.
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
                      <p key={j} className={j > 0 ? "mt-4 text-body text-fg-muted" : "text-body text-fg-muted"}>
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <section className="mt-12 border-t border-hairline pt-8">
                <h2 className="font-display text-2xl">Questions</h2>
                <p className="mt-4 text-body text-fg-muted">
                  Write to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-accent underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
