import Image from "next/image";
import type { StoryPhoto } from "@/content/knowledge";
import { Reveal } from "@/components/ui/Reveal";

/** Lead photo of a success story, full container width. */
export function StoryCover({ photo, priority = false }: { photo: StoryPhoto; priority?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-3xl border border-hairline bg-surface">
        {/* Whole photo, never cropped: wide photos fill the width, tall ones
            (posters) are limited in height and centred. */}
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          priority={priority}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className={photo.height > photo.width ? "mx-auto h-auto max-h-[85vh] w-auto" : "h-auto w-full"}
        />
      </div>
      {photo.caption && (
        <figcaption className="mt-3 text-caption text-fg-muted">{photo.caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Photo grid for a story. Each photo opens full size in a new tab, so posters
 * and certificates stay readable on a phone.
 */
export function StoryGallery({ photos }: { photos: StoryPhoto[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((p, i) => (
        <Reveal key={p.src} as="li" delay={Math.min(i, 5) * 0.04}>
          <figure className="h-full">
            <a
              href={p.src}
              target="_blank"
              rel="noopener"
              className="group block overflow-hidden rounded-2xl border border-hairline bg-surface"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full bg-canvas object-contain transition-transform duration-500 ease-premium group-hover:scale-[1.02]"
              />
              <span className="sr-only">(opens full size in a new tab)</span>
            </a>
            {p.caption && (
              <figcaption className="mt-3 text-caption text-fg-muted">{p.caption}</figcaption>
            )}
          </figure>
        </Reveal>
      ))}
    </ul>
  );
}
