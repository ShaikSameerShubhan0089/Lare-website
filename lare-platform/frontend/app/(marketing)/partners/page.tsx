import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { real } from "@/lib/placeholder";
import { partnerCategories } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";

export const metadata: Metadata = pageMeta({
  title: "Partners",
  description:
    "Institutions, government bodies, industry associations and technology partners we work with — and how to become one.",
  path: "/partners",
});

const partnerTypes = [
  {
    title: "Institutional partner",
    who: "Colleges, universities, polytechnics",
    body: "Run LARE programmes or platforms on your campus. Includes placement support, faculty development and access to our recruiter network.",
    gives: ["Platform licensing at institutional rates", "Faculty development included", "Recruiter introductions", "Named success manager"],
    wants: ["A committed department sponsor", "IT cooperation for integration", "Willingness to act on the readiness data"],
  },
  {
    title: "Employer partner",
    who: "Enterprises, MSMEs, startups",
    body: "Hire through LARE Drive and shape the curriculum our students train against. The closer this loop, the better the candidates get.",
    gives: ["Priority access to assessed candidates", "Drive operations handled", "Curriculum input", "Reduced per-drive pricing"],
    wants: ["Real hiring volume, not exploratory interest", "Rubrics agreed before drive day", "Feedback on candidates we send"],
  },
  {
    title: "Delivery partner",
    who: "Training providers, trainer networks",
    body: "Deliver LARE programmes in geographies we don't cover, to our assessment and reporting standard.",
    gives: ["Curriculum and material", "Platform access", "Trainer certification", "Programme leads"],
    wants: ["Trainers who pass our assessment", "Adherence to our reporting cadence", "No sub-contracting without consent"],
  },
  {
    title: "Technology partner",
    who: "Cloud, tooling, infrastructure",
    body: "Integrate with LARE LMS or Drive, or underpin our platforms. Our API is open and documented.",
    gives: ["API and webhook access", "Joint technical documentation", "Integration listing"],
    wants: ["A working integration, maintained", "Clarity on data handling", "Named technical contact"],
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Who we work with."
        intro="Six categories of partner, each with a different bargain. We have written down what each side gives and gets, because vague partnerships waste everyone's time."
        crumbs={[{ label: "Partners" }]}
        actions={
          <LeadDialogTrigger
            intent="proposal"
            context="Partner application"
            className="btn-primary"
            label="Apply to partner"
          />
        }
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Our network"
            title="Where our partners sit."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {partnerCategories.filter((cat) => !cat.hold).map((cat) => (
              <article key={cat.name} className="flex h-full flex-col bg-surface p-7">
                <h2 className="font-display text-lg">{cat.name}</h2>
                <p className="mt-2.5 flex-1 text-caption text-fg-muted">{cat.body}</p>
                {cat.examples.some((ex) => real(ex)) && (
                <ul className="mt-6 space-y-1.5 border-t border-hairline pt-4">
                  {cat.examples.filter((ex) => real(ex)).map((ex, i) => (
                    <li
                      key={i}
                      className="font-mono text-eyebrow uppercase text-fg-muted"
                    >
                      {ex}
                    </li>
                  ))}
                </ul>
                )}
              </article>
            ))}
          </div>

          {/*
            No third-party logos are rendered anywhere. Using a partner's mark
            without written permission is a legal exposure, not a design choice.
          */}
          <p className="mt-10 border-l-2 border-accent pl-5 text-caption text-fg-muted">
            We do not display partner logos without written permission. Named
            references are available on request during an evaluation.
          </p>
        </div>
      </section>

      <section id="apply" className="section border-t border-hairline scroll-mt-24">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Become a partner"
            title="Four routes in."
            intro="Each says plainly what we provide and what we expect. If the second column looks unreasonable, this is probably not the right partnership."
          />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline lg:grid-cols-2">
            {partnerTypes.map((type, i) => (
              <Reveal key={type.title} delay={Math.min(i, 4) * 0.05}>
                <article className="flex h-full flex-col bg-surface p-8">
                  <span className="font-mono text-eyebrow uppercase text-accent">
                    {type.who}
                  </span>
                  <h3 className="mt-3 font-display text-2xl leading-tight">
                    {type.title}
                  </h3>
                  <p className="prose-editorial mt-4">{type.body}</p>

                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
                    <div>
                      <p className="eyebrow mb-3">What we provide</p>
                      <ul className="space-y-1.5">
                        {type.gives.map((g) => (
                          <li key={g} className="text-caption text-fg-muted">
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow mb-3">What we expect</p>
                      <ul className="space-y-1.5">
                        {type.wants.map((w) => (
                          <li key={w} className="text-caption text-fg-muted">
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <LeadDialogTrigger
                    intent="proposal"
                    context={`Partner — ${type.title}`}
                    className="btn-secondary mt-8 w-full"
                    label={`Apply as ${type.title.toLowerCase()}`}
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
