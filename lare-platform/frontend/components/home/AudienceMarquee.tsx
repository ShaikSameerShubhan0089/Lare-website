import { Marquee } from "@/components/ui/Marquee";

/**
 * Audience strip. Deliberately typographic — we render no third-party logos
 * anywhere on this site without written permission.
 */
const AUDIENCES = [
  "Engineering Colleges",
  "Universities",
  "Government Departments",
  "Polytechnics",
  "MSMEs",
  "Startups",
  "Enterprises",
  "Skill Missions",
  "Sector Councils",
  "Placement Cells",
  "Recruiters",
  "Students",
];

export function AudienceMarquee() {
  return (
    <div className="surface-light border-y border-hairline py-8">
      <p className="container-grid mb-6 text-center font-mono text-eyebrow uppercase text-fg-subtle">
        Built for every side of the chain
      </p>
      <Marquee speed={48}>
        {AUDIENCES.map((a) => (
          <span
            key={a}
            className="flex shrink-0 items-center gap-12 whitespace-nowrap font-display
                       text-lg font-medium text-fg-subtle"
          >
            {a}
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500/50" aria-hidden />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
