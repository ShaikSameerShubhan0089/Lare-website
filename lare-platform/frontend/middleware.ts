import { NextResponse, type NextRequest } from "next/server";
import { projectsLive, storiesLive } from "@/content/availability";

/**
 * Temporary redirects for pages that exist only while they have publishable
 * items (see content/availability.ts and lib/verified.ts).
 *
 *   /technologies/portfolio  → /technologies  while no project is publishable
 *   /success-stories(/…)     → /              while no story is publishable
 *   /knowledge/case-studies  → /              while no story is publishable
 *   /portfolio (old URL)     → /technologies  (307) while empty,
 *                              /technologies/portfolio (301) once it has items
 *
 * 307 rather than 301 so browsers and search engines do not cache them: the
 * moment an item is verified and its company confirmed, the next build serves
 * the real page with no change here. Every case is a single hop.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const to = (path: string, status: 301 | 307) =>
    NextResponse.redirect(new URL(path + search, req.url), status);

  if (pathname === "/portfolio") {
    return projectsLive ? to("/technologies/portfolio", 301) : to("/technologies", 307);
  }
  if (!projectsLive && pathname === "/technologies/portfolio") {
    return to("/technologies", 307);
  }
  if (
    !storiesLive &&
    (pathname === "/success-stories" ||
      pathname.startsWith("/success-stories/") ||
      pathname === "/knowledge/case-studies")
  ) {
    return to("/", 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/portfolio",
    "/technologies/portfolio",
    "/success-stories",
    "/success-stories/:path*",
    "/knowledge/case-studies",
  ],
};
