import type { Verifiable, VerifiableStat } from "@/lib/verified";
import type { CompanyAssignment } from "./group";
import { trainingStories } from "./training-stories";
/**
 * Knowledge Center — blog, case studies, downloads — plus events and success stories.
 * TODO-CONTENT: all articles, quotes, figures and files are @placeholder.
 */

export type Post = {
  slug: string;
  title: string;
  standfirst: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  body: string[];
} & Verifiable;

export const posts: Post[] = [
  {
    slug: "completion-is-not-readiness",
    title: "Completion is not readiness",
    standfirst:
      "Almost every learning platform reports completion percentage. It is the least useful number an institution can be given.",
    category: "Skilling",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-07-15",
    readingTime: "6 min",
    body: [
      "Ask a placement cell what they need to know and they will tell you plainly: which of these students can I put in front of a recruiter next month without embarrassing the institution. It is a specific, answerable question. Almost no learning platform answers it.",
      "What platforms report instead is completion. Ninety-one percent of the cohort finished the module. This is a measure of how many people reached the end of a sequence, which correlates with persistence and with how easy the sequence was, and almost not at all with capability.",
      "The substitution happens because completion is trivial to instrument and readiness is not. Completion is a boolean on a row. Readiness requires deciding what capability means for a given role, finding proxies you can actually measure, weighting them, and then defending the weighting when someone disagrees with the result.",
      "It is worth doing anyway. A readiness score that is sixty percent right is far more useful to a placement cell than a completion percentage that is perfectly accurate about the wrong thing.",
      "The version we settled on has four components: reviewed project work, assessment history, consistency over time, and communication. Project work dominates, because it is the only component where a human has looked at something the student made and formed a judgement. The rest are corrections against it.",
      "None of this is settled. We publish the weighting to institutions and expect argument about it, which is the point — a score nobody can interrogate is a score nobody should trust.",
    ],
  },
  {
    slug: "what-goes-wrong-on-drive-day",
    title: "What actually goes wrong on drive day",
    standfirst:
      "After three hundred campus drives, the failures are boringly consistent — and almost none of them are about candidate quality.",
    category: "Recruitment",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-06-28",
    readingTime: "8 min",
    body: [
      "A campus drive looks like a hiring exercise. Operationally it is closer to running a small examination centre with a hiring decision bolted to the end, and it fails in the ways examination centres fail.",
      "The single most common failure is network. A platform tested on an office connection meets a campus switch serving four hundred simultaneous assessment sessions, and starts dropping requests somewhere around candidate two hundred. Candidates lose attempts. Some are re-tested, some are not, and the results are no longer comparable.",
      "The second is the rubric. Panels frequently begin interviewing against criteria agreed verbally that morning, which means four interviewers are applying four different standards. Nobody notices until someone asks, weeks later, why candidate 412 was rejected — and there is no answer on record.",
      "The third is the report. It arrives as a spreadsheet, two to three weeks after the drive, by which point the strongest candidates have accepted offers elsewhere. Speed of decision is one of the highest-leverage variables in campus hiring and it is routinely surrendered to reporting lag.",
      "All three are operations problems with software answers. Buffer locally and sync on reconnect. Force the rubric to be entered before the panel can score. Structure the data during the drive so the report is a query rather than an archaeology project.",
      "The fourth failure has no software answer: nobody rehearsed. We now run a dress rehearsal on the actual venue hardware the day before every large drive. It is the highest-return hour in the entire operation.",
    ],
  },
  {
    slug: "ai-mentor-that-refuses",
    title: "Building an AI mentor that refuses to do the work",
    standfirst:
      "An assistant that completes the assignment destroys the only signal the platform exists to produce. Designing against that is harder than it sounds.",
    category: "Product",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-06-10",
    readingTime: "7 min",
    body: [
      "The obvious version of an AI mentor is a chat box wired to a general model. Students love it immediately and it quietly ruins the platform, because every submission afterwards measures the model rather than the student.",
      "This is not a hypothetical concern. It is the default outcome, and it arrives within about a fortnight of launch.",
      "So the mentor is constrained in three ways. It is grounded in the student's own track material and submission history rather than the open web, so its answers stay inside the course. It refuses to produce submittable output — it will explain a concept, walk through a similar problem, or point at the module, but it will not write the function. And every interaction is logged and visible to faculty.",
      "The refusal behaviour is the difficult part. Students are inventive, and a request can be reframed until it no longer looks like a request for the answer. We handle this less through prompt instructions than through what the mentor can see: it is not given the assignment's expected solution, so it is poorly positioned to produce one even when persuaded to try.",
      "The visible logging matters more than we expected. Not as surveillance — students are told about it — but because knowing a reviewer can see the conversation changes what students ask for, and it turns out they mostly ask better questions.",
      "The result is a mentor students rate lower on immediate helpfulness than an unconstrained model would score. We consider that the correct trade.",
    ],
  },
  {
    slug: "designing-for-the-worse-network",
    title: "Designing for the worse network",
    standfirst:
      "If your software only works on good connectivity, it does not work. Notes from building for tier-three campuses.",
    category: "Engineering",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-05-22",
    readingTime: "5 min",
    body: [
      "Most Indian ed-tech is built and tested in Bengaluru, Hyderabad and Pune on fibre. It is then deployed to campuses where the connection drops several times an hour and upstream bandwidth is shared across a few hundred users.",
      "The failure mode is not that the software is slow. It is that the software assumes the request will complete, and has no defined behaviour when it does not. A student submits an assignment, the request hangs, they refresh, and the work is gone.",
      "Our rule is that any action a user takes must survive the network disappearing immediately afterwards. Submissions queue locally and sync when possible. Assessment answers are written to local storage on every change. The timer accounts for verified disconnection rather than punishing the candidate for it.",
      "This is more work than it sounds, mostly because of conflict resolution — a student who submits offline on a phone and then opens the platform on a lab machine needs a defined outcome, not a race.",
      "The compensation is that it also makes the software noticeably better on good connections, because you have been forced to stop treating the network as infallible. That was not the goal, but we will take it.",
    ],
  },
  {
    slug: "msme-digitisation-small-steps",
    title: "MSME digitisation works when it stays small",
    standfirst:
      "The transformation programme a twenty-person manufacturer needs is almost never a transformation programme.",
    category: "Consulting",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-05-06",
    readingTime: "6 min",
    body: [
      "Walk into a forty-person component manufacturer and you will find the scheduling on a whiteboard, the inventory in a notebook, and the owner holding the whole system in their head. Every consultant's instinct is to propose an ERP.",
      "The ERP will fail. Not because it is the wrong software, but because there is nobody on site who can run a migration, clean the master data, train the floor, and absorb the disruption while continuing to ship orders. The capability required to adopt the solution exceeds the capability the solution is meant to supply.",
      "What works is smaller. Pick the single bottleneck the owner already complains about. Remove it with the least software that will do the job. Train the two people who will operate it. Leave a runbook. Come back in a quarter.",
      "Under RAMP this is also what the outcome framework rewards, which is unusually well-aligned incentives for a public programme. A measurable improvement in one process beats an ambitious plan that stalls at data migration.",
      "The uncomfortable part is that it makes for a modest case study. We would rather have the modest case study.",
    ],
  },
  {
    slug: "certificates-nobody-believes",
    title: "The certificate problem",
    standfirst:
      "Recruiters have learned to ignore the certifications section. The sector did that to itself, and it is fixable.",
    category: "Skilling",
    author: "[AUTHOR]", // was "LARE Editorial" (@placeholder) — hidden until a real byline exists
    date: "2026-04-19",
    readingTime: "5 min",
    body: [
      "A recruiter scanning two hundred résumés does not read the certifications section. This is rational behaviour. The section has been so thoroughly diluted by certificates that attest to attendance, or to payment, that its information content has fallen close to zero.",
      "The damage falls on the students who did the work. Their evidence has been debased by everyone else's.",
      "The fix is not a better-looking certificate or a blockchain. It is making the certificate point at something. Ours links to a public verification page listing the artefacts behind it — the reviewed submissions, the assessment record, the rubric applied. A recruiter who cares can inspect it in under a minute. One who does not can ignore it, as before.",
      "This only works if the underlying assessment is real, which means being willing to fail people. A credential that everyone who enrols receives carries exactly as much information as no credential at all.",
      "We have had institutions ask us to lower the bar so the pass rate looks better in their annual report. Declining that request is the entire product.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

// ─────────────────────────────────────────────────────────────────────────────

/** A photo from a real engagement. Files live in public/success-stories/<story>/. */
export type StoryPhoto = { src: string; alt: string; caption?: string; width: number; height: number };

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  service: string;
  year: string;
  challenge: string;
  approach: string[];
  results: VerifiableStat[];
  /** `hold` keeps placeholder quotes off the site in every environment. */
  quote?: { text: string; attribution: string; hold?: boolean };
  /**
   * Which group company the story belongs to. "unconfirmed" until the company
   * confirms it; production needs a confirmed company AND verified = true.
   */
  company: CompanyAssignment;
  /** Lead photo for cards and the story page. */
  cover?: StoryPhoto;
  /** Photos shown on the story page, in order. */
  gallery?: StoryPhoto[];
  /** Leadership members who led it (personSlug values from content/company.ts). */
  people?: string[];
  /** Optional "what was covered" list, shown on the story page. */
  covered?: { title: string; items: string[] };
  /** Search-result description (about 140–160 characters). Falls back to `challenge`. */
  metaDescription?: string;
} & Verifiable;

/**
 * Real training engagements come first (content/training-stories.ts), then the
 * anonymised examples below.
 * @placeholder — the examples below: clients anonymised, figures invented pending verification.
 */
export const caseStudies: CaseStudy[] = [
  ...trainingStories,
  {
    slug: "multi-branch-placement-readiness",
    // Placeholder: anonymised client, invented figures. Hidden until real data replaces it.
    hold: true,
    title: "Making placement readiness visible across eleven branches",
    client: "Engineering institution, Telangana",
    sector: "Higher education",
    service: "LARE LMS",
    company: "unconfirmed",
    year: "2025",
    challenge:
      "The placement cell was assembling readiness data by hand from eleven departments, each using a different format. By the time the picture was complete, the season had started.",
    approach: [
      "Deployed LARE LMS across all branches with ERP-synced rosters",
      "Replaced linear courses with project-based tracks producing reviewable artefacts",
      "Introduced per-student readiness scoring visible to the T&P cell",
      "Trained faculty on rubric-based review during a parallel FDP",
    ],
    results: [
      { value: 2100, label: "Students onboarded" },
      { value: 3, label: "Weeks to full deployment" },
      { value: 88, suffix: "%", label: "Faculty review turnaround under 72h" },
      { value: 31, suffix: "%", label: "Increase in shortlist conversion" },
    ],
    quote: {
      text: "Placeholder quote pending client approval. Replace with a real, attributable statement.",
      attribution: "Head of Training & Placement — name pending",
      hold: true,
    },
  },
  {
    slug: "eleven-centre-assessment",
    // Placeholder: anonymised client, invented figures. Hidden until real data replaces it.
    hold: true,
    title: "Running a proctored assessment across eleven district centres",
    client: "State skill mission",
    sector: "Government",
    service: "LARE Drive",
    company: "unconfirmed",
    year: "2025",
    challenge:
      "A single-day assessment across eleven district centres with unreliable connectivity at four of them, and an audit requirement that every attempt be evidenced.",
    approach: [
      "Offline-buffered assessment client with sync-on-reconnect",
      "Per-candidate generated question sets from a common blueprint",
      "Biometric attendance integrated with the assessment record",
      "Dress rehearsal on actual centre hardware the preceding day",
    ],
    results: [
      { value: 3400, label: "Candidates assessed" },
      { value: 0, label: "Attempts lost to connectivity" },
      { value: 48, suffix: "h", label: "Results published" },
      { value: 100, suffix: "%", label: "Audit compliance" },
    ],
  },
  {
    slug: "msme-scheduling-bottleneck",
    // Placeholder: anonymised client, invented figures. Hidden until real data replaces it.
    hold: true,
    title: "One bottleneck, removed",
    client: "Component manufacturer, 40 staff",
    sector: "MSME manufacturing",
    service: "Consulting · RAMP",
    company: "unconfirmed",
    year: "2025",
    challenge:
      "Production scheduling lived on a whiteboard and in the owner's head. Orders were missed when he travelled. Previous advice had been to implement a full ERP, which stalled at data migration.",
    approach: [
      "Two-week diagnostic identifying scheduling as the single binding constraint",
      "Deliberately declined the ERP scope and said so in writing",
      "Deployed a lightweight scheduling system sized to the business",
      "Trained two floor supervisors to operate it; left a runbook",
    ],
    results: [
      { value: 2, label: "Weeks to deployment" },
      { value: 62, suffix: "%", label: "Reduction in missed delivery dates" },
      { value: 2, label: "Staff fully trained" },
      { value: 0, label: "Consultant days after handover" },
    ],
  },
  {
    slug: "campus-drive-season",
    // Placeholder: anonymised client, invented figures. Hidden until real data replaces it.
    hold: true,
    title: "A full placement season on one platform",
    client: "Autonomous engineering college",
    sector: "Higher education",
    service: "LARE Drive",
    company: "unconfirmed",
    year: "2024",
    challenge:
      "Thirty-one drives across a single season, each recruiter using their own assessment tool, and no consolidated view of student participation or outcomes.",
    approach: [
      "Consolidated all drives onto LARE Drive with recruiter onboarding",
      "Opened unlimited mock drives to students ahead of the season",
      "Standardised rubrics agreed with each recruiter before drive day",
      "On-ground coordination for every drive above 300 candidates",
    ],
    results: [
      { value: 31, label: "Drives run" },
      { value: 4800, label: "Candidate assessments" },
      { value: 48, suffix: "h", label: "Median report turnaround" },
      { value: 22, suffix: "%", label: "Increase in offers accepted" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

// ─────────────────────────────────────────────────────────────────────────────

export type Download = {
  title: string;
  kind: string;
  format: string;
  size: string;
  /** Served through /api/downloads so requests are logged and gated. */
  id: string;
  body: string;
  gated: boolean;
} & Verifiable;

/** @placeholder — files do not exist yet; the endpoint returns 404 until they do. */
export const downloads: Download[] = [
  { id: "company-profile", title: "Company Profile", kind: "Corporate", format: "PDF", size: "—", body: "Full company profile covering services, products, programmes and delivery capability.", gated: true },
  { id: "lare-lms-brochure", title: "LARE LMS Brochure", kind: "Product", format: "PDF", size: "—", body: "Feature overview, dashboards, deployment model and integration detail.", gated: true },
  { id: "lare-drive-brochure", title: "LARE Drive Brochure", kind: "Product", format: "PDF", size: "—", body: "Assessment engine, proctoring approach, drive operations and reporting.", gated: true },
  { id: "campus-programmes", title: "Campus Programmes Catalogue", kind: "Services", format: "PDF", size: "—", body: "Training tracks, durations, cohort sizes and indicative outcomes for institutions.", gated: true },
  { id: "government-capability", title: "Government Capability Statement", kind: "Programmes", format: "PDF", size: "—", body: "Delivery credentials, compliance posture and past programme performance.", gated: true },
  { id: "media-kit", title: "Media Kit", kind: "Press", format: "ZIP", size: "—", body: "Logos, brand guidance, approved boilerplate and leadership photographs.", gated: false },
];

// ─────────────────────────────────────────────────────────────────────────────

export type LareEvent = {
  slug: string;
  title: string;
  type: "Bootcamp" | "Hackathon" | "Workshop" | "Seminar" | "FDP" | "Webinar";
  date: string;
  endDate?: string;
  location: string;
  mode: "On campus" | "Online" | "Hybrid";
  audience: string;
  seats: number;
  fee: string;
  summary: string;
  agenda: { time: string; item: string }[];
  registrationOpen: boolean;
  /** Search-result description (about 140–160 characters). Falls back to `summary`. */
  metaDescription?: string;
} & Verifiable;

/** @placeholder — all events invented. */
export const events: LareEvent[] = [
  {
    slug: "applied-ai-bootcamp-aug-2026",
    metaDescription:
      "A four-week hybrid Applied AI Bootcamp in Hyderabad: build and ship LLM applications with retrieval grounding and evaluation, ending in a deployed project.",
    title: "Applied AI Bootcamp",
    type: "Bootcamp",
    date: "2026-08-18",
    endDate: "2026-09-12",
    location: "Hyderabad · Hybrid",
    mode: "Hybrid",
    audience: "Final-year students & working engineers",
    seats: 40,
    fee: "₹—",
    summary:
      "Four weeks building and shipping LLM applications — retrieval grounding, evaluation, and the operational discipline of running models in production. Ends with a deployed project, reviewed.",
    agenda: [
      { time: "Week 1", item: "Foundations: prompting, context, and where models fail" },
      { time: "Week 2", item: "Retrieval grounding and evaluation harnesses" },
      { time: "Week 3", item: "Building the project — supervised, reviewed" },
      { time: "Week 4", item: "Deployment, monitoring and demonstration" },
    ],
    registrationOpen: true,
  },
  {
    slug: "lare-campus-hackathon-2026",
    title: "LARE Campus Hackathon",
    type: "Hackathon",
    date: "2026-09-26",
    endDate: "2026-09-27",
    location: "Hyderabad",
    mode: "On campus",
    audience: "Students from partner institutions",
    seats: 240,
    fee: "Free",
    summary:
      "Thirty-six hours on problem statements submitted by our MSME and government partners. Real constraints, real users, judged by the people who submitted the problem.",
    agenda: [
      { time: "Day 1 · 09:00", item: "Problem statements released, teams formed" },
      { time: "Day 1 · 11:00", item: "Build begins; mentors on the floor throughout" },
      { time: "Day 2 · 14:00", item: "Submissions close" },
      { time: "Day 2 · 16:00", item: "Judging and awards" },
    ],
    registrationOpen: true,
  },
  {
    slug: "fdp-cloud-devops-oct-2026",
    title: "Faculty Development Programme — Cloud & DevOps",
    type: "FDP",
    date: "2026-10-12",
    endDate: "2026-10-16",
    location: "Hyderabad",
    mode: "On campus",
    audience: "Engineering faculty",
    seats: 30,
    fee: "₹—",
    summary:
      "Five days for faculty who will teach cloud and DevOps themselves — covering content, lab setup, assessment design and the material to run it next semester.",
    agenda: [
      { time: "Day 1", item: "Cloud fundamentals and lab environment setup" },
      { time: "Day 2", item: "Containers, orchestration and CI/CD" },
      { time: "Day 3", item: "Designing practical assessments that scale" },
      { time: "Day 4", item: "Teaching practice and peer review" },
      { time: "Day 5", item: "Course planning for your own semester" },
    ],
    registrationOpen: true,
  },
  {
    slug: "placement-readiness-seminar-2026",
    title: "Placement Readiness: What Recruiters Actually Screen For",
    type: "Seminar",
    date: "2026-08-05",
    location: "Online",
    mode: "Online",
    audience: "T&P officers, HoDs, students",
    seats: 500,
    fee: "Free",
    summary:
      "A ninety-minute session with recruiters who hire from campus, on what genuinely moves a shortlist decision — and what is ignored entirely.",
    agenda: [
      { time: "00:00", item: "What the first thirty seconds of a résumé screen looks like" },
      { time: "00:30", item: "Recruiter panel: three hiring managers, unscripted" },
      { time: "01:00", item: "What institutions can change before next season" },
      { time: "01:15", item: "Open questions" },
    ],
    registrationOpen: true,
  },
  {
    slug: "interview-skills-workshop-2026",
    title: "Technical Interview Workshop",
    type: "Workshop",
    date: "2026-07-30",
    location: "Hyderabad · Hybrid",
    mode: "Hybrid",
    audience: "Pre-final and final-year students",
    seats: 80,
    fee: "₹—",
    summary:
      "One day of live mock technical interviews with written feedback from practising engineers. Uncomfortable, and considerably more useful than another aptitude class.",
    agenda: [
      { time: "09:30", item: "How technical interviews are actually scored" },
      { time: "11:00", item: "Mock round one — live, observed" },
      { time: "14:00", item: "Mock round two — with feedback applied" },
      { time: "16:00", item: "Written feedback and next steps" },
    ],
    registrationOpen: true,
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);

// ─────────────────────────────────────────────────────────────────────────────

/** @placeholder — every testimonial requires written consent before publication. */
export const testimonials: ({ quote: string; name: string; role: string; org: string } & Verifiable)[] = [
  { quote: "Placeholder testimonial pending consent. Replace with a real, attributable quote from a student.", name: "Name pending", role: "Student", org: "Institution pending", hold: true },
  { quote: "Placeholder testimonial pending consent. Replace with a real, attributable quote from a placement officer.", name: "Name pending", role: "Head of Training & Placement", org: "Institution pending", hold: true },
  { quote: "Placeholder testimonial pending consent. Replace with a real, attributable quote from a recruiter.", name: "Name pending", role: "Talent Acquisition Lead", org: "Company pending", hold: true },
  { quote: "Placeholder testimonial pending consent. Replace with a real, attributable quote from a programme stakeholder.", name: "Name pending", role: "Programme Officer", org: "Department pending", hold: true },
];
