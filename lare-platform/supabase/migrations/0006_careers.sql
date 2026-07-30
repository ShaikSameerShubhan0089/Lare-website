-- ============================================================================
-- 0006 — Careers: postings, applicant profiles, applications
-- ============================================================================
-- Mirrors backend/models.py :: JobPosting, ApplicantProfile, JobApplication,
-- with the FK now pointing at public.profiles rather than the retired users
-- table.
-- ============================================================================

-- ── Job postings ────────────────────────────────────────────────────────────
create table if not exists public.job_postings (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null,
  title           text not null,
  department      text,
  location        text,
  employment_type public.employment_type not null default 'Full-time',
  experience      text,
  summary         text,
  description     text,
  responsibilities text[] not null default '{}',
  requirements    text[] not null default '{}',
  nice_to_have    text[] not null default '{}',
  is_active       boolean not null default true,
  posted_on       date not null default current_date,
  closes_on       date,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  constraint job_postings_dates_ordered check (closes_on is null or closes_on >= posted_on)
);

create unique index if not exists job_postings_slug_key on public.job_postings (slug);
create index if not exists job_postings_active_idx
  on public.job_postings (is_active, posted_on desc);
select public.attach_updated_at('public.job_postings');

-- ── Applicant profile ───────────────────────────────────────────────────────
-- One per profile, reused across applications so a second application does not
-- mean re-entering everything.
create table if not exists public.applicant_profiles (
  id               uuid primary key default gen_random_uuid(),
  profile_id       uuid not null references public.profiles (id) on delete cascade,

  -- Personal
  date_of_birth    date,
  gender           text,
  city             text not null,
  state            text not null,
  country          text not null default 'India',

  -- Education
  degree           text not null,
  branch           text,
  institution      text not null,
  graduation_year  integer not null,
  gpa              text,

  -- Experience
  is_fresher       boolean not null default true,
  current_company  text,
  -- Not `current_role`: that is a reserved SQL keyword and would need quoting
  -- in every query that touched it, forever.
  current_position text,
  experience_years numeric(4, 1),
  current_ctc      numeric(10, 2),
  expected_ctc     numeric(10, 2),
  notice_period_days integer,

  -- Skills & links
  skills           text not null,
  linkedin_url     text,
  portfolio_url    text,
  how_heard        text,

  -- Résumé. Stored under a generated object name; the original filename is kept
  -- only for display and never used as a path.
  resume_bucket    text not null default 'resumes',
  resume_path      text,
  resume_original_name text,

  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),

  constraint applicant_profiles_graduation_year_sane
    check (graduation_year between 1950 and 2100),
  constraint applicant_profiles_experience_non_negative
    check (experience_years is null or experience_years >= 0),
  constraint applicant_profiles_notice_non_negative
    check (notice_period_days is null or notice_period_days >= 0),
  -- If they are not a fresher, we need to know what they are doing now.
  constraint applicant_profiles_experience_coherent check (
    is_fresher or current_company is not null or current_position is not null
  )
);

create unique index if not exists applicant_profiles_profile_key
  on public.applicant_profiles (profile_id);
select public.attach_updated_at('public.applicant_profiles');

comment on column public.applicant_profiles.resume_path is
  'Supabase Storage object path. Always a generated name — an uploaded filename must never influence the path.';

-- ── Applications ────────────────────────────────────────────────────────────
create table if not exists public.job_applications (
  id           uuid primary key default gen_random_uuid(),
  profile_id   uuid not null references public.profiles (id) on delete cascade,
  job_id       uuid references public.job_postings (id) on delete set null,
  cover_letter text,
  status       public.application_status not null default 'submitted',
  admin_notes  text,
  applied_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Enforces the duplicate check that backend/routes/jobs.py performs in Python.
-- Two partial indexes because NULL job_id (a general application) never equals
-- itself, so a plain unique constraint would not catch repeat general applications.
create unique index if not exists job_applications_unique_per_job
  on public.job_applications (profile_id, job_id)
  where job_id is not null;

create unique index if not exists job_applications_unique_general
  on public.job_applications (profile_id)
  where job_id is null;

create index if not exists job_applications_status_idx
  on public.job_applications (status, applied_at desc);
create index if not exists job_applications_profile_idx
  on public.job_applications (profile_id, applied_at desc);

select public.attach_updated_at('public.job_applications');

comment on index public.job_applications_unique_general is
  'NULL never equals NULL, so a composite unique index cannot stop repeat general applications. This partial index does.';

-- ── Careers page content ────────────────────────────────────────────────────
create table if not exists public.career_benefits (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  body       text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

select public.attach_updated_at('public.career_benefits');

create table if not exists public.culture_points (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  body       text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

select public.attach_updated_at('public.culture_points');
