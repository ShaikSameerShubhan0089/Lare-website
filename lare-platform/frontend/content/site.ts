import type { VerifiableStat } from "@/lib/verified";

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

/** Portal entry points — the bridge from marketing site to product. */
export const portals = [
  {
    label: "Student Portal",
    href: "https://lms.lareitcloudsolutions.com", // @placeholder
    product: "LARE LMS",
    desc: "Learning tracks, live projects and your AI mentor.", // "certificates" hidden until confirmed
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
