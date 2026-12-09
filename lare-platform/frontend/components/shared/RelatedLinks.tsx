import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isRouteLive } from "@/content/availability";
import { Section } from "@/components/ui/Section";

export type RelatedLink = { href: string; label: string; note: string };

/**
 * A short "Related pages" band: two to four descriptive links to other visible
 * pages. Any link whose page is withdrawn (see content/availability.ts) is
 * dropped, and the band disappears if fewer than two remain.
 *
 * Reuses the card and link-arrow styles from the technology "Related services"
 * band, so it looks like the rest of the site.
 */
export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  const live = links.filter((l) => isRouteLive(l.href)).slice(0, 4);
  if (live.length < 2) return null;

  return (
    <Section tone="light">
      <nav aria-label="Related pages">
        <p className="section-index mb-8">Related pages</p>
        <ul className={`grid gap-5 ${live.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : live.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {live.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group glass glass-hover flex h-full flex-col rounded-2xl p-7">
                <span className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                  {l.label}
                </span>
                <span className="mt-2 flex-1 text-caption text-fg-muted">{l.note}</span>
                <span className="link-arrow mt-5" aria-hidden>
                  Go to page
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Section>
  );
}
