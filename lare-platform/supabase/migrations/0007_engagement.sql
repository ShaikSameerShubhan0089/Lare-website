-- ============================================================================
-- 0007 — Engagement: everything a visitor submits
-- ============================================================================
-- Mirrors the six write-path tables in backend/models.py, plus event
-- registrations. These are the tables that carry personal data, so every one
-- has an explicit retention comment — the privacy policy commits to windows and
-- the schema should record them where the operator will actually see them.
-- ============================================================================

-- ── Contact ─────────────────────────────────────────────────────────────────
create table if not exists public.contact_submissions (
  id         uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name  text not null,
  email      citext not null,
  phone      text,
  company    text,
  subject    text not null,
  message    text not null,
  status     public.enquiry_status not null default 'new',
  is_read    boolean not null default false,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint contact_message_min_length check (length(btrim(message)) >= 10)
);

create index if not exists contact_submissions_created_idx
  on public.contact_submissions (created_at desc);
create index if not exists contact_submissions_email_idx
  on public.contact_submissions (email);
select public.attach_updated_at('public.contact_submissions');

comment on table public.contact_submissions is
  'Retention: 24 months from last interaction, per the published privacy policy.';

-- ── Newsletter ──────────────────────────────────────────────────────────────
create table if not exists public.newsletter_subscriptions (
  id              uuid primary key default gen_random_uuid(),
  email           citext not null,
  is_active       boolean not null default true,
  source          text,
  confirmed_at    timestamptz,
  unsubscribed_at timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  -- An inactive row must record when it was unsubscribed, so "when did they
  -- leave" is always answerable.
  constraint newsletter_inactive_has_timestamp check (
    is_active or unsubscribed_at is not null
  )
);

create unique index if not exists newsletter_email_key
  on public.newsletter_subscriptions (email);
select public.attach_updated_at('public.newsletter_subscriptions');

comment on table public.newsletter_subscriptions is
  'Retention: until unsubscribe. Re-subscribing reactivates the existing row rather than inserting a duplicate.';

-- ── Leads (demo / callback / proposal / meeting / brochure) ──────────────────
create table if not exists public.leads (
  id           uuid primary key default gen_random_uuid(),
  intent       public.lead_intent not null,
  context      text,
  name         text not null,
  email        citext not null,
  phone        text,
  organisation text,
  audience     text,
  message      text,
  status       public.lead_status not null default 'new',
  admin_notes  text,
  assigned_to  uuid references public.profiles (id) on delete set null,
  source_url   text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists leads_intent_status_idx on public.leads (intent, status);
create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (email);
select public.attach_updated_at('public.leads');

comment on column public.leads.context is
  'Which product, service or document the request came from — e.g. "LARE Drive".';

-- ── Document requests ───────────────────────────────────────────────────────
create table if not exists public.download_requests (
  id           uuid primary key default gen_random_uuid(),
  document_id  uuid references public.documents (id) on delete set null,
  document_slug text not null,
  email        citext not null,
  name         text,
  organisation text,
  fulfilled    boolean not null default false,
  fulfilled_at timestamptz,
  created_at   timestamptz not null default now()
);

create index if not exists download_requests_document_idx
  on public.download_requests (document_slug, created_at desc);
create index if not exists download_requests_pending_idx
  on public.download_requests (fulfilled) where not fulfilled;

comment on column public.download_requests.document_slug is
  'Denormalised deliberately: the request must survive the document row being deleted, so the backlog can still be fulfilled.';
comment on index public.download_requests_pending_idx is
  'Partial index over the unfulfilled backlog — the only set anyone queries.';

-- ── Event registrations ─────────────────────────────────────────────────────
create table if not exists public.event_registrations (
  id           uuid primary key default gen_random_uuid(),
  event_id     uuid references public.events (id) on delete set null,
  event_slug   text not null,
  name         text not null,
  email        citext not null,
  phone        text not null,
  organisation text not null,
  role         text not null,
  notes        text,
  status       public.registration_status not null default 'registered',
  attended     boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- The duplicate-registration guard from backend/routes/events.py, in the database.
create unique index if not exists event_registrations_unique_email
  on public.event_registrations (event_slug, email);
create index if not exists event_registrations_event_idx
  on public.event_registrations (event_slug, status);
select public.attach_updated_at('public.event_registrations');

-- Seats remaining, without every caller re-deriving the count.
create or replace function public.event_seats_remaining(p_event_slug text)
returns integer
language sql
stable
as $$
  select greatest(
    coalesce(e.capacity, 0) - (
      select count(*)
      from public.event_registrations r
      where r.event_slug = p_event_slug and r.status = 'registered'
    ),
    0
  )::integer
  from public.events e
  where e.slug = p_event_slug;
$$;

comment on function public.event_seats_remaining(text) is
  'Replaces the in-Python seat count in backend/routes/events.py.';

-- ── Partner applications ────────────────────────────────────────────────────
create table if not exists public.partner_applications (
  id           uuid primary key default gen_random_uuid(),
  partner_type text not null,
  organisation text not null,
  contact_name text not null,
  email        citext not null,
  phone        text,
  website      text,
  proposal     text not null,
  status       public.enquiry_status not null default 'new',
  admin_notes  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),

  constraint partner_proposal_min_length check (length(btrim(proposal)) >= 20)
);

create index if not exists partner_applications_created_idx
  on public.partner_applications (created_at desc);
select public.attach_updated_at('public.partner_applications');

-- ── Onboarding (college / company / student) ────────────────────────────────
create table if not exists public.onboarding_requests (
  id           uuid primary key default gen_random_uuid(),
  kind         public.onboarding_kind not null,
  organisation text,
  contact_name text not null,
  email        citext not null,
  phone        text,
  scale        text,
  products     text[] not null default '{}',
  notes        text,
  status       public.enquiry_status not null default 'new',
  admin_notes  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),

  -- A college or company onboarding without an organisation name is unusable.
  constraint onboarding_org_required_for_institutions check (
    kind = 'student' or organisation is not null
  )
);

create index if not exists onboarding_requests_kind_idx
  on public.onboarding_requests (kind, status);
select public.attach_updated_at('public.onboarding_requests');

comment on column public.onboarding_requests.products is
  'text[] rather than the comma-separated string the current API stores, so filtering by product is a containment query.';
