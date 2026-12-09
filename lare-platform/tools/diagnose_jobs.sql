-- Read-only diagnostic for the /api/jobs 500 on the live database.
--
-- Changes nothing: the whole script runs inside a READ ONLY transaction that
-- ends in ROLLBACK, so any accidental write would be refused by Postgres.
-- Run it in the Supabase SQL editor, or:
--   psql "$DATABASE_URL" -f tools/diagnose_jobs.sql
-- Send back the output (it contains no personal data: job postings only,
-- no applicants).
--
-- What it checks, against what backend/models.py and JobPostingOut expect:
--   1. every column the API selects exists, with the expected type
--   2. the employment_type enum exists
--   3. no row breaks the response schema (NULL in a NOT NULL field, NULL
--      arrays, or text[] columns stored one character per element by the old
--      init_db.py bug fixed in commit e5e1ecd)
--   4. which migrations the live database has recorded

begin transaction read only;

-- 1. Columns the API needs, and whether each is present.
select
  expected.column_name,
  expected.expected_type,
  c.data_type   as actual_type,
  c.udt_name    as actual_udt,
  c.is_nullable as actual_nullable,
  case when c.column_name is null then 'MISSING' else 'ok' end as status
from (values
  ('id', 'uuid'), ('slug', 'text/varchar'), ('title', 'text/varchar'),
  ('department', 'text/varchar'), ('location', 'text/varchar'),
  ('employment_type', 'USER-DEFINED employment_type'),
  ('experience', 'text/varchar'), ('summary', 'text'), ('description', 'text'),
  ('responsibilities', 'ARRAY _text'), ('requirements', 'ARRAY _text'),
  ('nice_to_have', 'ARRAY _text'), ('is_active', 'boolean'),
  ('posted_on', 'date'), ('closes_on', 'date'),
  ('created_at', 'timestamptz'), ('updated_at', 'timestamptz')
) as expected(column_name, expected_type)
left join information_schema.columns c
  on c.table_schema = 'public'
 and c.table_name = 'job_postings'
 and c.column_name = expected.column_name
order by status desc, expected.column_name;

-- 2. The enum type behind employment_type.
select t.typname, array_agg(e.enumlabel order by e.enumsortorder) as labels
from pg_type t
join pg_enum e on e.enumtypid = t.oid
where t.typname = 'employment_type'
group by t.typname;

-- 3. Rows that would fail the response schema. Run only if step 1 shows no
--    MISSING columns (otherwise this query itself errors, which is also the answer).
select
  slug,
  is_active,
  title is null                                   as title_null,
  created_at is null                              as created_at_null,
  responsibilities is null                        as responsibilities_null,
  requirements is null                            as requirements_null,
  nice_to_have is null                            as nice_to_have_null,
  -- The init_db bug stored each text[] as single characters: many one-char elements.
  (select count(*) from unnest(requirements) x where length(x) = 1)     as requirements_one_char_items,
  (select count(*) from unnest(responsibilities) x where length(x) = 1) as responsibilities_one_char_items,
  cardinality(requirements)                       as requirements_len
from public.job_postings
order by is_active desc, slug;

-- 4. Migrations recorded by tools/migrate.py. The repository has 0000–0011;
--    any version missing here was never applied to this database.
select version from public.schema_migrations order by version;

rollback;
