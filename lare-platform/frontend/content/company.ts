import type { Verifiable } from "@/lib/verified";
import type { CompanyAssignment, CompanyKey } from "./group";
/**
 * About LARE — story, values, leadership, milestones, partners, portfolio, research.
 * TODO-CONTENT: every name, date, award and client reference here is @placeholder.
 */

export const story = {
  standfirst:
    "LARE exists because the distance between an Indian classroom and an Indian workplace is longer than either side admits.",
  body: [
    "A student finishes four years of engineering with a good transcript and no evidence they can build anything. A recruiter interviews forty of them and hires three, then concludes the batch was weak. A head of department knows the curriculum is dated but has no budget, no faculty bandwidth, and no way to prove the problem to a management that sees full attendance and passing marks.",
    "Everyone in that chain is behaving rationally. The chain still produces a bad outcome.",
    "We started by running training programmes on campuses, which taught us that training alone changes very little — a good programme with no way to measure or transmit its results is just a better-spent semester. So we built the measurement layer, which became LARE LMS. Then we found the hiring end was failing for the same reason, and built LARE Drive.",
    "The company now sits across all three: we prepare students, we give institutions the instruments to see what is actually happening, and we run the hiring infrastructure that lets employers act on it. Products, training, recruitment and consulting are not four business lines. They are four positions along the same chain, and the value is in holding all of them at once.",
  ],
};

export const vision = {
  vision:
    "An Indian graduate's employability should be a function of what they can do, visible to anyone who needs to know it — not of which college they attended or who they know.",
  mission:
    "To build the platforms, run the programmes and operate the hiring infrastructure that make capability legible: to the student who has it, the institution producing it, and the employer looking for it.",
};

export const values = [
  {
    name: "Evidence over assertion",
    body: "A claim about a student, a programme or a product should be backed by something inspectable.", // HIDDEN until confirmed: "This is why our certificates link to artefacts and our proctoring flags are reviewed by people."
  },
  {
    name: "Say what we won't do",
    body: "Every proposal we write includes the scope we are declining and why. An engagement that quietly expands past what a client can absorb helps nobody.",
  },
  {
    name: "Build for the worse network",
    body: "Our software is designed against a tier-three campus connection, not an office fibre line. If it only works in good conditions, it does not work.",
  },
  {
    name: "Transfer the capability",
    body: "Faculty development runs alongside delivery; consulting engagements end with runbooks and training. We would rather be re-hired than depended upon.",
  },
  {
    name: "Small numbers we can defend",
    body: "We would rather report a smaller placement figure we can substantiate than a larger one assembled generously. The sector has enough of the latter.",
  },
  {
    name: "The student is the point",
    body: "Institutions and employers are who we invoice. Students are who the work is for, and when those interests diverge we resolve it in the student's favour.",
  },
];

/** Confirmed by the company: every leader serves both companies, parent first. */
const BOTH: CompanyKey[] = ["parent", "cloud-solutions"];

export type Person = {
  name: string;
  role: string;
  /** Small line under the role — designation, employer, or committee. */
  sub?: string;
  /** Two-letter fallback rendered if the photograph fails to load. */
  initials: string;
  /** Path under /public. Omit to render the initials monogram. */
  photo?: string;
  /**
   * The group companies this person serves, as confirmed by the company. Every
   * card lists them in this order, parent first.
   */
  companies: CompanyKey[];
  expertise: string[];
  /** The person's own profile pages elsewhere (supplied by them), for search engines. */
  sameAs?: string[];
};

/** Anchor on /about/leadership, e.g. #shaik-sameer. */
export const personSlug = (p: Pick<Person, "name">) =>
  p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Founding committee. Names, titles and photographs supplied by the company.
 * Biographies are still outstanding — see TODO-CONTENT.md.
 */
export const foundingCommittee: Person[] = [
  {
    name: "Shiva Naga Teja A",
    role: "Founder & Chief Executive Officer",
    sub: "Founding Committee",
    initials: "ST",
    photo: "/team/shiva-naga-teja.jpg",
    companies: BOTH,
    expertise: ["Strategy", "ProEdge", "Government programmes"],
  },
  {
    name: "Shaik Sameer",
    role: "Director of Software Engineering, AI Strategy & Technology",
    sub: "Founding Committee",
    initials: "SS",
    photo: "/team/shaik-sameer.jpg",
    companies: BOTH,
    expertise: ["Software engineering", "AI strategy", "Technology"],
    sameAs: ["https://shaiksameershubhan.netlify.app/"],
  },
  {
    name: "Babu Kottacheruvu Shaik",
    role: "Director of Human Resource, Operations & Business Development",
    sub: "Founding Committee",
    initials: "BK",
    photo: "/team/babu-shaik.jpg",
    companies: BOTH,
    expertise: ["Human resource", "Operations", "Business development"],
  },
];

/**
 * Advisory committee. Both members are also co-founders of the company — the
 * title carries that, rather than listing them twice across two sections.
 */
