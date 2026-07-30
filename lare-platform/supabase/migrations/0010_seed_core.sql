-- ============================================================================
-- 0010 — Seed: company identity and people
-- ============================================================================
-- Real, company-supplied data. Idempotent: safe to re-run.
--
-- The catalogue (services, products, programmes, posts, events, jobs …) is
-- seeded by 0011, which is GENERATED from frontend/content/*.ts by
-- tools/export_content_to_sql.mjs. Do not hand-edit that file — regenerate it.
-- ============================================================================

-- ── Site settings ───────────────────────────────────────────────────────────
insert into public.site_settings (
  id, name, short_name, tagline, promise, description, url, email,
  phone, address_line1, address_line2, country_code, founded_year, social
) values (
  true,
  'LARE Cloud Solutions',
  'LARE',
  'Industry × Academia',
  array[
    'We prepare students.',
    'We empower institutions.',
    'We enable employers.'
  ],
  'LARE Cloud Solutions is an industry-academia technology company. We build the platforms, run the training, and operate the hiring infrastructure that connect Indian classrooms to Indian industry.',
  'https://lareitcloudsolutions.com',
  'info.market@lareitcloudsolutions.com',
  null,  -- not published; see TODO-CONTENT.md
  '19-11-530/2, opp. Hosanna Ministries',
  'Guntur, Andhra Pradesh 522007, India',
  'IN',
  2024,
  '{"linkedin": "https://www.linkedin.com/company/lare-cloud-solutions/"}'::jsonb
)
on conflict (id) do update set
  name          = excluded.name,
  short_name    = excluded.short_name,
  tagline       = excluded.tagline,
  promise       = excluded.promise,
  description   = excluded.description,
  url           = excluded.url,
  email         = excluded.email,
  address_line1 = excluded.address_line1,
  address_line2 = excluded.address_line2,
  founded_year  = excluded.founded_year,
  social        = excluded.social;

-- ── Headline statistics ─────────────────────────────────────────────────────
delete from public.site_stats;
insert into public.site_stats (label, value, suffix, note, sort_order) values
  ('Students trained',     13786, '+',  'Across campus and industry programmes',   1),
  ('Partner institutions',     6, null, 'Engineering, degree and women''s colleges', 2),
  ('Hiring drives run',       10, null, 'Campus and walk-in',                       3),
  ('Programme completion',    95, '%',  'Cohort average',                           4);

-- ── Narrative ───────────────────────────────────────────────────────────────
insert into public.company_narrative (id, story_standfirst, story_body, vision, mission)
values (
  true,
  'LARE exists because the distance between an Indian classroom and an Indian workplace is longer than either side admits.',
  array[
    'A student finishes four years of engineering with a good transcript and no evidence they can build anything. A recruiter interviews forty of them and hires three, then concludes the batch was weak. A head of department knows the curriculum is dated but has no budget, no faculty bandwidth, and no way to prove the problem to a management that sees full attendance and passing marks.',
    'Everyone in that chain is behaving rationally. The chain still produces a bad outcome.',
    'We started by running training programmes on campuses, which taught us that training alone changes very little — a good programme with no way to measure or transmit its results is just a better-spent semester. So we built the measurement layer, which became LARE LMS. Then we found the hiring end was failing for the same reason, and built LARE Drive.',
    'The company now sits across all three: we prepare students, we give institutions the instruments to see what is actually happening, and we run the hiring infrastructure that lets employers act on it.'
  ],
  'An Indian graduate''s employability should be a function of what they can do, visible to anyone who needs to know it — not of which college they attended or who they know.',
  'To build the platforms, run the programmes and operate the hiring infrastructure that make capability legible: to the student who has it, the institution producing it, and the employer looking for it.'
)
on conflict (id) do update set
  story_standfirst = excluded.story_standfirst,
  story_body       = excluded.story_body,
  vision           = excluded.vision,
  mission          = excluded.mission;

-- ── Values ──────────────────────────────────────────────────────────────────
delete from public.company_values;
insert into public.company_values (name, body, sort_order) values
  ('Evidence over assertion', 'A claim about a student, a programme or a product should be backed by something inspectable. This is why our certificates link to artefacts and our proctoring flags are reviewed by people.', 1),
  ('Say what we won''t do', 'Every proposal we write includes the scope we are declining and why. An engagement that quietly expands past what a client can absorb helps nobody.', 2),
  ('Build for the worse network', 'Our software is designed against a tier-three campus connection, not an office fibre line. If it only works in good conditions, it does not work.', 3),
  ('Transfer the capability', 'Faculty development runs alongside delivery; consulting engagements end with runbooks and training. We would rather be re-hired than depended upon.', 4),
  ('Small numbers we can defend', 'We would rather report a smaller placement figure we can substantiate than a larger one assembled generously. The sector has enough of the latter.', 5),
  ('The student is the point', 'Institutions and employers are who we invoice. Students are who the work is for, and when those interests diverge we resolve it in the student''s favour.', 6);

-- ── Milestones ──────────────────────────────────────────────────────────────
delete from public.milestones;
insert into public.milestones (year, title, body, sort_order) values
  ('2024', 'LARE Cloud Solutions founded', 'Started in Guntur, Andhra Pradesh, as an AWS and AI/ML services practice working with healthcare, life sciences and education clients.', 1),
  ('2024', 'ProEdge launched', 'Real-world AWS, DevOps, Data and AI/ML training and mentorship — the programme that became the company''s campus training practice.', 2),
  ('2024', 'First campus programmes', 'MSME-ESDP web development training at Vagdevi College and AI/ML industrial training at Krishnaveni Degree College.', 3),
  ('2025', 'CITD-ESDP data analyst programme', 'Technical skilling delivery under the Central Institute of Tool Design, Ministry of MSME, at Eswar Engineering College.', 4),
  ('2025', 'AWS and data workshops across colleges', 'AWS workshops at R.V.R. & J.C. College of Engineering, a data science awareness programme at Guntur Women''s College, and faculty AI-tools workshops at Vagdevi College.', 5),
  ('2025', 'Recognised as a Future Start-up', 'Vidya Verse recognised at the RTIH Leaders Lens programme, drawing a strong response from RTIH CEO Dhatri Reddy.', 6),
  ('2025', 'Industry hiring partnership', 'Partnership secured promising 20–40 employment opportunities for programme graduates.', 7),
  ('2026', 'Four products in the portfolio', 'LARE LMS and LARE Drive in production; Vidya Verse in pilot with Andhra Pradesh government schools; Sarkari Quest in development.', 8);

-- ── Team photographs ────────────────────────────────────────────────────────
-- Generated by tools/make_team_photos.py into frontend/public/team/.
-- Move these into a Supabase Storage bucket named 'public' at the same paths.
insert into public.media_assets (bucket, path, alt, width, height, mime_type) values
  ('public', 'team/shiva-naga-teja.jpg', 'Shiva Naga Teja A, Founder & Chief Executive Officer', 640, 800, 'image/jpeg'),
  ('public', 'team/sameer-shaik.jpg',    'Sameer Shaik, Director of AI Strategy & Technology',    640, 800, 'image/jpeg'),
  ('public', 'team/babu-shaik.jpg',      'Babu Kottacheruvu Shaik, Director — Software Engineering, Operations & Business Development', 640, 800, 'image/jpeg'),
  ('public', 'team/sumanth-k.jpg',       'Sumanth K, Co-founder & Chief Adviser',                 640, 800, 'image/jpeg'),
  ('public', 'team/srikanth-k.jpg',      'Srikanth K, Co-founder & Adviser',                      640, 800, 'image/jpeg')
on conflict (bucket, path) do update set alt = excluded.alt;

-- ── Team ────────────────────────────────────────────────────────────────────
insert into public.team_members (slug, name, role, sub, initials, expertise, committee, photo_id, sort_order)
select v.slug, v.name, v.role, v.sub, v.initials, v.expertise, v.committee::public.committee, m.id, v.sort_order
from (values
  ('shiva-naga-teja', 'Shiva Naga Teja A', 'Founder & Chief Executive Officer', 'Founding Committee', 'ST',
   array['Strategy', 'ProEdge', 'Government programmes'], 'founding', 'team/shiva-naga-teja.jpg', 1),
  ('sameer-shaik', 'Sameer Shaik', 'Director of AI Strategy & Technology', 'Founding Committee', 'SS',
   array['AI strategy', 'Platform architecture', 'Applied ML'], 'founding', 'team/sameer-shaik.jpg', 2),
  ('babu-shaik', 'Babu Kottacheruvu Shaik', 'Director — Software Engineering, Operations & Business Development', 'Founding Committee', 'BK',
   array['Software engineering', 'Operations', 'Business development'], 'founding', 'team/babu-shaik.jpg', 3),
  ('sumanth-k', 'Sumanth K', 'Co-founder & Chief Adviser', 'Advisory Committee', 'SK',
   array['Chief adviser', 'Strategy', 'Governance'], 'advisory', 'team/sumanth-k.jpg', 1),
  ('srikanth-k', 'Srikanth K', 'Co-founder & Adviser', 'Advisory Committee', 'SK',
   array['Advisory', 'Strategy'], 'advisory', 'team/srikanth-k.jpg', 2)
) as v(slug, name, role, sub, initials, expertise, committee, photo_path, sort_order)
left join public.media_assets m on m.bucket = 'public' and m.path = v.photo_path
on conflict (slug) do update set
  name       = excluded.name,
  role       = excluded.role,
  sub        = excluded.sub,
  expertise  = excluded.expertise,
  committee  = excluded.committee,
  photo_id   = excluded.photo_id,
  sort_order = excluded.sort_order;

-- ── Partner categories ──────────────────────────────────────────────────────
delete from public.partner_categories;
insert into public.partner_categories (name, body, examples, sort_order) values
  ('Educational institutions',
   'Colleges running LARE programmes — web development, data analytics, AI/ML and AWS, plus faculty development.',
   array['Vagdevi College', 'Eswar Engineering College', 'Krishnaveni Degree College', 'R.V.R. & J.C. College of Engineering', 'Guntur Women''s College'], 1),
  ('Government bodies',
   'Central institutes and departmental programmes, plus a pilot in state school education.',
   array['CITD (Ministry of MSME)', 'MSME-ESDP', 'MSME RAMP', 'Andhra Pradesh government schools — pilot'], 2),
  ('Industry associations',
   'Sector bodies and chambers through which cluster programmes are delivered.',
   array[]::text[], 3),
  ('Technology partners',
   'Cloud, infrastructure and tooling partners underpinning our platforms.',
   array['AWS'], 4),
  ('Corporate clients',
   'Employers hiring through LARE Drive or engaging our consulting practice.',
   array[]::text[], 5);

-- ── Portals ─────────────────────────────────────────────────────────────────
delete from public.portals;
insert into public.portals (label, href, product, description, audience, is_internal, sort_order) values
  ('Student Portal', 'https://lms.lareitcloudsolutions.com', 'LARE LMS', 'Learning tracks, live projects, certificates and your AI mentor.', 'Students & interns', false, 1),
  ('College Portal', 'https://lms.lareitcloudsolutions.com/institution', 'LARE LMS', 'Cohort management, faculty oversight, placement readiness analytics.', 'Institutions', false, 2),
  ('Company Portal', 'https://drive.lareitcloudsolutions.com', 'LARE Drive', 'Create drives, run assessments, review candidates, close roles.', 'Employers & recruiters', false, 3),
  ('Trainer Portal', 'https://lms.lareitcloudsolutions.com/trainer', 'LARE LMS', 'Batch schedules, content delivery, attendance and evaluation.', 'Trainers & faculty', false, 4),
  ('Admin Portal', 'https://admin.lareitcloudsolutions.com', 'Internal', 'Programme operations, billing and cross-platform reporting.', 'LARE staff', true, 5);

-- ── Documents ───────────────────────────────────────────────────────────────
-- Replaces the hardcoded allow-list in backend/routes/downloads.py.
-- is_published stays false until a file exists — enforced by a check constraint.
insert into public.documents (slug, title, kind, format, body, is_gated, sort_order) values
  ('company-profile',       'Company Profile',                 'Corporate', 'PDF', 'Full company profile covering services, products, programmes and delivery capability.', true, 1),
  ('lare-lms-brochure',     'LARE LMS Brochure',               'Product',   'PDF', 'Feature overview, dashboards, deployment model and integration detail.', true, 2),
  ('lare-drive-brochure',   'LARE Drive Brochure',             'Product',   'PDF', 'Assessment engine, proctoring approach, drive operations and reporting.', true, 3),
  ('campus-programmes',     'Campus Programmes Catalogue',     'Services',  'PDF', 'Training tracks, durations, cohort sizes and indicative outcomes for institutions.', true, 4),
  ('government-capability', 'Government Capability Statement', 'Programmes','PDF', 'Delivery credentials, compliance posture and past programme performance.', true, 5),
  ('media-kit',             'Media Kit',                       'Press',     'ZIP', 'Logos, brand guidance, approved boilerplate and leadership photographs.', false, 6)
on conflict (slug) do update set
  title = excluded.title,
  kind  = excluded.kind,
  body  = excluded.body;
