-- ============================================================================
-- 0002 — Identity: profiles, roles, media
-- ============================================================================
-- The FastAPI backend currently owns its own `users` table with a bcrypt hash
-- (backend/models.py :: User). On Supabase that responsibility moves to
-- auth.users, and `profiles` carries everything auth.users does not.
--
-- IMPORTANT: adopting this means /api/auth/register and /api/auth/login stop
-- issuing their own JWTs and start delegating to Supabase Auth. See
-- supabase/README.md — "Migrating the existing users table" — before running
-- this against a database that already has data.
-- ============================================================================

-- ── Profiles ────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  email        citext not null,
  -- Nullable on purpose. A user created by OAuth, magic link or an admin
  -- arrives with no name metadata, and there is no honest value to invent. NULL
  -- says "not known yet"; the constraints below still refuse a blank string,
  -- which is the value that would otherwise sneak in and mean nothing.
  -- The careers application form requires a real name at the point it matters.
  first_name   text,
  last_name    text,
  phone        text,
  is_active    boolean not null default true,
  last_login_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),

  constraint profiles_first_name_not_blank
    check (first_name is null or length(btrim(first_name)) > 0),
  constraint profiles_last_name_not_blank
    check (last_name is null or length(btrim(last_name)) > 0)
);

create unique index if not exists profiles_email_key on public.profiles (email);
select public.attach_updated_at('public.profiles');

comment on table public.profiles is
  'Careers-account profile. One row per auth.users row. Product access to LARE LMS / Drive is provisioned separately and is not modelled here.';

-- Creates the profile row automatically whenever Supabase Auth creates a user,
-- so the application never has to keep the two in sync itself.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, first_name, last_name, phone)
  values (
    new.id,
    new.email,
    -- nullif so an empty metadata string becomes NULL rather than tripping the
    -- not-blank constraint and aborting the entire signup.
    nullif(btrim(new.raw_user_meta_data ->> 'first_name'), ''),
    nullif(btrim(new.raw_user_meta_data ->> 'last_name'), ''),
    nullif(btrim(new.raw_user_meta_data ->> 'phone'), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Roles ───────────────────────────────────────────────────────────────────
-- Kept in a separate table rather than a column on profiles: a role must never
-- be self-editable, and separating it lets RLS grant profiles UPDATE to the
-- owner without also handing them the ability to make themselves an admin.
create table if not exists public.user_roles (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  role       public.app_role not null,
  granted_at timestamptz not null default now(),
  granted_by uuid references public.profiles (id) on delete set null,
  primary key (user_id, role)
);

comment on table public.user_roles is
  'Back-office roles. Deliberately not a column on profiles so it cannot be self-granted.';

-- SECURITY DEFINER so RLS policies can call it without recursing into
-- user_roles'' own policies.
create or replace function public.has_role(check_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = check_role
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- ── Media ───────────────────────────────────────────────────────────────────
-- Points at Supabase Storage objects. `alt` is not nullable because every
-- rendered image on this site needs it (DESIGN.md accessibility floor).
create table if not exists public.media_assets (
  id          uuid primary key default gen_random_uuid(),
  bucket      text not null default 'public',
  path        text not null,
  alt         text not null,
  width       integer,
  height      integer,
  byte_size   integer,
  mime_type   text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),

  constraint media_assets_alt_not_blank check (length(btrim(alt)) > 0)
);

create unique index if not exists media_assets_bucket_path_key
  on public.media_assets (bucket, path);
select public.attach_updated_at('public.media_assets');

comment on column public.media_assets.alt is
  'Required. Every image on the site must carry alt text.';
