import { workshops, internships, courseAreas, courses } from "./cloud-solutions";
import type { VerifiableStat } from "@/lib/verified";
/**
 * LARE Cloud Solutions service pillars. Each drives its own route under
 * /cloud-solutions/services. Software and engineering work lives in technologies.ts.
 * TODO-CONTENT: metrics and client references marked @placeholder.
 */

export type ServiceOffering = {
  name: string;
  summary: string;
  detail: string;
  duration?: string;
  format?: string;
  /** Claim with no source — kept in the file, never rendered. */
  hold?: boolean;
};

export type Service = {
  slug: string;
  index: string;
  name: string;
  href: string;
  tagline: string;
  intro: string;
  problem: string;
  approach: string[];
  offerings: ServiceOffering[];
  audiences: string[];
  outcomes: VerifiableStat[];
  faqs: { q: string; a: string; hold?: boolean }[];
};

const allServices: Service[] = [
  {
    slug: "training",
    index: "01",
    name: "Industry Training",
    href: "/cloud-solutions/services/training",
    tagline: "Curriculum that survives contact with the job.",
    intro:
      "Technical training for campuses, corporates and faculty, in 13 course areas from full-stack development to placement readiness. The standard format is 20 days, 2 hours a day.",
    problem:
      "Most training is measured by attendance. The syllabus is written once, delivered by a generalist, and assessed with a multiple-choice test. Learners leave with a certificate and no evidence they can do the work. Employers discount the certificate accordingly, and the institution has no way to tell which of its students are genuinely ready.",
    approach: [
      "Start from live job descriptions in the target sector, not from a textbook index.",
      "Every module ends in an artefact — a repository, a deployment, a report — that a hiring manager can inspect.",
      // HIDDEN until confirmed: "Trainers are practitioners with delivery experience, not career instructors.",
      "Assessment is continuous and visible to the institution through LARE LMS.",
      "Each cohort's outcome data feeds back into the next cohort's curriculum.",
    ],
    offerings: [
      {
        name: "Corporate Training",
        summary: "Role-specific upskilling for engineering and delivery teams.",
        detail:
          "Cloud, DevOps, data engineering, applied AI and secure development, scoped against your stack and delivered around your release calendar.",
        // HIDDEN — no source: duration: "2–12 weeks",
        format: "On-site, remote or hybrid",
      },
      {
        name: "Campus Training",
        summary: "Placement-readiness programmes embedded into the academic calendar.",
        detail:
          // Replaced (stage 5): "Multi-semester tracks covering … with per-student readiness scoring visible to the placement cell."
          "Placement-readiness courses in the standard format — 20 days, 2 hours a day — covering fundamentals, applied projects, aptitude and interview practice.",
        // HIDDEN — no source: duration: "1–4 semesters",
        format: "On campus + LMS",
      },
      {
        name: "Faculty Development",
        summary: "FDPs that leave departments able to teach the content themselves.",
        detail:
          // HIDDEN — no source: "AICTE-aligned faculty development programmes with lab setup, teaching material, assessment banks and a term of post-programme support.",
          "Faculty development programmes with lab setup, teaching material and assessment banks.",
        // HIDDEN — no source: duration: "5–10 days",
        format: "On campus or at LARE",
      },
      {
        name: "AI & Emerging Tech",
        summary: "Applied AI for people who ship, not people who present.",
        detail:
          "LLM application development, RAG systems, evaluation, prompt and context engineering, and the operational discipline of running models in production.",
        // HIDDEN — no source: duration: "3–8 weeks",
        format: "Cohort-based",
      },
      {
        name: "Government Training",
        summary: "Large-cohort delivery under public skilling mandates.",
        detail:
          "Programme design, trainer deployment, biometric attendance, compliance reporting and outcome audits for state skill missions and central institutes.",
        // HIDDEN — no source: duration: "Programme-dependent",
        format: "Multi-centre",
      },
      {
        // HIDDEN — certificates and LARE Drive assessment are unconfirmed (stage 4 brief:
        // no certificates may be stated).
        hold: true,
        name: "Bootcamps & Certification",
        summary: "Intensive formats with an assessed credential at the end.",
        detail:
          "Short, high-intensity tracks ending in a proctored assessment on LARE Drive and a verifiable certificate tied to demonstrated work.",
        // HIDDEN — no source: duration: "1–6 weeks",
        format: "Full-time or weekend",
      },
    ],
    audiences: ["Engineering colleges", "Universities", "Corporates", "Government departments", "Polytechnics"],
    outcomes: [
      { value: 13786, suffix: "+", label: "Learners trained" },
      { value: 95, suffix: "%", label: "Completion rate", note: "Cohort average" },
      { value: 6, label: "Partner institutions" },
      { value: 8, suffix: "+", label: "Programmes delivered" },
    ],
    faqs: [
      {
        q: "Can you align a programme to AICTE or NEP requirements?",
        a: "Yes. Campus and faculty programmes are mapped to AICTE model curriculum outcomes and NEP 2020 multidisciplinary and vocational credit requirements. We provide the mapping document as part of the proposal so your academic council can review it before approval.",
        hold: true, // HIDDEN — no source (AICTE / NEP 2020 alignment)
      },
      {
        q: "Who actually delivers the training?",
        a: "Practising engineers and delivery leads who spend most of their year on client work. Every trainer is assessed on a live session before they are put in front of a cohort, and cohort feedback is collected at the midpoint, not just at the end.",
        hold: true, // HIDDEN — trainer claims have no source
      },
      {
        q: "What does the institution get to see during the programme?",
        a: "A live dashboard in LARE LMS showing attendance, module completion, assessment scores and a per-student readiness score. Placement cells use it to decide who to put in front of which recruiter.",
      },
      {
        q: "What is the minimum cohort size?",
        a: "Twenty-five for campus programmes and eight for corporate programmes. Below that the economics stop working in your favour and we will usually recommend a blended cohort instead.",
        hold: true, // HIDDEN — no source (cohort sizes)
      },
    ],
  },
  {
    slug: "workshops",
    index: "02",
    name: "Workshops",
    href: "/cloud-solutions/services/workshops",
    tagline: workshops.tagline,
    intro: workshops.intro,
    problem:
      "Colleges often need hands-on time with a topic without committing a batch to a full course.",
    approach: workshops.steps.map((s) => `${s.step}: ${s.body}`),
    offerings: courseAreas.map((area) => ({
      name: area,
      summary: courses.filter((c) => c.area === area).map((c) => c.name).join(", "),
      detail: courses.filter((c) => c.area === area).map((c) => c.name).join(", "),
    })),
    audiences: workshops.audiences.map((a) => a.name),
    outcomes: [],
    faqs: workshops.faqs,
  },
  {
    slug: "internships",
    index: "03",
    name: "Internships",
    href: "/cloud-solutions/services/internships",
    tagline: internships.tagline,
    intro: internships.intro,
    problem:
      "Many internships have turned into certificate-selling: recorded videos, a toy project and a PDF. They teach little and prove less, and recruiters have learned to ignore them.",
    approach: internships.steps.map((s) => `${s.step}: ${s.body}`),
    offerings: internships.tracks.map((t) => ({ name: t.name, summary: t.body, detail: t.body })),
    audiences: internships.audiences.map((a) => a.name),
    // Earlier figures (interns placed, supervision ratio, offer conversion) are
    // unverified and stay off the site.
    outcomes: [],
    faqs: internships.faqs,
  },
  {
    slug: "recruitment",
    index: "04",
    name: "Recruitment",
    href: "/cloud-solutions/services/recruitment",
    tagline: "Hiring infrastructure, not a résumé pipeline.",
    intro:
      "We run the assessment, logistics and interview machinery behind campus, walk-in, mass and lateral hiring — supported by the LARE Drive platform.", // HIDDEN — no source: "staffed by people who have run drives at scale"
    problem:
      "A campus drive is a logistics problem disguised as a hiring problem. Eight hundred candidates, four rooms, unreliable Wi-Fi, a proctoring tool nobody tested, and a panel that has to make decisions by six o'clock. Most drives fail on operations long before they fail on candidate quality — and the post-drive report, if it arrives at all, arrives three weeks later as a spreadsheet.",
    approach: [
      "Assessment design first: what the role needs, mapped to what we can actually measure.",
      "LARE Drive handles the mechanics — question generation, proctoring, coding evaluation, scheduling.",
      "On-ground coordinators run the day so your panel only interviews.",
      "Decisions are made against a rubric agreed before the drive, not reconstructed after it.",
      // HIDDEN — no source: "The report lands within forty-eight hours, with per-candidate evidence attached.",
    ],
    offerings: [
      {
        name: "Campus Hiring",
        summary: "End-to-end drives across single or multiple campuses.",
        detail:
          "Institution coordination, eligibility filtering, assessment, shortlisting, interview scheduling and offer logistics — run as one operation.",
        format: "On campus + platform",
      },
      {
        name: "Walk-in Drives",
        summary: "High-throughput same-day hiring events.",
        detail:
          "Registration, queue management, staged assessment and same-day panel interviews, designed to keep waiting time down.",
        format: "Venue-based",
      },
      {
        name: "Mass Hiring",
        summary: "Volume roles without volume compromises.",
        detail:
          // HIDDEN — no source: "Hundreds to thousands of candidates through …"
          "Large candidate volumes through a standardised funnel with consistent evaluation, for support, field and entry-level technical roles.",
        format: "Multi-centre",
      },
      {
        name: "Lateral Hiring",
        summary: "Experienced roles, technically screened properly.",
        detail:
          "Sourcing plus deep technical screening by practitioners in the relevant discipline, so your panel meets a shortlist that has already been through a real conversation.",
        format: "Ongoing engagement",
      },
      {
        name: "Assessment Services",
        summary: "The evaluation layer, standalone.",
        detail:
          "Custom assessment design, AI-assisted question generation, coding evaluation and remote proctoring — usable independently of a full drive.",
        format: "Platform-led",
      },
      {
        name: "Interview Services",
        summary: "Borrowed technical panels, on demand.",
        detail:
          "Practitioner interviewers who run structured technical rounds against your rubric and file a written, evidence-backed recommendation.",
        format: "Per-interview or retainer",
      },
    ],
    audiences: ["Enterprises", "Startups", "MSMEs", "Colleges", "Staffing partners"],
    outcomes: [
      { value: 10, label: "Drives operated" },
      { value: 6, label: "Partner institutions" },
      { value: 48, suffix: "h", label: "Report turnaround", note: "From drive close" },
      { value: 4, suffix: "×", label: "Faster shortlisting", note: "vs. manual screening" },
    ],
    faqs: [
      {
        q: "Do we have to use LARE Drive to hire through you?",
        a: "No. We can run a drive on your existing ATS or assessment stack. Drive makes the operation cheaper and the reporting faster, so most clients move to it after the first engagement, but it is not a precondition.",
      },
      {
        q: "How do you handle proctoring fairness?",
        a: "Flags are evidence, not verdicts. The system records what it saw — tab switches, face-absence, multiple faces — and a human reviews every flagged session before any candidate is disqualified. Candidates are told before the assessment exactly what is monitored.",
      },
      {
        q: "What happens if the venue's internet fails?",
        a: "The assessment client buffers locally and syncs on reconnect, so in-progress attempts are not lost. For high-stakes drives we bring a redundant connection, and we run a full dress rehearsal on the actual venue hardware the day before.",
        hold: true, // HIDDEN — no source (redundant connection, dress rehearsals)
      },
      {
        q: "Can you run drives outside Telangana?",
        a: "Yes. We have operated multi-centre drives across South India and coordinate remote centres through partner venues. Travel and venue costs are quoted separately and transparently.",
      },
    ],
  },
];

/**
 * Held offerings and FAQs (claims with no source) are kept in the data above
 * but removed here, so no page, overview, search entry or count can show them.
 */
export const services: Service[] = allServices.map((s) => ({
  ...s,
  offerings: s.offerings.filter((o) => !o.hold),
  faqs: s.faqs.filter((f) => !f.hold),
}));

export const getService = (slug: string) => services.find((s) => s.slug === slug);
