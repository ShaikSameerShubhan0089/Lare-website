/**
 * Title and description for every indexable page, in one place so they can be
 * checked for length, uniqueness and accuracy together. Pages read their entry
 * through `metaFor()` in lib/metadata.ts.
 *
 * Rules:
 * - Each description says what the page offers and who it is for, using only
 *   what the page itself shows. Nothing held back by the visibility rules
 *   (lib/verified.ts, content/availability.ts) may appear here.
 * - Aim for titles of about 60 characters including the suffix, and
 *   descriptions of about 155.
 * - `kind` picks the company the page belongs to, and with it the title
 *   suffix, social card and site name:
 *     parent   "Topic | Lare Consulting and Technologies"
 *     cloud    "Topic | LARE Cloud Solutions"
 *     product  "Product: what it does | LARE" (absolute; names neither company)
 * - `absolute` replaces the whole title, for the rare page where the suffix
 *   would not fit or does not apply.
 */
export type SeoEntry = {
  kind: "parent" | "cloud" | "product";
  title: string;
  description: string;
  absolute?: boolean;
};

export const seo = {
  // ── Lare Consulting and Technologies, and group pages ───────────────────
  "/about": {
    kind: "parent",
    title: "About the LARE Group",
    description:
      "The LARE group: Lare Consulting and Technologies builds software for organisations, and LARE Cloud Solutions runs training, workshops and internships.",
  },
  "/about/leadership": {
    kind: "parent",
    title: "Leadership",
    description:
      "Meet the people who lead the LARE group: the founding committee that runs the company, the finance committee and an advisory committee of co-founders.",
  },
  "/about/media": {
    kind: "parent",
    title: "Media & Press",
    description:
      "For journalists and analysts: approved descriptions of the LARE group, brand assets and a named route for press enquiries.",
  },
  "/careers": {
    kind: "parent",
    title: "Careers at LARE",
    description:
      "Jobs in the LARE group, where engineers and trainers all take part in delivery. Students looking for an internship can start with LARE Cloud Solutions.",
  },
  "/contact": {
    kind: "parent",
    title: "Contact Us",
    description:
      "Contact the LARE group: software projects with Lare Consulting and Technologies, or training, workshops and internships with LARE Cloud Solutions.",
  },
  "/partners": {
    kind: "parent",
    title: "Partners",
    description:
      "How institutions, government bodies, industry associations and technology partners work with the LARE group, and the routes to becoming a partner.",
  },
  "/portals": {
    kind: "parent",
    title: "LARE Portals: Student, College, Company & Trainer Sign-In",
    absolute: true,
    description:
      "Sign in to LARE LMS as a student, college or trainer, or to LARE Drive as a company. Job applicants use a separate careers account.",
  },
  "/technologies": {
    kind: "parent",
    title: "Software & Engineering",
    description:
      "Software development, applied AI, cloud, automation, data and digital transformation for MSMEs, enterprises and public-sector programmes.",
  },
  "/technologies/software-development": {
    kind: "parent",
    title: "Software Development",
    description:
      "Custom web, mobile and backend software for organisations, built with tests, documentation and a handover so your own team can maintain it.",
  },
  "/technologies/applied-ai": {
    kind: "parent",
    title: "Applied AI & LLM Apps",
    description:
      "Applied AI for organisations: use-case identification, feasibility tests on your own data, LLM application development and evaluation harnesses.",
  },
  "/technologies/cloud": {
    kind: "parent",
    title: "Cloud Migration & Ops",
    description:
      "AWS, Azure and GCP migration, landing-zone design, cost optimisation and monitoring for organisations moving to the cloud or already running there.",
  },
  "/technologies/automation": {
    kind: "parent",
    title: "Workflow Automation",
    description:
      "Process mapping, workflow automation and integration for organisations whose systems were never designed to talk to each other.",
  },
  "/technologies/data-analytics": {
    kind: "parent",
    title: "Data & Analytics",
    description:
      "Data pipelines, warehouse design, dashboards and governance for organisations that need reports people open and numbers they can trust.",
  },
  "/technologies/digital-transformation": {
    kind: "parent",
    title: "Digital Transformation",
    description:
      "Phased modernisation for organisations: current-state assessment, target architecture and a roadmap where each phase delivers value on its own.",
  },
  "/technologies/government-projects": {
    kind: "parent",
    title: "Government Projects",
    description:
      "Software delivery for public-sector programmes: tender-compliant proposals, milestone-based delivery, audit-ready documentation and regular reporting.",
  },
  "/technologies/research": {
    kind: "parent",
    title: "Research & Innovation",
    description:
      "Applied research that came out of delivery work, on assessment integrity, readiness prediction and educational AI, with an open door to collaborators.",
  },

  // ── LARE Cloud Solutions ────────────────────────────────────────────────
  "/cloud-solutions": {
    kind: "cloud",
    title: "Training, Internships & Hiring | LARE Cloud Solutions",
    absolute: true,
    description:
      "Training, workshops, internships and recruitment for students, colleges and employers, plus government programmes, from LARE Cloud Solutions in Guntur.",
  },
  "/cloud-solutions/services": {
    kind: "cloud",
    title: "Training & Hiring Services",
    description:
      "Industry training, workshops, internships and recruitment for students, colleges and employers: four services that work alone or together.",
  },
  "/cloud-solutions/services/training": {
    kind: "cloud",
    title: "Industry Training",
    description:
      "Technical training for colleges, companies and faculty in 13 course areas, from full-stack development to placement readiness. Standard format: 20 days.",
  },
  "/cloud-solutions/services/workshops": {
    kind: "cloud",
    title: "Technical Workshops",
    description:
      "Hands-on technical workshops for college students and faculty. A college picks a topic from our course areas and we run the workshop for it.",
  },
  "/cloud-solutions/services/internships": {
    kind: "cloud",
    title: "Student Internships",
    description:
      "Structured internship tracks for students: work on a scoped problem under practitioner supervision and finish with work you can show.",
  },
  "/cloud-solutions/services/recruitment": {
    kind: "cloud",
    title: "Recruitment & Hiring Drives",
    description:
      "For employers: assessment, logistics and interviews for campus, walk-in, mass and lateral hiring, supported by the LARE Drive platform.",
  },
  "/cloud-solutions/programs": {
    kind: "cloud",
    title: "Government & Institutional Programmes",
    description:
      "LARE Cloud Solutions delivers training for colleges and public bodies under government and institutional programmes.",
  },

  // ── Products (no owning company stated) ─────────────────────────────────
  "/products": {
    kind: "product",
    title: "LARE Products: LMS and Drive Platforms | LARE",
    description:
      "LARE LMS for learning and LARE Drive for hiring: two platforms for colleges and employers, with Vidya Verse and Sarkari Quest on the roadmap.",
  },
  "/products/lare-lms": {
    kind: "product",
    title: "LARE LMS: Learning Platform for Colleges | LARE",
    description:
      "A learning platform for engineering and degree colleges: cohort management, project-based tracks, continuous assessment and placement-readiness scoring.",
  },
  "/products/lare-drive": {
    kind: "product",
    title: "LARE Drive: Assessment & Hiring-Drive Platform | LARE",
    description:
      "Hiring-drive software for employers: AI-assisted question generation, a real coding environment, proctoring, interview workflow and candidate reports.",
  },
  "/products/sarkari-quest": {
    kind: "product",
    title: "Sarkari Quest: Government Exam Preparation | LARE",
    description:
      "A gamified preparation platform for government-exam aspirants: UPSC, SSC, Banking, Railways, APPSC, TSPSC, and Andhra Pradesh and Telangana state jobs.",
  },
  "/products/vidya-verse": {
    kind: "product",
    title: "Vidya Verse: Virtual Practical Labs for Schools | LARE",
    description:
      "A virtual environment where school students perform practical experiments themselves: set up apparatus, take readings, make mistakes and repeat.",
  },
  "/products/roadmap": {
    kind: "product",
    title: "LARE Product Roadmap: What We're Building | LARE",
    description:
      "What LARE is building next for schools, exam aspirants and institutions: Vidya Verse, Sarkari Quest and Exam Passport verification.",
  },
} satisfies Record<string, SeoEntry>;

export type SeoPath = keyof typeof seo;
