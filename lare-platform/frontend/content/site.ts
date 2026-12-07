import { techOfferings } from "./technologies";
import type { VerifiableStat } from "@/lib/verified";
import { isRouteLive } from "./availability";

/**
 * Company-level facts and the navigation tree.
 *
 * TODO-CONTENT: every value marked `@placeholder` is invented and needs replacing
 * with real LARE data. See ../../TODO-CONTENT.md.
 */

export const site = {
  name: "LARE Cloud Solutions",
  shortName: "LARE",
  tagline: "Industry × Academia",
  /** The narrative spine of the whole site. */
  promise: [
    "We prepare students.",
    "We empower institutions.",
    "We enable employers.",
  ],
  description:
    "LARE Cloud Solutions is an industry-academia technology company. We build the platforms, run the training, and operate the hiring infrastructure that connects Indian classrooms to Indian industry.",
  url: "https://lareitcloudsolutions.com",
  email: "info.market@lareitcloudsolutions.com",
  phone: "[PHONE]", // not listed publicly — hidden until supplied
  // Registered address, per the company LinkedIn profile.
  address: {
    line1: "19-11-530/2, opp. Hosanna Ministries",
    line2: "Guntur, Andhra Pradesh 522007, India",
    country: "IN",
  },
  founded: 2024,
  /**
   * Real profile URLs only. A [BRACKETED] value is hidden everywhere (footer,
   * structured data) by `confirmed()` until the company supplies the link.
   */
  social: {
    linkedin: "[LINKEDIN_URL]",
    x: "[X_URL]",
    youtube: "[YOUTUBE_URL]",
    instagram: "[INSTAGRAM_URL]",
  },
} as const;

/**
 * The parent company. `site` above is the subsidiary, LARE Cloud Solutions.
 *
 * Values still in [BRACKETS] are unconfirmed. They live here so there is one
 * place to fill them in, and `confirmed()` keeps them off the rendered site until
 * then. Never fall back to the subsidiary's details for the parent.
 */
export const parent = {
  legalName: "Lare Consulting and Technologies Pvt Ltd",
  name: "Lare Consulting and Technologies",
  shortName: "LARE",
  /** Shown beside "LARE" in the header lockup. */
  descriptor: "Consulting and Technologies",
  founded: "[YEAR]",
  address: "[ADDRESS]",
  phone: "[PHONE]",
} as const;

/** Returns the value, or undefined while it is still a [PLACEHOLDER]. */
export function confirmed(value: string | undefined): string | undefined {
  if (!value) return undefined;
  return /^\[.*\]$/.test(value.trim()) ? undefined : value;
}

/** Group structure, for the "Our group" section and the header. */
export const group = {
  parent,
  subsidiaries: [
    {
      name: site.name,
      tagline: site.tagline,
      href: "/cloud-solutions",
    },
  ],
} as const;

/**
 * Pages that belong to LARE Cloud Solutions. The header swaps its primary call
 * to action on these, and they are the only pages allowed to show the
 * subsidiary's headline stats.
 */
export const isCloudSolutionsPath = (pathname: string) =>
  pathname === "/cloud-solutions" || pathname.startsWith("/cloud-solutions/");

/**
 * Headline numbers — LARE Cloud Solutions only. Never present these as the
 * parent's figures.
 */
