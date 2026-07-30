-- ============================================================================
-- Production-safe verification. Reads only — writes nothing, deletes nothing.
-- ============================================================================
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/02_verify_readonly.sql
--
-- 01_verify.sql is the fuller suite, but it inserts rows (including into
-- auth.users) and does not clean all of them up. Run that against a throwaway
-- database; run this one against anything.
-- ============================================================================

\echo '== Migrations =='
select version, name, execution_ms, applied_at::timestamp(0)
from public.schema_migrations order by version;

\echo ''
\echo '== Content =='
select
  (select count(*) from public.services)           as services,
  (select count(*) from public.products)           as products,
  (select count(*) from public.programs)           as programmes,
  (select count(*) from public.team_members)       as team,
  (select count(*) from public.blog_posts)         as posts,
  (select count(*) from public.case_studies)       as cases,
  (select count(*) from public.events)             as events,
  (select count(*) from public.job_postings)       as jobs,
  (select count(*) from public.documents)          as documents,
  (select count(*) from public.portfolio_projects) as portfolio,
  (select count(*) from public.search_index)       as searchable;

-- ── Structure ───────────────────────────────────────────────────────────────
do $$
declare n integer;
begin
  select count(*) into n
  from pg_class c join pg_namespace n2 on n2.oid = c.relnamespace
  where n2.nspname = 'public' and c.relkind = 'r';
  if n < 55 then
    raise exception 'expected 56+ public tables, found %', n;
  end if;
  raise notice 'OK  % public tables', n;

  select count(*) into n from pg_policy;
  if n < 120 then
    raise exception 'expected 120+ policies, found %', n;
  end if;
  raise notice 'OK  % RLS policies', n;
end $$;

-- ── RLS on every table except the runner's ledger ───────────────────────────
do $$
declare bad text;
begin
  select string_agg(c.relname, ', ') into bad
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
    and c.relname <> 'schema_migrations'
    and not (c.relrowsecurity and c.relforcerowsecurity);
  if bad is not null then
    raise exception 'Tables without forced RLS: %', bad;
  end if;
  raise notice 'OK  every table has RLS enabled and forced';
end $$;

do $$
declare bad text;
begin
  select string_agg(c.relname, ', ') into bad
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
    and c.relname <> 'schema_migrations'
    and not exists (select 1 from pg_policy p where p.polrelid = c.oid);
  if bad is not null then
    raise exception 'RLS enabled but no policies: %', bad;
  end if;
  raise notice 'OK  every table carries at least one policy';
end $$;

-- ── The ledger must not be reachable by the application roles ───────────────
do $$
declare leaked text;
begin
  select string_agg(distinct privilege_type, ', ') into leaked
  from information_schema.table_privileges
  where table_schema = 'public' and table_name = 'schema_migrations'
    and grantee in ('anon', 'authenticated');
  if leaked is not null then
    raise exception 'anon/authenticated can % on schema_migrations', leaked;
  end if;
  raise notice 'OK  schema_migrations is not reachable by anon or authenticated';
end $$;

-- ── Nothing sensitive is readable by anon ───────────────────────────────────
-- Checked via the privilege catalogue rather than by switching role, so this
-- stays read-only and safe to run anywhere.
do $$
declare bad text;
begin
  select string_agg(table_name || ':' || privilege_type, ', ') into bad
  from information_schema.table_privileges
  where table_schema = 'public'
    and grantee = 'anon'
    and table_name in (
      'contact_submissions', 'leads', 'download_requests', 'event_registrations',
      'partner_applications', 'onboarding_requests', 'newsletter_subscriptions',
      'profiles', 'user_roles', 'applicant_profiles', 'job_applications', 'audit_log'
    )
    and privilege_type <> 'INSERT';   -- anon submitting a form is the design
  if bad is not null then
    raise exception 'anon has more than INSERT on private tables: %', bad;
  end if;
  raise notice 'OK  anon holds nothing beyond INSERT on private tables';
end $$;

-- ── Views must not read around the caller's RLS ─────────────────────────────
do $$
declare bad text;
begin
  select string_agg(c.relname, ', ') into bad
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'v'
    and not coalesce(
      (select option_value::boolean
       from pg_options_to_table(c.reloptions)
       where option_name = 'security_invoker'),
      false
    );
  if bad is not null then
    raise exception 'views without security_invoker: %', bad;
  end if;
  raise notice 'OK  all views are security_invoker';
end $$;

-- ── Search ──────────────────────────────────────────────────────────────────
\echo ''
\echo '== search_site(''placement readiness'') =='
select kind, title, href from public.search_site('placement readiness', 5);

do $$
begin
  if (select count(*) from public.search_site('lare drive', 5)) = 0 then
    raise exception 'search returned nothing for "lare drive"';
  end if;
  raise notice 'OK  search works';
end $$;

-- ── Unpublishable content is genuinely held back ────────────────────────────
do $$
declare n integer;
begin
  select count(*) into n from public.testimonials where status = 'published';
  if n > 0 then
    raise exception '% testimonials are published without consent review', n;
  end if;
  raise notice 'OK  no testimonial is published (awaiting consent)';

  select count(*) into n from public.documents where is_published;
  if n > 0 then
    raise exception '% documents are published without a file', n;
  end if;
  raise notice 'OK  no document is published (awaiting files)';
end $$;

\echo ''
\echo 'Read-only verification passed.'
