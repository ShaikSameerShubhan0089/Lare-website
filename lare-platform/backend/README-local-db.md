# Local test database

Local development must never use the live database. With `APP_ENV=development`
(the default) the backend refuses to start unless `DATABASE_URL` points at a
local database. This page sets one up from the same migrations as production,
with **seed data only** — no real enquiries, applicants or users.

The models use Postgres types (`text[]`, `jsonb`, `uuid`), so SQLite is not
enough: use local Postgres.

## Option A — Docker Desktop (recommended)

1. Start **Docker Desktop** and wait until it says *Engine running*.
2. In a terminal, from `lare-platform/`:

   ```powershell
   docker run -d --name lare-test-db -p 5432:5432 `
     -e POSTGRES_PASSWORD=choose-a-local-password -e POSTGRES_DB=lare_test `
     postgres:15
   ```

3. Apply the schema and seed data (same files as production):

   ```powershell
   backend\venv\Scripts\python tools\migrate.py --database-url "postgresql://postgres:choose-a-local-password@localhost:5432/lare_test"
   ```

4. In `backend/.env` set:

   ```
   APP_ENV=development
   DATABASE_URL=postgresql://postgres:choose-a-local-password@localhost:5432/lare_test
   SMTP_USER=
   SMTP_PASSWORD=
   ```

   Leaving the SMTP values empty makes every email print to the log instead of
   being sent — no real inbox receives test mail. To test delivery, use a
   throwaway test inbox, never a customer address.

5. `uvicorn main:app --reload` as usual.

Stop / start later: `docker stop lare-test-db` / `docker start lare-test-db`.
Reset to a clean database: `docker rm -f lare-test-db` and repeat steps 2–3.

## Option B — no Docker

Install PostgreSQL 15 for Windows from postgresql.org (accept the defaults,
note the password you set), create a database called `lare_test` in pgAdmin,
then follow steps 3–5 above with `localhost:5432`.

## Rules

- Never copy rows from the live database into a local one.
- `init_db.py` seeds sample job postings — run it only against a local or test
  database.
- The live database is changed only through reviewed migrations
  (`tools/migrate.py`), run from the release process, never from a laptop.
