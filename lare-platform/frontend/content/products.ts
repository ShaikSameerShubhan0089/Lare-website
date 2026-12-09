import type { VerifiableStat } from "@/lib/verified";
/**
 * LARE LMS and LARE Drive — the two shipping platforms.
 * TODO-CONTENT: pricing, screenshots and customer quotes marked @placeholder.
 */

export type Feature = {
  name: string;
  body: string;
  /** lucide-react icon name, resolved in the component. */
  icon: string;
  /** Claim with no source — kept in the file, never rendered. */
  hold?: boolean;
};

export type JourneyStep = {
  step: string;
  actor: string;
  title: string;
  body: string;
  hold?: boolean;
};

export type PricingTier = {
  name: string;
  price: string;
  unit: string;
  summary: string;
  includes: string[];
  cta: string;
  featured?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  href: string;
  status: "Live" | "Beta" | "Pilot" | "In development";
  category: string;
  tagline: string;
  intro: string;
  problem: { title: string; body: string[] };
  solution: { title: string; body: string[] };
  features: Feature[];
  differentiators: { title: string; body: string }[];
  faqs: { q: string; a: string; hold?: boolean }[];
  stats: VerifiableStat[];

  /**
   * Optional beyond this point. Vidya Verse and Sarkari Quest are pre-launch, so
   * they genuinely have no dashboards to document, no delivery sequence to
   * describe and no price list. Inventing those would be worse than omitting
   * them — ProductPageTemplate skips whichever sections are absent.
   */
  dashboards?: { name: string; audience: string; body: string; capabilities: string[] }[];
  journey?: JourneyStep[];
  pricing?: PricingTier[];
  /** Shown instead of pricing on pre-launch products. */
  callout?: { label: string; title: string; body: string };
};

