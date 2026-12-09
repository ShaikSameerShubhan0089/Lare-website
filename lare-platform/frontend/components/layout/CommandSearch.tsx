"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { CornerDownLeft, Search, X } from "lucide-react";
import type { SearchDoc } from "@/content/search-index";
import { rankDocs, useSearchIndex } from "@/lib/search";
import { cn } from "@/lib/utils";

/** Shown when the field is empty — the most common destinations. */
const SUGGESTIONS: SearchDoc[] = [
  { title: "LARE LMS", href: "/products/lare-lms", section: "Products", body: "" },
  { title: "LARE Drive", href: "/products/lare-drive", section: "Products", body: "" },
  { title: "Industry Training", href: "/cloud-solutions/services/training", section: "Services", body: "" },
  { title: "Government & Institutional Programmes", href: "/cloud-solutions/programs", section: "Programmes", body: "" },
  { title: "Careers", href: "/careers", section: "Careers", body: "" },
  { title: "Contact", href: "/contact", section: "Pages", body: "" },
];

export function CommandSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listRef = useRef<HTMLUListElement>(null);

  const index = useSearchIndex(open);
  const results = useMemo(
    () => (query.trim() ? rankDocs(index, query) : SUGGESTIONS),
    [index, query],
  );

  // ⌘K / Ctrl+K anywhere on the site
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setActive(0), [query]);

  function go(doc: SearchDoc) {
    setOpen(false);
    setQuery("");
    router.push(doc.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  }

  // Keep the highlighted row in view when arrowing past the fold
  useEffect(() => {
    listRef.current
      ?.querySelectorAll("li")
      [active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="inline-flex h-9 items-center gap-2 rounded border border-hairline px-3
                   text-caption text-fg-muted transition-colors hover:border-fg hover:text-fg"
        aria-label="Search the site"
      >
        <Search className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden font-mono text-[10px] text-fg-muted lg:inline">⌘K</kbd>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/60" />
        <Dialog.Content
          className="fixed left-1/2 top-[12vh] z-50 w-[calc(100vw-2rem)] max-w-xl
                     -translate-x-1/2 overflow-hidden rounded-2xl border border-hairline
                     bg-surface shadow-float"
          onKeyDown={onKeyDown}
        >
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search services, products, programmes, articles and open roles.
          </Dialog.Description>

          <div className="flex items-center gap-3 border-b border-hairline px-4">
            <Search className="h-4 w-4 shrink-0 text-fg-muted" strokeWidth={1.5} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, products, programmes, articles…"
              className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-fg-muted"
              aria-label="Search query"
            />
            <Dialog.Close
              className="rounded p-1 text-fg-muted transition-colors hover:text-fg"
              aria-label="Close search"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          {results.length === 0 ? (
            <p className="px-4 py-10 text-center text-caption text-fg-muted">
              Nothing matched “{query}”. Try a service, product or programme name.
            </p>
          ) : (
            <ul ref={listRef} className="max-h-[52vh] overflow-y-auto py-2">
              {!query.trim() && (
                <li className="px-4 pb-2 pt-1 font-mono text-eyebrow uppercase text-fg-muted">
                  Popular
                </li>
              )}
              {results.map((doc, i) => (
                <li key={`${doc.href}-${doc.title}-${i}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(doc)}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left",
                      i === active && "bg-accent/10",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {doc.title}
                      </span>
                      <span className="block font-mono text-eyebrow uppercase text-fg-muted">
                        {doc.section}
                      </span>
                    </span>
                    {i === active && (
                      <CornerDownLeft
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between border-t border-hairline px-4 py-2.5 font-mono text-eyebrow uppercase text-fg-muted">
            <span>↑↓ navigate · ↵ open · esc close</span>
            <span>{results.length} results</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
