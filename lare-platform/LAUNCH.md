# Launch checklist: group website

Use this for the release that puts the `group-website` branch live, and for any later release that unhides content. [DEPLOY-AWS.md](DEPLOY-AWS.md) covers the first-time AWS setup. This file covers what changes at launch, how to check it, and how to undo it.

---

## 0. Before anything else

1. **Rotate the live database password.** The Supabase connection string, including its password, was committed in `DEPLOY-AWS.md` in the first commit (`cc77df4`). It is on GitHub, and the repository is **public**. This branch removes it from the file, but it stays in history.
   - Supabase dashboard → Project settings → Database → Reset database password.
   - Update `DATABASE_URL` wherever it is set: Elastic Beanstalk, your local `backend/.env`, and any other machine.
   - Optionally, make the repository private and remove the string from history. Rotation is what actually protects the database. A history rewrite needs a force-push, so only do it deliberately.
2. Have counsel review the Terms and Privacy Policy. Open points are in [LEGAL-REVIEW.md](LEGAL-REVIEW.md).
3. Name the grievance officer and the address for data requests (see LEGAL-REVIEW H1).
4. **Launch blocker: the site address.** Every canonical URL, the sitemap, `robots.txt` and the structured data use `https://lareitcloudsolutions.com` (`site.url` in `frontend/content/site.ts`). Search engines will index whatever those URLs return, so before go-live confirm all of the following. Do not launch until each one passes.
   - `https://lareitcloudsolutions.com/` serves the **new** group site over HTTPS, with a valid certificate (no browser warning).
   - `http://lareitcloudsolutions.com/` redirects to `https://lareitcloudsolutions.com/` with a 301.
   - `https://web.lareitcloudsolutions.com/<any path>` and `https://www.lareitcloudsolutions.com/<any path>` each redirect to `https://lareitcloudsolutions.com/<same path>` in **one** 301 (not a chain, not a 302). Check with:
     ```bash
     for h in web www; do
       for p in / /technologies /cloud-solutions/services/training "/contact?x=1"; do
         curl -sI "https://$h.lareitcloudsolutions.com$p" | grep -iE "^(HTTP|location)"
       done
     done
     ```
     Each pair must read `301` and `location: https://lareitcloudsolutions.com<same path>`.
   - The backend allows the new origin: `CORS_ORIGINS` includes `https://lareitcloudsolutions.com`. Then, on the live site:
     - **Login:** sign in to a careers test account at `/auth/login`, and confirm `/auth/dashboard` loads its applications.
     - **Forms:** submit one test enquiry (for example the contact form) and confirm it arrives. Delete the test record afterwards.
     - **CORS:** the browser console shows no CORS errors on the pages above.
   - `https://lareitcloudsolutions.com/robots.txt` lists `Sitemap: https://lareitcloudsolutions.com/sitemap.xml`, and `/sitemap.xml` contains only `https://lareitcloudsolutions.com/...` URLs.

---

## 1. Content that is hidden, and how to check it stays hidden

Hidden content is still in the code, but nothing renders it on the live site, and it never reaches the browser.

**How hiding works**
- An item shows only if it carries `verified: true` and is not on `hold`.
- Where an item belongs to a company, that company must also be confirmed.
- Text with no source at all is commented out, with a `// HIDDEN` note saying why.
- Rules: `frontend/lib/verified.ts`. Route gates: `frontend/content/availability.ts`.

**Withdrawn sections.** These redirect until they have at least one verified item:

| Path | Opens when | Redirects to |
|---|---|---|
| `/success-stories`, `/knowledge/case-studies` | a case study is verified | `/` |
| `/knowledge/blog` | a post is verified | `/` |
| `/knowledge/downloads` | a download is verified | `/` |
| `/knowledge` | any of the three above | `/` |
| `/technologies/portfolio` | a project is verified **and** its company is confirmed | `/technologies` |
| `/cloud-solutions/events` | an event is verified | `/cloud-solutions` |
| `/careers/*` (roles, apply) | a role is verified **and** its company is confirmed | `/careers` |
| `/about/milestones` | a milestone is verified | `/about` |
| `/about/gallery` | `galleryLive` is set to `true` (no gallery yet) | `/about` |
| `/cloud-solutions/programs/<slug>` | that programme is verified against its MoU | `/cloud-solutions/programs` |

**Held items on otherwise live pages.** Search for `hold: true` and `HIDDEN` in `frontend/content/`.
- **Vidya Verse:** RTIH recognition, "Andhra Pradesh government schools", the pilot FAQ and the pilot-region stat.
- **LARE LMS:** all certificate claims, including the comparison row on `/products`.
- **Services:** the trainer line ("Trainers are practitioners…") and Bootcamps & Certification.
- **Company and leadership:** the certificate and proctoring sentence on `/about`, and unconfirmed people.
- **Programmes:** government, partner and college names, and outcome figures.
- **Knowledge:** testimonials, all posts and case studies.
- **Parent company:** year, address and phone (`[YEAR]`, `[ADDRESS]` and `[PHONE]` in `content/site.ts`).

