/**
 * Remove the build output. Cross-platform, no dependency.
 *
 * Deleting `.next` by hand while `next start` is running is what causes the
 * "everything renders unstyled" failure: the server keeps serving cached HTML
 * that references asset hashes no longer on disk, so every stylesheet 400s.
 * Use `npm run serve`, which cleans, builds and starts in the right order.
 */
import { rmSync, existsSync } from "node:fs";

const target = ".next";

if (existsSync(target)) {
  rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  console.log(`removed ${target}`);
} else {
  console.log(`${target} already absent`);
}
