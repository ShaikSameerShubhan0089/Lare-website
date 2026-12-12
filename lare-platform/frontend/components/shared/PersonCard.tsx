import Image from "next/image";
import Link from "next/link";
import { companies } from "@/content/group";
import { personSlug, type Person } from "@/content/company";
import { cn } from "@/lib/utils";
import { headshotAlt, profilePath } from "@/lib/people";

/**
 * Team portrait card.
 *
 * All the photographs are studio headshots on a navy field at a matched 4:5
 * crop (see tools/make_team_photos.py), so the card leans into that: a full-bleed
 * portrait with a gradient scrim carrying the name, rather than a circular avatar
 * floating above centred text.
 *
 * The initials monogram is a real fallback, not decoration — `photo` is optional
 * so a new joiner can be listed before their photograph exists.
 */
export function PersonCard({
  person,
  priority = false,
  className,
}: {
  person: Person;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article
      id={personSlug(person)}
      className={cn(
        "scroll-mt-28",
        "group glass glass-hover relative overflow-hidden rounded-3xl",
        className,
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={headshotAlt(person)}
            width={640}
            height={800}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-[900ms]
                       ease-premium group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-navy-900">
            <span className="font-display text-5xl font-bold text-white/25">
              {person.initials}
            </span>
          </div>
        )}

        {/* Scrim so the name stays legible over any part of the portrait. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(6,13,31,0.95) 0%, rgba(6,13,31,0.72) 22%, rgba(6,13,31,0.12) 48%, transparent 70%)",
          }}
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 p-6">
          {person.sub && (
            <p className="font-mono text-eyebrow uppercase text-gold-400/90">
              {person.sub}
            </p>
          )}
          <h3 className="mt-2 font-display text-xl font-semibold leading-tight text-white">
            {/* The whole card opens the person's profile page. */}
            <Link
              href={profilePath(person)}
              className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none
                         focus-visible:after:ring-2 focus-visible:after:ring-gold-400"
            >
              {person.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-caption leading-snug text-white/70">{person.role}</p>
          {/* Both group companies, parent first — see Person.companies */}
          {person.companies.length > 0 && (
            <ul className="mt-3 space-y-1 font-mono text-eyebrow uppercase text-white/60">
              {person.companies.map((c) => (
                <li key={c}>{companies[c].name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {person.expertise.length > 0 && (
        <div className="flex flex-wrap gap-2 p-6">
          {person.expertise.map((e) => (
            <span key={e} className="badge">
              {e}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
