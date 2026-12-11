import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/metadata";
import { leadership, personSlug } from "@/content/company";
import { companies } from "@/content/group";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StoryGallery } from "@/components/shared/StoryGallery";
import { JsonLd, personData, pageUrl, WEBSITE_ID } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { companyNames, findPerson, headshotAlt, photosOf, profilePath, storiesLedBy } from "@/lib/people";

/**
 * One page per leader: their headshot, title and companies exactly as on the
 * leadership page, every published photograph whose caption names them, and
 * the programmes they led. Nothing here that the rest of the site does not
 * already say.
 */

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return leadership.filter((p) => p.companies.length > 0).map((p) => ({ slug: personSlug(p) }));
}

/**
 * Search-result description, kept within about 165 characters. The closing
 * clause names only what this page actually has.
 */
function describe(name: string, role: string, orgs: string, photos: number, stories: number) {
  const base = `Mr. ${name}, ${role}, ${orgs}.`;
  const parts = ["Profile", ...(photos ? ["photographs"] : []), ...(stories ? ["programmes led"] : [])];
  const more = ` ${parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : "Profile"}.`;
  return parts.length > 1 && base.length + more.length <= 165 ? base + more : base;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const person = findPerson(slug);
  if (!person) return { title: "Profile not found" };

  const meta = pageMeta({
    title: `Mr. ${person.name}, ${person.role}`,
    description: describe(person.name, person.role, companyNames(person), photosOf(person).length, storiesLedBy(person).length),
    path: profilePath(person),
  });
  // Share the person's own photograph, not the company card.
  if (person.photo) {
    const image = { url: person.photo, width: 640, height: 800, alt: headshotAlt(person) };
    meta.openGraph = { ...meta.openGraph, type: "profile", images: [image] };
    meta.twitter = { ...meta.twitter, card: "summary", images: [{ url: image.url, alt: image.alt }] };
  }
  return meta;
}

export default async function ProfilePage({ params }: Params) {
  const { slug } = await params;
  const person = findPerson(slug);
  if (!person || person.companies.length === 0) notFound();

  const photos = photosOf(person);
  const stories = storiesLedBy(person);
  const path = profilePath(person);
  const url = pageUrl(path);

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url,
    url,
    name: `Mr. ${person.name}, ${person.role}`,
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-IN",
    ...(person.photo ? { primaryImageOfPage: `${site.url}${person.photo}` } : {}),
    ...(photos.length ? { image: photos.map((p) => `${site.url}${p.src}`) } : {}),
    mainEntity: {
      ...personData({
        id: slug,
        name: person.name,
        jobTitle: person.role,
        companies: person.companies,
        image: person.photo,
        committee: person.sub,
        sameAs: person.sameAs,
      }),
      "@context": undefined,
      ...(stories.length
        ? { subjectOf: stories.map((s) => ({ "@id": `${pageUrl(`/success-stories/${s.slug}`)}#article` })) }
        : {}),
    },
  };

  return (
    <>
      <JsonLd data={data} />
      <PageHero
        eyebrow={`Leadership${person.sub ? ` — ${person.sub}` : ""}`}
        title={`Mr. ${person.name}`}
        intro={`${person.role}, ${companyNames(person)}.`}
        crumbs={[
          { label: "About", href: "/about" },
          { label: "Leadership", href: "/about/leadership" },
          { label: `Mr. ${person.name}` },
        ]}
        aside={
          <dl className="divide-y divide-hairline border-y border-hairline">
            {[
              ["Role", person.role],
              ...(person.sub ? [["Committee", person.sub]] : []),
              ["Companies", person.companies.map((c) => companies[c].name).join("; ")],
              ...(stories.length ? [["Programmes led", String(stories.length)]] : []),
              ...(photos.length ? [["Photographs", String(photos.length)]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-eyebrow uppercase text-fg-muted">{k}</dt>
                <dd className="text-right text-caption">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="section">
        <div className="container-grid grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
          {person.photo && (
            <figure className="md:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-hairline bg-navy-900">
                <Image
                  src={person.photo}
                  alt={headshotAlt(person)}
                  width={640}
                  height={800}
                  priority
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-caption text-fg-muted">{headshotAlt(person)}</figcaption>
            </figure>
          )}
          <div className={person.photo ? "md:col-span-7" : "md:col-span-12"}>
            <p className="section-index mb-6">01 — Profile</p>
            <h2 className="text-display-3">{person.role}</h2>
            <p className="mt-6 text-body text-fg-muted">
              Mr. {person.name} {person.sub ? `serves on the ${person.sub} and ` : ""}works across {companyNames(person)}.
            </p>
            {person.expertise.length > 0 && (
              <>
                <h3 className="mt-10 font-mono text-eyebrow uppercase text-fg-muted">Areas of expertise</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {person.expertise.map((e) => (
                    <li key={e} className="badge">
                      {e}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {person.sameAs?.length ? (
              <ul className="mt-10 space-y-2">
                {person.sameAs.map((href) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener me" className="link-arrow inline-flex">
                      Personal portfolio
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>

      {stories.length > 0 && (
        <section className="section pt-0">
          <div className="container-grid">
            <SectionHeader index={2} label="On campus" title="Programmes led." />
            <ul className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
              {stories.map((s) => (
                <li key={s.slug} className="md:[&:last-child:nth-child(odd)]:col-span-2">
                  <Link
                    href={`/success-stories/${s.slug}`}
                    className="group flex h-full flex-col bg-surface p-7 transition-colors hover:bg-canvas"
                  >
                    <span className="font-mono text-eyebrow uppercase text-fg-muted">
                      {s.client} · {s.year}
                    </span>
                    <span className="mt-3 font-display text-lg leading-snug transition-colors group-hover:text-accent">
                      {s.title}
                    </span>
                    <span className="link-arrow mt-4 inline-flex">
                      Read the story
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="section pt-0">
          <div className="container-grid">
            <SectionHeader
              index={stories.length ? 3 : 2}
              label="Photographs"
              title={`Mr. ${person.name} at work.`}
              intro={`Photographs from LARE programmes in which Mr. ${person.name} is named.`}
            />
            <StoryGallery photos={photos} />
          </div>
        </section>
      )}

      <div className="container-grid pb-20">
        <Link href="/about/leadership" className="link-arrow inline-flex">
          All of LARE&apos;s leadership
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </>
  );
}
