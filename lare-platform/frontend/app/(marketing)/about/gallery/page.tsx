import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { galleryLive } from "@/content/availability";
import { Camera } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = pageMeta({
  title: "Gallery",
  description:
    "Programmes, campuses and delivery in progress.",
  path: "/about/gallery",
});

/**
 * TODO-CONTENT: this page needs real photographs. Rather than ship grey boxes
 * pretending to be images, each slot names the shot we need — so it doubles as a
 * brief for whoever runs the photo session.
 */
const shotList = [
  { caption: "Campus training session in progress", context: "Wide, from the back of the room", ratio: "aspect-[4/3]" },
  { caption: "Student working at a lab machine", context: "Close, over the shoulder", ratio: "aspect-[3/4]" },
  { caption: "Drive-day check-in desk", context: "Queue visible, coordinators working", ratio: "aspect-[4/3]" },
  { caption: "Faculty development programme", context: "Group, mid-discussion", ratio: "aspect-[4/3]" },
  { caption: "CITD Hyderabad delivery", context: "Institute signage in frame", ratio: "aspect-[3/4]" },
  { caption: "MSME shop-floor training", context: "On site, staff at a workstation", ratio: "aspect-[4/3]" },
  { caption: "Hackathon, late evening", context: "Teams working, atmosphere shot", ratio: "aspect-[4/3]" },
  { caption: "Interview panel in session", context: "Staged, with consent", ratio: "aspect-[3/4]" },
  { caption: "LARE team at work", context: "Office, candid", ratio: "aspect-[4/3]" },
];

export default function GalleryPage() {
  if (!galleryLive) notFound();
  return (
    <>
      <PageHero
        eyebrow="About — Gallery"
        title="The work, as it happens."
        intro="Training rooms, drive days, shop floors and late-night hackathons. Photographs are being collected — the slots below name the shots we need."
        crumbs={[{ label: "About", href: "/about" }, { label: "Gallery" }]}
      />

      <section className="section">
        <div className="container-grid">
          <SectionHeader
            index={1}
            label="Shot list"
            title="Awaiting photography."
            intro="We would rather show you an honest placeholder than a stock photograph of somebody else's students."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shotList.map((shot, i) => (
              <Reveal key={shot.caption} delay={Math.min(i, 8) * 0.04}>
                <figure>
                  <div
                    className={`grid-fade flex ${shot.ratio} items-center justify-center
                                border border-hairline bg-surface`}
                  >
                    <Camera className="h-8 w-8 text-fg-subtle" strokeWidth={1} aria-hidden />
                  </div>
                  <figcaption className="mt-3">
                    <p className="text-sm font-medium">{shot.caption}</p>
                    <p className="mt-0.5 font-mono text-eyebrow uppercase text-fg-muted">
                      {shot.context}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Visiting a programme?"
        intro="Institutional partners are welcome to observe a live session before committing to a programme. Ask and we'll arrange it."
        primaryLabel="Request a visit"
      />
    </>
  );
}