export const products: Product[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "lare-lms",
    name: "LARE LMS",
    href: "/products/lare-lms",
    status: "Live",
    category: "Learning infrastructure",
    tagline: "The learning system institutions can actually run.",
    intro:
      "A learning platform built for Indian engineering and degree colleges — cohort management, project-based tracks, continuous assessment, an AI mentor for students, and the placement-readiness analytics your training and placement cell has been assembling by hand.",

    problem: {
      title: "Why most campus LMS deployments fail",
      body: [
        "A college buys an LMS, uploads PDFs to it, and within two semesters it has become a file server that students log into twice a year. The platform was designed for corporate compliance training — a linear course, a completion tick, a certificate — and it does not model anything a college actually needs: batches, semesters, electives, faculty allocation, internal marks, or placement readiness.",
        "Meanwhile the placement cell keeps the information that matters in a spreadsheet. Who has finished which training. Who can write code without help. Who is ready to be put in front of a recruiter next month. None of it is in the LMS, because the LMS was never asked to answer that question.",
        "So the institution ends up paying for a system that stores content while running its real decisions on a shared drive.",
      ],
    },

    solution: {
      title: "What we built instead",
      body: [
        "LARE LMS treats the cohort, not the course, as the primary object. A batch has a timetable, an assigned faculty member, a stream of assessments and a readiness score that updates as students work — which means the platform can answer the placement cell's question directly.",
        "Learning is project-based. A track is a sequence of problems, each producing an artefact that is reviewed, graded against a rubric and retained in the student's portfolio. Video and reading material support the work rather than constituting it.",
        "And because assessment runs continuously rather than at semester end, both the student and the department can see a gap while there is still time to close it.",
      ],
    },

    features: [
      { name: "Cohort & batch management", icon: "Users", body: "Batches, semesters, electives, faculty allocation and attendance modelled as first-class objects — not bolted onto a course list." },
      { name: "Project-based tracks", icon: "GitBranch", body: "Sequenced problems producing reviewable artefacts. Rubric-based grading with written reviewer feedback on every submission." },
      { name: "AI mentor", icon: "MessageSquare", body: "A grounded assistant that answers from the student's own track content and submission history. It explains and points to the material — it does not write the submission." },
      { name: "Continuous assessment", icon: "ClipboardCheck", body: "Quizzes, coding tasks, vivas and project reviews rolled into one moving score, visible to student, faculty and department." },
      { name: "Placement readiness scoring", icon: "Gauge", body: "A per-student composite across technical work, assessment history, communication and consistency — the number the placement cell actually needs." },
      // HIDDEN until confirmed (certificate claim)
      { hold: true, name: "Verifiable certificates", icon: "Award", body: "Credentials tied to demonstrated work, with a public verification page listing the artefacts behind them. Not a PDF anyone can forge." },
      { name: "Gamification that isn't noise", icon: "Trophy", body: "Streaks, cohort leaderboards and milestone badges, scoped so they encourage consistency rather than grinding." },
      { name: "Analytics & reporting", icon: "BarChart3", body: "Department, batch and student-level reporting, exportable for NAAC, NBA and internal academic audit." },
      { name: "Integrations", icon: "Plug", body: "SSO via Google Workspace and Microsoft Entra, ERP sync for student records, and a REST API with webhooks." },
    ],

    dashboards: [
      {
        name: "Student dashboard",
        audience: "Students",
        body: "One screen answering: what am I meant to be doing today, how am I actually doing, and what is standing between me and being placed.",
        capabilities: [
          "Active track with next deliverable and deadline",
          "Submission history and reviewer feedback",
          "Readiness score with a breakdown of what's dragging it down",
          "AI mentor grounded in the student's own material",
          "Portfolio of reviewed artefacts, exportable and shareable",
          // HIDDEN until confirmed (certificate claim): "Certificates with public verification links",
        ],
      },
      {
        name: "Faculty dashboard",
        audience: "Faculty & trainers",
        body: "Batch oversight and the review queue, without hunting through folders.",
        capabilities: [
          "Batch roster with attendance and momentum flags",
          "Submission review queue with inline rubric grading",
          "Students falling behind, surfaced before they disappear",
          "Content scheduling against the academic calendar",
          "Bulk feedback and cohort announcements",
        ],
      },
      {
        name: "Institution dashboard",
        audience: "HoDs, deans, T&P cells",
        body: "The department-level view, and the reports that would otherwise be assembled by hand each accreditation cycle.",
        capabilities: [
          "Cross-batch and cross-department comparison",
          "Placement-readiness distribution by branch and year",
          "Faculty delivery and review-turnaround metrics",
          "NAAC / NBA export packs",
          "Programme outcome and attainment mapping",
        ],
      },
    ],

    journey: [
      { step: "01", actor: "Institution", title: "Cohort set up", body: "Batches imported from your ERP or uploaded as a sheet. Faculty assigned, calendar mapped, track selected." },
      { step: "02", actor: "Student", title: "Baseline assessment", body: "A short diagnostic places each student on the right rung so the cohort doesn't move at one pace for everyone." },
      { step: "03", actor: "Student", title: "Project work", body: "Sequenced problems, each producing an artefact. Reviewed against a rubric with written feedback, not just a score." },
      { step: "04", actor: "Faculty", title: "Review & intervene", body: "Faculty grade submissions and act on the flags for students losing momentum, while there is still time." },
      { step: "05", actor: "Student", title: "Readiness score rises", body: "The composite score moves as work lands, and shows the student exactly which component is holding it back." },
      { step: "06", actor: "Institution", title: "Placement handoff", body: "The T&P cell filters by readiness, exports a recruiter-facing shortlist, and pushes it straight into LARE Drive." },
    ],

    differentiators: [
      { title: "Built for the Indian academic calendar", body: "Semesters, internal marks, electives, lab batches and attendance regulations are modelled in the data layer — not worked around with custom fields." },
      { title: "Readiness, not completion", body: "Completion percentage tells an institution nothing useful. Readiness scoring is the feature the platform is organised around." },
      { title: "The AI mentor refuses to do the work", body: "It is grounded in the student's own track material and explicitly declines to produce submittable answers. An assistant that does the assignment destroys the signal the platform exists to generate." },
      { title: "Runs on unreliable connectivity", body: "Content caches locally and submissions queue offline. Built and tested against campus networks in tier-two and tier-three cities." },
    ],

    pricing: [
      {
        name: "Department",
        price: "₹—", // @placeholder
        unit: "per student / year",
        summary: "A single department or branch running one or two tracks.",
        includes: [/* HIDDEN — no source: "Up to 300 students", */ "Student, faculty & HoD dashboards", "Project-based tracks", "Continuous assessment", /* HIDDEN until confirmed: "Verifiable certificates", */ "Email support"],
        cta: "Request pricing",
      },
      {
        name: "Institution",
        price: "₹—", // @placeholder
        unit: "per student / year",
        summary: "Campus-wide deployment with placement integration.",
        includes: ["Unlimited students", "Everything in Department", "Placement readiness scoring", "LARE Drive integration", "NAAC / NBA export packs", "SSO & ERP sync", "Named success manager"],
        cta: "Request pricing",
        featured: true,
      },
      {
        name: "Consortium",
        price: "Custom",
        unit: "multi-campus",
        summary: "University systems, groups and government skill missions.",
        includes: ["Multi-campus tenancy", "Everything in Institution", "Cross-campus benchmarking", "White-labelling", "Custom integrations & API access", "On-site onboarding", "Programme-level reporting"],
        cta: "Talk to us",
      },
    ],

    faqs: [
      { q: "Can we migrate content from our existing LMS?", a: "Yes. We import SCORM packages, Moodle course exports and plain file structures. Content usually transfers in a week; the longer part is restructuring linear courses into project-based tracks, which we do with your faculty during onboarding." },
      { q: "Does the AI mentor let students cheat?", a: "It is deliberately constrained not to. It answers from the student's own track material, explains concepts and points at the relevant module, and refuses to produce submittable code or prose. Every mentor interaction is logged and visible to faculty. A mentor that completes assignments would destroy the readiness signal the platform exists to produce." },
      { q: "What happens to student data if we leave?", a: "You export everything — student records, submissions, artefacts and scores — in open formats, and we delete our copy on written confirmation. This is in the contract, not just the sales conversation." },
      { q: "Do students need reliable internet?", a: "No. Track content caches on the device and submissions queue until the connection returns. We built it this way because we deliver on campuses where the network drops several times a day." },
      { q: "How long does deployment take?", a: "Two to four weeks for a department, four to eight for a campus-wide rollout including SSO, ERP sync and faculty training. The constraint is almost always your IT team's availability for the integration work, so we plan around it up front." },
      { q: "Is it accessible?", a: "The student and faculty interfaces target WCAG 2.1 AA — keyboard operable throughout, screen-reader labelled, and tested at 200% zoom. We will share the current conformance report on request, including the gaps we are still working on.", hold: true },
    ],

    // Subsidiary figures (6 institutions, 13,786+ students, 95% completion)
    // removed: they belong to LARE Cloud Solutions, not to the product.
    // Uptime withheld until verified.
    stats: [
      { value: 99.9, suffix: "%", label: "Uptime", note: "Trailing 12 months", hold: true },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: "lare-drive",
    name: "LARE Drive",
    href: "/products/lare-drive",
    status: "Live",
    category: "Assessment & hiring",
    tagline: "Run the drive. Not the spreadsheet.",
    intro:
      "The assessment and hiring-drive engine behind our recruitment work — AI-assisted question generation, a real coding environment, defensible proctoring, interview workflow and a report that arrives while the decision still matters.",

    problem: {
      title: "What actually goes wrong on drive day",
      body: [
        "Eight hundred candidates arrive. Four rooms, one of which has no working projector. The assessment platform was tested on the office network, not the campus network, and it starts timing out at candidate two hundred. Someone begins writing names on paper.",
        "The panel interviews until seven in the evening against a rubric that was agreed verbally that morning and interpreted differently by each interviewer. Shortlisting happens in a corridor conversation.",
        "Three weeks later a spreadsheet arrives. By then two of the strongest candidates have accepted elsewhere, and nobody can reconstruct why candidate 412 was rejected.",
        "None of this is a hiring problem. It is an operations problem, and it is entirely solvable with software plus people who have run drives before.",
      ],
    },

    solution: {
      title: "Drive is the operations layer",
      body: [
        "One system holds registration, eligibility, assessment, proctoring, panel scheduling, rubric scoring and reporting. Because everything is in one place, the report is a query rather than a reconstruction — and it is available the moment the drive closes.",
        "The assessment layer runs a real code execution environment against hidden test cases, so a coding round measures working code rather than syntax recall. Question sets are generated per candidate from a blueprint, which makes leaked papers largely worthless.",
        "Proctoring produces evidence, not verdicts. The system flags what it observed; a human reviews every flag before it affects a candidate. Candidates are told in advance exactly what is monitored.",
      ],
    },

    features: [
      { name: "AI question generation", icon: "Sparkles", body: "Generate per-candidate question sets from a role blueprint and difficulty curve. Every item is reviewable and editable before it goes live." },
      { name: "Coding platform", icon: "Terminal", body: "Real execution across 14 languages against hidden test cases, with time and memory limits and partial scoring.", hold: true },
      { name: "Remote proctoring", icon: "Eye", body: "Tab-switch, face-absence and multi-face detection with a session recording. Flags are evidence for human review, never automatic disqualification." },
      { name: "Drive orchestration", icon: "CalendarClock", body: "Registration, eligibility rules, slot allocation, venue capacity and check-in — the logistics, handled." },
      { name: "Interview workflow", icon: "Users", body: "Panel scheduling, structured rubrics, per-round scoring and written recommendations captured in the room rather than afterwards." },
      { name: "Mock drives", icon: "Repeat", body: "Full-fidelity practice runs for students on the real interface, so drive day is not their first encounter with it." },
      { name: "Reports in 48 hours", icon: "FileText", body: "Per-candidate evidence, round-by-round scoring, funnel analytics and a shortlist you can act on immediately.", hold: true },
      { name: "Offline resilience", icon: "WifiOff", body: "The assessment client buffers locally and syncs on reconnect. A network drop does not cost a candidate their attempt." },
      { name: "Integrations", icon: "Plug", body: "Push shortlists to your ATS, pull cohorts from LARE LMS, and wire the whole thing through the REST API." },
    ],

    dashboards: [
      {
        name: "Company dashboard",
        audience: "Recruiters & hiring managers",
        body: "Create a drive, watch it run, decide from evidence.",
        capabilities: [
          "Drive creation from role templates",
          "Live progress: registered, checked in, in progress, completed",
          "Candidate profiles with code, scores and proctoring evidence",
          "Rubric-based panel scoring and consolidated recommendations",
          "Funnel analytics and per-institution comparison",
          "Shortlist export and ATS push",
        ],
      },
      {
        name: "Student dashboard",
        audience: "Candidates",
        body: "Know what's coming, practise on the real thing, see where you stand.",
        capabilities: [
          "Upcoming drives with eligibility status",
          "Mock drives on the identical interface",
          "Attempt history with score breakdown",
          "Practice sets targeted at weak areas",
          "Interview schedule and result notifications",
        ],
      },
      {
        name: "Institution dashboard",
        audience: "Placement cells",
        body: "The view your T&P cell has been building manually every placement season.",
        capabilities: [
          "All drives on campus, one calendar",
          "Student participation and conversion tracking",
          "Branch-wise performance against recruiter expectations",
          "Recruiter feedback aggregated across drives",
          "Season reporting for management",
        ],
      },
    ],

    journey: [
      { step: "01", actor: "Company", title: "Define the role", body: "Role blueprint, eligibility rules and difficulty curve. The assessment is generated from this, not chosen from a catalogue." },
      { step: "02", actor: "Institution", title: "Publish to campus", body: "The drive appears on the placement calendar; eligible students are notified and register in-platform." },
      { step: "03", actor: "Student", title: "Mock drive", body: "Candidates practise on the exact interface, so drive day is about the questions rather than the software." },
      { step: "04", actor: "Student", title: "Assessment", body: "Per-candidate question set, real code execution, proctored session, local buffering against network loss." },
      { step: "05", actor: "Company", title: "Review & shortlist", body: "Scores, submitted code and proctoring evidence in one view. Flags reviewed by a human before anyone is cut." },
      { step: "06", actor: "Company", title: "Interview rounds", body: "Panels scheduled automatically, scoring against the pre-agreed rubric, recommendations written in the room." },
      { step: "07", actor: "All", title: "Report in 48 hours", body: "Company gets the shortlist and funnel. Institution gets participation and conversion. Students get their results.", hold: true },
    ],

    differentiators: [
      { title: "Built by people who run drives", body: "Every feature exists because something went wrong on a real drive day. The offline buffering is there because a campus switch failed at candidate 200." },
      { title: "Proctoring that survives a challenge", body: "Flags are reviewed by humans and candidates are told in advance what is monitored. A drive that disqualifies people by algorithm will eventually be challenged, and should be." },
      { title: "Generated question sets", body: "Per-candidate generation from a blueprint means a leaked paper is worth very little, and difficulty stays comparable across candidates." },
      { title: "Forty-eight hours, not three weeks", body: "Because the data was structured during the drive rather than reconstructed after it, the report is a query. Speed here directly changes offer-acceptance rates." },
    ],

    pricing: [
      {
        name: "Per drive",
        price: "₹—", // @placeholder
        unit: "per drive",
        summary: "One-off campus or walk-in drives.",
        includes: [/* HIDDEN — no source: "Up to 500 candidates", */ "Assessment & coding platform", "Standard proctoring", "Interview workflow", /* HIDDEN — no source: "48-hour report", */ "Email support"],
        cta: "Request pricing",
      },
      {
        name: "Annual",
        price: "₹—", // @placeholder
        unit: "per year",
        summary: "Organisations hiring continuously through the year.",
        includes: ["Unlimited drives", "Everything in Per drive", "AI question generation", "Custom rubrics & role templates", "ATS integration", "Analytics across drives", "Named success manager"],
        cta: "Request pricing",
        featured: true,
      },
      {
        name: "Institution",
        price: "Custom",
        unit: "per campus",
        summary: "Colleges running their own placement season on Drive.",
        includes: ["Placement-cell dashboard", "Unlimited mock drives for students", "Recruiter onboarding", "LARE LMS integration", "Season reporting", "On-site support on drive day"],
        cta: "Talk to us",
      },
    ],

    faqs: [
      { q: "How do you stop candidates from cheating?", a: "Layered, and honestly: per-candidate generated question sets make leaked papers near-worthless, code is checked against hidden tests plus similarity analysis across the cohort, and proctoring flags tab switches, face absence and multiple faces. No proctoring is perfect. Ours is designed to be defensible when a candidate challenges a decision, which matters more than claiming it is airtight." },
      { q: "What if a candidate's internet drops mid-assessment?", a: "The client buffers answers locally and syncs on reconnect, and the timer accounts for verified disconnection. The candidate resumes where they were. We built this because it happens on nearly every campus drive." },
      { q: "Can we use our own question bank?", a: "Yes. Import your existing bank, use AI generation, or mix both. Generated items always go through human review before a live drive — nothing reaches a candidate unreviewed." },
      { q: "Which languages does the coding platform support?", a: "C, C++, Java, Python, JavaScript, TypeScript, Go, Rust, Kotlin, Swift, C#, PHP, Ruby and SQL, each with configurable time and memory limits.", hold: true },
      { q: "Do you provide on-ground support on drive day?", a: "Yes, and for anything above roughly 300 candidates we strongly recommend it. Coordinators handle check-in, queueing and incidents so your panel only interviews. We also run a dress rehearsal on the actual venue hardware the day before.", hold: true },
      { q: "How is candidate data handled?", a: "Stored in India, encrypted at rest and in transit, retained for a contractually agreed window and then deleted. Candidates are told at registration what is collected, what is monitored and how long it is kept." },
    ],

    stats: [
      { value: 10, label: "Drives run" },
      { value: 6, label: "Partner institutions" },
      { value: 48, suffix: "h", label: "Report turnaround" },
      { value: 14, label: "Languages supported" },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Pre-launch products. Both are real and in the pipeline, so they carry status
// and provenance rather than invented metrics.
// ─────────────────────────────────────────────────────────────────────────────

products.push(
  {
    slug: "vidya-verse",
    name: "Vidya Verse",
    href: "/products/vidya-verse",
    status: "Pilot",
    category: "Virtual practical labs",
    tagline: "The experiment, when there is no laboratory.",
    intro:
      "A virtual environment where school students actually perform practical experiments — set up apparatus, take readings, make mistakes and repeat — rather than reading about them.", // HIDDEN until proof / confirmation: "Recognised as a Future Start-up at the RTIH Leaders Lens programme, and in pilot exploration with Andhra Pradesh government schools."

    problem: {
      title: "Practicals are the first thing a school drops",
      body: [
        "The practical component of Indian school science is the part most likely to be skipped. Apparatus is expensive, breaks, and is often locked in a cupboard because replacing it is not in the budget. A single lab serves several hundred students, so a 'practical' becomes forty pupils watching one demonstration from the back of the room.",
        "The result is students who can state Ohm's law and have never built a circuit, who can define titration and have never watched an indicator change. They then meet the apparatus for the first time in a board practical exam, or in a first-year engineering lab, and it shows.",
        "The gap is worst in exactly the schools that can least afford it — which is where the pilot is aimed.",
      ],
    },

    solution: {
      title: "A laboratory that costs nothing to break",
      body: [
        "Vidya Verse gives every student their own virtual bench. They select apparatus, assemble it, run the experiment, and get a wrong result when they set it up wrongly — because that is where the learning is.",
        "Experiments are built against the state and NCERT practical syllabus, so a teacher can set the same experiment the curriculum already requires rather than working around a separate product.",
        "It is designed for the hardware schools actually have: low-end lab desktops and shared tablets, on connections that drop.",
      ],
    },

    features: [
      { name: "Assemble, don't watch", icon: "FlaskConical", body: "Students build the setup themselves. Apparatus can be connected wrongly, and doing so produces a wrong reading rather than an error message." },
      { name: "Curriculum-aligned", icon: "BookOpen", body: "Experiments mapped to the state and NCERT practical syllabus, so it fits the lab record a school already has to maintain." },
      { name: "Repeatable at no cost", icon: "Repeat", body: "Nothing is consumed and nothing shatters. A student can run the same titration twenty times." },
      { name: "Teacher view", icon: "Users", body: "Which students completed which experiment, how many attempts, and where the class consistently goes wrong." },
      { name: "Runs on school hardware", icon: "MonitorSmartphone", body: "Built for low-end lab desktops and shared tablets, and tolerant of a connection that drops mid-session." },
      { name: "Observation record", icon: "ClipboardList", body: "Readings and calculations captured as the student works, exportable into the lab record the school submits." },
    ],

    differentiators: [
      { title: "Students perform, not observe", body: "Most 'virtual lab' products are an animation with a play button. If the student cannot set the apparatus up incorrectly, they are watching a video." },
      { title: "Built for the schools that need it", body: "The design constraint is a government school computer lab, not a well-funded private campus. That governs the hardware target and the bandwidth budget." },
      { title: "Fits the existing lab record", body: "Teachers are not asked to run a parallel system. The output slots into the practical record they already maintain." },
    ],

    callout: {
      label: "Status",
      title: "In pilot",
      // HIDDEN until proof / confirmation: "…in pilot exploration with Andhra Pradesh government schools and was recognised as a Future Start-up at the RTIH Leaders Lens programme."
      body: "Vidya Verse is in pilot. If you run a school or a district and want to be part of the next cohort, tell us the syllabus you follow and the hardware in your lab.",
    },

    faqs: [
      { q: "Does this replace a physical laboratory?", a: "No, and we would not claim it does. Handling real apparatus matters. It replaces the far more common situation of no practical at all, and it lets students arrive at the real bench having already made their mistakes." },
      { q: "Which syllabus do the experiments follow?", a: "State board and NCERT practical syllabi. Tell us which board you follow and we will confirm coverage before you commit to anything." },
      { q: "What hardware does a school need?", a: "It is built for low-end lab desktops and shared tablets. If your lab machines run a current browser, they will run this. Sessions tolerate the connection dropping." },
      { q: "Can we join the pilot?", a: "The pilot is currently focused on Andhra Pradesh government schools. Get in touch with your board, student numbers and lab setup and we will tell you honestly whether the next cohort fits.", hold: true }, // HIDDEN — names a government body (unconfirmed)
    ],

    stats: [
      { value: 1, label: "Pilot region", note: "Andhra Pradesh government schools", hold: true }, // HIDDEN — names a government body (unconfirmed)
      { value: 1, label: "Recognition", note: "Future Start-up, RTIH Leaders Lens" },
    ],
  },

  {
    slug: "sarkari-quest",
    name: "Sarkari Quest",
    href: "/products/sarkari-quest",
    status: "In development",
    category: "Government-exam preparation",
    tagline: "Every attempt counts. Now it's on the record.",
    intro:
      "An AI-powered, gamified platform for Indian government-exam aspirants — UPSC, SSC, Banking, Railways, APPSC and TSPSC, and Andhra Pradesh and Telangana state jobs. Its signature is the Exam Passport: a lifelong, verified record of every attempt you have ever made.",

    problem: {
      title: "Years of effort, and nothing to show for it",
      body: [
        "A government-exam aspirant may spend six years attempting UPSC, SSC, Banking and state exams. They sit dozens of papers. They clear prelims twice and miss the final cut by four marks. And at the end of it, if they step away, there is no record that any of it happened — no transcript, no evidence, nothing an employer can read.",
        "The preparation market does nothing to help. It sells test series measured in question count, tracks nothing across exams, and has no interest in the aspirant's history beyond the current subscription.",
        "So the effort is invisible, the progress is unmeasurable, and the motivation to continue rests entirely on the aspirant.",
      ],
    },

    solution: {
      title: "The Exam Passport, and a reason to come back tomorrow",
      body: [
        "The Exam Passport is a permanent, verified record of every exam attempt: which exam, which attempt, marks, rank and result. It belongs to the aspirant, it persists across every exam and every year, and it can be shown to anyone. Years of serious effort become something legible instead of something that quietly disappears.",
        "The rest of the experience is deliberately built like a game, because the hardest part of a multi-year preparation is turning up on a Tuesday in month nineteen. Aspirants earn XP, hold streaks, complete quests and unlock badges along a visible journey toward the job.",
        "The AI layer sits underneath: adaptive practice targeted at the topics an aspirant actually loses marks on, drawn from their own attempt history rather than a generic syllabus order.",
      ],
    },

    features: [
      { name: "Exam Passport", icon: "BadgeCheck", body: "A lifelong verified record of every attempt — exam, date, marks, rank, result. Owned by the aspirant, portable, and readable by anyone they choose to show it to." },
      { name: "Adaptive practice", icon: "Brain", body: "Practice targeted at the topics where marks are actually being lost, derived from the aspirant's own attempt history." },
      { name: "XP and levels", icon: "Trophy", body: "Progress accrues visibly. A week of solid work moves a number that does not reset when a result goes badly." },
      { name: "Streaks", icon: "Flame", body: "Daily consistency tracked and defended, because consistency is the variable that actually predicts outcomes." },
      { name: "Quests", icon: "Swords", body: "Structured multi-step objectives — finish a subject, hit an accuracy threshold, clear a mock at rank — rather than an undifferentiated question bank." },
      { name: "Badges", icon: "Medal", body: "Milestones for the things that are hard: a first prelims clear, a hundred-day streak, a subject mastered." },
      { name: "Multi-exam coverage", icon: "Layers", body: "UPSC, SSC, Banking, Railways, APPSC and TSPSC, and Andhra Pradesh and Telangana state jobs, in one continuous record." },
      { name: "Mock exams", icon: "Timer", body: "Full-length timed papers under exam conditions, with rank against the cohort." },
      { name: "Journey map", icon: "Map", body: "The whole path to the job as one visible route, so an aspirant can see where they are rather than only what is next." },
    ],

    differentiators: [
      { title: "The Exam Passport has no equivalent", body: "Every other platform's record of you ends when your subscription does. This is a lifelong, verified, portable history of attempts — the thing an aspirant has never been able to show anyone." },
      { title: "Gamified for endurance, not engagement", body: "The mechanics target the actual failure mode of government-exam preparation: multi-year attrition. Streaks and quests exist to get someone to their desk in month nineteen, not to inflate daily active users." },
      { title: "One record across every exam", body: "Aspirants sit several exams across several years. Treating those as one continuous journey rather than separate products is the difference between a history and a receipt." },
      { title: "Built for Indian state exams too", body: "APPSC, TSPSC and state jobs are first-class here, not an afterthought behind the national exams." },
    ],

    callout: {
      label: "Status",
      title: "In development",
      body: "Sarkari Quest is being built now. If you are an aspirant, a coaching institute or a state body and want to shape what ships — particularly what the Exam Passport should record and who should be able to verify it — that input is worth more to us now than after launch.",
    },

    faqs: [
      { q: "What exactly is the Exam Passport?", a: "A permanent record of every government exam you have attempted: the exam, the attempt number, your marks, your rank and the result. It is yours, it persists across exams and years, and you can show it to anyone. It is the part of this we care most about getting right." },
      { q: "How is a verified attempt different from one I just type in?", a: "That distinction is the whole point, and it is the hardest problem in the product. Self-reported entries and verified entries will be visibly different in the Passport. The verification design is exactly what we are working through now." },
      { q: "Which exams are covered?", a: "UPSC, SSC, Banking, Railways, APPSC and TSPSC, plus Andhra Pradesh and Telangana state jobs. State exams are first-class, not an afterthought." },
      { q: "Isn't gamification a gimmick?", a: "It is when it is bolted on to drive engagement metrics. Here it targets a specific, well-evidenced failure mode: multi-year preparation attrition. If a streak gets someone to their desk in month nineteen, it has done real work." },
      { q: "When can I use it?", a: "It is in development and we are not going to invent a launch date. Join the list and we will tell you when there is something real to try." },
    ],

    stats: [
      { value: 6, suffix: "+", label: "Exam families", note: "UPSC, SSC, Banking, Railways, APPSC, TSPSC" },
      { value: 2, label: "State job tracks", note: "Andhra Pradesh and Telangana" },
    ],
  },
);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/**
 * Roadmap = the real pipeline. Deliberately vague on dates: we would rather ship
 * late than announce a quarter we cannot hold.
 */
export const roadmap = [
  {
    name: "Vidya Verse",
    status: "Pilot",
    eta: "In pilot",
    category: "Virtual practical labs",
    body: "Virtual hands-on experiments for school students.", // HIDDEN until proof / confirmation: AP government schools pilot; RTIH Future Start-up
  },
  {
    name: "Sarkari Quest",
    status: "In development",
    eta: "Building",
    category: "Government-exam preparation",
    body: "Gamified, AI-assisted preparation for UPSC, SSC, Banking, Railways, APPSC and TSPSC — built around the Exam Passport, a lifelong verified record of every attempt.",
  },
  {
    name: "Exam Passport verification",
    status: "Exploring",
    eta: "—",
    category: "Verifiable credentialing",
    body: "The hard half of Sarkari Quest: how an exam attempt becomes independently verifiable rather than self-reported, and who is able to confirm it.",
  },
];
