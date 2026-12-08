import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { visiblePosts as posts, visibleDownloads as downloads, visibleEvents as events, knowledgeLive } from "@/content/availability";
import { visibleStories, isRouteLive } from "@/content/availability";
import { postsLive } from "@/content/availability";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Knowledge Center",
  description:
    "Blog, case studies, downloads, events and research — everything LARE has written down.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  if (!knowledgeLive) notFound();
  const allSections = [
    { href: "/knowledge/blog", title: "Blog", count: `${posts.length} articles`, body: "Practitioner notes on skilling, hiring and building software for hard conditions." },
    { href: "/knowledge/case-studies", title: "Case studies", count: `${visibleStories.length} studies`, body: "What we did on specific engagements, and what it produced." },
    { href: "/knowledge/downloads", title: "Downloads", count: `${downloads.length} files`, body: "Company profile, product brochures, capability statement and media kit." },
    { href: "/cloud-solutions/events", title: "Events", count: `${events.length} upcoming`, body: "Bootcamps, hackathons, workshops, seminars and faculty development." },
    { href: "/technologies/research", title: "Research", count: "5 areas", body: "Applied work on assessment integrity, grounded AI and readiness modelling." },
    { href: "/success-stories", title: "Success stories", count: "Outcomes", body: "Results across students, institutions, employers and government programmes." },
  ];
  const sections = allSections.filter((s) => isRouteLive(s.href));

  return (
    <>
      <PageHero
        eyebrow="Knowledge Center"
        title="Everything we've written down."
        intro="We write things down as a matter of practice — decisions, post-mortems, what worked and what did not. The publishable subset lives here."
        crumbs={[{ label: "Knowledge" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader index={1} label="Library" title="Where to start." />

          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s, i) => (
              <Reveal key={s.href} delay={Math.min(i, 6) * 0.04}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col bg-surface p-7 transition-colors hover:bg-canvas"
                >
                  <span className="font-mono text-eyebrow uppercase text-accent">
                    {s.count}
                  </span>
                  <h2 className="mt-3 font-display text-xl transition-colors group-hover:text-accent">
                    {s.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-caption text-fg-muted">{s.body}</p>
                  <span className="link-arrow mt-5 inline-flex">
                    Browse
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <SectionHeader
            index={2}
            label="Latest"
            title="Recently published."
            aside={
              <Link href="/knowledge/blog" className="link-arrow mt-6">
                All articles
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            }
          />

          <ul className="border-t border-hairline">
            {posts.slice(0, 4).map((post, i) => (
              <Reveal key={post.slug} as="li" delay={i * 0.05}>
                <Link
                  href={`/knowledge/blog/${post.slug}`}
                  className="group grid grid-cols-1 gap-3 border-b border-hairline py-7
                             transition-colors hover:bg-surface md:grid-cols-12 md:gap-8"
                >
                  <span className="font-mono text-eyebrow uppercase text-fg-muted md:col-span-2">
                    {formatDate(post.date)}
                  </span>
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-2">
                    {post.category}
                  </span>
                  <h3 className="font-display text-xl leading-snug transition-colors group-hover:text-accent md:col-span-5">
                    {post.title}
                  </h3>
                  <p className="text-caption text-fg-muted md:col-span-3">
                    {post.readingTime}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTABand />
    </>
  );
}
