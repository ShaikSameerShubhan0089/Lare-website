import type { Metadata } from "next";
import { real } from "@/lib/placeholder";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { visiblePosts as posts, getVisiblePost as getPost } from "@/content/availability";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

/** Only publishable posts get a page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.standfirst,
    alternates: { canonical: `/knowledge/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.standfirst,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.standfirst,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/knowledge/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <PageHero
        eyebrow={`${post.category} · ${post.readingTime}`}
        title={post.title}
        intro={post.standfirst}
        crumbs={[
          { label: "Knowledge", href: "/knowledge" },
          { label: "Blog", href: "/knowledge/blog" },
          { label: post.title },
        ]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            <div className="flex justify-between gap-4 py-3">
              <dt className="font-mono text-eyebrow uppercase text-fg-muted">Published</dt>
              <dd className="text-caption">{formatDate(post.date)}</dd>
            </div>
            {real(post.author) && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">Author</dt>
                <dd className="text-caption">{post.author}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 py-3">
              <dt className="font-mono text-eyebrow uppercase text-fg-muted">Reading time</dt>
              <dd className="text-caption">{post.readingTime}</dd>
            </div>
          </dl>
        }
      />

      <article className="section">
        <div className="container-grid">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-3">
              {post.body.map((para, i) => (
                <Reveal key={i} delay={Math.min(i, 6) * 0.03}>
                  <p
                    className={
                      i === 0
                        ? "text-lead text-pretty text-fg-muted"
                        : "mt-6 text-body text-pretty text-fg-muted"
                    }
                  >
                    {para}
                  </p>
                </Reveal>
              ))}

              <p className="mt-12 border-t border-hairline pt-6 font-mono text-eyebrow uppercase text-fg-muted">
                {[real(post.author), formatDate(post.date)].filter(Boolean).join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section border-t border-hairline">
        <div className="container-grid">
          <p className="section-index mb-8">Read next</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/knowledge/blog/${other.slug}`}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="font-mono text-eyebrow uppercase text-accent">
                  {other.category}
                </span>
                <h2 className="mt-3 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                  {other.title}
                </h2>
                <p className="mt-2 text-caption text-fg-muted">{other.standfirst}</p>
                <span className="link-arrow mt-4 inline-flex">
                  Read
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
