# Deploying on Google Cloud

This guide moves the whole platform to Google Cloud in **Mumbai (`asia-south1`)**: the website, the API, the database and résumé storage. DNS stays at Hostinger. It replaces the AWS plan in [DEPLOY-AWS.md](DEPLOY-AWS.md) and moves the database off Supabase.

| Piece | Google Cloud service | Notes |
|---|---|---|
| Website (Next.js) | **Cloud Run** service `lare-web` | Container built from `frontend/Dockerfile` |
| API (FastAPI) | **Cloud Run** service `lare-api` | Container built from `backend/Dockerfile` |
| Database | **Cloud SQL for PostgreSQL 17**, `db-f1-micro` | Built from `supabase/migrations` with `tools/migrate.py` |
| Résumé files | **Cloud Storage** bucket, mounted into `lare-api` | Private; never public |
| Secrets | **Secret Manager** | Database URL, JWT secret, admin key, SMTP password |
| Domain, HTTPS, CDN, `web.`/`www.` redirects | **Firebase Hosting** | Free SSL. Forwards every request to `lare-web` |

**Why Firebase Hosting is in front.** Cloud Run's own custom-domain feature is not available in `asia-south1`. A Google load balancer costs about US$18 a month on its own. Firebase Hosting can forward requests to a Mumbai Cloud Run service, issues the certificate, and can 301-redirect `web.` and `www.` to the main domain. It also caches pages at the edge.

**How a request flows.** Visitor → Firebase Hosting → `lare-web` → (for `/api/*` only) `lare-api` → Cloud SQL. The browser only ever talks to `lareitcloudsolutions.com`, so there are no CORS calls in normal use.

**Rough monthly cost at today's traffic:** about US$12–20 (₹1,000–1,800).

| Item | Approx. per month |
|---|---|
| Cloud SQL `db-f1-micro`, 10 GB SSD, daily backups | US$10–14 |
| Cloud Run, two services, scale to zero | US$0–3 (mostly inside the free tier) |
| Cloud Storage, Artifact Registry, Secret Manager, Cloud Build | under US$1 |
| Firebase Hosting | Free at this traffic |

