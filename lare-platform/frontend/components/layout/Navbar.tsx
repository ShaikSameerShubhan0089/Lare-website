"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { isCloudSolutionsPath, parent, site, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CommandSearch } from "./CommandSearch";
import { LeadDialogTrigger } from "@/components/forms/LeadDialog";
import { ScrollProgress } from "@/components/ui/Reveal";
import { OPEN_ASSISTANT_EVENT } from "./AssistantPanel";

/** `navigation` comes from the root layout (content/navigation.ts, server-only), already filtered to live pages. */
export function Navbar({ navigation }: { navigation: NavItem[] }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Route change closes everything
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // Escape closes the mega-menu — DESIGN.md §8
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Clicking outside dismisses the panel
  useEffect(() => {
    if (!openMenu) return;
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [openMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /** Small grace period so the pointer can cross the gap to the panel. */
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  }
  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /**
   * The homepage opens on a full-bleed dark hero, and the header is transparent
   * until it scrolls. Stamping `surface-dark` rebinds the colour tokens for the
   * whole header, so the nav, search and toggle flip to their light-on-dark
   * treatment without a single hardcoded colour.
   */
  // Every page except sign-in opens on a full-bleed dark navy hero (the two
  // homepages, PageHero, the 404): transparent header, white text, logo on its
  // light plate.
  const overDarkHero = !pathname.startsWith("/auth") && !scrolled && !openMenu && !mobileOpen;

  // Each company's pages carry that company's mark: the peacock under
  // /cloud-solutions, the parent's "LS" mark everywhere else.
  const inCloud = isCloudSolutionsPath(pathname);

  /** Primary call to action follows the section: software by default, training on Cloud Solutions pages. */
  const cta = isCloudSolutionsPath(pathname)
    ? { intent: "callback" as const, label: "Book a training call", enquiry: { company: "cloud-solutions" as const } }
    : { intent: "proposal" as const, label: "Start a project", enquiry: { company: "parent" as const } };

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-500 ease-premium",
        scrolled || openMenu || mobileOpen
          ? "border-hairline bg-canvas/80 shadow-soft backdrop-blur-xl"
          : "border-transparent bg-transparent",
        overDarkHero && "surface-dark !bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4
                   focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-2.5
                   focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Reading position. Only once the header has a background to sit on. */}
      {scrolled && <ScrollProgress />}

      <div className="container-grid">
        {/* Five top-level items plus the longer group lockup need ~1,100px, so the
            full menu starts at xl; below that the drawer carries navigation. */}
        {/* Spacing leaves real slack at 1280px (the row used to fit with 0px to
            spare, so font rendering or zoom differences made items wrap). */}
        <div className="flex h-[72px] items-center justify-between gap-3 sm:gap-4 xl:gap-5">
          <Link
            href={inCloud ? "/cloud-solutions" : "/"}
            className="shrink-0"
            aria-label={inCloud ? `${site.name} home` : `${parent.name} home`}
          >
            <Logo priority company={inCloud ? "cloud" : "parent"} onInk={overDarkHero} />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {navigation.map((item) => {
                const open = openMenu === item.label;
                return (
                  <li
                    key={item.label}
                    onMouseEnter={() => {
                      cancelClose();
                      if (item.columns) setOpenMenu(item.label);
                    }}
                    onMouseLeave={() => item.columns && scheduleClose()}
                  >
                    {item.columns ? (
                      <button
                        type="button"
                        onClick={() => setOpenMenu(open ? null : item.label)}
                        aria-expanded={open}
                        aria-haspopup="true"
                        className={cn(
                          "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium 2xl:px-4",
                          "transition-all duration-300 ease-premium",
                          isActive(item.href) || open
                            ? "bg-accent/[0.08] text-accent"
                            : "text-fg-muted hover:bg-fg/5 hover:text-fg",
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-300 ease-premium",
                            open && "rotate-180",
                          )}
                          strokeWidth={2}
                          aria-hidden
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ease-premium 2xl:px-4",
                          isActive(item.href)
                            ? "bg-accent/[0.08] text-accent"
                            : "text-fg-muted hover:bg-fg/5 hover:text-fg",
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <CommandSearch />
            <ThemeToggle className="hidden sm:inline-flex" />
            <Link href="/portals" className="hidden text-sm text-fg-muted hover:text-fg xl:block">
              Portals
            </Link>
            <LeadDialogTrigger
              key={cta.label}
              intent={cta.intent}
              label={cta.label}
              enquiry={cta.enquiry}
              className="btn-primary btn-gold hidden shrink-0 whitespace-nowrap !py-2 text-sm md:inline-flex"
            />

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded border
                         border-hairline text-fg transition-colors hover:border-fg xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mega-menu ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {openMenu && (
          <m.div
            key={openMenu}
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="absolute inset-x-0 top-full hidden px-gutter pt-2 xl:block"
          >
            {navigation
              .filter((i) => i.label === openMenu)
              .map((item) => (
                <div
                  key={item.label}
                  className="mx-auto max-w-grid rounded-3xl border border-hairline
                             bg-surface/85 p-10 shadow-float backdrop-blur-2xl"
                >
                  <div className="grid grid-cols-12 gap-10">
                    {item.columns?.map((col) => (
                      <div key={col.heading} className="col-span-4">
                        <p className="eyebrow mb-5 border-b border-hairline pb-3">
                          {col.heading}
                        </p>
                        <ul className="space-y-1">
                          {col.links.map((link) => (
                            <li key={link.href + link.label}>
                              <Link
                                href={link.href}
                                className="group -mx-3 block rounded-xl px-3 py-2.5
                                           transition-all duration-300 ease-premium
                                           hover:translate-x-1 hover:bg-accent/[0.06]"
                              >
                                <span className="flex items-center gap-2">
                                  <span className="text-sm font-medium transition-colors group-hover:text-accent">
                                    {link.label}
                                  </span>
                                  {link.badge && (
                                    <span className="badge-accent">{link.badge}</span>
                                  )}
                                </span>
                                {link.desc && (
                                  <span className="mt-0.5 block text-caption text-fg-muted">
                                    {link.desc}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {item.feature && (
                      <div className="col-span-4">
                        <div
                          className="relative h-full overflow-hidden rounded-2xl border border-hairline
                                     bg-gradient-to-br from-accent/[0.07] via-transparent to-gold-500/[0.09] p-7"
                        >
                          <p className="eyebrow mb-5">{item.feature.label}</p>
                          <p className="font-display text-xl font-semibold leading-snug">
                            {item.feature.title}
                          </p>
                          <p className="mt-3 text-caption text-fg-muted">
                            {item.feature.body}
                          </p>
                          <Link
                            href={item.feature.href}
                            className="link-arrow mt-5 flex-col items-start"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              Get in touch
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </m.div>
        )}
      </AnimatePresence>

      {/* ── Mobile drawer ──────────────────────────────────────────────────── */}
      {/* Portalled to <body>: once scrolled, the header's backdrop-filter makes it the
          containing block for `position: fixed`, which squashed the drawer to the
          header's height (opened but invisible, page scroll locked). */}
      {mounted && createPortal(
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto
                       border-t border-hairline bg-canvas xl:hidden"
          >
            <nav aria-label="Mobile" className="container-grid py-6">
              <ul className="divide-y divide-hairline border-y border-hairline">
                {navigation.map((item) => {
                  const expanded = mobileSection === item.label;
                  return (
                    <li key={item.label}>
                      {item.columns ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileSection(expanded ? null : item.label)
                            }
                            aria-expanded={expanded}
                            className="flex w-full items-center justify-between py-4 text-left"
                          >
                            <span className="font-display text-lg">{item.label}</span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-fg-muted transition-transform duration-200",
                                expanded && "rotate-180",
                              )}
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </button>

                          {expanded && (
                            <div className="pb-5">
                              <Link
                                href={item.href}
                                className="link-arrow mb-4 inline-flex"
                              >
                                All {item.label.toLowerCase()}
                              </Link>
                              {item.columns.map((col) => (
                                <div key={col.heading} className="mb-5 last:mb-0">
                                  <p className="eyebrow mb-2">{col.heading}</p>
                                  <ul className="space-y-0.5 border-l border-hairline pl-4">
                                    {col.links.map((link) => (
                                      <li key={link.href + link.label}>
                                        <Link
                                          href={link.href}
                                          className="flex items-center gap-2 py-2 text-sm text-fg-muted"
                                        >
                                          {link.label}
                                          {link.badge && (
                                            <span className="badge-accent">
                                              {link.badge}
                                            </span>
                                          )}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link href={item.href} className="block py-4 font-display text-lg">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <LeadDialogTrigger
                  key={cta.label}
                  intent={cta.intent}
                  label={cta.label}
                  enquiry={cta.enquiry}
                  className="btn-primary btn-gold w-full"
                />
                <Link href="/portals" className="btn-secondary w-full">
                  Portals
                </Link>
                {/* The floating assistant button is hidden on phones; open it from here */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT));
                  }}
                  className="btn-secondary w-full sm:hidden"
                >
                  Ask the site assistant
                </button>
                <Link href="/contact" className="btn-secondary w-full">
                  Contact us
                </Link>
                <div className="flex items-center justify-between pt-2">
                  <span className="eyebrow">Theme</span>
                  <ThemeToggle />
                </div>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </header>
  );
}
