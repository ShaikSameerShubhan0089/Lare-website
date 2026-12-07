import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { techOfferings } from "@/content/technologies";
import { Logo } from "@/components/ui/Logo";
import { Aurora } from "@/components/ui/Backdrops";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const columns = [
  {
    heading: "Technologies",
    links: [
      ...techOfferings.slice(0, 4).map((o) => ({ label: o.name, href: o.href })),
      { label: "All services", href: "/technologies" },
      { label: "Portfolio", href: "/technologies/portfolio" },
    ],
  },
  {
    heading: "Cloud Solutions",
    links: [
      { label: "Overview", href: "/cloud-solutions" },
      { label: "Industry Training", href: "/cloud-solutions/services/training" },
      { label: "Internships", href: "/cloud-solutions/services/internships" },
      { label: "Recruitment", href: "/cloud-solutions/services/recruitment" },
      { label: "Programmes", href: "/cloud-solutions/programs" },
      { label: "Events", href: "/cloud-solutions/events" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "LARE LMS", href: "/products/lare-lms" },
      { label: "LARE Drive", href: "/products/lare-drive" },
      { label: "Vidya Verse", href: "/products/vidya-verse" },
      { label: "Sarkari Quest", href: "/products/sarkari-quest" },
      { label: "Roadmap", href: "/products/roadmap" },
      { label: "Portals", href: "/portals" },
    ],
  },
  {
    heading: "Insights",
    links: [
      { label: "Blog", href: "/knowledge/blog" },
      { label: "Case studies", href: "/knowledge/case-studies" },
      { label: "Success stories", href: "/success-stories" },
      { label: "Downloads", href: "/knowledge/downloads" },
      { label: "Research", href: "/technologies/research" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About LARE", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Milestones", href: "/about/milestones" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Media", href: "/about/media" },
    ],
  },
];

const social = [
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "X", href: site.social.x },
  { label: "YouTube", href: site.social.youtube },
  { label: "Instagram", href: site.social.instagram },
];

export function Footer() {
  return (
    <footer className="surface-dark noise relative isolate overflow-hidden">
      <Aurora />

      <div className="container-grid relative">
        {/* Promise line — the narrative spine, restated at the bottom of every page */}
        <div className="border-b border-white/10 py-16 md:py-20">
          <p className="font-display text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold leading-[1.15] tracking-tight">
            <span className="text-fg-subtle">We prepare students. </span>
            <span className="text-fg-muted">We empower institutions. </span>
            <span className="text-gradient-gold">We enable employers.</span>
          </p>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo variant="full" onInk width={120} />
            <p className="mt-6 max-w-xs text-caption leading-relaxed text-fg-muted">
              An industry-academia technology company. Platforms, programmes and
              hiring infrastructure connecting Indian classrooms to Indian industry.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="mb-5 font-mono text-eyebrow uppercase text-gold-400/80">
                {col.heading}
              </h2>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-muted transition-all duration-300 ease-premium
                                 hover:translate-x-0.5 hover:text-white inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Contact + newsletter */}
        <div className="grid gap-12 border-t border-white/10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-6 font-mono text-eyebrow uppercase text-gold-400/80">
              Get in touch
            </h2>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5">
                  <Mail className="h-3.5 w-3.5 text-gold-400" strokeWidth={2} />
                </span>
                <a
                  href={`mailto:${site.email}`}
                  className="pt-1.5 text-fg-muted transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5">
                  <Phone className="h-3.5 w-3.5 text-gold-400" strokeWidth={2} />
                </span>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="pt-1.5 text-fg-muted transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5">
                  <MapPin className="h-3.5 w-3.5 text-gold-400" strokeWidth={2} />
                </span>
                <span className="pt-1.5 text-fg-muted">
                  {site.address.line1}, {site.address.line2}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-6 font-mono text-eyebrow uppercase text-gold-400/80">
              Newsletter
            </h2>
            <p className="mb-5 max-w-measure text-sm text-fg-muted">
              Occasional notes on skilling, hiring and what we are learning in the
              field. No more than monthly, and you can leave in one click.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Legal bar */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-eyebrow uppercase text-fg-subtle">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/legal/privacy"
              className="font-mono text-eyebrow uppercase text-fg-subtle transition-colors hover:text-gold-400"
            >
              Privacy
            </Link>
            <Link
              href="/legal/terms"
              className="font-mono text-eyebrow uppercase text-fg-subtle transition-colors hover:text-gold-400"
            >
              Terms
            </Link>
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-eyebrow uppercase text-fg-subtle transition-colors hover:text-gold-400"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
