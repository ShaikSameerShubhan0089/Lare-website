-- ============================================================================
-- 0005 — CMS: knowledge centre, events, portfolio
-- ============================================================================
-- Replaces frontend/content/knowledge.ts and the portfolio block in company.ts.
-- ============================================================================

-- ── Blog ────────────────────────────────────────────────────────────────────
create table if not exists public.blog_posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null,
  title         text not null,
  standfirst    text not null,
  category      text not null,
  author        text not null,
  body          text[] not null default '{}',
  reading_time  text,
  hero_image_id uuid references public.media_assets (id) on delete set null,
  status        public.content_status not null default 'published',
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create unique index if not exists blog_posts_slug_key on public.blog_posts (slug);
create index if not exists blog_posts_published_idx
  on public.blog_posts (status, published_at desc);
create index if not exists blog_posts_category_idx on public.blog_posts (category);

-- Trigram index so the ⌘K search can match partial words without a full FTS setup.
create index if not exists blog_posts_title_trgm_idx
  on public.blog_posts using gin (title gin_trgm_ops);

select public.attach_updated_at('public.blog_posts');

comment on column public.blog_posts.body is
  'One array element per paragraph. Swap for markdown text if a rich editor is introduced.';

-- ── Case studies ────────────────────────────────────────────────────────────
create table if not exists public.case_studies (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null,
  title             text not null,
  client            text not null,
  sector            text not null,
  service           text not null,
  year              text,
  challenge         text not null,
  approach          text[] not null default '{}',
  quote_text        text,
  quote_attribution text,
  hero_image_id     uuid references public.media_assets (id) on delete set null,
  status            public.content_status not null default 'published',
  published_at      timestamptz,
  sort_order        integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),

  -- A quote without attribution is worth nothing to a reader; require both.
  constraint case_studies_quote_complete check (
    (quote_text is null and quote_attribution is null)
    or (quote_text is not null and quote_attribution is not null)
  )
);

create unique index if not exists case_studies_slug_key on public.case_studies (slug);
select public.attach_updated_at('public.case_studies');

create table if not exists public.case_study_results (
  id             uuid primary key default gen_random_uuid(),
  case_study_id  uuid not null references public.case_studies (id) on delete cascade,
  label          text not null,
  value          numeric not null,
  prefix         text,
  suffix         text,
  sort_order     integer not null default 0
);

create index if not exists case_study_results_case_idx
  on public.case_study_results (case_study_id, sort_order);

-- Photographs attached to a case study. Ordered, so a lead image is just the
-- first row rather than a separate nullable column.
create table if not exists public.case_study_images (
  id            uuid primary key default gen_random_uuid(),
  case_study_id uuid not null references public.case_studies (id) on delete cascade,
  media_id      uuid not null references public.media_assets (id) on delete cascade,
  caption       text,
  sort_order    integer not null default 0
);

create index if not exists case_study_images_case_idx
  on public.case_study_images (case_study_id, sort_order);

-- ── Testimonials ────────────────────────────────────────────────────────────
create table if not exists public.testimonials (
  id             uuid primary key default gen_random_uuid(),
  quote          text not null,
  person_name    text not null,
  person_role    text not null,
  organisation   text not null,
  photo_id       uuid references public.media_assets (id) on delete set null,
  case_study_id  uuid references public.case_studies (id) on delete set null,

  -- Nothing is publishable without recorded, written consent.
  consent_given  boolean not null default false,
  consent_note   text,

  status         public.content_status not null default 'draft',
  sort_order     integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),

  constraint testimonials_needs_consent check (
    status <> 'published' or consent_given
  )
);

select public.attach_updated_at('public.testimonials');

comment on constraint testimonials_needs_consent on public.testimonials is
  'A testimonial cannot reach published without consent_given. Enforced in the database because it is a legal requirement, not a preference.';

-- ── Events ──────────────────────────────────────────────────────────────────
create table if not exists public.events (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null,
  title             text not null,
  event_type        public.event_type not null,
  mode              public.event_mode not null,
  starts_on         date not null,
  ends_on           date,
  location          text not null,
  audience          text not null,
  capacity          integer not null,
  fee               text,
  summary           text not null,
  registration_open boolean not null default true,
  hero_image_id     uuid references public.media_assets (id) on delete set null,
  status            public.content_status not null default 'published',
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),

  constraint events_capacity_positive check (capacity > 0),
  constraint events_dates_ordered check (ends_on is null or ends_on >= starts_on)
);

create unique index if not exists events_slug_key on public.events (slug);
create index if not exists events_starts_idx on public.events (starts_on);
select public.attach_updated_at('public.events');

comment on column public.events.capacity is
  'Authoritative seat cap. Replaces the hardcoded EVENT_CAPACITY map in backend/routes/events.py.';

create table if not exists public.event_agenda_items (
  id         uuid primary key default gen_random_uuid(),
  event_id   uuid not null references public.events (id) on delete cascade,
  time_label text not null,
  item       text not null,
  sort_order integer not null default 0
);

create index if not exists event_agenda_event_idx
  on public.event_agenda_items (event_id, sort_order);

-- ── Documents / downloads ───────────────────────────────────────────────────
-- Replaces the hardcoded DOCUMENTS allow-list in backend/routes/downloads.py.
create table if not exists public.documents (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null,
  title         text not null,
  kind          text not null,
  format        text not null,
  body          text not null,
  is_gated      boolean not null default true,
  storage_bucket text not null default 'documents',
  storage_path  text,
  byte_size     integer,
  is_published  boolean not null default false,
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),

  -- Cannot publish a document with no file behind it.
  constraint documents_published_needs_file check (
    not is_published or storage_path is not null
  )
);

create unique index if not exists documents_slug_key on public.documents (slug);
select public.attach_updated_at('public.documents');

comment on constraint documents_published_needs_file on public.documents is
  'Prevents the dead-download failure: a document cannot be marked published until a file exists.';

-- ── Portfolio ───────────────────────────────────────────────────────────────
create table if not exists public.portfolio_projects (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null,
  title        text not null,
  category     text not null,
  sector       text not null,
  year         text,
  body         text not null,
  stack        text[] not null default '{}',
  client_name  text,
  is_anonymised boolean not null default true,
  status       public.content_status not null default 'published',
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create unique index if not exists portfolio_projects_slug_key
  on public.portfolio_projects (slug);
create index if not exists portfolio_projects_category_idx
  on public.portfolio_projects (category);
select public.attach_updated_at('public.portfolio_projects');

comment on column public.portfolio_projects.client_name is
  'Held privately. Only surfaced when is_anonymised is false — i.e. permission to name the client exists.';

-- ── Gallery ─────────────────────────────────────────────────────────────────
-- /about/gallery currently ships a named shot list rather than stock imagery.
-- media_id stays null until the real photograph exists.
create table if not exists public.gallery_items (
  id         uuid primary key default gen_random_uuid(),
  caption    text not null,
  context    text not null,
  media_id   uuid references public.media_assets (id) on delete set null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

select public.attach_updated_at('public.gallery_items');

comment on table public.gallery_items is
  'Doubles as a photography brief: caption + context describe the shot needed, media_id is null until it is taken.';

-- ── Press coverage ──────────────────────────────────────────────────────────
create table if not exists public.press_coverage (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  publication  text not null,
  published_on date,
  external_url text not null,
  excerpt      text,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

select public.attach_updated_at('public.press_coverage');
