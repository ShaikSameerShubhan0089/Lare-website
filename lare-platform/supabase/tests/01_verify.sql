-- ============================================================================
-- Post-migration verification. Run after applying 0001–0011.
-- ============================================================================
-- Every check raises an exception on failure, so `psql -v ON_ERROR_STOP=1`
-- turns this file into a pass/fail gate.
-- ============================================================================

\echo '== Row counts =='
select
  (select count(*) from public.services)            as services,
  (select count(*) from public.service_offerings)   as offerings,
  (select count(*) from public.products)            as products,
  (select count(*) from public.product_features)    as features,
  (select count(*) from public.product_pricing_tiers) as pricing,
  (select count(*) from public.programs)            as programmes,
  (select count(*) from public.program_outcomes)    as prog_outcomes,
  (select count(*) from public.blog_posts)          as posts,
  (select count(*) from public.case_studies)        as cases,
  (select count(*) from public.events)              as events,
  (select count(*) from public.job_postings)        as jobs,
  (select count(*) from public.team_members)        as team,
  (select count(*) from public.documents)           as documents,
  (select count(*) from public.portfolio_projects)  as portfolio;

-- ── 1. Every table has RLS enabled ──────────────────────────────────────────
-- schema_migrations is the one deliberate exception: it is the migration
-- runner's ledger, and forcing RLS on it can lock the deploying role out of the
-- table it needs in order to deploy. It is kept private by grant, not by RLS.
do $$
declare bad text;
begin
  select string_agg(c.relname, ', ')
    into bad
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
    and c.relname <> 'schema_migrations'
    and not (c.relrowsecurity and c.relforcerowsecurity);
  if bad is not null then
    raise exception 'Tables without forced RLS: %', bad;
  end if;
  raise notice 'OK  every public table has RLS enabled and forced';
end $$;

-- ...and that exception must genuinely be unreachable by the application roles.
do $$
declare leaked text;
begin
  select string_agg(privilege_type, ', ')
    into leaked
  from information_schema.table_privileges
  where table_schema = 'public'
    and table_name = 'schema_migrations'
    and grantee in ('anon', 'authenticated');
  if leaked is not null then
    raise exception 'anon/authenticated can % on schema_migrations', leaked;
  end if;
  raise notice 'OK  schema_migrations is not reachable by anon or authenticated';
end $$;

-- ── 2. No table is RLS-enabled but policy-less ──────────────────────────────
-- An enabled table with no policies denies everything — safe, but almost always
-- an oversight rather than a decision.
do $$
declare bad text;
begin
  select string_agg(c.relname, ', ')
    into bad
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
    and c.relname <> 'schema_migrations'
    and not exists (select 1 from pg_policy p where p.polrelid = c.oid);
  if bad is not null then
    raise exception 'RLS enabled but no policies: %', bad;
  end if;
  raise notice 'OK  every table carries at least one policy';
end $$;

-- ── 3. The singletons are singletons ────────────────────────────────────────
do $$
begin
  if (select count(*) from public.site_settings) <> 1 then
    raise exception 'site_settings is not a singleton';
  end if;
  begin
    insert into public.site_settings (id, name, short_name, tagline, description, url, email)
    values (false, 'x', 'x', 'x', 'x', 'x', 'x@example.com');
    raise exception 'site_settings accepted a second row — singleton check is not working';
  exception when check_violation then
    raise notice 'OK  site_settings rejects a second row';
  end;
end $$;

-- ── 4. Testimonials cannot be published without consent ─────────────────────
do $$
begin
  begin
    update public.testimonials set status = 'published' where consent_given = false;
    raise exception 'a testimonial was published without consent';
  exception when check_violation then
    raise notice 'OK  testimonials_needs_consent blocks publication without consent';
  end;
end $$;

-- ── 5. Duplicate general job applications are impossible ────────────────────
do $$
declare uid uuid;
begin
  insert into auth.users (email) values ('rls-test@example.com') returning id into uid;
  -- handle_new_user should have created the profile.
  if not exists (select 1 from public.profiles where id = uid) then
    raise exception 'handle_new_user did not create a profile row';
  end if;
  raise notice 'OK  auth.users insert propagates to profiles';

  insert into public.job_applications (profile_id, job_id) values (uid, null);
  begin
    insert into public.job_applications (profile_id, job_id) values (uid, null);
    raise exception 'a duplicate general application was accepted';
  exception when unique_violation then
    raise notice 'OK  job_applications_unique_general blocks repeat general applications';
  end;

  delete from public.job_applications where profile_id = uid;
  delete from auth.users where id = uid;
end $$;

-- ── 6. Search works ─────────────────────────────────────────────────────────
\echo '== search_site(''proctoring'') =='
select kind, title, href from public.search_site('proctoring', 5);

\echo '== search_site(''data analytics training'') =='
select kind, title, href from public.search_site('data analytics training', 5);

