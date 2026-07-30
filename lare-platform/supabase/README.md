# Database schema

The database behind the LARE Cloud Solutions platform: **56 tables, 2 views, 14 enums, 125 RLS policies.**

Runs on **Supabase or plain PostgreSQL 15+ (AWS RDS)** from the same migration set — see [Applying](#applying).

It covers three things the application currently keeps in three different places:

| Today | After |
|---|---|
| 11 SQLAlchemy tables in `backend/models.py` | `0006`–`0008` |
| ~54 content exports in `frontend/content/*.ts` | `0003`–`0005`, seeded by `0011` |
| Hardcoded lists (document allow-list, event capacity, status vocabularies) | enums and real columns |

---

## Applying

```bash
export DATABASE_URL='postgresql://...'

python tools/migrate.py --status     # what would run
python tools/migrate.py --dry-run    # apply and roll back
python tools/migrate.py              # apply
```

The runner keeps a `schema_migrations` ledger, runs each file in a single transaction, and stores a checksum so an edited migration is caught at deploy time rather than becoming silent drift between environments. Re-running is a no-op, so it is safe in a deploy pipeline. `psycopg2` is already a backend dependency, so it adds nothing to install.

`supabase db push` and a `psql` loop both work too, but neither records what has run.

**The same set applies to Supabase and to plain Postgres (AWS RDS).** Migration `0000` detects which it is on: on Supabase it does nothing, on plain Postgres it creates the `auth` schema and the `anon` / `authenticated` / `service_role` roles that everything after it depends on. See [`DEPLOY-AWS.md`](../DEPLOY-AWS.md).

On Supabase only, run this once from the SQL editor after enabling Storage:

```
supabase/storage.sql
```

It is kept out of `migrations/` on purpose — it needs the `storage` schema, which only exists on a real Supabase project, so including it would make the set impossible to test locally. On AWS the equivalent is three S3 buckets; see `DEPLOY-AWS.md` §3.

| File | Contents |
|---|---|
| `0000_bootstrap_auth.sql` | `auth` schema, roles, `auth.uid()` — **no-op on Supabase** |
| `0001_extensions_and_enums.sql` | `pgcrypto`, `citext`, `pg_trgm`; 14 enums; `set_updated_at()` |
| `0002_identity.sql` | `profiles`, `user_roles`, `media_assets`, `handle_new_user()` |
| `0003_cms_company.sql` | Site settings, stats, narrative, values, milestones, team, partners, portals |
| `0004_cms_catalogue.sql` | Services, products, programmes and their child tables |
| `0005_cms_knowledge.sql` | Posts, case studies, testimonials, events, documents, portfolio, gallery, press |
| `0006_careers.sql` | Job postings, applicant profiles, applications |
| `0007_engagement.sql` | Contact, newsletter, leads, downloads, registrations, partners, onboarding |
| `0008_platform.sql` | Assistant, audit log, search view and `search_site()` |
| `0009_rls_policies.sql` | RLS and grants on every table |
| `0010_seed_core.sql` | Company identity, stats, team, milestones, documents |
| `0011_seed_content.sql` | **Generated** — services, products, programmes, posts, events, jobs |

---

## Regenerating the content seed

`0011` is generated from the TypeScript content registry, which is still the editing surface. Do not hand-edit it.

```bash
node tools/export_content_to_sql.mjs
```

Requires Node ≥ 22.6 — it imports the `.ts` modules directly using native type stripping, so there is no build step.

Structured repeaters (offerings, features, FAQs, pricing tiers) are real tables, so an editor can reorder and edit them individually. Ordered lists of plain strings (approach steps, delivery items, compliance items) stay as `text[]` — a join table for a bare string earns nothing but a join.

---

## Testing

```powershell
powershell -File supabase/tests/run.ps1
```

Spins up a throwaway Postgres 17 container and applies all 12 migrations **through `tools/migrate.py`** — the same runner used against RDS, with nothing test-only injected. A pass therefore means the set applies to a plain Postgres, which is what AWS RDS gives you. It then re-runs the migrations to prove that is a no-op, and runs `01_verify.sql`.

The verification asserts, among other things:

- every public table has RLS **enabled and forced**, and carries at least one policy
- `site_settings` and `company_narrative` reject a second row
- a testimonial cannot reach `published` without recorded consent
- inserting into `auth.users` produces a `profiles` row
- a second general job application is rejected
- seat counts track registrations, and duplicate registrations are refused
- **as the actual `anon` role**: published services are readable; contact submissions, profiles and job applications are not; form submission works; content writes and deletes are refused

That last group runs inside an explicit transaction. `SET LOCAL ROLE` outside a transaction block is a no-op that only warns — get this wrong and every check runs as superuser, which bypasses RLS, and the whole section passes while testing nothing.

---

## Design notes

**Roles live in `user_roles`, not on `profiles`.** RLS grants a user UPDATE on their own profile row. If the role were a column there, that grant would also let them make themselves an admin. `has_role()` and `is_staff()` are `security definer` so that reading a role does not re-enter the policy that is checking it.

**Grants are explicit.** `0009` revokes everything from `anon` and `authenticated` and grants back per table. Supabase's default privileges usually hand new public tables to both roles automatically, but that is project configuration rather than something these migrations control — and it grants considerably more than intended. RLS filters rows; it does not grant access, and a policy on a table the role cannot touch is inert.

**Views are `security_invoker`.** A view otherwise runs with its owner's privileges and reads straight through the underlying tables' RLS. `search_index` already filters to published rows, so nothing leaks today — but that is one careless edit from being untrue.

**`search_site()` falls back from AND to OR.** `websearch_to_tsquery` ANDs every term, so *"data analytics training"* matched nothing: no single page contains all three lexemes, and the visitor got an empty page for a query the site plainly answers. The strict query runs first; the OR fallback fires only when it returns nothing, so precision is unaffected when precision is available.

**Two partial unique indexes on `job_applications`.** `NULL` never equals `NULL`, so a composite unique constraint cannot stop someone submitting the same general application repeatedly. One partial index covers `job_id is not null`, another covers `job_id is null`.

**`current_position`, not `current_role`.** The latter is a reserved SQL keyword; it parses as a function and would need quoting in every query that touched it, forever.

**Names on `profiles` are nullable.** A user created by OAuth, magic link or an admin arrives with no name metadata. The check constraints still refuse a blank string — that is the value that would otherwise sneak in and mean nothing. The careers application form requires a real name at the point it actually matters.

**Personal-data tables carry retention comments.** The privacy policy commits to windows; `comment on table` puts them where the operator will actually see them.

**`audit_log` has no UPDATE or DELETE policy or grant, for any role including admin.** An audit trail that can be edited is not an audit trail.

---

## The backend

`backend/models.py` maps onto this schema; it no longer defines its own. `Base.metadata.create_all` is not called anywhere — these migrations are the only thing that creates tables. See `DEPLOY-AWS.md` — *Backend wiring* — for what that changed.

## Authentication

**Your authentication flow does not change.** This was flagged as an open decision; deploying on AWS RDS settles it.

There is no Supabase Auth on RDS to delegate to, so `/api/auth/register` and `/api/auth/login` keep issuing their own JWTs with `JWT_SECRET`, exactly as `backend/auth.py` does today. The original brief said not to change the authentication flow, and nothing here does.

What `0000` provides is the *shape*: an `auth.users` table owned by your backend rather than by GoTrue, holding the same columns Supabase would. `profiles` keys off it and `handle_new_user()` populates the profile row on insert. The practical effect is that the account table is called `auth.users` instead of `public.users`.

The payoff is that moving to Supabase Auth later — if you ever want managed password reset, email confirmation, or OAuth — becomes a data migration rather than a schema change. GoTrue also uses bcrypt, so the existing hashes import directly into `auth.users.encrypted_password` and nobody has to reset a password.

`auth.uid()` on RDS reads a session variable the backend can set per request, so the RLS policies work there too if you want them enforced against API traffic. That is optional and off by default — see `DEPLOY-AWS.md` §4.

---

## Still needed

Content gaps carried over from `TODO-CONTENT.md`, all seeded as placeholders rather than invented facts:

- leadership biographies (`team_members.bio` is null)
- a published phone number (`site_settings.phone` is null)
- gallery photography — `gallery_items` doubles as the shot brief
- case-study images and client attribution
- testimonials are seeded as `draft` with `consent_given = false`; the check constraint will refuse to publish one until someone has actually signed off
- documents are seeded with `is_published = false` and no file; `documents_published_needs_file` refuses to publish one without a storage path
