/**
 * Pre-flight check for `next start`, wired as `prestart`.
 *
 * Next's own guard only catches a completely missing `.next`. It does not catch a
 * *partial* one — which is the failure that actually bites: the server boots, HTML
 * renders, and every stylesheet 400s because the asset hashes in that HTML no
 * longer exist on disk. The page looks like a CSS bug and isn't.
 *
 * This verifies the three things that must be present for a servable build, and
 * fails with an instruction rather than a mystery.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const NEXT = ".next";
const problems = [];

if (!existsSync(NEXT)) {
  problems.push("`.next` does not exist — nothing has been built.");
} else {
  const buildIdPath = join(NEXT, "BUILD_ID");
  if (!existsSync(buildIdPath)) {
    problems.push("`.next/BUILD_ID` is missing — the build did not finish.");
  } else if (!readFileSync(buildIdPath, "utf8").trim()) {
    problems.push("`.next/BUILD_ID` is empty — the build was interrupted or the directory was cleared.");
  }

  const cssDir = join(NEXT, "static", "css");
  if (!existsSync(cssDir)) {
    problems.push("`.next/static/css` is missing — stylesheets will 400 and every page will render unstyled.");
  } else if (readdirSync(cssDir).length === 0) {
    problems.push("`.next/static/css` is empty — stylesheets will 400 and every page will render unstyled.");
  }
}

if (problems.length) {
  console.error("\n  Cannot start: the production build is missing or incomplete.\n");
  for (const p of problems) console.error(`  · ${p}`);
  console.error("\n  Fix:  npm run serve      (clean, build, then start)");
  console.error("  Or:   npm run build:clean && npm start\n");
  process.exit(1);
}