Check current prices in the [Google Cloud pricing calculator](https://cloud.google.com/products/calculator) before you commit.

> **Before you start**
> - The database password that was committed to GitHub must be rotated first (LAUNCH.md, section 0, item 1). You need the new Supabase connection string in Step 6.
> - Do **not** change DNS until Step 11. Until then the current site keeps running.
> - Run every command in **Google Cloud Shell** (the `>_` button in the Cloud Console). It already has `gcloud`, `git`, `python3`, `psql`, `docker` and `npm`, so nothing has to be installed on your Windows machine.

---

## Step 0. What you need

- A Google account with a **billing account** (card) set up in the Cloud Console.
- Access to **Hostinger → DNS / Nameservers** for `lareitcloudsolutions.com`.
- The mailbox that sends notification emails, and its **Gmail app password**, if emails should be sent.
- The `group-website` branch pushed to GitHub, so Cloud Shell can clone it. Or upload the `lare-platform` folder to Cloud Shell with the **Upload** menu.

---

## Step 1. Project and settings

In Cloud Shell:

```bash
# Choose a globally unique project ID (lowercase, digits, hyphens).
export PROJECT_ID=lare-group-prod
export REGION=asia-south1
export DB_INSTANCE=lare-db
export BUCKET=${PROJECT_ID}-resumes

gcloud projects create "$PROJECT_ID" --name="LARE group website"
gcloud config set project "$PROJECT_ID"
gcloud config set run/region "$REGION"

# Link billing (find the ID with: gcloud billing accounts list)
gcloud billing projects link "$PROJECT_ID" --billing-account=XXXXXX-XXXXXX-XXXXXX
```

These `export` lines are lost when Cloud Shell restarts. Save them to a file and reload it in each new session:

```bash
cat > ~/lare-env.sh <<EOF
export PROJECT_ID=$PROJECT_ID REGION=$REGION DB_INSTANCE=$DB_INSTANCE BUCKET=$BUCKET
export API_SA=lare-api-sa@$PROJECT_ID.iam.gserviceaccount.com
export WEB_SA=lare-web-sa@$PROJECT_ID.iam.gserviceaccount.com
EOF
source ~/lare-env.sh
# Next session:  source ~/lare-env.sh && gcloud config set project $PROJECT_ID
```

**Set a budget alert** (Console → Billing → Budgets & alerts): for example ₹2,000 a month, with alerts at 50%, 90% and 100%.

Enable the services:

```bash
gcloud services enable run.googleapis.com sqladmin.googleapis.com \
  artifactregistry.googleapis.com cloudbuild.googleapis.com \
  secretmanager.googleapis.com storage.googleapis.com \
  firebase.googleapis.com firebasehosting.googleapis.com
```

---

## Step 2. Get the code into Cloud Shell

```bash
git clone --branch group-website https://github.com/<your-account>/<your-repo>.git lare
cd lare/lare-platform
```

Every later step assumes you are in `lare-platform/`.

---

## Step 3. Service accounts (one per service, least privilege)

```bash
gcloud iam service-accounts create lare-api-sa --display-name="LARE API (Cloud Run)"
gcloud iam service-accounts create lare-web-sa --display-name="LARE website (Cloud Run)"

# The API connects to Cloud SQL.
gcloud projects add-iam-policy-binding "$PROJECT_ID" \
  --member="serviceAccount:$API_SA" --role=roles/cloudsql.client
```

The website service needs no roles: it only serves pages and forwards `/api/*` to the API.

---

## Step 4. Cloud SQL (the database)

```bash
# Strong, URL-safe passwords (hex has no characters that break a URL).
DB_ROOT_PASS=$(openssl rand -hex 24)
DB_PASS=$(openssl rand -hex 24)
echo "Save both in your password manager now:"; echo "postgres: $DB_ROOT_PASS"; echo "lare:     $DB_PASS"

gcloud sql instances create "$DB_INSTANCE" \
  --database-version=POSTGRES_17 \
  --edition=ENTERPRISE \
  --tier=db-f1-micro \
  --region="$REGION" \
  --storage-type=SSD --storage-size=10 --storage-auto-increase \
  --backup-start-time=20:30 \
  --retained-backups-count=7 \
  --root-password="$DB_ROOT_PASS"
# Takes 5–10 minutes. 20:30 UTC = 02:00 IST.

gcloud sql databases create lare --instance="$DB_INSTANCE"
gcloud sql users create lare --instance="$DB_INSTANCE" --password="$DB_PASS"
```

- `--edition=ENTERPRISE` is required: the default edition does not offer the small shared-core tiers.
- PostgreSQL **17** matches the `pg_dump` used in Step 6. A version-17 dump does not load into 16.
- `db-f1-micro` allows about **25 connections**. The API is limited to one instance in Step 9 for this reason. Moving up to `db-g1-small` raises the limit.
- The instance has a public IP but **no authorised networks**, so nothing can connect except through the Cloud SQL connector (Cloud Run) or the Cloud SQL Auth Proxy (you, below).

---

## Step 5. Build the database schema

### 5a. Connect through the Cloud SQL Auth Proxy

Get the latest Linux download link from the [Cloud SQL Auth Proxy releases page](https://github.com/GoogleCloudPlatform/cloud-sql-proxy/releases), then:

```bash
curl -o ~/cloud-sql-proxy "<linux.amd64 download URL from the releases page>"
chmod +x ~/cloud-sql-proxy
~/cloud-sql-proxy "${PROJECT_ID}:${REGION}:${DB_INSTANCE}" --port 5433 &
```

Leave it running in this Cloud Shell tab.

```bash
export DST="postgresql://lare:${DB_PASS}@127.0.0.1:5433/lare"
psql "$DST" -c "select version();"
```

### 5b. Create the three Supabase-style roles first

Migration `0000` creates `anon`, `authenticated` and `service_role` when they are missing. It gives `service_role` the BYPASSRLS attribute, which Cloud SQL does not let you grant. The app never uses that role, so create all three yourself without it. The migration then sees they exist and skips them.

```bash
psql "$DST" -v ON_ERROR_STOP=1 <<'SQL'
create role anon nologin noinherit;
create role authenticated nologin noinherit;
create role service_role nologin noinherit;
SQL
```

### 5c. Run the migrations

```bash
pip install --user psycopg2-binary
python3 tools/migrate.py --database-url "$DST" --status
python3 tools/migrate.py --database-url "$DST" --dry-run
python3 tools/migrate.py --database-url "$DST"
python3 tools/migrate.py --database-url "$DST" --status   # all 0000–0011 applied
```

If `--dry-run` reports an error, **stop and send me the output**. Don't try to work around it in the database.

The `lare` user owns every table it created. The API connects as `lare` too, and enforces access in its own code. Row-level security is enabled but **not forced** (migration `0009`), so the owner is not blocked by it; it still applies to the `anon` and `authenticated` roles. Cloud SQL cannot give any role BYPASSRLS, so a forced policy would lock the API out of every table.

---

## Step 6. Move existing data from Supabase

**Skip this step if the live Supabase database holds nothing worth keeping** (no real enquiries, accounts or applications). The fresh database already has all the site content from the seed migrations.

Supabase is only **read** here. Nothing is written to it.

Data submitted to the old site after this export is not copied, so do this step close to the DNS change in Step 11.

### 6a. Check the live database has the same schema

```bash
export SRC="<new Supabase connection string, from Supabase → Project settings → Database>"
alias pg17='docker run --rm -i --network host -v "$PWD":/w -w /w postgres:17'

pg17 psql "$SRC" -Atc "select version from public.schema_migrations order by version;"
```

You should see `0000` to `0011`. If any are missing, **stop**: the live tables differ from the new ones, and the copy below would fail part-way. Send me the output, and the output of `tools/diagnose_jobs.sql`.

### 6b. Export (read-only)

```bash
mkdir -p ~/lare-export && cd ~/lare-export

# Accounts: only the columns the new auth.users table has.
pg17 psql "$SRC" -v ON_ERROR_STOP=1 -c "\copy (select id, email, encrypted_password, raw_user_meta_data, email_confirmed_at, last_sign_in_at, created_at, updated_at from auth.users) to 'auth_users.csv' csv header"

# Everything in the public schema (content, enquiries, applications), data only.
pg17 pg_dump "$SRC" --data-only --no-owner --no-privileges --schema=public \
  --exclude-table-data=public.schema_migrations -f public_data.sql

wc -l auth_users.csv; ls -lh public_data.sql
```

These files contain personal data. Keep them only in Cloud Shell, and delete them in 6d.

### 6c. Load into Cloud SQL

```bash
# 1. Empty the seeded copies so live rows replace them (fresh database only!).
pg17 psql "$DST" -Atc "select 'truncate table ' || string_agg(format('%I.%I', schemaname, tablename), ', ') || ' cascade;' from pg_tables where schemaname = 'public' and tablename <> 'schema_migrations'" > truncate.sql
pg17 psql "$DST" -v ON_ERROR_STOP=1 -f truncate.sql

# 2. Accounts. The new-user trigger is paused, so it does not create empty
#    profiles that would clash with the real ones loaded next.
pg17 psql "$DST" -v ON_ERROR_STOP=1 <<'SQL'
alter table auth.users disable trigger on_auth_user_created;
\copy auth.users (id, email, encrypted_password, raw_user_meta_data, email_confirmed_at, last_sign_in_at, created_at, updated_at) from 'auth_users.csv' csv header
alter table auth.users enable trigger on_auth_user_created;
SQL

# 3. Everything else, in one transaction: all or nothing.
pg17 psql "$DST" -v ON_ERROR_STOP=1 --single-transaction -f public_data.sql
```

If step 3 fails, nothing from it is kept. Send me the error.

Then compare row counts between the two databases for the tables that matter:

```bash
for t in auth.users public.profiles public.contact_submissions public.leads public.job_applications public.newsletter_subscriptions; do
  printf '%-34s live=%s new=%s\n' "$t" \
    "$(pg17 psql "$SRC" -Atc "select count(*) from $t")" \
    "$(pg17 psql "$DST" -Atc "select count(*) from $t")"
done
```

### 6d. Résumé files and clean-up

Résumé files were stored on whichever machine ran the API, in `backend/uploads/resumes/`. If any applications have résumés, upload that folder after Step 7:

```bash
gcloud storage cp -r <path-to>/uploads/resumes "gs://${BUCKET}/"
```

Then delete the export:

```bash
cd ~ && rm -rf ~/lare-export
```

---

## Step 7. Résumé storage bucket

```bash
gcloud storage buckets create "gs://${BUCKET}" --location="$REGION" \
  --uniform-bucket-level-access --public-access-prevention

gcloud storage buckets add-iam-policy-binding "gs://${BUCKET}" \
  --member="serviceAccount:$API_SA" --role=roles/storage.objectAdmin
```

The bucket is private. Résumés are reached only through the API, never by URL.

---

## Step 8. Secrets

```bash
JWT_SECRET=$(python3 -c "import secrets; print(secrets.token_urlsafe(48))")
ADMIN_API_KEY=$(python3 -c "import secrets; print(secrets.token_urlsafe(48))")
echo "Save the admin key in your password manager: $ADMIN_API_KEY"

# Unix-socket URL: Cloud Run reaches Cloud SQL through /cloudsql, no IP involved.
DATABASE_URL="postgresql+psycopg2://lare:${DB_PASS}@/lare?host=/cloudsql/${PROJECT_ID}:${REGION}:${DB_INSTANCE}"

printf %s "$DATABASE_URL"  | gcloud secrets create lare-database-url --data-file=-
printf %s "$JWT_SECRET"    | gcloud secrets create lare-jwt-secret   --data-file=-
printf %s "$ADMIN_API_KEY" | gcloud secrets create lare-admin-key    --data-file=-
read -rsp "Gmail app password: " SMTP_PASS; echo
printf %s "$SMTP_PASS"     | gcloud secrets create lare-smtp-password --data-file=-

for s in lare-database-url lare-jwt-secret lare-admin-key lare-smtp-password; do
  gcloud secrets add-iam-policy-binding "$s" \
    --member="serviceAccount:$API_SA" --role=roles/secretmanager.secretAccessor
done
```

A new `JWT_SECRET` signs out anyone signed in on the old site. They simply sign in again.

---

## Step 9. Deploy the API (`lare-api`)

Set the mailbox addresses first. Type them in Cloud Shell; they are not stored in the repository.

```bash
read -rp "Mailbox that SENDS notifications (SMTP login): " SMTP_USER
read -rp "Mailbox that RECEIVES enquiry notifications: " NOTIFY_TO
```

```bash
gcloud run deploy lare-api \
  --source backend \
  --service-account="$API_SA" \
  --allow-unauthenticated \
  --execution-environment=gen2 \
  --add-cloudsql-instances="${PROJECT_ID}:${REGION}:${DB_INSTANCE}" \
  --add-volume=name=uploads,type=cloud-storage,bucket="$BUCKET" \
  --add-volume-mount=volume=uploads,mount-path=/mnt/uploads \
  --cpu=1 --memory=512Mi \
  --min-instances=0 --max-instances=1 --concurrency=40 \
  --set-env-vars="APP_ENV=production,DEBUG=false,UPLOAD_DIR=/mnt/uploads,SITE_URL=https://lareitcloudsolutions.com,CORS_ORIGINS=https://lareitcloudsolutions.com,SMTP_HOST=smtp.gmail.com,SMTP_PORT=465,SMTP_USER=${SMTP_USER},FROM_EMAIL=${SMTP_USER},NOTIFICATION_EMAIL=${NOTIFY_TO},TRUSTED_PROXY_HOPS=3" \
  --set-secrets="DATABASE_URL=lare-database-url:latest,JWT_SECRET=lare-jwt-secret:latest,ADMIN_API_KEY=lare-admin-key:latest,SMTP_PASSWORD=lare-smtp-password:latest"
```

The first run asks to create an Artifact Registry repository for source builds. Answer **Y**.

- `--max-instances=1` keeps the API within the database's connection limit, and keeps the form rate-limit counts in one place.
- `APP_ENV=production` is required. Without it, the backend refuses to start against a non-local database.
- `--allow-unauthenticated` is needed because the website server calls the API over its public URL. The admin routes are still protected by `ADMIN_API_KEY`, and accounts by JWT.

Check it:

```bash
export API_URL=$(gcloud run services describe lare-api --format='value(status.url)')
echo "export API_URL=$API_URL" >> ~/lare-env.sh
curl -s "$API_URL/api/health"
# Expect: "status":"ok", and auth_configured / admin_configured / email_configured all true
gcloud run services logs read lare-api --limit=30   # look for "Configuration OK."
```

---

## Step 10. Deploy the website (`lare-web`)

The API address is fixed into the website when it is **built** (the `/api/*` forwarding rule), so build after Step 9.

```bash
gcloud artifacts repositories create lare --repository-format=docker --location="$REGION"

cd frontend
gcloud builds submit --config cloudbuild.yaml --substitutions=_BACKEND_URL="$API_URL"
cd ..

gcloud run deploy lare-web \
  --image="${REGION}-docker.pkg.dev/${PROJECT_ID}/lare/lare-web:latest" \
  --service-account="$WEB_SA" \
  --allow-unauthenticated \
  --cpu=1 --memory=1Gi \
  --min-instances=0 --max-instances=3

WEB_URL=$(gcloud run services describe lare-web --format='value(status.url)')
echo "$WEB_URL"
```

Smoke test on the `run.app` address:

```bash
for p in / /technologies /cloud-solutions /about/leadership /portals /robots.txt /sitemap.xml /api/health; do
  printf '%-22s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$WEB_URL$p")"
done
curl -sI "$WEB_URL/services/consulting" | grep -iE '^(HTTP|location)'   # 301 → /technologies
```

All should return `200`. `/api/health` returning 200 proves the website can reach the API. Open `$WEB_URL` in a browser and click through the main pages.

The build uses `NEXT_PUBLIC_SITE_ENV=production`, so the pages are indexable. Their canonical URLs all point at `https://lareitcloudsolutions.com`, so the temporary `run.app` address will not compete with the real one.

---

## Step 11. Firebase Hosting and the domain

### 11a. Connect Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → choose your existing Google Cloud project. Skip Google Analytics.
2. In Cloud Shell, from `lare-platform/`:

```bash
npm install -g firebase-tools
firebase login --no-localhost
firebase use --add "$PROJECT_ID"        # alias: default
firebase deploy --only hosting --project "$PROJECT_ID"
```

3. Open `https://<PROJECT_ID>.web.app`. It should show the site, served by `lare-web`.

`firebase.json` sends every path to `lare-web`. Leave `firebase-public/` without an `index.html`: a static file there would hide the real homepage.

### 11b. Main domain (this is the cut-over)

1. Firebase console → **Hosting → Add custom domain** → `lareitcloudsolutions.com`.
2. Firebase shows a **TXT** record (ownership) and then **A** record(s). In **Hostinger → Domains → DNS / Nameservers → DNS records**:
   - add the TXT record exactly as shown;
   - delete the existing **A** and **AAAA** records for `@` (they point at the old site), then add Firebase's A record(s).
   - **Do not touch MX, SPF/DKIM TXT or other mail records.** The company mailbox depends on them.
   - Leave the `lms.`, `drive.` and `admin.` records alone.
3. Wait for Firebase to show **Connected**. DNS can take minutes to hours, and the certificate up to 24 hours. Until the certificate is issued, browsers may warn on `https://`.

### 11c. `web.` and `www.` → single 301 to the main domain

For **each** of `web.lareitcloudsolutions.com` and `www.lareitcloudsolutions.com`:

1. Firebase → Hosting → **Add custom domain** → enter the subdomain → tick **Redirect it to an existing website** → choose `lareitcloudsolutions.com`.
2. At Hostinger, replace that subdomain's existing record (A or CNAME) with what Firebase shows.

Firebase answers these with a 301 to the same path on the main domain.

### 11d. Check the cut-over

Run the checks in **LAUNCH.md, section 0, item 4**: HTTPS, the single 301 from `web.` and `www.`, login, a test form submission, no CORS errors, robots.txt and the sitemap. Then work through **LAUNCH.md section 5** (smoke tests).

---

## Step 12. After launch

1. **Search Console:** add a *Domain* property for `lareitcloudsolutions.com` (DNS TXT record at Hostinger), submit `https://lareitcloudsolutions.com/sitemap.xml`, and inspect the five main pages.
2. **Uptime check** (free): Cloud Console → Monitoring → Uptime checks → HTTPS, host `lareitcloudsolutions.com`, path `/api/health`, with an email alert.
3. **Supabase:** keep it untouched for 2–4 weeks as a fallback, then pause or delete the project. Its password should already be rotated.
4. **Legal review:** tell counsel that website data is now stored in **India (Mumbai)**. This changes LEGAL-REVIEW.md point F1.

---

## Releasing a new version

**API:**

```bash
gcloud run deploy lare-api --source backend
```

Flags you don't repeat (env vars, secrets, volume, Cloud SQL) are kept from the last deploy.

**Website:** build, deploy, then refresh Firebase so its CDN drops cached pages from the old version.

```bash
cd frontend && gcloud builds submit --config cloudbuild.yaml --substitutions=_BACKEND_URL="$API_URL" && cd ..
gcloud run deploy lare-web --image="${REGION}-docker.pkg.dev/${PROJECT_ID}/lare/lare-web:latest"
firebase deploy --only hosting --project "$PROJECT_ID"
```

**Database changes:** add a new numbered file to `supabase/migrations/`, then run `tools/migrate.py` through the proxy (Step 5a). Never edit a migration that has already run.

**Rollback** (each deploy creates a revision; switching back is instant):

```bash
gcloud run revisions list --service=lare-web
gcloud run services update-traffic lare-web --to-revisions=<previous-revision>=100
firebase deploy --only hosting --project "$PROJECT_ID"
```

Use the same commands with `lare-api` for the API. To undo the DNS change, restore the old Hostinger A records.

**Database restore:** Cloud SQL → `lare-db` → Backups → Restore. This overwrites the instance, so restore to a new instance first if you only need to look at old data.

---

## Known limits and things to verify

- **Form rate limiting and `TRUSTED_PROXY_HOPS`.** The API limits form submissions per visitor IP, read from the `X-Forwarded-For` header (`backend/security.py`). Behind Firebase → `lare-web` → `lare-api`, the visitor's IP should be third from the end, hence `TRUSTED_PROXY_HOPS=3`. This is reasoned from how each layer handles the header and has **not been measured**.
  - If the value is too low, every visitor shares one counter, and real people could be refused after a few submissions.
  - If it is too high, the limit falls back to the first entry. That is still each visitor's own IP, but a bot could fake it.
  - After launch, a temporary log line that prints the header's shape (no personal data) can confirm the value. It is a one-line change.
- **Cold starts.** Both services scale to zero, so the first visitor after a quiet period waits a few seconds. Firebase's cache hides this for most page views. To remove it, set `--min-instances=1` on `lare-web`; this costs roughly US$10–15 more a month.
- **Firebase limits.** Requests time out after 60 seconds. Cookies other than `__session` are removed. The site uses no cookies (sign-in uses a token in the browser), so neither matters today.
- **One API instance.** It is enough for current traffic. If the API ever needs more instances, move the database to `db-g1-small` first because of the connection limit.
- **Not tested here.** The Dockerfiles and `cloudbuild.yaml` were written for this guide, but Docker was not running on the development machine, so neither image has been built locally. The first Cloud Build run is the first real build. If it fails, send the build log.
