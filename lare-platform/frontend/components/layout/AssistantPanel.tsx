"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageSquare, Send, X } from "lucide-react";
import { API_BASE, cn } from "@/lib/utils";
import type { SearchDoc } from "@/content/search-index";
import { rankDocs, useSearchIndex } from "@/lib/search";

/**
 * Site assistant.
 *
 * STATUS: routing stub, not a language model. It answers by searching the local
 * content index and pointing at pages, and falls back to a handoff when it finds
 * nothing. `/api/assistant` is called first so the backend can take over later;
 * if that endpoint is unavailable we degrade to local routing rather than showing
 * an error.
 *
 * To make this a real assistant, implement /api/assistant against the Claude API
 * with the content registry as grounding. See ARCHITECTURE.md.
 */

type Msg = {
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
};

const GREETING: Msg = {
  role: "assistant",
  text: "Ask me what you're looking for — a service, a platform, a programme, an open role — and I'll point you to the right page. For anything specific to your situation, talk to the team.",
  links: [
    { label: "Book a demo", href: "/contact" },
    { label: "All services", href: "/cloud-solutions/services" },
  ],
};

function localAnswer(index: SearchDoc[], query: string): Msg {
  const hits = rankDocs(index, query, 4);

  if (hits.length === 0) {
    return {
      role: "assistant",
      text: "I couldn't match that to anything on the site. The team will give you a better answer than I can — the contact form routes to whoever handles it.",
      links: [{ label: "Contact us", href: "/contact" }],
    };
  }

  return {
    role: "assistant",
    text:
      hits.length === 1
        ? "This looks like what you want:"
        : "These pages look relevant:",
    links: hits.map((h) => ({ label: `${h.title} — ${h.section}`, href: h.href })),
  };
}

export const OPEN_ASSISTANT_EVENT = "lare:open-assistant";

export function AssistantPanel() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const index = useSearchIndex(open);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  // Phones have no floating button (it covered headings at 360px); the mobile
  // menu opens the assistant by dispatching this event instead.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;

    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch(`${API_BASE}/api/assistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      if (!res.ok) throw new Error("unavailable");
      const data = (await res.json()) as { reply: string; links?: Msg["links"] };
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.reply, links: data.links },
      ]);
    } catch {
      // Backend down or not yet implemented — route locally instead of erroring.
      setMessages((m) => [...m, localAnswer(index, q)]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="fixed bottom-5 right-5 z-40 hidden h-12 w-12 items-center
                   justify-center rounded border border-fg bg-surface text-fg
                   transition-colors hover:bg-accent hover:border-accent sm:inline-flex"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.5} />
        ) : (
          <MessageSquare className="h-5 w-5" strokeWidth={1.5} />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Site assistant"
          className="fixed bottom-5 right-5 z-40 flex h-[min(560px,70vh)] sm:bottom-20
                     w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden
                     rounded-2xl border border-hairline bg-surface shadow-float"
        >
          <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
            <div>
              <p className="text-sm font-medium">LARE Assistant</p>
              <p className="font-mono text-eyebrow uppercase text-fg-muted">
                Navigation help
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge">Beta</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded p-1.5 text-fg-muted transition-colors hover:text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded border px-3 py-2.5 text-sm",
                  m.role === "user"
                    ? "ml-auto border-fg bg-surface text-fg"
                    : "border-hairline bg-canvas",
                )}
              >
                <p className="leading-relaxed">{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-hairline pt-3">
                    {m.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="text-accent underline underline-offset-2"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {busy && (
              <p className="font-mono text-eyebrow uppercase text-fg-muted">Thinking…</p>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-hairline p-3">
            <label htmlFor="assistant-input" className="sr-only">
              Message
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full rounded border border-hairline bg-canvas px-3 py-2 text-sm
                         transition-colors focus:border-accent"
            />
            <button
              type="submit"
              disabled={busy}
              className="btn-primary shrink-0 !px-3 !py-2"
              aria-label="Send"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