export const advisoryCommittee: Person[] = [
  {
    name: "Sumanth K",
    role: "Co-founder & Chief Adviser",
    sub: "Advisory Committee",
    initials: "SK",
    photo: "/team/sumanth-k.jpg",
    companies: BOTH,
    expertise: ["Chief adviser", "Strategy", "Governance"],
  },
  {
    name: "Srikanth K",
    role: "Co-founder & Adviser",
    sub: "Advisory Committee",
    initials: "SK",
    photo: "/team/srikanth-k.jpg",
    companies: BOTH,
    expertise: ["Advisory", "Strategy"],
  },
];

/** Finance committee. Name, title, photograph and skills supplied by the company. */
export const financeCommittee: Person[] = [
  {
    name: "Ramesh Muttineni",
    role: "Chief Financial Officer",
    sub: "Finance Committee",
    initials: "RM",
    photo: "/team/ramesh-muttineni.jpg",
    companies: BOTH,
    expertise: [
      "ServiceNow development",
      "IT Service Management (ITSM)",
      "Workflow automation",
      "JavaScript & Glide scripting",
    ],
  },
];

/** Flat list, for the search index and anywhere a single roster is wanted. */
export const leadership: Person[] = [
  ...foundingCommittee,
  ...financeCommittee,
  ...advisoryCommittee,
];

/**
 * Drawn from the company LinkedIn profile. Exact months are @placeholder — order
 * within a year may need correcting.
 */
/**
 * Milestones — all LARE Cloud Solutions. Unverified until confirmed, so the
 * production site shows none (and /about/milestones redirects to /about).
 */
export type Milestone = { year: string; title: string; body: string } & Verifiable;

export const milestones: Milestone[] = [
  { year: "2024", title: "LARE Cloud Solutions founded", body: "Started in Guntur, Andhra Pradesh, as an AWS and AI/ML services practice working with healthcare, life sciences and education clients." },
  { year: "2024", title: "ProEdge launched", body: "Real-world AWS, DevOps, Data and AI/ML training and mentorship — the programme that became the company's campus training practice." },
  { year: "2024", title: "First campus programmes", body: "MSME-ESDP web development training at Vagdevi College and AI/ML industrial training at Krishnaveni Degree College." },
  { year: "2025", title: "CITD-ESDP data analyst programme", body: "Technical skilling delivery under the Central Institute of Tool Design, Ministry of MSME, at Eswar Engineering College." },
  { year: "2025", title: "AWS and data workshops across colleges", body: "AWS workshops at R.V.R. & J.C. College of Engineering, a data science awareness programme at Guntur Women's College, and faculty AI-tools workshops at Vagdevi College." },
  { year: "2025", title: "Recognised as a Future Start-up", body: "Vidya Verse recognised at the RTIH Leaders Lens programme, drawing a strong response from RTIH CEO Dhatri Reddy." },
  { year: "2025", title: "Industry hiring partnership", body: "Partnership secured promising 20–40 employment opportunities for programme graduates." },
  { year: "2026", title: "Four products in the portfolio", body: "LARE LMS and LARE Drive in production; Vidya Verse in pilot with Andhra Pradesh government schools; Sarkari Quest in development." },
];

/**
 * @placeholder — no real third-party logos are used anywhere on this site.
 * Named partners are HELD pending company approval: government bodies (would
 * imply endorsement) and college names (same unverified source as the hidden
 * milestones). `heldExamples` keeps them in the file without rendering them.
 */
export const partnerCategories: {
  name: string;
  body: string;
  examples: string[];
  heldExamples?: string[];
  hold?: boolean;
}[] = [
  {
    name: "Educational institutions",
    body: "Colleges running LARE programmes — web development, data analytics, AI/ML and AWS, plus faculty development.",
    examples: [],
    heldExamples: [
      "Vagdevi College",
      "Eswar Engineering College",
      "Krishnaveni Degree College",
      "R.V.R. & J.C. College of Engineering",
      "Guntur Women's College",
    ],
  },
  {
    hold: true, // HELD — naming government bodies as partners implies endorsement
    name: "Government bodies",
    body: "Central institutes and departmental programmes, plus a pilot in state school education.",
    examples: [
      "CITD (Ministry of MSME)",
      "MSME-ESDP",
      "MSME RAMP",
      "Andhra Pradesh government schools — pilot",
    ],
  },
  {
    name: "Industry associations",
    body: "Sector bodies and chambers through which cluster programmes are delivered.",
    examples: ["Association names pending", "—", "—", "—"],
  },
  {
    name: "Technology partners",
    body: "Cloud, infrastructure and tooling partners underpinning our platforms.",
    examples: ["Partner names pending", "—", "—", "—"],
  },
  {
    name: "Academic partners",
    body: "Institutions collaborating on curriculum design and applied research.",
    examples: ["Partner names pending", "—", "—", "—"],
  },
  {
    name: "Corporate clients",
    body: "Employers hiring through LARE Drive or engaging our consulting practice.",
    examples: ["Client names pending", "—", "—", "—"],
  },
];

