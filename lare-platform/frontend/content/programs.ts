import type { Verifiable, VerifiableStat } from "@/lib/verified";
/**
 * Government & institutional programmes.
 *
 * TODO-CONTENT: CITD and RAMP details below are reconstructed from the brief and
 * MUST be verified against the actual MoUs before publication. Beneficiary
 * numbers, dates and scope are all @placeholder.
 */

export type Program = {
  slug: string;
  name: string;
  fullName: string;
  href: string;
  partner: string;
  status: "Active" | "Completed" | "In procurement";
  period: string;
  location: string;
  summary: string;
  context: string[];
  scope: { title: string; body: string }[];
  delivery: string[];
  outcomes: VerifiableStat[];
  compliance: string[];
} & Verifiable;

export const programs: Program[] = [
  {
    slug: "citd-hyderabad",
    name: "CITD Hyderabad",
    fullName: "Central Institute of Tool Design, Hyderabad",
    href: "/cloud-solutions/programs/citd-hyderabad",
    partner: "Ministry of MSME, Government of India",
    status: "Active",
    period: "2023 — present", // @placeholder
    location: "Andhra Pradesh · CITD, Ministry of MSME",
    summary:
      "Technical skilling delivery in partnership with CITD, a Government of India institute under the Ministry of MSME, covering applied software, cloud and data capability for engineering and diploma cohorts.",
    context: [
      "CITD has trained tool and die engineers for Indian manufacturing since 1968. As that manufacturing base digitises, the institute's cohorts increasingly need software, cloud and data capability alongside mechanical fundamentals — and that capability is not something a mechanical engineering faculty can be expected to build overnight.",
      "LARE delivers that layer: practitioner-led instruction, lab infrastructure, assessment and reporting that meets the documentation standards a central institute operates under.",
    ],
    scope: [
      { title: "Curriculum co-design", body: "Modules designed jointly with CITD faculty so software content connects to the institute's existing manufacturing and tool-design coursework rather than sitting beside it." },
      { title: "Practitioner delivery", body: "Working engineers delivering applied software, cloud and data modules on site, with LARE LMS carrying content, assessment and attendance." },
      { title: "Lab enablement", body: "Environment setup, tooling and reference material so the institute can continue running the practical components independently." },
      { title: "Faculty development", body: "Parallel FDP tracks that transfer teaching capability to CITD faculty over the life of the engagement." },
      { title: "Assessment & certification", body: "Proctored assessment on LARE Drive, with credentials tied to demonstrated work rather than attendance." },
    ],
    delivery: [
      "On-site instruction at the CITD campus",
      "LARE LMS for content, submissions and continuous assessment",
      "LARE Drive for proctored end-of-module assessment",
      "Monthly progress reporting to the institute",
      "Audit-ready attendance and outcome documentation",
    ],
    outcomes: [
      { value: 600, label: "Students", note: "Across the CITD-ESDP cohorts" },
      { value: 3, label: "Module tracks" },
    ],
    compliance: [
      "Ministry of MSME reporting format",
      "Biometric attendance records",
      "Milestone-linked delivery",
      "Audit-ready documentation trail",
    ],
  },

  {
    slug: "msme-ramp",
    name: "MSME RAMP",
    fullName: "Raising and Accelerating MSME Performance",
    href: "/cloud-solutions/programs/msme-ramp",
    partner: "Ministry of MSME · World Bank-supported",
    status: "Active",
    period: "2024 — present", // @placeholder
    location: "Telangana & Andhra Pradesh", // @placeholder
    summary:
      "Digital capability building for MSMEs under RAMP, the World Bank-supported Government of India programme — technology assessment, adoption support and workforce training for small manufacturers and service businesses.",
    context: [
      "RAMP exists because Indian MSMEs generate a large share of employment and a small share of productivity growth, and the gap is substantially about technology adoption. A twenty-person manufacturer knows its scheduling is broken; it does not have anyone who can evaluate a system, run a migration, or train the floor on it.",
      "LARE works at that scale. Engagements are short, specific and sized to what a small business can absorb — an assessment, one bottleneck removed, and the client's own staff trained to keep it running after we leave.",
    ],
    scope: [
      { title: "Digital maturity assessment", body: "A structured, on-site diagnostic of current systems, processes and capability, producing a written report the business owns and can act on with or without us." },
      { title: "Technology adoption support", body: "Selection, implementation and integration of systems sized to the business — usually ERP-lite, inventory, scheduling or basic analytics rather than a transformation programme." },
      { title: "Workforce training", body: "Training for existing staff on the systems adopted, delivered in the local language and on the shop floor where the work happens." },
      { title: "Cluster programmes", body: "Group interventions across an MSME cluster where businesses share a supply chain, so common problems are solved once." },
      { title: "Outcome measurement", body: "Baseline and follow-up measurement against agreed indicators, reported into the RAMP framework." },
    ],
    delivery: [
      "On-site assessment and implementation",
      "Local-language training material and delivery",
      "Cluster workshops for shared problems",
      "Post-implementation support window",
      "RAMP-framework outcome reporting",
    ],
    outcomes: [
      { value: 20, suffix: "+", label: "MSMEs engaged" },
      { value: 4, label: "Clusters covered" },
    ],
    compliance: [
      "RAMP outcome framework reporting",
      "World Bank procurement standards",
      "Beneficiary verification records",
      "Third-party outcome audit",
    ],
  },

  {
    slug: "skill-development",
    name: "Skill Development",
    fullName: "State Skill Missions & Sector Skill Councils",
    href: "/cloud-solutions/programs/skill-development",
    partner: "State skill missions, sector skill councils",
    status: "Active",
    period: "Ongoing",
    location: "South India", // @placeholder
    summary:
      "Large-cohort skilling delivery under state and sector mandates — programme design, multi-centre trainer deployment, assessment and the compliance reporting public skilling requires.",
    context: [
      "Public skilling programmes are judged on placement, and placement is where most of them fail. Cohorts are enrolled against a target, trained on a generic syllabus, certified, and released into a market that was never consulted about what it needed.",
      "We start at the other end. Which employers in this district are hiring, for what, at what wage — and then design backwards. It produces smaller cohorts and better numbers, and we would rather defend the second than the first.",
    ],
    scope: [
      { title: "Demand-led programme design", body: "Employer demand mapped first; curriculum designed against it, with the sector skill council's qualification pack as the compliance floor rather than the design input." },
      { title: "Multi-centre delivery", body: "Trainer deployment, centre coordination and standardised delivery across districts, with consistency verified by cross-centre assessment." },
      { title: "Assessment & certification", body: "NSQF-aligned assessment run on LARE Drive, with proctoring and evidence retention that survives audit." },
      { title: "Placement linkage", body: "Drives run through LARE Drive against the employers whose demand shaped the curriculum in the first place." },
      { title: "Compliance reporting", body: "Biometric attendance, beneficiary verification, milestone reporting and the documentation trail public audit requires." },
    ],
    delivery: [
      "District-level centre network",
      "Standardised trainer onboarding and assessment",
      "NSQF-aligned qualification mapping",
      "Biometric attendance and beneficiary verification",
      "Placement drives linked to the curriculum",
    ],
    outcomes: [
      { value: 3400, suffix: "+", label: "Candidates enrolled", hold: true },
      { value: 72, suffix: "%", label: "Placement rate", hold: true },
      { value: 11, label: "Delivery centres", hold: true },
      { value: 100, suffix: "%", label: "Audit compliance" },
    ],
    compliance: [
      "NSQF qualification alignment",
      "Sector skill council assessment standards",
      "Biometric attendance",
      "State skill mission reporting",
    ],
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

/** Institutional collaboration types shown on the /programs index. */
/**
 * HELD — names colleges, CITD / Ministry of MSME, RAMP clusters and a state
 * pilot. Not rendered until the company approves each name (stage 4 brief:
 * list every government, World Bank and partner name for approval).
 */
export const collaborationTypes = [
  {
    name: "Engineering colleges",
    body: "Data analytics, AWS and AI/ML programmes, plus faculty development.",
    count: "Eswar · R.V.R. & J.C.",
  },
  {
    name: "Degree & women's colleges",
    body: "Industrial training and data science awareness programmes.",
    count: "Krishnaveni · Guntur Women's",
  },
  {
    name: "MSME-ESDP",
    body: "Web development skilling delivered under the MSME Entrepreneurship and Skill Development Programme.",
    count: "Vagdevi College",
  },
  {
    name: "Central institutes",
    body: "Delivery under central government mandate, to central-institute documentation standards.",
    count: "CITD, Ministry of MSME",
  },
  {
    name: "MSME clusters",
    body: "Digital capability building for small manufacturers and service businesses under RAMP.",
    count: "4 clusters",
  },
  {
    name: "State school education",
    body: "Virtual practical labs for school science, currently in pilot exploration.",
    count: "Andhra Pradesh — pilot",
  },
];
