-- ============================================================================
-- 0009 — Row Level Security
-- ============================================================================
-- Posture: deny by default, then grant the narrowest thing that works.
--
--   anon           read published content; insert into public forms; nothing else
--   authenticated  the above, plus their own profile and their own applications
--   staff          read and write back-office data (editor), everything (admin)
--   service_role   bypasses RLS entirely — this is what the FastAPI backend uses
--
-- Note the backend connects with a service role and therefore bypasses all of
-- this. These policies matter the moment anything talks to Supabase directly
-- from a browser with the anon key. Enable them now regardless: an unprotected
-- table is one `NEXT_PUBLIC_SUPABASE_URL` away from being world-writable.
-- ============================================================================

-- ── Enable RLS everywhere ───────────────────────────────────────────────────
-- Loop rather than 40 near-identical statements. Views are excluded; they
-- inherit the policies of their underlying tables.
-- schema_migrations is excluded on purpose. It is the migration runner's own
-- ledger, not application data: forcing RLS on it with no policies would lock
-- the deploying role out of the table it needs to read and write to deploy at
-- all, whenever that role is not the owner. It is kept away from anon and
-- authenticated by revoking privileges instead, below.
do $$
declare t record;
begin
  for t in
    select tablename from pg_tables
    where schemaname = 'public'
      and tablename not like 'pg_%'
      and tablename <> 'schema_migrations'
  loop
    execute format('alter table public.%I enable row level security', t.tablename);
    -- NOT forced, on purpose. The FastAPI backend connects as the table owner
    -- and enforces access in Python; it never sets request.jwt.claim.*. A table
    -- owner bypasses RLS only while it is not forced. On Supabase the owner also
    -- had BYPASSRLS, so forcing was inert there; on Cloud SQL no role can hold
    -- BYPASSRLS, and forcing blocked the owner from every table (seed inserts
    -- in 0010 failed). The policies below still apply to anon and authenticated.
    execute format('alter table public.%I no force row level security', t.tablename);
  end loop;
end $$;

-- ── Privileges ──────────────────────────────────────────────────────────────
-- RLS filters rows; it does not grant access. A role still needs the table
-- privilege, and a policy on a table the role cannot touch is inert.
--
-- Supabase's default privileges usually hand new public tables to anon and
-- authenticated automatically, but that is project configuration rather than
-- something these migrations control, and it grants far more than we want. So
-- start from nothing and grant back deliberately, per the policy design below.
revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;

-- Identity columns need the sequence.
grant usage on all sequences in schema public to anon, authenticated;

-- ============================================================================
-- Published content — readable by everyone
-- ============================================================================

do $$
declare
  -- table name -> predicate identifying a publicly visible row
  spec text[][] := array[
    ['services',            'status = ''published'''],
    ['products',            'content_status = ''published'''],
    ['programs',            'content_status = ''published'''],
    ['blog_posts',          'status = ''published'''],
    ['case_studies',        'status = ''published'''],
    ['portfolio_projects',  'status = ''published'''],
    ['events',              'status = ''published'''],
    ['testimonials',        'status = ''published'' and consent_given'],
    ['documents',           'true'],
    ['job_postings',        'is_active']
  ];
  row_spec text[];
begin
  foreach row_spec slice 1 in array spec loop
    execute format(
      'drop policy if exists %I on public.%I',
      row_spec[1] || '_public_read', row_spec[1]
    );
    execute format(
      'create policy %I on public.%I for select to anon, authenticated using (%s)',
      row_spec[1] || '_public_read', row_spec[1], row_spec[2]
    );
    execute format('grant select on public.%I to anon, authenticated', row_spec[1]);
  end loop;
end $$;

-- Tables with no publication workflow — everything in them is public content.
do $$
declare
  t text;
  open_tables text[] := array[
    'site_settings', 'site_stats', 'company_narrative', 'company_values',
    'milestones', 'team_members', 'partner_categories', 'research_areas',
    'publications', 'portals', 'collaboration_types', 'roadmap_items',
    'career_benefits', 'culture_points', 'gallery_items', 'press_coverage',
    'media_assets',
    -- Child rows: their parent's policy governs whether the page renders at all.
    'service_offerings', 'service_outcomes', 'service_faqs',
    'product_features', 'product_dashboards', 'product_journey_steps',
    'product_differentiators', 'product_pricing_tiers', 'product_faqs',
    'product_stats',
    'program_scope_items', 'program_outcomes',
    'case_study_results', 'case_study_images',
    'event_agenda_items'
  ];
