/**
 * Detail for the seven /technologies/<slug> pages.
 *
 * Every line is drawn from the existing offering descriptions, the five-step
 * approach and the FAQs in content/technologies.ts. Where a page applies one of
 * those general promises to a specific service in a more specific way, the line
 * is marked `// EXTENDS:` so it can be checked — nothing here sets a price, a
 * timeline, or a support commitment. The diagnostic is described as "short"
 * and ownership as "agreed in writing before work starts", per the approved wording.
 */

export type TechServiceDetail = {
  slug: string;
  problem: string;
  deliver: { name: string; body: string }[];
  process: { step: string; body: string }[];
  receive: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const DIAGNOSTIC = "A short diagnostic, priced separately — you can stop after it.";
const HANDOVER = "Documentation, runbooks and training for your team. Then we leave.";
const OWNERSHIP_FAQ = {
  q: "Who owns what you build?",
  a: "Code ownership and licensing are agreed in writing before work starts.",
};

export const techServiceDetails: TechServiceDetail[] = [
  {
    slug: "software-development",
    problem:
      "Custom software usually fails after launch, not before it. The system ships, the people who built it move on, and the organisation is left with code nobody on staff can change safely — no tests to show what a change will break, and no documentation to explain why it was built the way it was.",
    deliver: [
      { name: "Web applications", body: "Browser-based systems for your staff, customers or the public." },
      { name: "Mobile applications", body: "Apps for the people whose work happens away from a desk." },
      { name: "Backend systems and APIs", body: "The services, data stores and integrations the interfaces depend on." },
      { name: "Tests and documentation", body: "Written as the system is built, not bolted on at the end." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} We review what you have and what you need, and write down what is in scope and what is not.` },
      { step: "Build", body: "The people who scoped the system build it, and your team works alongside ours from the start." },
      { step: "Test and document", body: "Tests and documentation are written with the code, so whoever comes next can change it safely." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "The source code",
      "Code ownership and licensing are agreed in writing before work starts.",
      "Automated tests",
      "Documentation of how the system works and why",
      "Runbooks and training for your team",
      "A written note of what was out of scope, and why",
    ],
    faqs: [
      { q: "Do you build mobile apps as well as web?", a: "Yes. Web, mobile and backend engineering are all part of this service." },
      OWNERSHIP_FAQ,
      {
        q: "We want to maintain it ourselves afterwards. Is that realistic?",
        a: "That is the assumption we build to. The handover assumes we will not be here in two years, which is why tests, documentation, runbooks and training are part of every delivery.",
      },
    ],
    related: ["automation", "cloud", "digital-transformation"],
  },
  {
    slug: "applied-ai",
    problem:
      "Most AI projects start from the technology rather than the problem. A model is chosen, a demo impresses, and only later does anyone check whether the organisation's real data supports the idea — or whether the output is reliable enough to act on.",
    deliver: [
      { name: "Use-case identification", body: "Finding where AI would pay for itself, and where it would not." },
      { name: "Feasibility testing", body: "Trying each idea against your actual data before anything is built." },
      { name: "LLM application development", body: "Building the application once an idea has passed feasibility." },
      { name: "Evaluation harnesses", body: "Measuring output quality, so reliability is known rather than assumed." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} It includes honest advice about which ideas to drop.` },
      // EXTENDS: "write down what we will not do" → ideas dropped at feasibility are recorded in writing.
      { step: "Feasibility", body: "Each shortlisted idea is tested against your data. Ideas that do not hold up are dropped here, and the reasons are written down." },
      { step: "Build and evaluate", body: "The application is built with an evaluation harness from the start, so quality is measured throughout rather than at the end." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "A written list of use cases: which to pursue, which to drop, and why",
      "Feasibility results against your own data",
      "The application and its source code",
      "Code ownership and licensing are agreed in writing before work starts.",
      // EXTENDS: the evaluation harness is handed over with the application.
      "The evaluation harness, so you can keep measuring quality",
      "Documentation, runbooks and training",
    ],
    faqs: [
      {
        q: "Will you tell us if AI is the wrong answer?",
        a: "Yes. Honest advice about which ideas to drop is part of the service, and every idea is tested against your actual data before it is built.",
      },
      {
        q: "How do we know whether the system is working?",
        a: "Through an evaluation harness built alongside the application. It measures output quality, so reliability is something you can check rather than an impression.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["data-analytics", "software-development", "automation"],
  },
  {
    slug: "cloud",
    problem:
      "Cloud spending tends to grow faster than anyone planned, and problems are found by users before the team finds them. Workloads are moved without a structure to hold them, costs are discovered on the invoice, and monitoring is added after the first outage.",
    deliver: [
      { name: "Migration", body: "Moving workloads to AWS, Azure or Google Cloud." },
      { name: "Landing-zone design", body: "The account structure, access and guardrails your workloads sit inside." },
      { name: "Cost optimisation", body: "Finding and removing spend that is not doing useful work." },
      { name: "Monitoring", body: "The visibility you need before you need it." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} Your current setup, costs and risks, written up with a recommended sequence.` },
      // EXTENDS: method — landing zone designed before workloads move.
      { step: "Foundations", body: "The landing zone and its guardrails are designed before workloads move into it." },
      { step: "Migrate and optimise", body: "Workloads move in the agreed sequence, with your team alongside ours, and costs are reviewed as they go." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "A landing-zone design",
      "Migrated workloads, in the sequence agreed at diagnostic",
      // EXTENDS: monitoring is in place before handover.
      "Monitoring in place before handover",
      "Runbooks for operating the environment, and training for your team",
      "Infrastructure configuration",
      "Code ownership and licensing are agreed in writing before work starts.",
    ],
    faqs: [
      { q: "Which cloud providers do you work with?", a: "AWS, Azure and Google Cloud." },
      {
        q: "Can you work on what we already run, rather than a new migration?",
        a: "Yes. Cost optimisation and monitoring apply to existing environments as well as to new migrations.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["software-development", "data-analytics", "digital-transformation"],
  },
  {
    slug: "automation",
    problem:
      "Skilled staff spend hours copying data between systems that were never designed to talk to each other, or chasing work through steps that exist only in someone's head. Nobody chose this — it accumulated, one workaround at a time.",
    deliver: [
      { name: "Process mapping", body: "Writing down how the work actually flows today, including the steps nobody documented." },
      { name: "Workflow automation", body: "Taking repetitive, rule-based steps out of people's hands." },
      { name: "System integration", body: "Connecting systems that were never designed to speak to each other." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} We map the process as it really runs and find where time is lost.` },
      { step: "Choose", body: "We recommend what to automate — and write down what to leave alone, and why." },
      { step: "Build", body: "Automations and integrations are built with your team working alongside ours." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "A map of the process as it actually runs",
      "Working automations and integrations",
      "Code ownership and licensing are agreed in writing before work starts.",
      "Documentation and runbooks for the people who will maintain them",
      "Training for the staff who use them",
    ],
    faqs: [
      {
        q: "Do we have to replace our existing systems?",
        a: "Not necessarily. Much of this work is integration between the systems you already have.",
      },
      {
        q: "What if the process itself is the problem?",
        // EXTENDS: "say what we won't do" → we will say when a process change beats software.
        a: "That is why process mapping comes first. Sometimes the right fix is a changed step rather than new software, and we will say so.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["software-development", "data-analytics", "digital-transformation"],
  },
  {
    slug: "data-analytics",
    problem:
      "Reports take days to assemble, the same figure differs depending on who produced it, and dashboards go unopened. The problem is rarely the charting tool. It is the pipelines and the rules behind the numbers.",
    deliver: [
      { name: "Pipeline engineering", body: "Moving data from source systems reliably and repeatably." },
      { name: "Warehouse design", body: "One place where the numbers are modelled and agree." },
      { name: "Dashboards", body: "Reporting built around the decisions people actually make." },
      { name: "Governance", body: "The definitions, ownership and checks that keep numbers trustworthy as you grow." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} Your sources, your reports, and where the numbers disagree.` },
      { step: "Define", body: "Definitions for the figures that matter are agreed before anything is built on them." },
      { step: "Build", body: "Pipelines, warehouse and dashboards are built with your team alongside ours." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "Data pipelines and a warehouse design",
      "Dashboards built on agreed definitions",
      "Written definitions and a named owner for each key figure",
      "Pipeline code and configuration",
      "Code ownership and licensing are agreed in writing before work starts.",
      "Documentation, runbooks and training",
    ],
    faqs: [
      {
        q: "We already have a dashboard tool. Do we need a new one?",
        a: "Not necessarily. The work usually sits underneath the dashboards — in the pipelines, the warehouse and the definitions.",
      },
      {
        q: "What does governance mean in practice?",
        a: "Agreed definitions for key figures, a named owner for each, and checks that show when the numbers stop adding up.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["applied-ai", "cloud", "automation"],
  },
  {
    slug: "digital-transformation",
    problem:
      "Big-bang modernisation is planned as a single leap and fails as one. When budgets tighten or priorities change half-way through, the organisation is left with a half-built future and a past it can no longer fully support.",
    deliver: [
      { name: "Current-state assessment", body: "An honest account of the systems and processes you have today." },
      { name: "Target architecture", body: "Where your systems should end up, and why." },
      { name: "Phased roadmap", body: "Phases sequenced so each delivers standalone value in case the next is deferred." },
    ],
    process: [
      { step: "Diagnostic", body: `${DIAGNOSTIC} It produces a written assessment, a prioritised list of problems with the estimated cost of inaction, a recommended sequence and an indicative budget per phase.` },
      { step: "Architecture", body: "A target architecture and a roadmap of phases, each worth having on its own." },
      { step: "Deliver phase by phase", body: "Each phase is delivered by the people who planned it, with your team alongside ours." },
      // EXTENDS: handover applied at the end of each phase, not only at the end.
      { step: "Hand over", body: "Documentation, runbooks and training at the end of each phase, so a pause never strands you." },
    ],
    receive: [
      "A written current-state assessment",
      "A prioritised list of problems with the estimated cost of inaction",
      "A target architecture and phased roadmap",
      "An indicative budget per phase",
      "Documentation, runbooks and training for each phase delivered",
    ],
    faqs: [
      {
        q: "Do we have to commit to the whole roadmap?",
        a: "No. Each phase delivers standalone value in case the next is deferred, and the diagnostic is priced separately so you can stop after it.",
      },
      {
        q: "What does the diagnostic actually produce?",
        a: "A written assessment of the current state, a prioritised list of problems with estimated cost of inaction, a recommended sequence, and an indicative budget per phase. It is priced as a standalone deliverable, and a reasonable number of clients take it and implement internally. That is a legitimate outcome.",
      },
    ],
    related: ["software-development", "cloud", "data-analytics"],
  },
  {
    slug: "government-projects",
    problem:
      "Public-sector projects are judged on the paperwork as much as the delivery. Milestones are contractual, reporting runs on a fixed cadence, and every decision needs a trail that will survive an audit years later.",
    deliver: [
      { name: "Tender-compliant proposals", body: "Responses to GeM and departmental tenders." },
      { name: "Milestone-based delivery", body: "Work planned and reported against contracted milestones." },
      { name: "Audit-ready documentation", body: "The documentation trail public audit requires." },
      { name: "Programme reporting", body: "The reporting cadence public programmes require." },
    ],
    process: [
      { step: "Tender and scope", body: "We respond to the tender and write down what is in scope and what is not." },
      { step: "Plan", body: "Work is planned against the contracted milestones." },
      { step: "Deliver and report", body: "Delivery is reported on the programme's cadence, with documentation kept as the work happens." },
      { step: "Hand over", body: HANDOVER },
    ],
    receive: [
      "A tender-compliant proposal",
      "Delivery against contracted milestones",
      "Audit-ready documentation",
      "Reports on the programme's required cadence",
      "Documentation, runbooks and training at handover",
    ],
    faqs: [
      {
        q: "Can you work within government procurement rules?",
        a: "Yes. We respond to GeM and departmental tenders, deliver against milestone-based contracts, and maintain the documentation trail that public audit requires.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["digital-transformation", "software-development", "data-analytics"],
  },
];

export const getTechServiceDetail = (slug: string) =>
  techServiceDetails.find((d) => d.slug === slug);