export const headlineStats: VerifiableStat[] = [
  { value: 13786, suffix: "+", label: "Students trained", note: "Across campus and industry programmes" },
  { value: 6, label: "Partner institutions", note: "Engineering, degree and women's colleges" },
  { value: 10, label: "Hiring drives run", note: "Campus and walk-in" },
  { value: 95, suffix: "%", label: "Programme completion", note: "Cohort average" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────────────────────────────

export type NavLink = {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
};

export type NavColumn = {
  heading: string;
  links: NavLink[];
};

export type NavItem = {
  label: string;
  href: string;
  columns?: NavColumn[];
  feature?: { label: string; title: string; body: string; href: string };
};

/**
 * Products appear under both Technologies and Cloud Solutions. Deliberately no
 * wording about which company built or owns them — unconfirmed.
 */
const productLinks: NavLink[] = [
  { label: "LARE LMS", href: "/products/lare-lms", desc: "Learning infrastructure for institutions", badge: "Live" },
  { label: "LARE Drive", href: "/products/lare-drive", desc: "Assessment and hiring-drive engine", badge: "Live" },
  { label: "Vidya Verse", href: "/products/vidya-verse", desc: "Virtual practical labs for schools", badge: "Pilot" },
  { label: "Sarkari Quest", href: "/products/sarkari-quest", desc: "Gamified government-exam preparation", badge: "In development" },
  { label: "All products & roadmap", href: "/products" },
];

const allNavigation: NavItem[] = [
  {
    label: "Technologies",
    href: "/technologies",
    columns: [
      {
        heading: "Software & engineering",
        links: techOfferings.map((o) => ({ label: o.name, href: o.href })),
      },
      {
        heading: "Products",
        links: productLinks,
      },
      {
        heading: "Our work",
        links: [
          { label: "Project portfolio", href: "/technologies/portfolio", desc: "Engagements across AI, ERP, cloud and mobile" },
          { label: "Research & innovation", href: "/technologies/research", desc: "Applied AI and ML work" },
          { label: "Success stories", href: "/success-stories" },
          { label: "How we work", href: "/technologies#approach" },
        ],
      },
    ],
  },
  {
    label: "Cloud Solutions",
    href: "/cloud-solutions",
    columns: [
      {
        heading: "LARE Cloud Solutions",
        links: [
          { label: "Overview", href: "/cloud-solutions", desc: "Industry × Academia" },
          { label: "Industry Training", href: "/cloud-solutions/services/training", desc: "Corporate, campus, faculty and government programmes" },
          { label: "Internships", href: "/cloud-solutions/services/internships", desc: "Short, long, virtual, hybrid and live-project tracks" },
          { label: "Recruitment", href: "/cloud-solutions/services/recruitment", desc: "Campus, walk-in, mass and lateral hiring" },
        ],
      },
      {
        heading: "Programmes & events",
        links: [
          { label: "CITD Hyderabad", href: "/cloud-solutions/programs/citd-hyderabad" },
          { label: "MSME RAMP", href: "/cloud-solutions/programs/msme-ramp" },
          { label: "Skill development", href: "/cloud-solutions/programs/skill-development" },
          { label: "Events & bootcamps", href: "/cloud-solutions/events" },
          { label: "Hackathons", href: "/cloud-solutions/events?type=hackathon" },
          { label: "Faculty development", href: "/cloud-solutions/events?type=fdp" },
        ],
      },
      {
        heading: "Products",
        links: productLinks,
      },
    ],
  },
  {
    label: "Insights",
    href: "/knowledge",
    columns: [
      {
        heading: "Library",
        links: [
          { label: "Blog", href: "/knowledge/blog", desc: "Practitioner notes on engineering, skilling and hiring" },
          { label: "Case studies", href: "/knowledge/case-studies", desc: "What we did, and what it produced" },
          { label: "Success stories", href: "/success-stories" },
          { label: "Downloads", href: "/knowledge/downloads", desc: "Brochures, company profile, media kit" },
        ],
      },
    ],
    feature: {
      label: "Start here",
      title: "Not sure where to begin?",
      body: "Tell us the outcome you need — software or training. We'll point you to the right team in one call.",
      href: "/contact",
    },
  },
  {
    label: "Company",
    href: "/about",
    columns: [
      {
        heading: "About LARE",
        links: [
          { label: "Our story", href: "/about", desc: "Who we are and how the group fits together" },
          { label: "Leadership", href: "/about/leadership" },
          { label: "Milestones", href: "/about/milestones" },
          { label: "Gallery", href: "/about/gallery" },
          { label: "Media & press", href: "/about/media" },
        ],
      },
      {
        heading: "Work with us",
        links: [
          { label: "Partner with us", href: "/partners#apply" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
  },
];

/** Navigation with links to withdrawn (unverified-only) pages removed. */
export const navigation: NavItem[] = allNavigation
  .map((item) => ({
    ...item,
    columns: item.columns
      ?.map((col) => ({ ...col, links: col.links.filter((l) => isRouteLive(l.href)) }))
      .filter((col) => col.links.length > 0),
  }))
  // A menu whose every link is withdrawn (e.g. Insights) disappears entirely.
  .filter((item) => (item.columns ? item.columns.length > 0 : isRouteLive(item.href)));

/** Portal entry points — the bridge from marketing site to product. */
export const portals = [
  {
    label: "Student Portal",
    href: "https://lms.lareitcloudsolutions.com", // @placeholder
    product: "LARE LMS",
    desc: "Learning tracks, live projects, certificates and your AI mentor.",
    audience: "Students & interns",
  },
  {
    label: "College Portal",
    href: "https://lms.lareitcloudsolutions.com/institution", // @placeholder
    product: "LARE LMS",
    desc: "Cohort management, faculty oversight, placement readiness analytics.",
    audience: "Institutions",
  },
  {
    label: "Company Portal",
    href: "https://drive.lareitcloudsolutions.com", // @placeholder
    product: "LARE Drive",
    desc: "Create drives, run assessments, review candidates, close roles.",
    audience: "Employers & recruiters",
  },
  {
    label: "Trainer Portal",
    href: "https://lms.lareitcloudsolutions.com/trainer", // @placeholder
    product: "LARE LMS",
    desc: "Batch schedules, content delivery, attendance and evaluation.",
    audience: "Trainers & faculty",
  },
  {
    label: "Admin Portal",
    href: "https://admin.lareitcloudsolutions.com", // @placeholder
    product: "Internal",
    desc: "Programme operations, billing and cross-platform reporting.",
    audience: "LARE staff",
    internal: true,
  },
];