do $$
begin
  if (select count(*) from public.search_index) < 20 then
    raise exception 'search_index is suspiciously small: %', (select count(*) from public.search_index);
  end if;
  raise notice 'OK  search_index has % rows', (select count(*) from public.search_index);

  -- A single-word query must match on precision.
  if (select count(*) from public.search_site('proctoring', 10)) = 0 then
    raise exception 'search found nothing for "proctoring"';
  end if;
  raise notice 'OK  strict search matches';

  -- A multi-word query whose terms are spread across pages must still return
  -- something, via the OR fallback, rather than an empty page.
  if (select count(*) from public.search_site('data analytics training', 10)) = 0 then
    raise exception 'OR fallback did not fire for "data analytics training"';
  end if;
  raise notice 'OK  OR fallback returns results for a multi-term query';

  -- Nonsense must still return nothing rather than the whole site.
  if (select count(*) from public.search_site('zzzqqxx', 10)) <> 0 then
    raise exception 'search returned results for a nonsense query';
  end if;
  raise notice 'OK  nonsense query returns nothing';
end $$;

-- ── 7. Seat maths ───────────────────────────────────────────────────────────
do $$
declare v_slug text; cap integer; remaining integer;
begin
  -- v_slug, not slug: an unprefixed variable name that matches a column name is
  -- resolved as the column inside the query and silently misbehaves.
  select e.slug, e.capacity into v_slug, cap
  from public.events e order by e.starts_on limit 1;
  remaining := public.event_seats_remaining(v_slug);
  if remaining <> cap then
    raise exception 'empty event should have % seats, reported %', cap, remaining;
  end if;

  insert into public.event_registrations (event_slug, name, email, phone, organisation, role)
  values (v_slug, 'Test Person', 'seat-test@example.com', '0000000000', 'Test Org', 'Student');

  if public.event_seats_remaining(v_slug) <> cap - 1 then
    raise exception 'seat count did not decrement';
  end if;

  begin
    insert into public.event_registrations (event_slug, name, email, phone, organisation, role)
    values (v_slug, 'Test Person', 'seat-test@example.com', '0000000000', 'Test Org', 'Student');
    raise exception 'duplicate registration was accepted';
  exception when unique_violation then
    raise notice 'OK  duplicate event registration rejected';
  end;

  delete from public.event_registrations where email = 'seat-test@example.com';
  raise notice 'OK  event_seats_remaining tracks registrations';
end $$;

-- ── 8. RLS behaves for an anonymous visitor ─────────────────────────────────
-- Seed one row to attempt reading back.
insert into public.contact_submissions (first_name, last_name, email, subject, message)
values ('Priya', 'Rao', 'priya@example.com', 'Enquiry', 'This is a long enough message.');

-- An explicit transaction, because psql runs in autocommit and SET LOCAL
-- outside a transaction block is a no-op that only warns. Without this the role
-- never changes, every query below runs as the superuser — which bypasses RLS
-- entirely — and the whole section passes without testing anything.
begin;
set local role anon;

-- Confirm the role actually changed before trusting anything that follows.
do $$
begin
  if current_user <> 'anon' then
    raise exception 'expected to be running as anon, but current_user is %', current_user;
  end if;
  raise notice 'OK  running as %', current_user;
end $$;

do $$
declare n integer;
begin
  if (select count(*) from public.services) = 0 then
    raise exception 'anon cannot read published services';
  end if;
  raise notice 'OK  anon reads published services';

  -- "Hidden" can mean either outcome, and both are correct: the grant may be
  -- absent (permission denied) or present with RLS filtering every row away
  -- (zero rows). Only returning data is a failure.
  begin
    select count(*) into n from public.contact_submissions;
    if n <> 0 then
      raise exception 'ANON CAN READ CONTACT SUBMISSIONS — leak of % rows', n;
    end if;
    raise notice 'OK  anon sees no contact submissions (RLS)';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot read contact submissions (no grant)';
  end;

  begin
    select count(*) into n from public.testimonials;
    if n <> 0 then
      raise exception 'anon can read % unconsented testimonials', n;
    end if;
    raise notice 'OK  anon sees no draft testimonials (RLS)';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot read testimonials (no grant)';
  end;

  begin
    select count(*) into n from public.profiles;
    if n <> 0 then
      raise exception 'anon can read % profiles', n;
    end if;
    raise notice 'OK  anon sees no profiles (RLS)';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot read profiles (no grant)';
  end;

  begin
    select count(*) into n from public.job_applications;
    if n <> 0 then
      raise exception 'anon can read % job applications', n;
    end if;
    raise notice 'OK  anon sees no job applications (RLS)';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot read job applications (no grant)';
  end;
end $$;

-- anon must still be able to submit the public forms.
insert into public.contact_submissions (first_name, last_name, email, subject, message)
values ('Anon', 'Visitor', 'anon@example.com', 'Hello', 'Submitted as the anon role.');

do $$
begin
  raise notice 'OK  anon can insert a contact submission';
end $$;

do $$
begin
  begin
    delete from public.contact_submissions;
    raise exception 'anon deleted contact submissions';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot delete contact submissions';
  end;
end $$;

-- anon must not be able to write content either.
do $$
begin
  begin
    update public.services set name = 'Hijacked';
    raise exception 'anon updated a service';
  exception when insufficient_privilege then
    raise notice 'OK  anon cannot update content';
  end;
end $$;

rollback;

do $$
begin
  if current_user = 'anon' then
    raise exception 'role did not reset after rollback';
  end if;
  raise notice 'OK  back to % after rollback', current_user;
end $$;

reset role;

\echo ''
\echo 'All verification checks passed.'
