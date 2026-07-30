-- ============================================================================
-- 0000 — Bootstrap: auth schema and roles for non-Supabase Postgres
-- ============================================================================
-- On Supabase, all of this already exists and is managed by the platform.
-- On AWS RDS (or any plain Postgres) none of it does, and migrations 0002+
-- cannot apply without it — profiles has a foreign key to auth.users, and every
-- policy in 0009 grants to anon / authenticated.
--
-- This file creates the minimum that the rest of the schema depends on, and is
-- a NO-OP on a real Supabase project: the guard below detects the platform and
-- skips, so the same migration set applies to both without divergence.
--
-- What it deliberately does NOT do: replace Supabase's auth.uid(), touch a
-- pre-existing auth.users, or grant anything on a schema it does not own.
-- ============================================================================

do $$
declare
  is_supabase boolean;
begin
  -- Supabase is identified by auth.uid() already existing. The schema alone is
  -- not enough of a signal — a half-built local database could have that.
  select exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'auth' and p.proname = 'uid'
  ) into is_supabase;

  if is_supabase then
    raise notice 'Supabase platform detected — bootstrap skipped.';
    return;
  end if;

  raise notice 'Plain Postgres detected — creating auth schema and roles.';

  -- ── Roles ─────────────────────────────────────────────────────────────────
  -- NOLOGIN: these are permission sets the application role switches into, not
  -- accounts anyone connects as directly.
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin noinherit;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin noinherit;
  end if;
  -- BYPASSRLS mirrors Supabase's service_role: the trusted server-side identity
  -- the FastAPI backend connects as, which enforces access in Python.
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin noinherit bypassrls;
  end if;

  execute 'create schema if not exists auth';
  execute 'grant usage on schema auth to anon, authenticated, service_role';

  -- ── auth.users ────────────────────────────────────────────────────────────
  -- The account table. On Supabase this is GoTrue's; here it belongs to the
  -- FastAPI backend, which keeps issuing its own JWTs exactly as it does today.
  -- Same shape either way, so moving to Supabase later is a data migration
  -- rather than a schema change.
  execute $ddl$
    create table if not exists auth.users (
      id                 uuid primary key default gen_random_uuid(),
      email              text not null,
      encrypted_password text,
      raw_user_meta_data jsonb not null default '{}'::jsonb,
      email_confirmed_at timestamptz,
      last_sign_in_at    timestamptz,
      created_at         timestamptz not null default now(),
      updated_at         timestamptz not null default now()
    )
  $ddl$;

  execute 'create unique index if not exists users_email_key on auth.users (lower(email))';

  -- ── auth.uid() ────────────────────────────────────────────────────────────
  -- Supabase derives this from the request JWT. Here it reads a session GUC the
  -- backend sets per request:
  --
  --     SET LOCAL request.jwt.claim.sub = '<user uuid>';
  --
  -- `true` as the second argument to current_setting means "return NULL if
  -- unset" rather than raising — an unauthenticated request must read as
  -- anonymous, not as an error.
  execute $fn$
    create or replace function auth.uid() returns uuid
    language sql stable
    as $body$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
    $body$
  $fn$;

  execute $fn$
    create or replace function auth.role() returns text
    language sql stable
    as $body$
      select coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), 'anon');
    $body$
  $fn$;

  execute $fn$
    create or replace function auth.email() returns text
    language sql stable
    as $body$
      select nullif(current_setting('request.jwt.claim.email', true), '');
    $body$
  $fn$;

  execute 'grant execute on function auth.uid(), auth.role(), auth.email() to anon, authenticated, service_role';
  execute 'grant select on auth.users to service_role';

  -- Inside the guard, deliberately. On Supabase the auth schema is owned by
  -- supabase_auth_admin, so commenting on it fails with "must be owner of
  -- schema auth" — and an unconditional COMMENT here would break the very
  -- platform this migration is supposed to leave alone.
  execute $c$
    comment on schema auth is
      'Created by migration 0000 and owned by the application. On Supabase this schema is managed by the platform instead.'
  $c$;
end $$;
