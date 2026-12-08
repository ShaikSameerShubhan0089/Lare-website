import { JsonLd, breadcrumbData } from "@/components/seo/JsonLd";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Parallax, RevealWords } from "./Reveal";
import { Aurora, GradientMesh } from "./Backdrops";

export type Crumb = { label: string; href?: string };

/**
 * Shared hero for every route below the homepage — ~35 pages inherit their look
 * from this one component.
 *
 * `tone` picks the surface band. Dark heroes carry the aurora backdrop and are
 * used for product pages, where the extra drama is warranted.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  actions,
  aside,
  tone = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <>
      {crumbs.length > 0 && <JsonLd data={breadcrumbData(crumbs)} />}
    <header
      className={cn(
        "relative isolate overflow-hidden border-b border-hairline",
        dark ? "surface-dark noise" : "surface-light",
      )}
    >
      {dark ? <Aurora /> : <GradientMesh />}
      {!dark && (
        <div className="grid-fade pointer-events-none absolute inset-0 -z-10" aria-hidden />
      )}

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
