import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Parallax, RevealWords } from "./Reveal";
import { PageHeroVisual } from "./PageHeroVisual";

export type Crumb = { label: string; href?: string };

/**
 * Shared hero for every route below the homepage — ~35 pages inherit their look
 * from this one component.
 *
 * Every PageHero opens on the animated navy hero, like the homepages: the wave
 * lattice on LARE Cloud Solutions pages, the circuit everywhere else. It sits
 * under the transparent header (see `overDarkHero` in
 * components/layout/Navbar.tsx).
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  actions,
  aside,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
  /** Kept for existing callers; every hero is now dark. */
  tone?: "light" | "dark";
  /** Force a variant; by default it follows the section (see PageHeroVisual). */
  visual?: "circuit" | "lattice";
}) {

  return (
    <>
      {crumbs.length > 0 && <BreadcrumbJsonLd crumbs={crumbs} />}
    <header
      className={cn(
        "relative isolate overflow-hidden border-b border-hairline",
        "surface-dark noise -mt-[72px] pt-[72px]",
      )}
    >
      <PageHeroVisual variant={visual} />
      {/* Scrim, as on the homepage: text contrast never depends on the animation. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(6,13,31,0.94) 0%, rgba(6,13,31,0.82) 42%, rgba(6,13,31,0.62) 70%, rgba(6,13,31,0.45) 100%)",
        }}
        aria-hidden
      />

      <div className="container-grid relative py-16 md:py-24 lg:py-28">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-eyebrow uppercase">
              <li>
                <Link href="/" className="text-fg-subtle transition-colors hover:text-accent">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight
                    className="h-3 w-3 text-fg-subtle"
                    strokeWidth={2}
                    aria-hidden
                  />
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="text-fg-subtle transition-colors hover:text-accent"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-fg" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="hero-in">
          <p className="section-index mb-7">{eyebrow}</p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h1 className="text-display-2 max-w-headline text-balance">
              {typeof title === "string" ? (
                <RevealWords text={title} delay={0.08} />
              ) : (
                title
              )}
            </h1>

            {actions && (
              <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.35s" }}>
                {actions}
              </div>
            )}
          </div>

          {(intro || aside) && (
            <div className="hero-in md:col-span-5 md:pt-3" style={{ animationDelay: "0.2s" }}>
              {intro && <p className="text-lead text-pretty text-fg-muted">{intro}</p>}
              {/* Small parallax offset only on the aside — moving body copy would
                  hurt readability, moving a stat panel reads as depth. */}
              {aside && (
                <Parallax distance={26} className="mt-8">
                  {aside}
                </Parallax>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
    </>
  );
}
