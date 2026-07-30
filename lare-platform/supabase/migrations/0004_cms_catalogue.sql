-- ============================================================================
-- 0004 — CMS: services, products, programmes
-- ============================================================================
-- Replaces frontend/content/services.ts, products.ts and programs.ts.
--
-- Structured repeaters (offerings, features, FAQs, pricing) get real tables so
-- an editor can reorder and edit them individually. Ordered lists of plain
-- strings (approach steps, delivery items, compliance items) stay as text[] —
-- a join table for a bare string earns nothing but a join.
-- ============================================================================

-- ════════════════════════════════════════════════════════════════════════════
-- SERVICES
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists public.services (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null,
  index_label  text not null,
  name         text not null,
  tagline      text not null,
  intro        text not null,
  problem      text not null,
  approach     text[] not null default '{}',
  audiences    text[] not null default '{}',
  status       public.content_status not null default 'published',
  published_at timestamptz,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create unique index if not exists services_slug_key on public.services (slug);
create index if not exists services_status_idx on public.services (status, sort_order);
select public.attach_updated_at('public.services');

create table if not exists public.service_offerings (
  id         uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  name       text not null,
  summary    text not null,
  detail     text not null,
  duration   text,
  format     text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_offerings_service_idx
  on public.service_offerings (service_id, sort_order);
select public.attach_updated_at('public.service_offerings');

create table if not exists public.service_outcomes (
  id         uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  label      text not null,
  value      numeric not null,
  prefix     text,
  suffix     text,
  note       text,
  sort_order integer not null default 0
);

create index if not exists service_outcomes_service_idx
  on public.service_outcomes (service_id, sort_order);

create table if not exists public.service_faqs (
  id         uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  question   text not null,
  answer     text not null,
  sort_order integer not null default 0
);

create index if not exists service_faqs_service_idx
  on public.service_faqs (service_id, sort_order);

-- ════════════════════════════════════════════════════════════════════════════
-- PRODUCTS
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists public.products (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null,
  name            text not null,
  status          public.product_status not null,
  category        text not null,
  tagline         text not null,
  intro           text not null,

  problem_title   text not null,
  problem_body    text[] not null default '{}',
  solution_title  text not null,
  solution_body   text[] not null default '{}',

  -- Pre-launch products (Vidya Verse, Sarkari Quest) show a status callout
  -- instead of a price list. Null here is meaningful, not missing data.
  callout_label   text,
  callout_title   text,
  callout_body    text,

  content_status  public.content_status not null default 'published',
  published_at    timestamptz,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  -- A callout is all-or-nothing.
  constraint products_callout_complete check (
    (callout_label is null and callout_title is null and callout_body is null)
    or
    (callout_label is not null and callout_title is not null and callout_body is not null)
  )
);

create unique index if not exists products_slug_key on public.products (slug);
create index if not exists products_status_idx on public.products (content_status, sort_order);
select public.attach_updated_at('public.products');

create table if not exists public.product_features (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name       text not null,
  body       text not null,
  icon       text not null,
  sort_order integer not null default 0
);

create index if not exists product_features_product_idx
  on public.product_features (product_id, sort_order);

comment on column public.product_features.icon is
  'lucide-react icon name, resolved at render time by ProductPageTemplate.';

create table if not exists public.product_dashboards (
  id           uuid primary key default gen_random_uuid(),
  product_id   uuid not null references public.products (id) on delete cascade,
  name         text not null,
  audience     text not null,
  body         text not null,
  capabilities text[] not null default '{}',
  sort_order   integer not null default 0
);

create index if not exists product_dashboards_product_idx
  on public.product_dashboards (product_id, sort_order);

create table if not exists public.product_journey_steps (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  step       text not null,
  actor      text not null,
  title      text not null,
  body       text not null,
  sort_order integer not null default 0
);

create index if not exists product_journey_product_idx
  on public.product_journey_steps (product_id, sort_order);

create table if not exists public.product_differentiators (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  title      text not null,
  body       text not null,
  sort_order integer not null default 0
);

create index if not exists product_differentiators_product_idx
  on public.product_differentiators (product_id, sort_order);

create table if not exists public.product_pricing_tiers (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references public.products (id) on delete cascade,
  name        text not null,
  price       text not null,
  unit        text not null,
  summary     text not null,
  includes    text[] not null default '{}',
  cta         text not null,
  is_featured boolean not null default false,
  sort_order  integer not null default 0
);

create index if not exists product_pricing_product_idx
  on public.product_pricing_tiers (product_id, sort_order);

comment on column public.product_pricing_tiers.price is
  'Text, not numeric: tiers legitimately read "Custom" or a placeholder currency symbol.';

create table if not exists public.product_faqs (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  question   text not null,
  answer     text not null,
  sort_order integer not null default 0
);

create index if not exists product_faqs_product_idx
  on public.product_faqs (product_id, sort_order);

create table if not exists public.product_stats (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  label      text not null,
  value      numeric not null,
  prefix     text,
  suffix     text,
  note       text,
  sort_order integer not null default 0
);

create index if not exists product_stats_product_idx
  on public.product_stats (product_id, sort_order);

-- ── Roadmap ─────────────────────────────────────────────────────────────────
create table if not exists public.roadmap_items (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  status     text not null,
  eta        text,
  category   text not null,
  body       text not null,
  product_id uuid references public.products (id) on delete set null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

select public.attach_updated_at('public.roadmap_items');

comment on column public.roadmap_items.product_id is
  'Set when the roadmap entry has graduated into a real product page.';

-- ════════════════════════════════════════════════════════════════════════════
-- PROGRAMMES
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists public.programs (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null,
  name         text not null,
  full_name    text not null,
  partner      text not null,
  status       public.program_status not null,
  period       text,
  location     text,
  summary      text not null,
  context      text[] not null default '{}',
  delivery     text[] not null default '{}',
  compliance   text[] not null default '{}',
  content_status public.content_status not null default 'published',
  published_at timestamptz,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create unique index if not exists programs_slug_key on public.programs (slug);
select public.attach_updated_at('public.programs');

create table if not exists public.program_scope_items (
  id         uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs (id) on delete cascade,
  title      text not null,
  body       text not null,
  sort_order integer not null default 0
);

create index if not exists program_scope_program_idx
  on public.program_scope_items (program_id, sort_order);

create table if not exists public.program_outcomes (
  id         uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs (id) on delete cascade,
  label      text not null,
  value      numeric not null,
  prefix     text,
  suffix     text,
  note       text,
  sort_order integer not null default 0
);

create index if not exists program_outcomes_program_idx
  on public.program_outcomes (program_id, sort_order);

create table if not exists public.collaboration_types (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  body        text not null,
  count_label text,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

select public.attach_updated_at('public.collaboration_types');
