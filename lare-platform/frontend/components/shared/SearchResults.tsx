"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { NoResultsState } from "@/components/ui/States";
import { rankDocs, useSearchIndex } from "@/lib/search";

export function SearchResults() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  const index = useSearchIndex(true);
  const results = useMemo(
    () => (query.trim() ? rankDocs(index, query, 40) : []),
    [index, query],
  );

  // Group by section so a long result list stays readable
  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>();
    for (const doc of results) {
      const list = map.get(doc.section) ?? [];
      list.push(doc);
      map.set(doc.section, list);
    }
    return Array.from(map.entries());
  }, [results]);

  return (
    <>
      <div className="mb-12 max-w-xl">
        <label htmlFor="site-search" className="sr-only">
          Search query
        </label>
        <div className="flex items-center gap-3 border-b-2 border-fg pb-3">
          <Search className="h-5 w-5 shrink-0 text-fg-muted" strokeWidth={1.5} aria-hidden />
          <input
            id="site-search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search everything…"
            className="w-full bg-transparent text-lead outline-none placeholder:text-fg-muted"
          />
        </div>
        {query.trim() && (
          <p className="mt-3 font-mono text-eyebrow uppercase text-fg-muted">
            {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
          </p>
        )}
      </div>

      {!query.trim() && (
        <p className="prose-editorial">
          Start typing. The index covers every page, service offering, product
          capability, article, case study, event and open role on the site.
        </p>
      )}

      {query.trim() && results.length === 0 && <NoResultsState query={query} />}

      {grouped.map(([section, docs]) => (
        <section key={section} className="mb-12">
          <h2 className="mb-4 border-b border-hairline pb-3 font-mono text-eyebrow uppercase text-accent">
            {section}
          </h2>
          <ul>
            {docs.map((doc, i) => (
              <li key={`${doc.href}-${i}`}>
                <Link
                  href={doc.href}
                  className="group flex items-start justify-between gap-6 border-b border-hairline py-4 transition-colors hover:bg-surface"
                >
                  <span className="min-w-0">
                    <span className="block text-base font-medium transition-colors group-hover:text-accent">
                      {doc.title}
                    </span>
                    <span className="mt-0.5 block truncate text-caption text-fg-muted">
                      {doc.href}
                    </span>
                  </span>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