begin
  foreach t in array open_tables loop
    execute format('drop policy if exists %I on public.%I', t || '_public_read', t);
    execute format(
      'create policy %I on public.%I for select to anon, authenticated using (true)',
      t || '_public_read', t
    );
    execute format('grant select on public.%I to anon, authenticated', t);
  end loop;
end $$;

-- ============================================================================
-- Staff write access to content
-- ============================================================================

do $$
declare
  t text;
  content_tables text[] := array[
    'site_settings', 'site_stats', 'company_narrative', 'company_values',
    'milestones', 'team_members', 'partner_categories', 'research_areas',
    'publications', 'portals', 'collaboration_types', 'roadmap_items',
    'career_benefits', 'culture_points', 'gallery_items', 'press_coverage',
    'media_assets', 'services', 'service_offerings', 'service_outcomes',
    'service_faqs', 'products', 'product_features', 'product_dashboards',
    'product_journey_steps', 'product_differentiators', 'product_pricing_tiers',
    'product_faqs', 'product_stats', 'programs', 'program_scope_items',
    'program_outcomes', 'blog_posts', 'case_studies', 'case_study_results',
    'case_study_images', 'testimonials', 'events', 'event_agenda_items',
    'documents', 'portfolio_projects', 'job_postings'
  ];
begin
  foreach t in array content_tables loop
    execute format('drop policy if exists %I on public.%I', t || '_staff_write', t);
    execute format(
      'create policy %I on public.%I for all to authenticated using (public.is_staff()) with check (public.is_staff())',
      t || '_staff_write', t
    );
    -- The privilege is broad; is_staff() in the policy is what actually gates it.
    execute format(
      'grant select, insert, update, delete on public.%I to authenticated', t
    );
  end loop;
end $$;

-- ============================================================================
-- Public forms — anonymous INSERT, staff read
-- ============================================================================
-- A visitor must be able to submit these without an account. They must not be
-- able to read anyone's submissions back, including their own: there is no
-- ownership column to key on and returning rows would leak other enquiries.
--
-- These endpoints are spam-exposed by design. Rate limiting belongs in front of
-- the API (see supabase/README.md), not here — RLS cannot count requests.

do $$
declare
  t text;
  form_tables text[] := array[
    'contact_submissions', 'leads', 'download_requests',
    'event_registrations', 'partner_applications', 'onboarding_requests',
    'newsletter_subscriptions'
  ];
begin
  foreach t in array form_tables loop
    execute format('drop policy if exists %I on public.%I', t || '_public_insert', t);
    execute format(
      'create policy %I on public.%I for insert to anon, authenticated with check (true)',
      t || '_public_insert', t
    );

    execute format('drop policy if exists %I on public.%I', t || '_staff_read', t);
    execute format(
      'create policy %I on public.%I for select to authenticated using (public.is_staff())',
      t || '_staff_read', t
    );

    execute format('drop policy if exists %I on public.%I', t || '_staff_update', t);
    execute format(
      'create policy %I on public.%I for update to authenticated using (public.is_staff()) with check (public.is_staff())',
      t || '_staff_update', t
    );

    -- Deletion is admin-only: these rows are the record of who asked for what.
    execute format('drop policy if exists %I on public.%I', t || '_admin_delete', t);
    execute format(
      'create policy %I on public.%I for delete to authenticated using (public.has_role(''admin''))',
      t || '_admin_delete', t
    );

    -- anon gets INSERT and nothing else: it must be able to submit the form and
    -- must not be able to read anyone's submissions back.
    execute format('grant insert on public.%I to anon', t);
    execute format(
      'grant select, insert, update, delete on public.%I to authenticated', t
    );
  end loop;
end $$;

