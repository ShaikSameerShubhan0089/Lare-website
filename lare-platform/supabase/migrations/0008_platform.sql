-- ============================================================================
-- 0008 — Platform: assistant, audit trail, unified search
-- ============================================================================

-- ── Site assistant ──────────────────────────────────────────────────────────
-- Today /api/assistant is a keyword router. These tables exist so that when it
-- is wired to a real model, the conversation history has somewhere to go
-- without another migration.
create table if not exists public.assistant_conversations (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid references public.profiles (id) on delete set null,
  -- Anonymous visitors get a client-generated session id instead of a profile.
  session_id  text,
  started_at  timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),

  constraint assistant_conversation_has_actor check (
    profile_id is not null or session_id is not null
  )
);

create index if not exists assistant_conversations_session_idx
  on public.assistant_conversations (session_id);

create table if not exists public.assistant_messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.assistant_conversations (id) on delete cascade,
  role            text not null check (role in ('user', 'assistant')),
  content         text not null,
  -- Pages the assistant pointed at: [{ "label": ..., "href": ... }]
  links           jsonb not null default '[]'::jsonb,
  created_at      timestamptz not null default now()
);

create index if not exists assistant_messages_conversation_idx
  on public.assistant_messages (conversation_id, created_at);

-- ── Audit log ───────────────────────────────────────────────────────────────
-- Back-office writes change other people's data — who changed a candidate's
-- status, and when, needs to be answerable.
create table if not exists public.audit_log (
  id          bigint generated always as identity primary key,
  actor_id    uuid references public.profiles (id) on delete set null,
  action      text not null,
  entity      text not null,
  entity_id   text,
  before      jsonb,
  after       jsonb,
  ip_address  inet,
  created_at  timestamptz not null default now()
);

create index if not exists audit_log_entity_idx on public.audit_log (entity, entity_id);
create index if not exists audit_log_actor_idx on public.audit_log (actor_id, created_at desc);

comment on table public.audit_log is
  'Append-only. RLS grants no UPDATE or DELETE to any role, including admin.';

-- ── Unified search ──────────────────────────────────────────────────────────
-- frontend/content/search-index.ts derives the ⌘K index from the content
-- modules. Once content lives in the database, this view is the equivalent —
-- one row per searchable thing, with the same shape the client already expects.
create or replace view public.search_index as
  select
    'service'::text                  as kind,
    s.name                           as title,
    '/services/' || s.slug           as href,
    'Services'::text                 as section,
    concat_ws(' ', s.tagline, s.intro, array_to_string(s.audiences, ' ')) as body
  from public.services s
  where s.status = 'published'

  union all
  select
    'product',
    p.name,
    '/products/' || p.slug,
    'Products',
    concat_ws(' ', p.tagline, p.intro, p.category)
  from public.products p
  where p.content_status = 'published'

  union all
  select
    'programme',
    pr.name,
    '/programs/' || pr.slug,
    'Programmes',
    concat_ws(' ', pr.full_name, pr.partner, pr.summary)
  from public.programs pr
  where pr.content_status = 'published'

  union all
  select
    'post',
    b.title,
    '/knowledge/blog/' || b.slug,
    'Blog',
    concat_ws(' ', b.standfirst, b.category, b.author)
  from public.blog_posts b
  where b.status = 'published'

  union all
  select
    'case-study',
    c.title,
    '/success-stories/' || c.slug,
    'Case studies',
    concat_ws(' ', c.client, c.sector, c.service, c.challenge)
  from public.case_studies c
  where c.status = 'published'

  union all
  select
    'event',
    e.title,
    '/events/' || e.slug,
    'Events',
    concat_ws(' ', e.event_type::text, e.location, e.audience, e.summary)
  from public.events e
  where e.status = 'published'

  union all
  select
    'job',
    j.title,
    '/careers/' || j.slug,
    'Careers',
    concat_ws(' ', j.department, j.location, j.employment_type::text, j.experience, j.summary)
  from public.job_postings j
  where j.is_active

  union all
  select
    'project',
    pp.title,
    '/portfolio',
    'Portfolio',
    concat_ws(' ', pp.category, pp.sector, pp.body, array_to_string(pp.stack, ' '))
  from public.portfolio_projects pp
  where pp.status = 'published';

comment on view public.search_index is
  'Database equivalent of frontend/content/search-index.ts. Same row shape, so the ⌘K client needs no change beyond its data source.';

-- A view runs with its owner's privileges by default, which means it reads
-- through the RLS of the underlying tables rather than applying the caller's.
-- These views already filter to published rows, so nothing leaks today — but
-- that is one careless edit away from being untrue. Make the caller's policies
-- apply, so the view cannot become a way around them.
alter view public.search_index set (security_invoker = on);

-- The weighted tsvector, computed once here rather than repeated at every call
-- site. Title matches outrank body matches.
create or replace view public.searchable as
  select
    s.kind,
    s.title,
    s.href,
    s.section,
    setweight(to_tsvector('english', coalesce(s.title, '')), 'A')
      || setweight(to_tsvector('english', coalesce(s.body, '')), 'B') as document
  from public.search_index s;

alter view public.searchable set (security_invoker = on);

-- Ranked search over that view. websearch_to_tsquery so a visitor can type
-- naturally ("lare drive proctoring") rather than tsquery syntax.
--
-- websearch_to_tsquery ANDs every term, which is right for precision and wrong
-- for a site this size: "data analytics training" matches nothing, because no
-- single page happens to contain all three lexemes, and the visitor sees an
-- empty page for a query the site clearly answers. So we run the strict query
-- first and fall back to an OR of the same terms only when it finds nothing.
-- Ranking still puts the pages matching the most terms at the top, so the
-- fallback degrades the ordering rather than the relevance.
create or replace function public.search_site(q text, max_results integer default 20)
returns table (kind text, title text, href text, section text, rank real)
language plpgsql
stable
as $$
declare
  strict_q tsquery := websearch_to_tsquery('english', q);
  loose_q  tsquery;
  found    integer;
begin
  return query
    select s.kind, s.title, s.href, s.section,
           ts_rank(s.document, strict_q) as rank
    from public.searchable s
    where s.document @@ strict_q
    order by rank desc, s.title
    limit greatest(max_results, 1);

  get diagnostics found = row_count;
  if found > 0 then
    return;
  end if;

  -- Same terms, OR'd. `|` is not valid websearch syntax, so build it from the
  -- parsed strict query rather than by string surgery on the user's input.
  select coalesce(
           replace(strict_q::text, ' & ', ' | ')::tsquery,
           strict_q
         )
    into loose_q;

  if loose_q is null or loose_q::text = '' then
    return;
  end if;

  return query
    select s.kind, s.title, s.href, s.section,
           ts_rank(s.document, loose_q) as rank
    from public.searchable s
    where s.document @@ loose_q
    order by rank desc, s.title
    limit greatest(max_results, 1);
end;
$$;

comment on function public.search_site(text, integer) is
  'Strict (AND) match first, falling back to OR of the same terms when the strict query returns nothing.';
