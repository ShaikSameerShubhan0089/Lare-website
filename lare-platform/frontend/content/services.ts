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

export const services: Service[] = [
  {
    slug: "training",
    index: "01",
    name: "Industry Training",
    href: "/cloud-solutions/services/training",
    tagline: "Curriculum that survives contact with the job.",
    intro:
      "We design and deliver technical training for campuses, corporates, faculty and government skill missions — built backwards from the roles people are actually hired into.",
    problem:
      "Most training is measured by attendance. The syllabus is written once, delivered by a generalist, and assessed with a multiple-choice test. Learners leave with a certificate and no evidence they can do the work. Employers discount the certificate accordingly, and the institution has no way to tell which of its students are genuinely ready.",
    approach: [
      "Start from live job descriptions in the target sector, not from a textbook index.",
      "Every module ends in an artefact — a repository, a deployment, a report — that a hiring manager can inspect.",
      "Trainers are practitioners with delivery experience, not career instructors.",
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
          "Multi-semester tracks covering fundamentals, applied projects, aptitude and interview practice, with per-student readiness scoring visible to the placement cell.",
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
      },
      {
        q: "What does the institution get to see during the programme?",
        a: "A live dashboard in LARE LMS showing attendance, module completion, assessment scores and a per-student readiness score. Placement cells use it to decide who to put in front of which recruiter.",
      },
      {
        q: "What is the minimum cohort size?",
        a: "Twenty-five for campus programmes and eight for corporate programmes. Below that the economics stop working in your favour and we will usually recommend a blended cohort instead.",
      },
    ],
  },
  {
    slug: "internships",
    index: "02",
    name: "Internships",
    href: "/cloud-solutions/services/internships",
    tagline: "Real work, supervised, with something to show for it.",
    intro:
      "Structured internship tracks that place students on live problems under practitioner supervision — and produce evidence of capability, not a completion letter.",
    problem:
      "The internship market has largely collapsed into certificate-selling. Students pay for a six-week programme, watch recorded videos, submit a toy project, and receive a PDF. It teaches nothing, proves nothing, and has trained an entire generation of recruiters to ignore the internship line on a résumé.",
    approach: [
      "Every intern is assigned to a real problem with a real reviewer and a real deadline.",
      "Work happens in version control, in the open, and is code-reviewed.",
      "Supervision ratio is capped so reviews are substantive.",
      "The output is a portfolio artefact the student owns and can show.",
      "Institutions receive a supervisor's report, not a template certificate.",
    ],
    offerings: [
      {
        name: "Short-Term Internship",
        summary: "A single scoped deliverable, start to finish.",
        detail:
          "Four to six weeks on one well-defined problem. Suited to summer and winter breaks where the constraint is calendar time.",
        // HIDDEN — no source: duration: "4–6 weeks",
        format: "Remote or hybrid",
      },
      {
        name: "Long-Term Internship",
        summary: "Semester-length placement inside a delivery team.",
        detail:
          "Three to six months embedded in an active project with incremental responsibility, sprint participation and a formal mid-term review.",
        // HIDDEN — no source: duration: "3–6 months",
        format: "Hybrid or on-site",
      },
      {
        name: "Live Projects",
        summary: "Client work, with client stakes.",
        detail:
          "Small teams on a genuine client deliverable under a LARE lead. Scope is real, the review bar is the same as for staff, and the work ships.",
        // HIDDEN — no source: duration: "6–12 weeks",
        format: "Team-based",
      },
      {
        name: "Virtual Internship",
        summary: "Fully remote, structured, and still supervised.",
        detail:
          "For students who cannot relocate. Asynchronous by default with two synchronous reviews a week and the same artefact requirement as on-site tracks.",
        // HIDDEN — no source: duration: "6–10 weeks",
        format: "Fully remote",
      },
      {
        name: "Hybrid Internship",
        summary: "Remote execution, on-site milestones.",
        detail:
          "Weekly remote work with fortnightly on-campus or on-site intensives for review, pairing and demonstration.",
        // HIDDEN — no source: duration: "8–12 weeks",
        format: "Hybrid",
      },
      {
        name: "Industrial Visits",
        summary: "Structured exposure, not a day out.",
        detail:
          "Facilitated visits to partner engineering and manufacturing environments with a pre-brief, a guided observation framework and a post-visit assessment.",
        // HIDDEN — no source: duration: "1–3 days",
        format: "Group",
      },
    ],
    audiences: ["Students", "Colleges", "Placement cells", "Enterprises hosting interns"],
    outcomes: [
      { value: 2800, suffix: "+", label: "Interns placed", hold: true },
      { value: 1, suffix: ":6", label: "Supervision ratio", note: "Reviewer to intern" },
      { value: 100, suffix: "%", label: "Produce a portfolio artefact" },
      { value: 34, suffix: "%", label: "Convert to an offer", note: "Where a host is involved" },
    ],
    faqs: [
      {
        q: "Are these internships paid?",
        a: "Live-project and long-term tracks hosted with an employer carry a stipend set by the host. Training-led tracks are fee-based, and we say so plainly on the application form. We do not run unpaid tracks that are really jobs.",
      },
      {
        q: "How is this different from a certificate programme?",
        a: "The deliverable. A certificate programme's output is the certificate. Ours is a piece of reviewed work in a repository the student controls, plus a supervisor's report that describes what they actually did. The certificate is incidental.",
      },
      {
        q: "Can our college run this for an entire batch?",
        a: "Yes, and most of our institutional work is batch-scale. We stream students by readiness so the cohort does not move at the pace of its least prepared member, and the placement cell sees per-student progress throughout.",
      },
      {
        q: "Does it satisfy university internship credit requirements?",
        a: "In every case so far, yes — but the requirement varies by university. Send us your internship regulation and we will confirm in writing before you commit, including the documentation your examination cell will need.",
      },
    ],
  },
  {
    slug: "recruitment",
    index: "03",
    name: "Recruitment",
    href: "/cloud-solutions/services/recruitment",
    tagline: "Hiring infrastructure, not a résumé pipeline.",
    intro:
      "We run the assessment, logistics and interview machinery behind campus, walk-in, mass and lateral hiring — powered by LARE Drive and staffed by people who have run drives at scale.",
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
          "Registration, queue management, staged assessment and same-day panel interviews, designed so candidates are not left waiting for six hours.",
        format: "Venue-based",
      },
      {
        name: "Mass Hiring",
        summary: "Volume roles without volume compromises.",
        detail:
          "Hundreds to thousands of candidates through a standardised funnel with consistent evaluation, built for BPO, support, field and entry-level technical roles.",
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
      },
      {
        q: "Can you run drives outside Telangana?",
        a: "Yes. We have operated multi-centre drives across South India and coordinate remote centres through partner venues. Travel and venue costs are quoted separately and transparently.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
