import { NextResponse, type NextRequest } from "next/server";
import { withdrawnTo } from "@/content/availability";

/**
 * Temporary redirects for pages that exist only while they have publishable
 * content (gates in content/availability.ts), plus the two old URL families
 * whose destination depends on that state — handled here rather than in
 * next.config.ts so there is never a chain:
 *
 *   /portfolio      → /technologies/portfolio (301) when live, else /technologies (307)
 *   /events[/…]     → /cloud-solutions/events[/…] (301) when live, else /cloud-solutions (307)
 *   /programs[/…]   → /cloud-solutions/programs[/…] (301) when live, else the programmes hub (307)
 *
 * Everything withdrawn uses 307 so browsers and search engines do not cache it:
 * once an item is verified, the next build serves the real page unchanged.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const go = (path: string, status: 301 | 307) =>
    NextResponse.redirect(new URL(path + search, req.url), status);

  // Old URLs: resolve to their final address in one hop.
  let moved: string | null = null;
  if (pathname === "/portfolio") moved = "/technologies/portfolio";
  else if (
    pathname === "/events" ||
    pathname.startsWith("/events/") ||
    pathname === "/programs" ||
    pathname.startsWith("/programs/")
  )
    moved = `/cloud-solutions${pathname}`;
  if (moved) {
    const fallback = withdrawnTo(moved);
    return fallback ? go(fallback, 307) : go(moved, 301);
  }

  const fallback = withdrawnTo(pathname);
  if (fallback && fallback !== pathname) return go(fallback, 307);
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/portfolio",
    "/events",
    "/events/:path*",
    "/programs",
    "/programs/:path*",
    "/success-stories/:path*",
    "/knowledge/:path*",
    "/technologies/portfolio/:path*",
    "/cloud-solutions/events/:path*",
    "/careers/:path+",
    "/about/milestones/:path*",
    "/about/gallery/:path*",
    "/cloud-solutions/programs/:path+",
  ],
};