**Blog post to rewrite before any post is published.** "The certificate problem" (`content/knowledge.ts`) says "Ours links to a public verification page". That is a certificate claim. Remove the sentence or get it confirmed before verifying that post.

**Unconfirmed label to review.** The LARE LMS "Institution" plan shows a **"Most common"** badge. That implies sales history.

**Ways to unhide something**
- Mark the item `verified: true`, with its company where needed. Never use `NEXT_PUBLIC_SHOW_UNVERIFIED`.
- `NEXT_PUBLIC_SHOW_UNVERIFIED=true` shows everything, held items included. Use it on a private preview only.

**How to check after a build**

Run these from `frontend/`, after `NEXT_PUBLIC_SITE_ENV=production npx next build`:

```bash
# 1. No held or unconfirmed text in the browser bundle (each count must be 0)
for t in 'hold:!0' RTIH CITD 'MSME RAMP' 'Future Start-up' 'Verifiable certificates' 'Name pending' '[AUTHOR]'; do
  printf '%-26s %s\n' "$t" "$(grep -rlF "$t" .next/static | wc -l)"
done
```

Then, with the server running:

2. Each withdrawn path above returns **307** to its fallback:
   ```bash
   curl -sI localhost:3000/knowledge/blog
   ```
3. `/search-index.json` contains none of the strings in step 1.
4. `/products` has no "Verifiable certificates" row, and `/products/vidya-verse` does not mention RTIH.

Hiding is enforced on the backend too. Hidden events and roles are refused even if someone posts to the API directly:
- Registration opens only for events listed in `OPEN_EVENTS` (`backend/routes/events.py`).
- Applications open only for roles listed in `OPEN_JOB_SLUGS` (`backend/routes/jobs.py`).
- Both are empty, so everything is refused (HTTP 410).

To open one, add it there **and** verify it in the frontend content, then deploy both.

---

## 2. Environment variables

These are names only. Values live in the hosting console and in local `.env` files, never in git.

**Backend (Elastic Beanstalk)**

| Name | Notes |
|---|---|
| `APP_ENV` | **`production`** on the live API. Anything else refuses to start against a non-local database. |
| `DATABASE_URL` | Supabase session-pooler string. **Rotate first** (section 0). |
| `JWT_SECRET` | Long random string, at least 32 characters. |
| `JWT_EXPIRE_MINUTES` | Optional. |
| `ADMIN_API_KEY` | Long random string. Required for admin listing endpoints. |
| `CORS_ORIGINS` | The live site origin(s). |
| `SITE_URL` | The live site URL, used in emails. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | If any is empty, emails are logged instead of sent. |
| `FROM_EMAIL`, `NOTIFICATION_EMAIL` | Sender address, and the inbox that receives enquiry notifications. |
| `UPLOAD_DIR` | Where résumés are stored. Must not be publicly served. It should sit on durable storage that is included in backups (see 3). |
| `TRUSTED_PROXY_HOPS` | `1` behind the Elastic Beanstalk load balancer, with browsers calling the API directly. Use `2` if requests also pass through the Next.js `/api` proxy. Otherwise every visitor shares one rate limit. |
| `DEBUG` | `false`. |

**Frontend (Amplify)**

| Name | Notes |
|---|---|
| `NEXT_PUBLIC_SITE_ENV` | **`production`** on the live site **only**. Unset everywhere else: previews and staging then send `noindex` (robots.txt, meta tag and `X-Robots-Tag` header). |
| `NEXT_PUBLIC_API_URL` | Public API URL. Browsers call it directly, which the rate limiter relies on (see `TRUSTED_PROXY_HOPS`). |
| `BACKEND_URL` | API URL for the server-side `/api` proxy. |
| `NEXT_PUBLIC_SHOW_UNVERIFIED` | **Leave unset in production.** |

---

## 3. Database

- **No migration in this release.** The branch changes no tables. The schema stays at `0011` (`supabase/migrations/0000`–`0011`).
- **/api/jobs 500 on the live site.** This does not reproduce on a fresh database built from the migrations. Run [tools/diagnose_jobs.sql](tools/diagnose_jobs.sql) on the live database and send back the output.
  - The script is read-only: one `READ ONLY` transaction that ends in `ROLLBACK`.
  - It reports missing columns or types, rows that break the response, and any text arrays stored one character per element by the old seeding bug (fixed in `e5e1ecd`).
  - Any fix is written only after that output is seen, and applied only with your approval and the backup below.
- **Back up before release:**
  1. Supabase dashboard → Database → Backups: confirm last night's backup exists.
  2. Take an on-demand dump from your own machine, with the new password:
     ```bash
     pg_dump "$DATABASE_URL" --format=custom --no-owner --file=lare-$(date +%Y%m%d-%H%M).dump
     ```
     Keep the file out of the repository. It contains personal data.
  3. Copy the `UPLOAD_DIR` contents (résumés) off the API server, or confirm they are on backed-up storage.
- **Local development** uses its own database ([backend/README-local-db.md](backend/README-local-db.md)). Never copy live data into it.

