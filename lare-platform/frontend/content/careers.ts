import type { CompanyAssignment } from "./group";
import type { Verifiable } from "@/lib/verified";
/**
 * Careers. Job list here is the fallback/seed — the live site reads /api/jobs and
 * falls back to this when the backend is unreachable, so the page never renders empty.
 * TODO-CONTENT: all roles are @placeholder.
 */

export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  posted: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  /** Hiring company. "unconfirmed" until the company confirms it. */
  company: CompanyAssignment;
} & Verifiable;

export const jobs: Job[] = [
  {
    slug: "senior-full-stack-engineer",
    company: "unconfirmed",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    experience: "4–7 years",
    posted: "2026-07-08",
    summary:
      "Own significant surface area across LARE LMS and LARE Drive — from the assessment execution path to the institution-facing analytics layer.",
    responsibilities: [
      "Design and ship features across the Next.js frontend and FastAPI backend",
      "Own the reliability of the assessment execution path during live drives",
      "Work directly with institutions and recruiters to understand what breaks in the field",
      "Review code and raise the bar on testing and observability",
      "Take a rotation on drive-day support — everyone in engineering does",
    ],
    requirements: [
      "Four or more years building and operating production web applications",
      "Strong TypeScript/React and Python, and comfort owning both ends of a feature",
      "Practical relational database skill — schema design, query performance, migrations",
      "Experience with something that had to work under poor network conditions",
      "Willingness to talk to users directly rather than through a product proxy",
    ],
    niceToHave: [
      "Worked on assessment, proctoring or ed-tech systems",
      "Experience with containerised code execution sandboxes",
      "Exposure to Indian higher-education or government delivery",
    ],
  },
  {
    slug: "technical-trainer-cloud-devops",
    company: "unconfirmed",
    title: "Technical Trainer — Cloud & DevOps",
    department: "Delivery",
    location: "Hyderabad · Travel required",
    type: "Full-time",
    experience: "3–6 years",
    posted: "2026-07-02",
    summary:
      "Deliver cloud and DevOps programmes on campuses and at client sites, and help keep the curriculum honest against what the market is actually hiring for.",
    responsibilities: [
      "Deliver instructor-led cloud and DevOps modules to campus and corporate cohorts",
      "Review student submissions with substantive written feedback",
      "Keep curriculum current against live job descriptions in the sector",
      "Run faculty development sessions so departments can teach the content themselves",
      "Travel to partner campuses, roughly a week a month",
    ],
    requirements: [
      "Three or more years of hands-on cloud or DevOps work, not solely teaching",
      "Depth in at least one of AWS, Azure or GCP, plus CI/CD and containers",
      "Demonstrated ability to explain hard things clearly to a mixed-ability room",
      "Comfortable being asked a question you don't know the answer to, in front of ninety people",
    ],
  },
  {
    slug: "programme-manager-government",
    company: "unconfirmed",
    title: "Programme Manager — Government Programmes",
    department: "Programmes",
    location: "Hyderabad",
    type: "Full-time",
    experience: "5–9 years",
    posted: "2026-06-24",
    summary:
      "Run delivery and compliance for our CITD, RAMP and state skill mission engagements, where the reporting standard is as demanding as the delivery.",
    responsibilities: [
      "Own end-to-end delivery for assigned government programmes",
      "Maintain the documentation and audit trail public programmes require",
      "Coordinate trainers, centres and assessment schedules across districts",
      "Interface with departmental stakeholders and prepare milestone reporting",
      "Track outcomes against the programme framework and flag slippage early",
    ],
    requirements: [
      "Five or more years in programme or project management, ideally public-sector",
      "Direct experience with government reporting, milestone contracts or audit",
      "Comfort operating across field delivery and departmental stakeholders",
      "Fluency in English and Telugu or Hindi",
    ],
  },
  {
    slug: "placement-partnerships-lead",
    company: "unconfirmed",
    title: "Placement Partnerships Lead",
    department: "Talent Solutions",
    location: "Hyderabad · Travel required",
    type: "Full-time",
    experience: "3–6 years",
    posted: "2026-06-18",
    summary:
      "Build and hold the employer relationships that our drives depend on, and make sure what we train towards matches what those employers actually hire for.",
    responsibilities: [
      "Develop employer relationships across enterprise, MSME and startup segments",
      "Convert relationships into drives, and drives into repeat seasons",
      "Feed real hiring requirements back into curriculum and assessment design",
      "Work alongside placement cells at partner institutions",
      "Own conversion and satisfaction metrics for your accounts",
    ],
    requirements: [
      "Three or more years in recruitment, staffing or campus partnerships",
      "A track record of relationships that survived a bad quarter",
      "Willingness to say no to a drive that will not work for either side",
    ],
  },
  {
    slug: "ux-engineer",
    company: "unconfirmed",
    title: "UX Engineer",
    department: "Engineering",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    experience: "2–5 years",
    posted: "2026-06-11",
    summary:
      "Own the interface quality of both platforms — including accessibility, which is a requirement here rather than a backlog item.",
    responsibilities: [
      "Design and build interface components across LMS and Drive",
      "Own accessibility conformance and keep the audit current",
      "Test on the hardware and networks our users actually have",
      "Maintain the design system and keep drift out of it",
    ],
    requirements: [
      "Two or more years building production interfaces in React",
      "Real WCAG knowledge — keyboard operation, screen readers, contrast",
      "Design sensibility strong enough to push back on a bad spec",
    ],
  },
  {
    slug: "internship-engineering",
    company: "unconfirmed",
    title: "Engineering Internship",
    department: "Engineering",
    location: "Hyderabad · Hybrid",
    type: "Internship",
    experience: "Students & recent graduates",
    posted: "2026-07-14",
    summary:
      "A six-month paid internship on real product work, with a named reviewer and a shipped feature at the end of it.",
    responsibilities: [
      "Work on a scoped area of LARE LMS or LARE Drive",
      "Participate in code review, both directions",
      "Ship at least one feature to production",
      "Take part in drive-day support at least once",
    ],
    requirements: [
      "Final-year student or recent graduate",
      "Evidence you can build something — a repository, a project, anything real",
      "Working knowledge of JavaScript or Python",
    ],
  },
];

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);

