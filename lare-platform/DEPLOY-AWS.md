# Deploying on AWS

**Database stays on Supabase.** It is already migrated, seeded and verified — nothing in this guide touches it. What gets deployed to AWS is the Next.js frontend and the FastAPI backend.

**No Docker.** Both services deploy from source.

| Piece | Where | Why |
|---|---|---|
| Frontend (Next.js 15) | **Amplify Hosting** | Native Next.js SSR, builds from Git, HTTPS and CDN included |
| Backend (FastAPI) | **Elastic Beanstalk**, Python platform | Runs the existing `Procfile` as-is; no container needed |
| Database | **Supabase** (unchanged) | Already live at `aws-1-ap-northeast-2` |
| Files | **Supabase Storage** | Buckets already created; see Step 0 |

### Region

Put Elastic Beanstalk in **`ap-northeast-2` (Seoul)** — the same region as your Supabase project.

The API talks to the database many times per request, so every millisecond between them is multiplied. Seoul-to-Seoul is ~1 ms; Mumbai-to-Seoul is ~90 ms each way, which would add roughly half a second to a page that makes five queries. Visitors are not affected by this choice — Amplify serves the frontend from CloudFront edge locations, including Indian ones, regardless of where the backend lives.

---

## Release note — group-website restructure (release frontend and backend together)

The `group-website` branch moves pages to new URLs (`/services/*` → `/cloud-solutions/services/*`,
`/services/consulting` → `/technologies`, `/programs/*` and `/events/*` under `/cloud-solutions`,
`/portfolio` and `/research` under `/technologies`). The chat assistant's suggested links are
served by the **backend**, so one backend file changed:

| File | Change |
|---|---|
| `backend/routes/assistant.py` | Suggested links point only at always-live pages (no portfolio, events, blog or job links); answers carry no unverified claims (turnaround times, certifications, government relationships, product ownership) |
| `backend/routes/events.py` | `OPEN_EVENTS` replaces the seat table: registration is refused (410) for any event not listed there and for any event whose last day has passed (India time). Empty today, so every registration is refused |
| `backend/routes/jobs.py` | `OPEN_JOB_SLUGS` (empty today): `/api/jobs` lists no roles, `/api/jobs/{slug}` 404s, and applications to a specific role are refused (410). Applications can now name a role by `job_slug`; general applications are unaffected |

When a real event or role is published on the website, add it to `OPEN_EVENTS` /
`OPEN_JOB_SLUGS` in the same release — otherwise the page shows it but the API refuses it.

**Deploy both in the same release.** The old URLs keep working through single-hop 301
redirects in `frontend/next.config.ts`, so a mismatch will not break anything, but:

- **New backend + old frontend:** assistant links point at routes that don't exist yet → 404s.
- **Old backend + new frontend:** assistant links go through a redirect instead of directly.

Order: deploy the backend (Step 2), then the frontend (Step 3) straight after, and run the
Step 5 checks. No database or environment-variable changes are involved.

---

## Step 0 — Before you deploy (required)

**Résumés and documents currently write to the server's local disk** (`backend/uploads/`, `backend/documents/`). Elastic Beanstalk replaces the instance on every redeploy and every autoscale event, so every CV uploaded would be lost, silently.

The `resumes` and `documents` buckets already exist in your Supabase project, and the `applicant_profiles.resume_bucket` / `resume_path` columns are already shaped for them. The change is confined to two routes — `routes/jobs.py` (upload) and `routes/downloads.py` (serve) — swapping the filesystem write for a Supabase Storage upload and a signed URL.

Do this before going live, or the careers pipeline loses data as soon as you deploy a second time.

---

## Step 1 — Push to GitHub

Amplify builds from a Git repository. Push **`lare-platform/`** as the repository root — not the folder above it, which also contains `SMR Technologies` (reference material that must not be deployed).

```bash
cd "lare-platform"
git init
git add .
git commit -m "LARE platform"
git branch -M main
git remote add origin https://github.com/<your-org>/lare-platform.git
git push -u origin main
```

`.gitignore` already excludes `.env`, `.next`, `node_modules`, `venv` and the upload directories. Confirm before pushing:

```bash
git status --porcelain | grep -E "\.env|uploads/" || echo "no secrets staged"
```

---

## Step 2 — Backend on Elastic Beanstalk

### 2a. Create the application

```bash
pip install awsebcli
cd lare-platform/backend

eb init -p python-3.13 lare-api --region ap-northeast-2
eb create lare-api-prod --instance-types t3.small --single
```

`--single` gives one instance with no load balancer — cheapest, and enough to start. Drop the flag when you want an ALB, HTTPS on a custom domain, and autoscaling.

The existing `Procfile` is used as-is:

```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

`runtime.txt` is a Heroku file and is ignored by Elastic Beanstalk — the Python version comes from the `-p` flag above. It is harmless to leave in place.

### 2b. Set the environment

```bash
eb setenv \
  APP_ENV=production \
  DEBUG=false \
  DATABASE_URL='<your Supabase session-pooler connection string — keep it out of git>' \
  JWT_SECRET='<your secret>' \
  ADMIN_API_KEY='<your key>' \
  SMTP_HOST=smtp.zoho.in \
  SMTP_PORT=587 \
  SMTP_USER=info.market@lareitcloudsolutions.com \
  SMTP_PASSWORD='<your zoho app password>' \
  FROM_EMAIL=info.market@lareitcloudsolutions.com \
  NOTIFICATION_EMAIL=info.market@lareitcloudsolutions.com \
  SITE_URL=https://lareitcloudsolutions.com \
  CORS_ORIGINS=https://lareitcloudsolutions.com
