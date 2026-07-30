-- ============================================================================
-- 0001 — Extensions, enums, and shared helpers
-- ============================================================================
-- Every enum here mirrors a vocabulary the application already enforces in
-- Python (backend/routes/*.py VALID_STATUSES, backend/schemas.py Literal[...]).
-- Keeping them as real Postgres enums means the database rejects a bad status
-- even if a future caller bypasses the API.
-- ============================================================================

create extension if not exists "pgcrypto";   -- gen_random_uuid()
create extension if not exists "citext";     -- case-insensitive email columns
create extension if not exists "pg_trgm";    -- trigram search on content

-- ── Publication workflow ────────────────────────────────────────────────────
do $$ begin
  create type public.content_status as enum ('draft', 'review', 'published', 'archived');
exception when duplicate_object then null; end $$;

-- ── Lead capture ────────────────────────────────────────────────────────────
-- backend/schemas.py :: LeadIntent
do $$ begin
  create type public.lead_intent as enum ('demo', 'callback', 'proposal', 'meeting', 'brochure');
exception when duplicate_object then null; end $$;

-- backend/routes/leads.py :: VALID_STATUSES
do $$ begin
  create type public.lead_status as enum ('new', 'contacted', 'qualified', 'won', 'lost');
exception when duplicate_object then null; end $$;

-- ── Careers ─────────────────────────────────────────────────────────────────
-- backend/routes/jobs.py :: VALID_STATUSES
do $$ begin
  create type public.application_status as enum
    ('submitted', 'reviewing', 'shortlisted', 'rejected', 'hired');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.employment_type as enum
    ('Full-time', 'Part-time', 'Contract', 'Internship');
exception when duplicate_object then null; end $$;

-- ── Onboarding ──────────────────────────────────────────────────────────────
-- backend/schemas.py :: OnboardingIn.kind
do $$ begin
  create type public.onboarding_kind as enum ('college', 'company', 'student');
exception when duplicate_object then null; end $$;

-- ── Products & programmes ───────────────────────────────────────────────────
-- content/products.ts :: Product.status
do $$ begin
  create type public.product_status as enum ('Live', 'Beta', 'Pilot', 'In development');
exception when duplicate_object then null; end $$;

-- content/programs.ts :: Program.status
do $$ begin
  create type public.program_status as enum ('Active', 'Completed', 'In procurement');
exception when duplicate_object then null; end $$;

-- ── Events ──────────────────────────────────────────────────────────────────
-- content/knowledge.ts :: LareEvent
do $$ begin
  create type public.event_type as enum
    ('Bootcamp', 'Hackathon', 'Workshop', 'Seminar', 'FDP', 'Webinar');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.event_mode as enum ('On campus', 'Online', 'Hybrid');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.registration_status as enum ('registered', 'waitlisted', 'cancelled', 'attended');
exception when duplicate_object then null; end $$;

-- ── People ──────────────────────────────────────────────────────────────────
do $$ begin
  create type public.committee as enum ('founding', 'advisory');
exception when duplicate_object then null; end $$;

-- ── Access control ──────────────────────────────────────────────────────────
do $$ begin
  create type public.app_role as enum ('admin', 'editor', 'viewer');
exception when duplicate_object then null; end $$;

-- ── Generic enquiry pipeline ────────────────────────────────────────────────
do $$ begin
  create type public.enquiry_status as enum ('new', 'in_progress', 'closed');
exception when duplicate_object then null; end $$;

-- ============================================================================
-- Shared triggers
-- ============================================================================

-- Keeps updated_at honest without every caller having to remember it.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Applies the updated_at trigger to a table in one call, so the later
-- migrations do not repeat fourteen near-identical CREATE TRIGGER blocks.
create or replace function public.attach_updated_at(tbl regclass)
returns void
language plpgsql
as $$
declare
  trigger_name text := 'set_updated_at_' || replace(tbl::text, 'public.', '');
begin
  execute format(
    'drop trigger if exists %I on %s', trigger_name, tbl
  );
  execute format(
    'create trigger %I before update on %s for each row execute function public.set_updated_at()',
    trigger_name, tbl
  );
end;
$$;

comment on function public.attach_updated_at(regclass) is
  'Attach the standard updated_at trigger to a table.';
