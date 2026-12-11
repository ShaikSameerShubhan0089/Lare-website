import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { visibleStories, getVisibleStory } from "@/content/availability";
import { companyName } from "@/content/group";
import { needsLabel, shown } from "@/lib/verified";
import { UnverifiedBadge } from "@/components/ui/UnverifiedBadge";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { CTABand } from "@/components/ui/CTABand";
import { StoryCover, StoryGallery } from "@/components/shared/StoryGallery";
import { leadership, personSlug } from "@/content/company";
import { JsonLd, pageUrl, PARENT_ID, SUBSIDIARY_ID } from "@/components/seo/JsonLd";
import { site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

/** Only publishable stories get a page; any other slug 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleStories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getVisibleStory(slug);
  if (!study) return { title: "Case study not found" };

  const meta = pageMeta({ title: study.title, description: study.metaDescription ?? study.challenge, path: `/success-stories/${study.slug}` });
  // Real stories share their own lead photo instead of the generic card.
  if (study.cover) {
    const { src: url, width, height, alt } = study.cover;
    meta.openGraph = { ...meta.openGraph, images: [{ url, width, height, alt }] };
    meta.twitter = { ...meta.twitter, images: [{ url, alt }] };
  }
  return meta;
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getVisibleStory(slug);
  if (!study) notFound();

  const others = visibleStories.filter((c) => c.slug !== study.slug).slice(0, 3);
  const results = shown(study.results);
  const quote = study.quote && !study.quote.hold ? study.quote : undefined;
  const hasResults = results.length > 0 || !!quote;
  const gallery = (study.gallery ?? []).filter((p) => p.src !== study.cover?.src);
  const leaders = (study.people ?? []).flatMap((slug) => {
    const person = leadership.find((p) => personSlug(p) === slug);
    return person ? [{ slug, person }] : [];
  });
  const url = pageUrl(`/success-stories/${study.slug}`);
  const photos = [...new Set([study.cover, ...(study.gallery ?? [])].flatMap((p) => (p ? [`${site.url}${p.src}`] : [])))];
  // The story as an Article that names, by @id, the same Person nodes the
  // leadership page defines, so a search for a director's name can reach it.
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    headline: study.title,
    description: study.challenge,
    ...(photos.length ? { image: photos } : {}),
    publisher: { "@id": study.company === "parent" ? PARENT_ID : SUBSIDIARY_ID },
    ...(leaders.length
      ? {
          about: leaders.map(({ slug, person }) => ({
            "@type": "Person",
            "@id": `${pageUrl("/about/leadership")}#${slug}`,
            name: person.name,
            jobTitle: person.role,
          })),
        }
      : {}),
  };
  // Section numbers follow whichever sections this story actually has.
  let n = 1;
  const approachNo = n++;
  const coveredNo = study.covered ? n++ : 0;
  const resultsNo = hasResults ? n++ : 0;
  const galleryNo = gallery.length ? n++ : 0;
  const moreNo = n;
  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <>
      <JsonLd data={articleData} />
      <PageHero
        eyebrow={`Success story — ${study.service}`}
        title={study.title}
        intro={study.challenge}
        crumbs={[
          { label: "Success stories", href: "/success-stories" },
          { label: study.client },
        ]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {([
              ["Company", companyName(study.company)],
              ["Client", study.client],
              ["Sector", study.sector],
              ["Service", study.service],
              ["Year", study.year],
            ] as [string, React.ReactNode][]).concat(
              leaders.length
                ? [[
                    "Led by",
                    leaders.map(({ slug, person }, i) => (
                      <span key={slug}>
                        {i > 0 && "; "}
                        <Link href={`/about/leadership/${slug}`} className="underline decoration-hairline underline-offset-4 hover:text-accent">
                          Mr. {person.name}
                        </Link>
                        , {person.role}
                      </span>
                    )),
                  ]]
                : [],
            ).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
                <dd className="text-right text-caption">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Development builds only — production never reaches an unverified story. */}
      {needsLabel(study) && (
        <div className="container-grid pt-6">
          <UnverifiedBadge item={study} />
        </div>
      )}

      {study.cover && (
        <div className="container-grid pt-12 md:pt-16">
          <StoryCover photo={study.cover} priority />
        </div>
      )}

      <section className="section">
        <div className="container-grid">
          <SectionHeader index={approachNo} label="Approach" title="What we did." />
          <ol className="border-t border-hairline">
            {study.approach.map((step, i) => (
              <Reveal key={i} as="li" delay={Math.min(i, 5) * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-b border-hairline py-6 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-eyebrow uppercase text-accent md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-body text-fg-muted md:col-span-11">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {study.covered && (
        <section className="section pt-0">
          <div className="container-grid">
            <SectionHeader index={coveredNo} label="Curriculum" title={study.covered.title} />
            <ul className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
              {study.covered.items.map((item) => (
                <li key={item} className="bg-surface p-6 text-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {hasResults && (
      <section className="surface-dark noise">
        <div className="container-grid py-20 md:py-section">
          <Reveal className="mb-12">
            <p className="section-index mb-6">{pad(resultsNo)} — Results</p>
            <h2 className="text-display-3">What it produced.</h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {results.map((r) => (
              <StatCounter key={r.label} {...r} />
            ))}
          </div>

          {quote && (
            <Reveal className="mt-16">
              <figure className="border-t border-hairline pt-10">
                <blockquote>
                  <p className="max-w-3xl font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-snug text-balance">
                    &ldquo;{quote.text}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 font-mono text-eyebrow uppercase text-fg-muted">
                  {quote.attribution}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>
      )}

      {gallery.length > 0 && (
        <section className="section">
          <div className="container-grid">
            <SectionHeader index={galleryNo} label="In pictures" title="From the day." />
            <StoryGallery photos={gallery} />
          </div>
        </section>
      )}

      {others.length > 0 && (
      <section className="section">
        <div className="container-grid">
          <p className="section-index mb-8">{pad(moreNo)} — More success stories</p>
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/success-stories/${other.slug}`}
                className="group bg-surface p-7 transition-colors hover:bg-canvas"
              >
                <span className="badge">{other.service}</span>
                <span className="mt-3 block font-mono text-eyebrow uppercase text-fg-muted">
                  {companyName(other.company)}
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                  {other.title}
                </h3>
                <p className="mt-2 text-caption text-fg-muted">{other.client}</p>
                <span className="link-arrow mt-4 inline-flex">
                  Read
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      <CTABand
        title="Facing something similar?"
        intro="Describe your situation and we'll tell you whether this approach transfers — and where it wouldn't."
      />
    </>
  );
}
