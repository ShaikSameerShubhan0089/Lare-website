import { courses, courseFormatLabel } from "./cloud-solutions";
import { techOfferings } from "./technologies";
import { services } from "./services";
import { products, roadmap } from "./products";
import { programs } from "./programs";

import {
  visibleStories,
  visibleProjects,
  visiblePosts as posts,
  visibleEvents as events,
  visibleDownloads as downloads,
  visibleJobs as jobs,
  visibleMilestones as milestones,
  isRouteLive,
} from "./availability";

import { leadership } from "./company";
import { portals } from "./site";

export type SearchDoc = {
  title: string;
  href: string;
  section: string;
  body: string;
};

/**
 * Flat index over the whole content registry. Built at module scope so it is
 * computed once at build time and shipped as a constant — no runtime cost, and
 * no separate index file to keep in sync.
 */
const allDocs: SearchDoc[] = [
  // Static pages
  { title: "Home", href: "/", section: "Pages", body: "Lare Consulting and Technologies software development engineering applied AI cloud automation data group LARE Cloud Solutions" },
  { title: "About LARE", href: "/about", section: "Company", body: "Company story vision mission values why we exist how we work" },
  { title: "Leadership", href: "/about/leadership", section: "Company", body: "Leadership team executives founders management" },
  { title: "Milestones", href: "/about/milestones", section: "Company", body: "Company journey timeline history growth" },
  { title: "Gallery", href: "/about/gallery", section: "Company", body: "Photographs programmes campuses events delivery" },
  { title: "Media & Press", href: "/about/media", section: "Company", body: "Press coverage media kit boilerplate press enquiries" },
  { title: "Technologies", href: "/technologies", section: "Technologies", body: "Lare Consulting and Technologies software development engineering applied AI cloud automation data analytics digital transformation government projects consulting process" },
  { title: "LARE Cloud Solutions", href: "/cloud-solutions", section: "Cloud Solutions", body: "Industry academia training internships recruitment colleges students institutions employers" },
  { title: "Cloud Solutions services", href: "/cloud-solutions/services", section: "Cloud Solutions", body: "Training internships recruitment capabilities" },
  { title: "Products", href: "/products", section: "Products", body: "LARE LMS LARE Drive platforms compare pricing integrations security" },
  { title: "Product roadmap", href: "/products/roadmap", section: "Products", body: "Future products coming soon in development" },
  { title: "Government & Institutional Programmes", href: "/cloud-solutions/programs", section: "Programmes", body: "Government institutional programmes collaborations public sector" },
  { title: "Success stories", href: "/success-stories", section: "Outcomes", body: "Students colleges companies government outcomes results metrics" },
  { title: "Portfolio", href: "/technologies/portfolio", section: "Outcomes", body: "Projects AI government ERP LMS healthcare recruitment automation web mobile cloud" },
  { title: "Partners", href: "/partners", section: "Company", body: "Educational institutions government bodies industry associations technology partners" },
  { title: "Careers", href: "/careers", section: "Careers", body: "Open positions culture benefits life at LARE internships apply" },
  { title: "Events", href: "/cloud-solutions/events", section: "Events", body: "Training programmes hackathons seminars workshops bootcamps FDP" },
  { title: "Research & Innovation", href: "/technologies/research", section: "Knowledge", body: "AI machine learning publications white papers innovation lab" },
  { title: "Knowledge Center", href: "/knowledge", section: "Knowledge", body: "Blogs case studies research news documentation downloads media kit" },
  { title: "Blog", href: "/knowledge/blog", section: "Knowledge", body: "Articles practitioner notes skilling hiring engineering" },
  { title: "Case studies", href: "/knowledge/case-studies", section: "Knowledge", body: "Client work outcomes evidence results" },
  { title: "Downloads", href: "/knowledge/downloads", section: "Knowledge", body: "Brochures company profile media kit capability statement" },
  { title: "Contact", href: "/contact", section: "Pages", body: "Contact sales support partnership careers enquiry office map departments" },
  { title: "Portals", href: "/portals", section: "Pages", body: "Student college company trainer admin portal login sign in" },
  { title: "Sign in", href: "/auth/login", section: "Account", body: "Login sign in account access" },
  { title: "Create account", href: "/auth/register", section: "Account", body: "Register sign up create account" },
  { title: "Privacy Policy", href: "/legal/privacy", section: "Legal", body: "Privacy data protection personal information" },
  { title: "Terms of Service", href: "/legal/terms", section: "Legal", body: "Terms conditions service agreement" },

  // Generated from the registry
  ...courses.map((c) => ({
    title: c.name,
    href: "/cloud-solutions/services/training#courses",
    section: "Courses",
    body: `${c.area} course LARE Cloud Solutions training ${courseFormatLabel}`,
  })),
  ...techOfferings.map((o) => ({
    title: o.name,
    href: o.href,
    section: "Technologies",
    body: `${o.summary} ${o.detail}`,
  })),
  ...services.map((s) => ({
    title: s.name,
    href: s.href,
    section: "Services",
    body: `${s.tagline} ${s.intro} ${s.offerings.map((o) => `${o.name} ${o.summary}`).join(" ")}`,
  })),
  ...services.flatMap((s) =>
    s.offerings.map((o) => ({
      title: o.name,
      href: s.href,
      section: `Services · ${s.name}`,
      body: `${o.summary} ${o.detail}`,
    })),
  ),
  ...products.map((p) => ({
    title: p.name,
    href: p.href,
    section: "Products",
    body: `${p.tagline} ${p.intro} ${p.features.filter((f) => !f.hold).map((f) => `${f.name} ${f.body}`).join(" ")}`,
  })),
  ...products.flatMap((p) =>
    p.features.filter((f) => !f.hold).map((f) => ({
      title: f.name,
      href: p.href,
      section: `Products · ${p.name}`,
      body: f.body,
    })),
  ),
  ...roadmap.map((r) => ({
    title: r.name,
    href: "/products/roadmap",
    section: "Products · Roadmap",
    body: `${r.category} ${r.body}`,
  })),
  ...programs.map((p) => ({
    title: p.name,
    href: p.href,
    section: "Programmes",
    body: `${p.fullName} ${p.partner} ${p.summary}`,
  })),
  ...posts.map((p) => ({
    title: p.title,
    href: `/knowledge/blog/${p.slug}`,
    section: "Blog",
    body: `${p.standfirst} ${p.category}`,
  })),
  ...visibleStories.map((c) => ({
    title: c.title,
    href: `/success-stories/${c.slug}`,
    section: "Case studies",
    body: `${c.client} ${c.sector} ${c.service} ${c.challenge}`,
  })),
  ...events.map((e) => ({
    title: e.title,
    href: `/cloud-solutions/events/${e.slug}`,
    section: "Events",
    body: `${e.type} ${e.location} ${e.audience} ${e.summary}`,
  })),
  ...jobs.map((j) => ({
    title: j.title,
    href: `/careers/${j.slug}`,
    section: "Careers",
    body: `${j.department} ${j.location} ${j.type} ${j.experience} ${j.summary}`,
  })),
  ...downloads.map((d) => ({
    title: d.title,
    href: "/knowledge/downloads",
    section: "Downloads",
    body: `${d.kind} ${d.format} ${d.body}`,
  })),
  ...visibleProjects.map((p) => ({
    title: p.title,
    href: "/technologies/portfolio",
    section: "Portfolio",
    body: `${p.category} ${p.sector} ${p.body} ${p.stack.join(" ")}`,
  })),
  ...portals.map((p) => ({
    title: p.label,
    href: "/portals",
    section: "Portals",
    body: `${p.product} ${p.audience} ${p.desc}`,
  })),
  ...leadership.map((l) => ({
    title: `${l.name} — ${l.role}`,
    href: "/about/leadership",
    section: l.sub ?? "Leadership",
    body: `${l.role} ${l.sub ?? ""} ${l.expertise.join(" ")}`,
  })),
  ...milestones.map((m) => ({
    title: `${m.year} — ${m.title}`,
    href: "/about/milestones",
    section: "Milestones",
    body: m.body,
  })),
];

/** Search never surfaces a withdrawn page or an unverified item. */
export const searchIndex: SearchDoc[] = allDocs.filter((d) => isRouteLive(d.href));

/**
 * Token-AND scoring: a document must contain every token, ranked by where the
 * match lands. Good enough for ~150 docs and avoids shipping a fuzzy-search
 * library for a site this size.
 */
export function searchContent(query: string, limit = 12): SearchDoc[] {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const scored = searchIndex
    .map((doc) => {
      const title = doc.title.toLowerCase();
      const section = doc.section.toLowerCase();
      const body = doc.body.toLowerCase();

      let score = 0;
      for (const t of tokens) {
        if (title.startsWith(t)) score += 12;
        else if (title.includes(t)) score += 8;
        else if (section.includes(t)) score += 3;
        else if (body.includes(t)) score += 1;
        else return null; // every token must appear somewhere
      }
      return { doc, score };
    })
    .filter((r): r is { doc: SearchDoc; score: number } => r !== null)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((r) => r.doc);
}
