import type { RelatedLink } from "@/components/shared/RelatedLinks";

/**
 * "Related pages" links, two to four per page, to other visible pages only.
 * RelatedLinks drops any link whose page is withdrawn, so a link here never
 * points at a redirect. Labels name the destination; notes say what is there.
 *
 * Pages with their own related band are not listed: the technology service
 * pages (content/technology-services.ts `related`) and the training and
 * recruitment pages (ServicePageTemplate "other services").
 */
const L = {
  about: { href: "/about", label: "About the LARE group", note: "The two companies and which one does what." },
  leadership: { href: "/about/leadership", label: "Leadership", note: "The founding and advisory committees." },
  media: { href: "/about/media", label: "Media & Press", note: "Approved descriptions and the press enquiry route." },
  careers: { href: "/careers", label: "Careers", note: "Working in the LARE group, and where students start." },
  contact: { href: "/contact", label: "Contact", note: "Tell us what you need and we route it to the right company." },
  partners: { href: "/partners", label: "Partners", note: "Partner categories and the routes to becoming one." },
  portals: { href: "/portals", label: "Portals", note: "Sign in to LARE LMS or LARE Drive." },
  technologies: { href: "/technologies", label: "Software & Engineering", note: "Services from Lare Consulting and Technologies." },
  research: { href: "/technologies/research", label: "Research & Innovation", note: "Open problems from our delivery work." },
  appliedAi: { href: "/technologies/applied-ai", label: "Applied AI", note: "Use cases, feasibility tests and LLM applications." },
  govProjects: { href: "/technologies/government-projects", label: "Government Projects", note: "Software delivery for public-sector programmes." },
  cloudServices: { href: "/cloud-solutions/services", label: "Training & hiring services", note: "Training, workshops, internships and recruitment." },
  training: { href: "/cloud-solutions/services/training", label: "Industry Training", note: "Technical training for colleges, companies and faculty." },
  workshops: { href: "/cloud-solutions/services/workshops", label: "Workshops", note: "Hands-on sessions for students and faculty." },
  internships: { href: "/cloud-solutions/services/internships", label: "Internships", note: "Supervised work on a scoped problem." },
  recruitment: { href: "/cloud-solutions/services/recruitment", label: "Recruitment", note: "Campus, walk-in, mass and lateral hiring drives." },
  programs: { href: "/cloud-solutions/programs", label: "Government & institutional programmes", note: "Training delivered under public programmes." },
  products: { href: "/products", label: "Products", note: "LARE LMS, LARE Drive and what comes next." },
  lms: { href: "/products/lare-lms", label: "LARE LMS", note: "The learning platform for colleges." },
  drive: { href: "/products/lare-drive", label: "LARE Drive", note: "The assessment and hiring-drive platform." },
  sarkariQuest: { href: "/products/sarkari-quest", label: "Sarkari Quest", note: "Preparation for government-exam aspirants." },
  vidyaVerse: { href: "/products/vidya-verse", label: "Vidya Verse", note: "Virtual practical experiments for school students." },
  roadmap: { href: "/products/roadmap", label: "Product roadmap", note: "What is in development and what we are exploring." },
} satisfies Record<string, RelatedLink>;

export const related = {
  "/about": [L.leadership, L.media, L.careers, L.partners],
  "/about/leadership": [L.about, L.careers, L.media],
  "/about/media": [L.about, L.leadership, L.contact],
  "/careers": [L.about, L.leadership, L.technologies],
  "/contact": [L.technologies, L.cloudServices, L.portals],
  "/partners": [L.programs, L.govProjects, L.contact],
  "/portals": [L.lms, L.drive, L.careers],
  "/technologies": [L.research, L.products, L.about],
  "/technologies/research": [L.appliedAi, L.products, L.partners],
  "/cloud-solutions/services": [L.programs, L.portals, L.contact],
  "/cloud-solutions/services/workshops": [L.training, L.internships, L.programs],
  "/cloud-solutions/services/internships": [L.training, L.workshops, L.careers],
  "/cloud-solutions/programs": [L.training, L.govProjects, L.partners],
  "/products": [L.portals, L.roadmap, L.recruitment],
  "/products/roadmap": [L.sarkariQuest, L.vidyaVerse, L.products],
  "/products/lare-lms": [L.drive, L.portals, L.roadmap],
  "/products/lare-drive": [L.lms, L.recruitment, L.portals],
  "/products/sarkari-quest": [L.roadmap, L.vidyaVerse, L.products],
  "/products/vidya-verse": [L.roadmap, L.sarkariQuest, L.products],
} satisfies Record<string, RelatedLink[]>;
