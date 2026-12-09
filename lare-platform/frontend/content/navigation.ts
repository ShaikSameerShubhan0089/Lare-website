import { techOfferings } from "./technologies";
import { isRouteLive } from "./availability";
import type { NavItem, NavLink } from "./site";

/**
 * Site navigation. SERVER-ONLY: it imports the availability gates (and through
 * them every content module), so it must never be imported by a client
 * component. The root layout passes the filtered `navigation` to <Navbar> as a
 * prop, which keeps withdrawn pages and held content out of the browser bundle.
 */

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
        heading: "Learning",
        links: [
          { label: "Overview", href: "/cloud-solutions", desc: "Industry × Academia" },
          { label: "Industry Training", href: "/cloud-solutions/services/training", desc: "13 courses · 20 days, 2 hours a day" },
          { label: "Workshops", href: "/cloud-solutions/services/workshops", desc: "Hands-on sessions for students and faculty" },
          { label: "Internships", href: "/cloud-solutions/services/internships", desc: "Supervised, with work to show" },
        ],
      },
      {
        heading: "Institutions & employers",
        links: [
          { label: "Recruitment", href: "/cloud-solutions/services/recruitment", desc: "Campus, walk-in, mass and lateral hiring" },
          { label: "Programmes", href: "/cloud-solutions/programs", desc: "Government and institutional programmes" },
          { label: "Events", href: "/cloud-solutions/events" },
          { label: "Portals", href: "/portals" },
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