-- ============================================================================
-- Profiles and roles
-- ============================================================================

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_staff());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- No INSERT policy: profiles are created by the on_auth_user_created trigger,
-- which is SECURITY DEFINER and therefore not subject to RLS.

drop policy if exists user_roles_select on public.user_roles;
create policy user_roles_select on public.user_roles
  for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

-- Only an admin may grant or revoke a role, and never to themselves.
drop policy if exists user_roles_admin_manage on public.user_roles;
create policy user_roles_admin_manage on public.user_roles
  for all to authenticated
  using (public.has_role('admin'))
  with check (public.has_role('admin') and user_id <> auth.uid());

-- ============================================================================
-- Careers — an applicant owns their own data
-- ============================================================================

drop policy if exists applicant_profiles_own on public.applicant_profiles;
create policy applicant_profiles_own on public.applicant_profiles
  for all to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());

drop policy if exists applicant_profiles_staff_read on public.applicant_profiles;
create policy applicant_profiles_staff_read on public.applicant_profiles
  for select to authenticated
  using (public.is_staff());

drop policy if exists job_applications_own_read on public.job_applications;
create policy job_applications_own_read on public.job_applications
  for select to authenticated
  using (profile_id = auth.uid() or public.is_staff());

drop policy if exists job_applications_own_insert on public.job_applications;
create policy job_applications_own_insert on public.job_applications
  for insert to authenticated
  with check (profile_id = auth.uid());

-- An applicant cannot edit an application after submitting it — otherwise the
-- record could be changed after a decision. Status changes are staff-only.
drop policy if exists job_applications_staff_update on public.job_applications;
create policy job_applications_staff_update on public.job_applications
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ============================================================================
-- Assistant
-- ============================================================================

drop policy if exists assistant_conversations_own on public.assistant_conversations;
create policy assistant_conversations_own on public.assistant_conversations
  for all to anon, authenticated
  using (profile_id is not distinct from auth.uid() or public.is_staff())
  with check (profile_id is not distinct from auth.uid());

drop policy if exists assistant_messages_own on public.assistant_messages;
create policy assistant_messages_own on public.assistant_messages
  for all to anon, authenticated
  using (
    exists (
      select 1 from public.assistant_conversations c
      where c.id = conversation_id
        and (c.profile_id is not distinct from auth.uid() or public.is_staff())
    )
  )
  with check (
    exists (
      select 1 from public.assistant_conversations c
      where c.id = conversation_id
        and c.profile_id is not distinct from auth.uid()
    )
  );

-- ============================================================================
-- Audit log — append only
-- ============================================================================

drop policy if exists audit_log_staff_read on public.audit_log;
create policy audit_log_staff_read on public.audit_log
  for select to authenticated
  using (public.is_staff());

drop policy if exists audit_log_insert on public.audit_log;
create policy audit_log_insert on public.audit_log
  for insert to authenticated
  with check (true);

-- Deliberately no UPDATE or DELETE policy, for any role. An audit trail that
-- can be edited is not an audit trail.

-- ============================================================================
-- Remaining privileges
-- ============================================================================
grant select, update            on public.profiles              to authenticated;
-- Write privileges here are gated to admins by user_roles_admin_manage.
grant select, insert, update, delete on public.user_roles       to authenticated;
grant select, insert, update, delete on public.applicant_profiles to authenticated;
grant select, insert, update    on public.job_applications      to authenticated;

grant select, insert, update, delete on public.assistant_conversations to anon, authenticated;
grant select, insert, update, delete on public.assistant_messages      to anon, authenticated;

-- Read and append only. No UPDATE or DELETE privilege at all, so the absent
-- policies are backed by an absent grant rather than resting on policy alone.
grant select, insert            on public.audit_log             to authenticated;

-- Views inherit the RLS of their underlying tables, but still need their own
-- SELECT privilege.
grant select on public.search_index to anon, authenticated;
grant select on public.searchable   to anon, authenticated;

-- The migration ledger: operational metadata, readable by nobody in the
-- application. Left without RLS (see the note at the top of this file) so the
-- deploying role can always reach it; kept private by having no grant at all.
do $$
begin
  if to_regclass('public.schema_migrations') is not null then
    revoke all on public.schema_migrations from anon, authenticated;
  end if;
end $$;