```

Three things to get right:

- **`DEBUG=false`.** With it on, localhost is added to the CORS allow-list automatically.
- **The `@` in the database password is `%40`.** Unencoded, the URI parser splits userinfo from host at the wrong `@` and the connection fails.
- **Port 5432, not 6543.** That is Supabase's *session* pooler. Transaction mode on 6543 does not support prepared statements, which SQLAlchemy relies on.

`CORS_ORIGINS` must be your real frontend origin. You will not know it until Step 3, so set it now to the domain you intend to use and correct it after if needed.

### 2c. Verify

```bash
eb status
curl https://<your-eb-url>/api/health
```

Expect `email_configured`, `auth_configured` and `admin_configured` all `true`. Then:

```bash
curl https://<your-eb-url>/api/jobs
```

Six roles come back, read live from Supabase.

---

## Step 3 — Frontend on Amplify

1. **Amplify console → Create new app → Deploy from GitHub**, and pick the repo you pushed in Step 1.
2. Amplify detects [`amplify.yml`](amplify.yml) at the root and builds inside `frontend/`. Confirm the platform reads **Next.js — SSR**, not static.
3. Set environment variables:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_API_URL` | `https://<your-eb-url>` |
   | `BACKEND_URL` | `https://<your-eb-url>` |
   | `NEXT_PUBLIC_SITE_ENV` | `production` on the live site only; leave it unset on previews and staging so they are not indexed |

   Both are needed and they are not interchangeable. `NEXT_PUBLIC_API_URL` is baked into the browser bundle and must be reachable *by the visitor*. `BACKEND_URL` is read server-side by the `/api` proxy.

4. **Save and deploy.**

Once the URL is known, go back and correct `CORS_ORIGINS` on the backend if it does not match:

```bash
cd backend && eb setenv CORS_ORIGINS=https://<your-amplify-domain>
```

---

## Step 4 — Custom domain

**Frontend:** Amplify console → Domain management → add `lareitcloudsolutions.com`. Amplify provisions the certificate and gives you the DNS records. If the domain is in Route 53 it wires itself up.

**Backend:** give the API its own subdomain, `api.lareitcloudsolutions.com`. This needs a load balancer, so recreate the environment without `--single`, request an ACM certificate **in `ap-northeast-2`** (certificates are regional — one issued in another region cannot be attached), attach it to the ALB listener on 443, then point a CNAME at the environment URL.

Then update all three to the final domains:

```bash
eb setenv CORS_ORIGINS=https://lareitcloudsolutions.com \
          SITE_URL=https://lareitcloudsolutions.com
```

...and in Amplify, `NEXT_PUBLIC_API_URL` and `BACKEND_URL` → `https://api.lareitcloudsolutions.com`.

---

## Step 5 — Check it end to end

```bash
curl https://api.lareitcloudsolutions.com/api/health
```

Then in the browser, on the live site:

1. Submit the contact form → a row appears in `contact_submissions`
2. Subscribe to the newsletter
3. Register for an event → seat count decrements
4. Register an account, then apply to a role with a PDF
5. Request a brochure

Check them from the Supabase SQL editor:

```sql
select 'contact' as form, count(*) from contact_submissions
union all select 'newsletter', count(*) from newsletter_subscriptions
union all select 'leads', count(*) from leads
union all select 'registrations', count(*) from event_registrations
union all select 'applications', count(*) from job_applications;
```

Delete the test rows afterwards.

---

## Later migrations

The database is already at `0011`. When you add a migration, apply it from your machine — Supabase is reachable over the public internet, so nothing needs to run inside AWS:

```bash
export DATABASE_URL='<your Supabase session-pooler connection string — keep it out of git>'
python tools/migrate.py --status
python tools/migrate.py
```

Re-running is a no-op, and an edited migration that has already been applied is refused rather than silently reapplied.

---

## Costs

Roughly, for a site at this scale:

| | Monthly |
|---|---|
| Elastic Beanstalk, one `t3.small` | ~$15 |
| Amplify Hosting (build minutes + serving) | ~$5–15 |
| Supabase free tier | $0 |
| Route 53 hosted zone | $0.50 |

An ALB, when you add one for the API subdomain, is about $18/month on its own — which is why Step 2 starts with `--single`.

---

## Two things to fix after launch

**Résumé and document storage** — Step 0. This is the one that loses data, so it should be first, not last.

**`init_db.py` still calls `create_all`.** Nothing imports it, so it is inert, but running it by hand against Supabase would create a second, conflicting set of tables. Delete it once you are confident the migrations are the only path.

Content gaps — leadership biographies, a published phone number, gallery photography, case-study images — are tracked in [`TODO-CONTENT.md`](TODO-CONTENT.md). Testimonials and documents are seeded behind constraints that refuse to publish them until the real material exists; those are gates, not omissions.
