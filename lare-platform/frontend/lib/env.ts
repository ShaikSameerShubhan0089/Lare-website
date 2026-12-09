/**
 * Only a build with NEXT_PUBLIC_SITE_ENV=production may be indexed by search
 * engines. Anything else — local, preview, staging — is noindex everywhere
 * (robots.txt, meta robots, X-Robots-Tag). Forgetting the variable in
 * production fails safe (not indexed) rather than leaking a test site.
 */
export const IS_PRODUCTION_SITE = process.env.NEXT_PUBLIC_SITE_ENV === "production";