export const benefits: { name: string; body: string; hold?: boolean }[] = [
  { name: "Genuine hybrid", body: "Two days in office, three wherever you work best. Delivery and trainer roles travel, and we are upfront about how much.", hold: true }, // HIDDEN — no source
  { name: "Learning budget", body: "An annual budget for courses, certification and conferences. We would look ridiculous not offering this." },
  { name: "Health cover", body: "Medical insurance covering you, your partner, children and parents." },
  { name: "Real ownership", body: "Small teams, wide surface area. You will own something meaningful within your first quarter." },
  { name: "Time that is actually off", body: "Leave is expected to be taken. Drive-day rotations are compensated with time back." },
  { name: "Move between functions", body: "Engineers who want to train, trainers who want to build. Several people here have switched." },
];

export const culture = [
  {
    title: "We write things down",
    body: "Decisions, proposals, post-mortems and the reasoning behind them. It is slower in the moment and much faster over a year, and it means someone who joins in March can understand a decision made in January.",
  },
  {
    title: "Everyone touches delivery",
    body: "Engineers take drive-day rotations. Trainers review product changes. It is the cheapest way we know to stop the product drifting from what the field needs.",
  },
  {
    title: "Disagreement is expected",
    body: "Including with whoever is most senior in the room. What we ask is that you disagree with a reason and commit once the decision is made.",
  },
  {
    title: "We are honest about the hard parts",
    body: "Government programmes involve real bureaucracy. Drive days are long. Campus travel is tiring. We would rather you know that at interview than discover it in month two.",
  },
];
