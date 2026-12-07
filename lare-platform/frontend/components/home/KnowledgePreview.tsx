import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { visiblePosts as posts } from "@/content/availability";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate } from "@/lib/utils";

/** `index` and `tone` default to the Cloud Solutions page; the group homepage passes its own. */
export function KnowledgePreview({
  index = 7,
  tone = "light",
}: { index?: number; tone?: "light" | "dark" } = {}) {
  const recent = posts.slice(0, 3);
  // No publishable posts → no section (the pages that use it also drop its number).
  if (recent.length === 0) return null;

  return (
    <Section tone={tone}>
      <SectionHeader
        index={index}
        label="Knowledge"
        title="What we've learned, written down."
        intro="Practitioner notes on skilling, hiring and building software for conditions most vendors do not test against."
        aside={
          <Link href="/knowledge/blog" className="link-arrow mt-6">
            Read the blog
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        {recent.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.08} variant="scale">
            <Link
              href={`/knowledge/blog/${post.slug}`}
              className="group glass glass-hover flex h-full flex-col rounded-2xl p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="badge-accent">{post.category}</span>
                <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                  {post.readingTime}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-caption text-fg-muted">{post.standfirst}</p>

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                <span className="font-mono text-eyebrow uppercase text-fg-subtle">
                  {formatDate(post.date)}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-fg-subtle transition-all duration-300 ease-premium
                             group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
