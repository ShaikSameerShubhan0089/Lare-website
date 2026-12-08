"use client";

import { useEffect, useState } from "react";
import type { SearchDoc } from "@/content/search-index";

/**
 * Client-side search over the published index.
 *
 * The index is built on the server (content/search-index.ts, which drops
 * withdrawn pages and unverified items) and served as /search-index.json.
 * Client components fetch it instead of importing the content modules, so
 * held or unconfirmed text never ships in the browser bundle.
 */
let cache: Promise<SearchDoc[]> | null = null;

function loadIndex(): Promise<SearchDoc[]> {
  if (!cache) {
    cache = fetch("/search-index.json")
      .then((r) => (r.ok ? (r.json() as Promise<SearchDoc[]>) : []))
      .catch(() => {
        cache = null; // let a later open retry
        return [];
      });
  }
  return cache;
}

/** Loads the index once `enabled` is true (e.g. when the search dialog opens). */
export function useSearchIndex(enabled: boolean): SearchDoc[] {
  const [index, setIndex] = useState<SearchDoc[]>([]);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    loadIndex().then((docs) => {
      if (live) setIndex(docs);
    });
    return () => {
      live = false;
    };
  }, [enabled]);
  return index;
}

/**
 * Token-AND scoring: a document must contain every token, ranked by where the
 * match lands. Good enough for ~150 docs and avoids shipping a fuzzy-search
 * library for a site this size.
 */
export function rankDocs(index: SearchDoc[], query: string, limit = 12): SearchDoc[] {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const scored = index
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
