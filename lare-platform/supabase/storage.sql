-- ============================================================================
-- Storage buckets and their policies
-- ============================================================================
-- Deliberately NOT in migrations/. The storage schema is created by the
-- Supabase platform when Storage is enabled, so this cannot run against a plain
-- Postgres and would break the local test harness. Run it by hand, once, from
-- the SQL editor after the migrations are applied.
-- ============================================================================

-- ── Buckets ─────────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  -- Team photographs, case-study images, gallery. Served on public pages.
  ('public', 'public', true, 5242880,
   array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),

  -- Brochures and the company profile. Not public: a download is granted by the
  -- API issuing a signed URL after recording the request, which is the whole
  -- point of gating them.
  ('documents', 'documents', false, 26214400,
   array['application/pdf', 'application/zip']),

  -- CVs. Never public under any circumstance.
  ('resumes', 'resumes', false, 10485760,
   array['application/pdf',
         'application/msword',
         'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set
  public             = excluded.public,
  file_size_limit    = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ── public ──────────────────────────────────────────────────────────────────
drop policy if exists "public read" on storage.objects;
create policy "public read" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'public');

drop policy if exists "staff write public" on storage.objects;
create policy "staff write public" on storage.objects
  for all to authenticated
  using (bucket_id = 'public' and public.is_staff())
  with check (bucket_id = 'public' and public.is_staff());

-- ── documents ───────────────────────────────────────────────────────────────
-- No anon policy at all. Reads happen through signed URLs minted server-side,
-- which bypass RLS by design; that is the gate, and it is recorded in
-- download_requests.
drop policy if exists "staff manage documents" on storage.objects;
create policy "staff manage documents" on storage.objects
  for all to authenticated
  using (bucket_id = 'documents' and public.is_staff())
  with check (bucket_id = 'documents' and public.is_staff());

-- ── resumes ─────────────────────────────────────────────────────────────────
-- An applicant may upload and replace their own CV, and read nobody else's.
-- The convention is <profile_id>/<generated-name>.pdf, so the first path
-- segment is the owner check.
drop policy if exists "applicant writes own resume" on storage.objects;
create policy "applicant writes own resume" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "applicant reads own resume" on storage.objects;
create policy "applicant reads own resume" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'resumes'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_staff()
    )
  );

drop policy if exists "applicant replaces own resume" on storage.objects;
create policy "applicant replaces own resume" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- No DELETE policy on resumes. A CV attached to a submitted application is part
-- of the record; removal is a retention action, run deliberately by an
-- administrator, not something an applicant does mid-process.
