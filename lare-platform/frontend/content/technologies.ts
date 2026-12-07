/**
 * Lare Consulting and Technologies — software and engineering services.
 *
 * Copy is carried over verbatim from the former /services/consulting page. The
 * seven offerings each drive a child route under /technologies. Order matters:
 * Software Development leads, per the group-website brief.
 *
 * TODO-CONTENT: child pages currently carry only the summary and detail below.
 * Stage 3 expands them.
 */

export type TechOffering = {
  slug: string;
  name: string;
  href: string;
  summary: string;
  detail: string;
};

export const technologies = {
  name: "Software & Engineering Services",
  tagline: "Engineering advice from people who then build it.",
  intro:
    "Digital transformation, applied AI, cloud, automation and data work for MSMEs, enterprises and public-sector programmes — scoped honestly and delivered by the team that scoped it.",
  problem:
    "The consulting model most organisations encounter is a senior team that wins the work and a junior team that does it. Recommendations arrive as a deck, ownership transfers at exactly the moment things get difficult, and the client is left holding an implementation plan nobody on site knows how to execute.",
  /** "How we work" — the process section on /technologies. */
  approach: [
    "The people who assess the problem are the people who implement the fix.",
    "Every engagement starts with a two-week diagnostic priced separately, so you can stop after it.",
    "We write down what we will not do, and why, before work starts.",
    "Your team pairs with ours throughout — capability transfer is a deliverable, not a courtesy.",
    "We hand over documentation, runbooks and training, then we leave.",
  ],
  audiences: ["MSMEs", "Startups", "Enterprises", "Government departments", "Educational institutions"],
  faqs: [
    {
      q: "What does the two-week diagnostic actually produce?",
      a: "A written assessment of the current state, a prioritised list of problems with estimated cost of inaction, a recommended sequence, and an indicative budget per phase. It is priced as a standalone deliverable, and a reasonable number of clients take it and implement internally. That is a legitimate outcome.",
    },
    {
      q: "Do you work with MSMEs, or only large organisations?",
      a: "MSMEs are a significant share of our consulting work, partly through the RAMP programme. Engagements are scoped to what an MSME can absorb — a fortnight of focused work that removes one real bottleneck usually beats a six-month transformation the organisation cannot staff.",
    },
    {
      q: "Can you work within government procurement rules?",
      a: "Yes. We respond to GeM and departmental tenders, deliver against milestone-based contracts, and maintain the documentation trail that public audit requires. Our CITD and RAMP work runs on exactly this basis.",
    },
    {
      q: "Who owns the code?",
      a: "You do, on payment, including the repository history. We do not retain licensing hooks over client deliverables, and we will sign your IP assignment before starting rather than negotiating it at handover.",
    },
  ],
};

const offering = (o: Omit<TechOffering, "href">): TechOffering => ({
  ...o,
  href: `/technologies/${o.slug}`,
});

export const techOfferings: TechOffering[] = [
  offering({
    slug: "software-development",
    name: "Software Development",
    summary: "Custom systems built to be maintained by you.",
    detail:
      "Web, mobile and backend engineering with tests, documentation and a handover that assumes we will not be here in two years.",
  }),
  offering({
    slug: "applied-ai",
    name: "Applied AI",
    summary: "AI where it pays for itself, and only there.",
    detail:
      "Use-case identification, feasibility testing against your actual data, LLM application development, evaluation harnesses, and honest advice about which ideas to drop.",
  }),
  offering({
    slug: "cloud",
    name: "Cloud",
    summary: "Migration, cost control and operational maturity.",
    detail:
      "AWS, Azure and GCP migration, landing-zone design, cost optimisation and the monitoring you need before you need it.",
  }),
  offering({
    slug: "automation",
    name: "Automation",
    summary: "Removing the work nobody should be doing.",
    detail:
      "Process mapping, workflow automation and integration between systems that were never designed to speak to each other.",
  }),
  offering({
    slug: "data-analytics",
    name: "Data & Analytics",
    summary: "Reporting people actually open.",
    detail:
      "Pipeline engineering, warehouse design, dashboards and the governance to keep numbers trustworthy as the organisation grows.",
  }),
  offering({
    slug: "digital-transformation",
    name: "Digital Transformation",
    summary: "Sequenced modernisation, not a big-bang rewrite.",
    detail:
      "Current-state assessment, target architecture, and a phased roadmap where each phase delivers standalone value in case the next one is deferred.",
  }),
  offering({
    slug: "government-projects",
    name: "Government Projects",
    summary: "Public-sector delivery with public-sector discipline.",
    detail:
      "Tender-compliant proposals, milestone-based delivery, audit-ready documentation and the reporting cadence public programmes require.",
  }),
];

export const getTechOffering = (slug: string) => techOfferings.find((o) => o.slug === slug);
