import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { visiblePosts as posts, postsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Blog",
  description:
    "Practitioner notes on skilling, campus hiring, educational AI and building software for unreliable networks.",
  path: "/knowledge/blog",
});

export default function BlogPage() {
  if (!postsLive) notFound();
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Knowledge — Blog"
        title="Notes from the work."
        intro="Written by the people doing the delivery. Opinionated, occasionally uncomfortable, and specific enough to disagree with."
        crumbs={[{ label: "Knowledge", href: "/knowledge" }, { label: "Blog" }]}
      />

      {/* Lead article gets the space */}
      <section className="section">
        <div className="container-grid">
          <Reveal>
            <Link
              href={`/knowledge/blog/${lead.slug}`}
              className="group block border border-hairline bg-surface p-8 transition-colors hover:border-accent md:p-12"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="badge-accent">Latest</span>
                    <span className="font-mono text-eyebrow uppercase text-fg-muted">
                      {lead.category} · {formatDate(lead.date)} · {lead.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-display-2 leading-tight transition-colors group-hover:text-accent">
                    {lead.title}
                  </h2>
                  <p className="mt-5 text-lead text-fg-muted text-pretty">
                    {lead.standfirst}
                  </p>
                  <span className="link-arrow mt-8 inline-flex">
                    Read the article
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">01 — All articles</p>

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={Math.min(i, 6) * 0.05}>
                <Link
                  href={`/knowledge/blog/${post.slug}`}
                  className="group flex h-full flex-col bg-surface p-7 transition-colors hover:bg-canvas"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-eyebrow uppercase text-accent">
                      {post.category}
                    </span>
                    <span className="font-mono text-eyebrow uppercase text-fg-muted">
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl leading-snug transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="prose-editorial mt-3 flex-1 text-caption">
                    {post.standfirst}
                  </p>

                  <p className="mt-6 border-t border-hairline pt-4 font-mono text-eyebrow uppercase text-fg-muted">
                    {formatDate(post.date)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Disagree with something here?"
        intro="Genuinely — tell us. Several of these positions changed because a head of department pushed back hard on an earlier version."
        primaryLabel="Get in touch"
      />
    </>
  );
}
