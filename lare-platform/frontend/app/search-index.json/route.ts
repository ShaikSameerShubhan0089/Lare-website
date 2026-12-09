import { searchIndex } from "@/content/search-index";

/**
 * The published search index, built at compile time on the server. Only live
 * routes and verified items are in it (see content/search-index.ts), so the
 * browser never receives held or unconfirmed content.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex, {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
