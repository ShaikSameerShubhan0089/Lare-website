-- ============================================================================
-- 0003 — CMS: company identity, people, credibility
-- ============================================================================
-- Replaces frontend/content/site.ts and frontend/content/company.ts.
--
-- Convention used throughout the CMS migrations:
--   · `sort_order` on anything the site renders as an ordered list
--   · `status` + `published_at` on anything with a publication workflow
--   · text[] for ordered lists of plain strings (no join table earns its keep)
-- ============================================================================

-- ── Site settings (singleton) ───────────────────────────────────────────────
create table if not exists public.site_settings (
  id             boolean primary key default true,
  name           text not null,
  short_name     text not null,
  tagline        text not null,
  promise        text[] not null default '{}',
  description    text not null,
  url            text not null,
  email          citext not null,
  phone          text,
  address_line1  text,
  address_line2  text,
  country_code   text not null default 'IN',
  founded_year   integer,
  social         jsonb not null default '{}'::jsonb,
  updated_at     timestamptz not null default now(),

  -- Enforces the singleton: only one row can ever satisfy id = true.
  constraint site_settings_singleton check (id)
);

select public.attach_updated_at('public.site_settings');

comment on table public.site_settings is
  'Single-row company record. The check constraint on id enforces exactly one row.';
comment on column public.site_settings.promise is
  'The three-line narrative spine: "We prepare students." etc.';

-- ── Headline statistics ─────────────────────────────────────────────────────
create table if not exists public.site_stats (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  value      numeric not null,
  prefix     text,
  suffix     text,
  note       text,
  sort_order integer not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists site_stats_order_idx on public.site_stats (sort_order);
select public.attach_updated_at('public.site_stats');

comment on column public.site_stats.value is
  'numeric, not integer — completion rates and similar may be fractional.';

-- ── Story, vision, mission (long-form singleton copy) ───────────────────────
create table if not exists public.company_narrative (
  id                boolean primary key default true,
  story_standfirst  text not null,
  story_body        text[] not null default '{}',
  vision            text not null,
  mission           text not null,
  updated_at        timestamptz not null default now(),
  constraint company_narrative_singleton check (id)
);

select public.attach_updated_at('public.company_narrative');

-- ── Values ──────────────────────────────────────────────────────────────────
create table if not exists public.company_values (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  body       text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists company_values_order_idx on public.company_values (sort_order);
select public.attach_updated_at('public.company_values');

-- ── Milestones ──────────────────────────────────────────────────────────────
create table if not exists public.milestones (
  id           uuid primary key default gen_random_uuid(),
  year         text not null,
  occurred_on  date,
  title        text not null,
  body         text not null,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists milestones_order_idx on public.milestones (sort_order);
select public.attach_updated_at('public.milestones');

comment on column public.milestones.year is
  'Display string. occurred_on is the sortable date where a precise one is known.';

-- ── Team ────────────────────────────────────────────────────────────────────
create table if not exists public.team_members (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null,
  name        text not null,
  role        text not null,
  sub         text,
  initials    text not null,
  bio         text,
  expertise   text[] not null default '{}',
  committee   public.committee not null,
  photo_id    uuid references public.media_assets (id) on delete set null,
  linkedin_url text,
  sort_order  integer not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),

  constraint team_members_initials_len check (length(initials) between 1 and 4)
);

create unique index if not exists team_members_slug_key on public.team_members (slug);
create index if not exists team_members_committee_idx on public.team_members (committee, sort_order);
select public.attach_updated_at('public.team_members');

comment on column public.team_members.initials is
  'Monogram fallback rendered when photo_id is null or the image fails to load.';

-- ── Partner categories ──────────────────────────────────────────────────────
create table if not exists public.partner_categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  body       text not null,
  examples   text[] not null default '{}',
  count_label text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists partner_categories_order_idx on public.partner_categories (sort_order);
select public.attach_updated_at('public.partner_categories');

comment on column public.partner_categories.examples is
  'Named partners. Logos are deliberately not stored — the site renders no third-party mark without written permission.';

-- ── Research & publications ─────────────────────────────────────────────────
create table if not exists public.research_areas (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  body       text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists research_areas_order_idx on public.research_areas (sort_order);
select public.attach_updated_at('public.research_areas');

create table if not exists public.publications (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  venue        text,
  year         text,
  kind         text,
  body         text,
  external_url text,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

select public.attach_updated_at('public.publications');

-- ── Portals ─────────────────────────────────────────────────────────────────
create table if not exists public.portals (
  id          uuid primary key default gen_random_uuid(),
  label       text not null,
  href        text not null,
  product     text not null,
  description text not null,
  audience    text not null,
  is_internal boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

select public.attach_updated_at('public.portals');