export type PortfolioItem = {
  title: string;
  category: string;
  sector: string;
  year: string;
  body: string;
  stack: string[];
  /**
   * Which company delivered it. "unconfirmed" until the company confirms it —
   * never assume the parent. Production needs this AND verified = true.
   */
  company: CompanyAssignment;
} & Verifiable;

/** @placeholder — projects are representative of the work, anonymised. */
export const portfolio: PortfolioItem[] = [
  { title: "Placement readiness platform", category: "LMS", sector: "Education", year: "2024", body: "Campus-wide readiness scoring and cohort management for a multi-branch engineering institution.", company: "unconfirmed", stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis"] },
  { title: "Multi-centre assessment engine", category: "Recruitment", sector: "Government", year: "2024", body: "Proctored assessment across eleven district centres with offline resilience and biometric attendance.", company: "unconfirmed", stack: ["React", "Python", "Docker", "S3"] },
  { title: "MSME production scheduling", category: "Automation", sector: "Manufacturing", year: "2025", body: "Replaced a whiteboard scheduling process for a 40-person component manufacturer under RAMP.", company: "unconfirmed", stack: ["Django", "PostgreSQL", "Celery"] },
  { title: "Grounded AI mentor", category: "AI", sector: "Education", year: "2025", body: "Retrieval-grounded assistant constrained to a student's own coursework, with refusal behaviour for submittable output.", company: "unconfirmed", stack: ["Claude API", "pgvector", "FastAPI"] },
  { title: "Hospital roster automation", category: "Healthcare", sector: "Healthcare", year: "2023", body: "Shift rostering and compliance tracking for a multi-speciality hospital group.", company: "unconfirmed", stack: ["Node.js", "MySQL", "React"] },
  { title: "Departmental ERP modernisation", category: "ERP", sector: "Government", year: "2023", body: "Phased migration of a legacy departmental system, each phase delivering standalone value.", company: "unconfirmed", stack: ["Java", "Oracle", "Angular"] },
  { title: "Cluster analytics dashboard", category: "Data", sector: "MSME", year: "2025", body: "Shared supply-chain visibility across an MSME cluster of nineteen businesses.", company: "unconfirmed", stack: ["dbt", "BigQuery", "Metabase"] },
  { title: "Field-force mobile app", category: "Mobile", sector: "Services", year: "2024", body: "Offline-first field data capture for teams working outside network coverage.", company: "unconfirmed", stack: ["React Native", "SQLite", "FastAPI"] },
  { title: "Cloud landing zone", category: "Cloud", sector: "Enterprise", year: "2024", body: "Multi-account AWS landing zone with cost guardrails and centralised logging.", company: "unconfirmed", stack: ["AWS", "Terraform", "CloudWatch"] },
];

/**
 * Research. `status` separates finished work from interests:
 *   "done"     — completed work with a result. Only set once confirmed.
 *   "interest" — an open question we are working on or want to.
 * All five are "interest" until the company confirms otherwise; `writeup`
 * links related blog writing without presenting it as a result.
 */
export type ResearchArea = {
  name: string;
  body: string;
  status: "done" | "interest";
  writeup?: { title: string; href: string };
};

export const researchAreas: ResearchArea[] = [
  { name: "Assessment integrity", status: "interest", writeup: { title: "What actually goes wrong on drive day", href: "/knowledge/blog/what-goes-wrong-on-drive-day" }, body: "How to make remote assessment defensible rather than merely surveilled — measurement design, similarity analysis, and the review process around automated flags." },
  { name: "Grounded educational AI", status: "interest", writeup: { title: "Building an AI mentor that refuses to do the work", href: "/knowledge/blog/ai-mentor-that-refuses" }, body: "Constraining assistants so they explain without completing. Retrieval grounding, refusal behaviour, and measuring whether an assistant improved learning or replaced it." },
  { name: "Readiness modelling", status: "interest", writeup: { title: "Completion is not readiness", href: "/knowledge/blog/completion-is-not-readiness" }, body: "Composite scoring that predicts hiring outcomes better than marks do, and the fairness questions that come with any such model." },
  { name: "Low-bandwidth delivery", status: "interest", writeup: { title: "Designing for the worse network", href: "/knowledge/blog/designing-for-the-worse-network" }, body: "Learning and assessment software that degrades gracefully on intermittent connections — local-first patterns, conflict resolution, sync." },
  { name: "Skills-demand signalling", status: "interest", body: "Extracting regional skills demand from hiring activity, and feeding it back into curriculum design faster than the accreditation cycle allows." },
];

/** @placeholder — no publications exist yet. Remove this section or populate it. */
export const publications = [
  { title: "Publication title pending", venue: "Venue pending", year: "—", type: "White paper", body: "Placeholder entry. Replace with real publications, white papers or conference presentations, or remove the section." },
];