---

## 4. Release order

1. **Backend first.** It accepts everything the current live frontend sends. The new honeypot field is optional.
   - Deploy the `lare-platform/backend` code on `group-website`, with `APP_ENV=production` set.
   - Dependency updates: PyJWT 2.15.1, python-multipart 0.0.34 and python-dotenv 1.2.4 (security fixes, same major versions).
   - Check that `GET /api/health` returns `"status":"ok"`.
2. **Frontend second.**
   - Merge to the branch Amplify builds from, with `NEXT_PUBLIC_SITE_ENV=production` set on the production branch only.
   - Next.js moves to 15.5.29 (security fixes, same major version).
3. Run the smoke tests (section 5).
4. Submit `https://<site>/sitemap.xml` in Google Search Console.

Old URLs are redirected (301) by `next.config.ts` and `middleware.ts`, so links in search results keep working.

---

## 5. Smoke tests (live, within 15 minutes of release)

**Pages**

| Check | Expected |
|---|---|
| `/`, `/technologies`, `/technologies/software-development`, `/cloud-solutions`, `/cloud-solutions/services/training`, `/contact`, `/products` | 200. The hero animates, the header is on one line, and dark mode works. |
| `/robots.txt` | Allows `/`, disallows `/auth/`, `/search` and `/api/`, and lists the sitemap. |
| Response headers on `/` | **No** `X-Robots-Tag: noindex`. |
| Page source on `/` | No `<meta name="robots" content="noindex">`. |
| `/knowledge/blog`, `/technologies/portfolio`, `/careers/apply` | 307 to the fallbacks in section 1. |
| An old URL, e.g. `/services/consulting` | 301 to `/technologies`. |
| Search (Ctrl+K), type "lms" | Results appear. Nothing listed in section 1 appears. |

**Forms and API.** Use a real test inbox and clearly test details. Delete the rows afterwards.

| Check | Expected |
|---|---|
| Contact form | "Thanks" message. The notification email arrives. |
| "Book a training call" dialog | Same. The record shows company, service and page. |
| Workshop request form | Same. |
| Submitting one form 9 times quickly from one connection | The last attempts show a "too many requests" message. |
| `GET /api/jobs` | 200 with `[]` (no open roles). |
| `POST /api/events/register` for any event | 410. |
| `GET /uploads/` or any résumé path on the API | 404. |

**Status pages**
- Supabase dashboard: no connection errors.
- Elastic Beanstalk health: green.

---

## 6. Rollback

There is no database change, so rollback is code and settings only.

| What broke | Do this |
|---|---|
| Frontend | Amplify console → the app → **Redeploy** the previous successful build. Or revert the merge commit and push. |
| Backend | Elastic Beanstalk → Application versions → **Deploy** the previous version. If it refuses to start, check `APP_ENV`: the previous version ignores it, so leaving it set is harmless. |
| Search engines indexed a preview | Confirm the preview has no `NEXT_PUBLIC_SITE_ENV`, then use Search Console → Removals. |
| Data | Restore from the section 3 backup. **Only if data was actually damaged.** A restore discards everything submitted since the backup. |

Old URLs keep redirecting either way, so a rollback does not break inbound links.

---

## 7. Known limits

- **Rate limiting** is per API instance and held in memory: it resets on deploy, and each instance counts separately. It is a brake on bursts. Add an AWS WAF rate rule if abuse becomes sustained.
- **Build on Linux (Amplify), not Windows.** Next.js 15.5 has a Windows-only bug: its font plugin matches module paths with forward slashes, so a Windows build preloads no fonts. The hero headline then re-wraps when the web font arrives, and Lighthouse records a layout shift of about 0.11 on desktop. On a Linux build the three fonts are preloaded and the shift is 0, measured with that one line corrected.
  - **Check after the Amplify build:** `.next/server/next-font-manifest.json` must list three `.p.woff2` files under `app/layout`.
  - **Check on the live site:** the page source of `/` must contain three `as="font"` preload links.
- **Lighthouse** (production build with fonts preloaded; mobile is the median of 3 runs):

  | Page | Mobile | Desktop |
  |---|---|---|
  | `/` | 90 | 100 |
  | `/technologies` | 81 | 100 |
  | `/technologies/software-development` | 82 | 100 |
  | `/cloud-solutions` | 84 | 99 |
  | `/cloud-solutions/services/training` | 82 | 100 |
  | `/contact` | 87 | 100 |

  - Accessibility, best practices and SEO score 100 on every page.
  - On mobile the measured paint is 0.35–0.65 s. The simulated 4G score charges JavaScript start-up at 4× CPU slowdown.
  - The remaining lever is replacing framer-motion with CSS: about 55 KB of script, loaded on every page by the header, scroll reveals and counters. That is a separate piece of work.
- **Majors not taken.** Next 16 (clears a build-time postcss advisory), eslint 10 (dev only) and Starlette 1.x via a newer FastAPI (clears 7 Starlette advisories). Plan these as their own upgrade.
