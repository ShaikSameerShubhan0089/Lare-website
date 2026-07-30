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
  phone: "+91 00000 00000", // @placeholder — not listed publicly
  // Registered address, per the company LinkedIn profile.
  address: {
    line1: "19-11-530/2, opp. Hosanna Ministries",
    line2: "Guntur, Andhra Pradesh 522007, India",
    country: "IN",
  },
  founded: 2024,
  social: {
    linkedin: "https://linkedin.com/company/lare-it-cloud-solutions", // @placeholder
    x: "https://x.com/lare_it", // @placeholder
    youtube: "https://youtube.com/@lare-it", // @placeholder
    instagram: "https://instagram.com/lare.it", // @placeholder
  },
} as const;

/** Headline numbers — company-supplied. */
export const headlineStats = [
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

export const navigation: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    columns: [
      {
        heading: "Capabilities",
        links: [
          { label: "Industry Training", href: "/services/training", desc: "Corporate, campus, faculty and government programmes" },
          { label: "Internships", href: "/services/internships", desc: "Short, long, virtual, hybrid and live-project tracks" },
          { label: "Recruitment", href: "/services/recruitment", desc: "Campus, walk-in, mass and lateral hiring" },
          { label: "Consulting", href: "/services/consulting", desc: "Digital transformation, AI, cloud and data" },
        ],
      },
      {
        heading: "Who we work with",
        links: [
          { label: "Colleges & universities", href: "/services/training#institutions" },
          { label: "Government departments", href: "/programs" },
          { label: "MSMEs & startups", href: "/services/consulting#msme" },
          { label: "Enterprises", href: "/services/recruitment#enterprise" },
        ],
      },
    ],
    feature: {
      label: "Start here",
      title: "Not sure which engagement fits?",
      body: "Tell us the outcome you need. We'll map it to a programme in one call.",
      href: "/contact",
    },
  },
  {
    label: "Products",
    href: "/products",
    columns: [
      {
        heading: "Platforms",
        links: [
          { label: "LARE LMS", href: "/products/lare-lms", desc: "Learning infrastructure for institutions", badge: "Live" },
          { label: "LARE Drive", href: "/products/lare-drive", desc: "Assessment and hiring-drive engine", badge: "Live" },
          { label: "Vidya Verse", href: "/products/vidya-verse", desc: "Virtual practical labs for schools", badge: "Pilot" },
          { label: "Sarkari Quest", href: "/products/sarkari-quest", desc: "Gamified government-exam preparation", badge: "Building" },
          { label: "Product roadmap", href: "/products/roadmap", desc: "What we're building next" },
        ],
      },
      {
        heading: "Explore",
        links: [
          { label: "Compare platforms", href: "/products#compare" },
          { label: "Pricing", href: "/products/lare-lms#pricing" },
          { label: "Integrations", href: "/products#integrations" },
          { label: "Security & compliance", href: "/products#security" },
        ],
      },
    ],
    feature: {
      label: "See it working",
      title: "Book a 30-minute walkthrough",
      body: "A working environment with your own cohort data, not a slide deck.",
      href: "/contact",
    },
  },
  {
    label: "Programmes",
    href: "/programs",
    columns: [
      {
        heading: "Government & institutional",
        links: [
          { label: "CITD Hyderabad", href: "/programs/citd-hyderabad", desc: "Central Institute of Tool Design collaboration" },
          { label: "MSME RAMP", href: "/programs/msme-ramp", desc: "World Bank-backed MSME capability building" },
          { label: "Skill development", href: "/programs/skill-development", desc: "State skill missions and sector councils" },
        ],
      },
      {
        heading: "Outcomes",
        links: [
          { label: "Success stories", href: "/success-stories" },
          { label: "Case studies", href: "/knowledge/case-studies" },
          { label: "Project portfolio", href: "/portfolio" },
          { label: "Partners", href: "/partners" },
        ],
      },
    ],
  },
  {
    label: "Knowledge",
    href: "/knowledge",
    columns: [
      {
        heading: "Library",
        links: [
          { label: "Blog", href: "/knowledge/blog", desc: "Practitioner notes on skilling and hiring" },
          { label: "Case studies", href: "/knowledge/case-studies", desc: "What we did, and what it produced" },
          { label: "Downloads", href: "/knowledge/downloads", desc: "Brochures, company profile, media kit" },
          { label: "Research & innovation", href: "/research", desc: "Applied AI and ML work" },
        ],
      },
      {
        heading: "Happening now",
        links: [
          { label: "Events & bootcamps", href: "/events" },
          { label: "Hackathons", href: "/events?type=hackathon" },
          { label: "Faculty development", href: "/events?type=fdp" },
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/about",
    columns: [
      {
        heading: "About LARE",
        links: [
          { label: "Our story", href: "/about", desc: "Why we exist and how we work" },
          { label: "Leadership", href: "/about/leadership" },
          { label: "Milestones", href: "/about/milestones" },
          { label: "Gallery", href: "/about/gallery" },
          { label: "Media & press", href: "/about/media" },
        ],
      },
      {
        heading: "Join us",
        links: [
          { label: "Careers", href: "/careers", desc: "Open roles across engineering and delivery" },
          { label: "Partner with us", href: "/partners#apply" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
];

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
