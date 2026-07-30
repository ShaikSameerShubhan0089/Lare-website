-- ============================================================================
-- 0011 — Seed: catalogue and knowledge content
-- ============================================================================
-- GENERATED FILE — do not edit by hand.
--
--   node tools/export_content_to_sql.mjs
--
-- Source: frontend/content/*.ts, which remains the editing surface until a
-- CMS front-end exists. Regenerate after changing any content module.
--
-- Child rows are deleted and reinserted wholesale rather than upserted: they
-- have no natural key, and their order is the content, so reconciling them
-- row by row would be more code for a worse result.
-- No BEGIN/COMMIT here on purpose. tools/migrate.py runs each migration in
-- its own transaction; a COMMIT inside the file would end the runner's
-- transaction early and defeat its rollback-on-failure entirely.
-- ============================================================================

-- ── Services (4) ──────────────────────────────────────────────────
insert into public.services (slug, index_label, name, tagline, intro, problem, approach, audiences, status, published_at, sort_order)
values ('training', '01', 'Industry Training', 'Curriculum that survives contact with the job.', 'We design and deliver technical training for campuses, corporates, faculty and government skill missions — built backwards from the roles people are actually hired into.', 'Most training is measured by attendance. The syllabus is written once, delivered by a generalist, and assessed with a multiple-choice test. Learners leave with a certificate and no evidence they can do the work. Employers discount the certificate accordingly, and the institution has no way to tell which of its students are genuinely ready.', array['Start from live job descriptions in the target sector, not from a textbook index.', 'Every module ends in an artefact — a repository, a deployment, a report — that a hiring manager can inspect.', 'Trainers are practitioners with delivery experience, not career instructors.', 'Assessment is continuous and visible to the institution through LARE LMS.', 'Each cohort''s outcome data feeds back into the next cohort''s curriculum.']::text[], array['Engineering colleges', 'Universities', 'Corporates', 'Government departments', 'Polytechnics']::text[], 'published', now(), 1)
on conflict (slug) do update set
  index_label = excluded.index_label,
  name = excluded.name,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem = excluded.problem,
  approach = excluded.approach,
  audiences = excluded.audiences,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.service_offerings where service_id = (select id from public.services where slug = 'training');
insert into public.service_offerings (service_id, name, summary, detail, duration, format, sort_order)
select p.id, v.*
from public.services p, (values
  ('Corporate Training', 'Role-specific upskilling for engineering and delivery teams.', 'Cloud, DevOps, data engineering, applied AI and secure development, scoped against your stack and delivered around your release calendar.', '2–12 weeks', 'On-site, remote or hybrid', 1),
  ('Campus Training', 'Placement-readiness programmes embedded into the academic calendar.', 'Multi-semester tracks covering fundamentals, applied projects, aptitude and interview practice, with per-student readiness scoring visible to the placement cell.', '1–4 semesters', 'On campus + LMS', 2),
  ('Faculty Development', 'FDPs that leave departments able to teach the content themselves.', 'AICTE-aligned faculty development programmes with lab setup, teaching material, assessment banks and a term of post-programme support.', '5–10 days', 'On campus or at LARE', 3),
  ('AI & Emerging Tech', 'Applied AI for people who ship, not people who present.', 'LLM application development, RAG systems, evaluation, prompt and context engineering, and the operational discipline of running models in production.', '3–8 weeks', 'Cohort-based', 4),
  ('Government Training', 'Large-cohort delivery under public skilling mandates.', 'Programme design, trainer deployment, biometric attendance, compliance reporting and outcome audits for state skill missions and central institutes.', 'Programme-dependent', 'Multi-centre', 5),
  ('Bootcamps & Certification', 'Intensive formats with an assessed credential at the end.', 'Short, high-intensity tracks ending in a proctored assessment on LARE Drive and a verifiable certificate tied to demonstrated work.', '1–6 weeks', 'Full-time or weekend', 6)
) as v(name, summary, detail, duration, format, sort_order)
where p.slug = 'training';
delete from public.service_outcomes where service_id = (select id from public.services where slug = 'training');
insert into public.service_outcomes (service_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.services p, (values
  ('Learners trained', 13786, '+', NULL, 1),
  ('Completion rate', 95, '%', 'Cohort average', 2),
  ('Partner institutions', 6, NULL, NULL, 3),
  ('Programmes delivered', 8, '+', NULL, 4)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'training';
delete from public.service_faqs where service_id = (select id from public.services where slug = 'training');
insert into public.service_faqs (service_id, question, answer, sort_order)
select p.id, v.*
from public.services p, (values
  ('Can you align a programme to AICTE or NEP requirements?', 'Yes. Campus and faculty programmes are mapped to AICTE model curriculum outcomes and NEP 2020 multidisciplinary and vocational credit requirements. We provide the mapping document as part of the proposal so your academic council can review it before approval.', 1),
  ('Who actually delivers the training?', 'Practising engineers and delivery leads who spend most of their year on client work. Every trainer is assessed on a live session before they are put in front of a cohort, and cohort feedback is collected at the midpoint, not just at the end.', 2),
  ('What does the institution get to see during the programme?', 'A live dashboard in LARE LMS showing attendance, module completion, assessment scores and a per-student readiness score. Placement cells use it to decide who to put in front of which recruiter.', 3),
  ('What is the minimum cohort size?', 'Twenty-five for campus programmes and eight for corporate programmes. Below that the economics stop working in your favour and we will usually recommend a blended cohort instead.', 4)
) as v(question, answer, sort_order)
where p.slug = 'training';

insert into public.services (slug, index_label, name, tagline, intro, problem, approach, audiences, status, published_at, sort_order)
values ('internships', '02', 'Internships', 'Real work, supervised, with something to show for it.', 'Structured internship tracks that place students on live problems under practitioner supervision — and produce evidence of capability, not a completion letter.', 'The internship market has largely collapsed into certificate-selling. Students pay for a six-week programme, watch recorded videos, submit a toy project, and receive a PDF. It teaches nothing, proves nothing, and has trained an entire generation of recruiters to ignore the internship line on a résumé.', array['Every intern is assigned to a real problem with a real reviewer and a real deadline.', 'Work happens in version control, in the open, and is code-reviewed.', 'Supervision ratio is capped so reviews are substantive.', 'The output is a portfolio artefact the student owns and can show.', 'Institutions receive a supervisor''s report, not a template certificate.']::text[], array['Students', 'Colleges', 'Placement cells', 'Enterprises hosting interns']::text[], 'published', now(), 2)
on conflict (slug) do update set
  index_label = excluded.index_label,
  name = excluded.name,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem = excluded.problem,
  approach = excluded.approach,
  audiences = excluded.audiences,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.service_offerings where service_id = (select id from public.services where slug = 'internships');
insert into public.service_offerings (service_id, name, summary, detail, duration, format, sort_order)
select p.id, v.*
from public.services p, (values
  ('Short-Term Internship', 'A single scoped deliverable, start to finish.', 'Four to six weeks on one well-defined problem. Suited to summer and winter breaks where the constraint is calendar time.', '4–6 weeks', 'Remote or hybrid', 1),
  ('Long-Term Internship', 'Semester-length placement inside a delivery team.', 'Three to six months embedded in an active project with incremental responsibility, sprint participation and a formal mid-term review.', '3–6 months', 'Hybrid or on-site', 2),
  ('Live Projects', 'Client work, with client stakes.', 'Small teams on a genuine client deliverable under a LARE lead. Scope is real, the review bar is the same as for staff, and the work ships.', '6–12 weeks', 'Team-based', 3),
  ('Virtual Internship', 'Fully remote, structured, and still supervised.', 'For students who cannot relocate. Asynchronous by default with two synchronous reviews a week and the same artefact requirement as on-site tracks.', '6–10 weeks', 'Fully remote', 4),
  ('Hybrid Internship', 'Remote execution, on-site milestones.', 'Weekly remote work with fortnightly on-campus or on-site intensives for review, pairing and demonstration.', '8–12 weeks', 'Hybrid', 5),
  ('Industrial Visits', 'Structured exposure, not a day out.', 'Facilitated visits to partner engineering and manufacturing environments with a pre-brief, a guided observation framework and a post-visit assessment.', '1–3 days', 'Group', 6)
) as v(name, summary, detail, duration, format, sort_order)
where p.slug = 'internships';
delete from public.service_outcomes where service_id = (select id from public.services where slug = 'internships');
insert into public.service_outcomes (service_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.services p, (values
  ('Interns placed', 2800, '+', '@placeholder', 1),
  ('Supervision ratio', 1, ':6', 'Reviewer to intern', 2),
  ('Produce a portfolio artefact', 100, '%', NULL, 3),
  ('Convert to an offer', 34, '%', 'Where a host is involved', 4)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'internships';
delete from public.service_faqs where service_id = (select id from public.services where slug = 'internships');
insert into public.service_faqs (service_id, question, answer, sort_order)
select p.id, v.*
from public.services p, (values
  ('Are these internships paid?', 'Live-project and long-term tracks hosted with an employer carry a stipend set by the host. Training-led tracks are fee-based, and we say so plainly on the application form. We do not run unpaid tracks that are really jobs.', 1),
  ('How is this different from a certificate programme?', 'The deliverable. A certificate programme''s output is the certificate. Ours is a piece of reviewed work in a repository the student controls, plus a supervisor''s report that describes what they actually did. The certificate is incidental.', 2),
  ('Can our college run this for an entire batch?', 'Yes, and most of our institutional work is batch-scale. We stream students by readiness so the cohort does not move at the pace of its least prepared member, and the placement cell sees per-student progress throughout.', 3),
  ('Does it satisfy university internship credit requirements?', 'In every case so far, yes — but the requirement varies by university. Send us your internship regulation and we will confirm in writing before you commit, including the documentation your examination cell will need.', 4)
) as v(question, answer, sort_order)
where p.slug = 'internships';

insert into public.services (slug, index_label, name, tagline, intro, problem, approach, audiences, status, published_at, sort_order)
values ('recruitment', '03', 'Recruitment', 'Hiring infrastructure, not a résumé pipeline.', 'We run the assessment, logistics and interview machinery behind campus, walk-in, mass and lateral hiring — powered by LARE Drive and staffed by people who have run drives at scale.', 'A campus drive is a logistics problem disguised as a hiring problem. Eight hundred candidates, four rooms, unreliable Wi-Fi, a proctoring tool nobody tested, and a panel that has to make decisions by six o''clock. Most drives fail on operations long before they fail on candidate quality — and the post-drive report, if it arrives at all, arrives three weeks later as a spreadsheet.', array['Assessment design first: what the role needs, mapped to what we can actually measure.', 'LARE Drive handles the mechanics — question generation, proctoring, coding evaluation, scheduling.', 'On-ground coordinators run the day so your panel only interviews.', 'Decisions are made against a rubric agreed before the drive, not reconstructed after it.', 'The report lands within forty-eight hours, with per-candidate evidence attached.']::text[], array['Enterprises', 'Startups', 'MSMEs', 'Colleges', 'Staffing partners']::text[], 'published', now(), 3)
on conflict (slug) do update set
  index_label = excluded.index_label,
  name = excluded.name,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem = excluded.problem,
  approach = excluded.approach,
  audiences = excluded.audiences,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.service_offerings where service_id = (select id from public.services where slug = 'recruitment');
insert into public.service_offerings (service_id, name, summary, detail, duration, format, sort_order)
select p.id, v.*
from public.services p, (values
  ('Campus Hiring', 'End-to-end drives across single or multiple campuses.', 'Institution coordination, eligibility filtering, assessment, shortlisting, interview scheduling and offer logistics — run as one operation.', NULL, 'On campus + platform', 1),
  ('Walk-in Drives', 'High-throughput same-day hiring events.', 'Registration, queue management, staged assessment and same-day panel interviews, designed so candidates are not left waiting for six hours.', NULL, 'Venue-based', 2),
  ('Mass Hiring', 'Volume roles without volume compromises.', 'Hundreds to thousands of candidates through a standardised funnel with consistent evaluation, built for BPO, support, field and entry-level technical roles.', NULL, 'Multi-centre', 3),
  ('Lateral Hiring', 'Experienced roles, technically screened properly.', 'Sourcing plus deep technical screening by practitioners in the relevant discipline, so your panel meets a shortlist that has already been through a real conversation.', NULL, 'Ongoing engagement', 4),
  ('Assessment Services', 'The evaluation layer, standalone.', 'Custom assessment design, AI-assisted question generation, coding evaluation and remote proctoring — usable independently of a full drive.', NULL, 'Platform-led', 5),
  ('Interview Services', 'Borrowed technical panels, on demand.', 'Practitioner interviewers who run structured technical rounds against your rubric and file a written, evidence-backed recommendation.', NULL, 'Per-interview or retainer', 6)
) as v(name, summary, detail, duration, format, sort_order)
where p.slug = 'recruitment';
delete from public.service_outcomes where service_id = (select id from public.services where slug = 'recruitment');
insert into public.service_outcomes (service_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.services p, (values
  ('Drives operated', 10, NULL, NULL, 1),
  ('Partner institutions', 6, NULL, NULL, 2),
  ('Report turnaround', 48, 'h', 'From drive close', 3),
  ('Faster shortlisting', 4, '×', 'vs. manual screening', 4)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'recruitment';
delete from public.service_faqs where service_id = (select id from public.services where slug = 'recruitment');
insert into public.service_faqs (service_id, question, answer, sort_order)
select p.id, v.*
from public.services p, (values
  ('Do we have to use LARE Drive to hire through you?', 'No. We can run a drive on your existing ATS or assessment stack. Drive makes the operation cheaper and the reporting faster, so most clients move to it after the first engagement, but it is not a precondition.', 1),
  ('How do you handle proctoring fairness?', 'Flags are evidence, not verdicts. The system records what it saw — tab switches, face-absence, multiple faces — and a human reviews every flagged session before any candidate is disqualified. Candidates are told before the assessment exactly what is monitored.', 2),
  ('What happens if the venue''s internet fails?', 'The assessment client buffers locally and syncs on reconnect, so in-progress attempts are not lost. For high-stakes drives we bring a redundant connection, and we run a full dress rehearsal on the actual venue hardware the day before.', 3),
  ('Can you run drives outside Telangana?', 'Yes. We have operated multi-centre drives across South India and coordinate remote centres through partner venues. Travel and venue costs are quoted separately and transparently.', 4)
) as v(question, answer, sort_order)
where p.slug = 'recruitment';

insert into public.services (slug, index_label, name, tagline, intro, problem, approach, audiences, status, published_at, sort_order)
values ('consulting', '04', 'Consulting', 'Engineering advice from people who then build it.', 'Digital transformation, applied AI, cloud, automation and data work for MSMEs, enterprises and public-sector programmes — scoped honestly and delivered by the team that scoped it.', 'The consulting model most organisations encounter is a senior team that wins the work and a junior team that does it. Recommendations arrive as a deck, ownership transfers at exactly the moment things get difficult, and the client is left holding an implementation plan nobody on site knows how to execute.', array['The people who assess the problem are the people who implement the fix.', 'Every engagement starts with a two-week diagnostic priced separately, so you can stop after it.', 'We write down what we will not do, and why, before work starts.', 'Your team pairs with ours throughout — capability transfer is a deliverable, not a courtesy.', 'We hand over documentation, runbooks and training, then we leave.']::text[], array['MSMEs', 'Startups', 'Enterprises', 'Government departments', 'Educational institutions']::text[], 'published', now(), 4)
on conflict (slug) do update set
  index_label = excluded.index_label,
  name = excluded.name,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem = excluded.problem,
  approach = excluded.approach,
  audiences = excluded.audiences,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.service_offerings where service_id = (select id from public.services where slug = 'consulting');
insert into public.service_offerings (service_id, name, summary, detail, duration, format, sort_order)
select p.id, v.*
from public.services p, (values
  ('Digital Transformation', 'Sequenced modernisation, not a big-bang rewrite.', 'Current-state assessment, target architecture, and a phased roadmap where each phase delivers standalone value in case the next one is deferred.', NULL, NULL, 1),
  ('Applied AI', 'AI where it pays for itself, and only there.', 'Use-case identification, feasibility testing against your actual data, LLM application development, evaluation harnesses, and honest advice about which ideas to drop.', NULL, NULL, 2),
  ('Software Development', 'Custom systems built to be maintained by you.', 'Web, mobile and backend engineering with tests, documentation and a handover that assumes we will not be here in two years.', NULL, NULL, 3),
  ('Cloud', 'Migration, cost control and operational maturity.', 'AWS, Azure and GCP migration, landing-zone design, cost optimisation and the monitoring you need before you need it.', NULL, NULL, 4),
  ('Automation', 'Removing the work nobody should be doing.', 'Process mapping, workflow automation and integration between systems that were never designed to speak to each other.', NULL, NULL, 5),
  ('Data & Analytics', 'Reporting people actually open.', 'Pipeline engineering, warehouse design, dashboards and the governance to keep numbers trustworthy as the organisation grows.', NULL, NULL, 6),
  ('Government Projects', 'Public-sector delivery with public-sector discipline.', 'Tender-compliant proposals, milestone-based delivery, audit-ready documentation and the reporting cadence public programmes require.', NULL, NULL, 7)
) as v(name, summary, detail, duration, format, sort_order)
where p.slug = 'consulting';
delete from public.service_outcomes where service_id = (select id from public.services where slug = 'consulting');
insert into public.service_outcomes (service_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.services p, (values
  ('Engagements delivered', 120, '+', '@placeholder', 1),
  ('Days to diagnostic', 14, NULL, 'Fixed-scope, fixed-price', 2),
  ('Public programmes', 3, NULL, 'Central and state', 3),
  ('Handover with runbooks', 100, '%', NULL, 4)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'consulting';
delete from public.service_faqs where service_id = (select id from public.services where slug = 'consulting');
insert into public.service_faqs (service_id, question, answer, sort_order)
select p.id, v.*
from public.services p, (values
  ('What does the two-week diagnostic actually produce?', 'A written assessment of the current state, a prioritised list of problems with estimated cost of inaction, a recommended sequence, and an indicative budget per phase. It is priced as a standalone deliverable, and a reasonable number of clients take it and implement internally. That is a legitimate outcome.', 1),
  ('Do you work with MSMEs, or only large organisations?', 'MSMEs are a significant share of our consulting work, partly through the RAMP programme. Engagements are scoped to what an MSME can absorb — a fortnight of focused work that removes one real bottleneck usually beats a six-month transformation the organisation cannot staff.', 2),
  ('Can you work within government procurement rules?', 'Yes. We respond to GeM and departmental tenders, deliver against milestone-based contracts, and maintain the documentation trail that public audit requires. Our CITD and RAMP work runs on exactly this basis.', 3),
  ('Who owns the code?', 'You do, on payment, including the repository history. We do not retain licensing hooks over client deliverables, and we will sign your IP assignment before starting rather than negotiating it at handover.', 4)
) as v(question, answer, sort_order)
where p.slug = 'consulting';

-- ── Products (4) ──────────────────────────────────────────────────
insert into public.products (slug, name, status, category, tagline, intro, problem_title, problem_body, solution_title, solution_body, content_status, published_at, sort_order)
values ('lare-lms', 'LARE LMS', 'Live', 'Learning infrastructure', 'The learning system institutions can actually run.', 'A learning platform built for Indian engineering and degree colleges — cohort management, project-based tracks, continuous assessment, an AI mentor for students, and the placement-readiness analytics your training and placement cell has been assembling by hand.', 'Why most campus LMS deployments fail', array['A college buys an LMS, uploads PDFs to it, and within two semesters it has become a file server that students log into twice a year. The platform was designed for corporate compliance training — a linear course, a completion tick, a certificate — and it does not model anything a college actually needs: batches, semesters, electives, faculty allocation, internal marks, or placement readiness.', 'Meanwhile the placement cell keeps the information that matters in a spreadsheet. Who has finished which training. Who can write code without help. Who is ready to be put in front of a recruiter next month. None of it is in the LMS, because the LMS was never asked to answer that question.', 'So the institution ends up paying for a system that stores content while running its real decisions on a shared drive.']::text[], 'What we built instead', array['LARE LMS treats the cohort, not the course, as the primary object. A batch has a timetable, an assigned faculty member, a stream of assessments and a readiness score that updates as students work — which means the platform can answer the placement cell''s question directly.', 'Learning is project-based. A track is a sequence of problems, each producing an artefact that is reviewed, graded against a rubric and retained in the student''s portfolio. Video and reading material support the work rather than constituting it.', 'And because assessment runs continuously rather than at semester end, both the student and the department can see a gap while there is still time to close it.']::text[], 'published', now(), 1)
on conflict (slug) do update set
  name = excluded.name,
  status = excluded.status,
  category = excluded.category,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem_title = excluded.problem_title,
  problem_body = excluded.problem_body,
  solution_title = excluded.solution_title,
  solution_body = excluded.solution_body,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.product_features where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_features (product_id, name, body, icon, sort_order)
select p.id, v.*
from public.products p, (values
  ('Cohort & batch management', 'Batches, semesters, electives, faculty allocation and attendance modelled as first-class objects — not bolted onto a course list.', 'Users', 1),
  ('Project-based tracks', 'Sequenced problems producing reviewable artefacts. Rubric-based grading with written reviewer feedback on every submission.', 'GitBranch', 2),
  ('AI mentor', 'A grounded assistant that answers from the student''s own track content and submission history. It explains and points to the material — it does not write the submission.', 'MessageSquare', 3),
  ('Continuous assessment', 'Quizzes, coding tasks, vivas and project reviews rolled into one moving score, visible to student, faculty and department.', 'ClipboardCheck', 4),
  ('Placement readiness scoring', 'A per-student composite across technical work, assessment history, communication and consistency — the number the placement cell actually needs.', 'Gauge', 5),
  ('Verifiable certificates', 'Credentials tied to demonstrated work, with a public verification page listing the artefacts behind them. Not a PDF anyone can forge.', 'Award', 6),
  ('Gamification that isn''t noise', 'Streaks, cohort leaderboards and milestone badges, scoped so they encourage consistency rather than grinding.', 'Trophy', 7),
  ('Analytics & reporting', 'Department, batch and student-level reporting, exportable for NAAC, NBA and internal academic audit.', 'BarChart3', 8),
  ('Integrations', 'SSO via Google Workspace and Microsoft Entra, ERP sync for student records, and a REST API with webhooks.', 'Plug', 9)
) as v(name, body, icon, sort_order)
where p.slug = 'lare-lms';
delete from public.product_dashboards where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_dashboards (product_id, name, audience, body, capabilities, sort_order)
select p.id, v.*
from public.products p, (values
  ('Student dashboard', 'Students', 'One screen answering: what am I meant to be doing today, how am I actually doing, and what is standing between me and being placed.', array['Active track with next deliverable and deadline', 'Submission history and reviewer feedback', 'Readiness score with a breakdown of what''s dragging it down', 'AI mentor grounded in the student''s own material', 'Portfolio of reviewed artefacts, exportable and shareable', 'Certificates with public verification links']::text[], 1),
  ('Faculty dashboard', 'Faculty & trainers', 'Batch oversight and the review queue, without hunting through folders.', array['Batch roster with attendance and momentum flags', 'Submission review queue with inline rubric grading', 'Students falling behind, surfaced before they disappear', 'Content scheduling against the academic calendar', 'Bulk feedback and cohort announcements']::text[], 2),
  ('Institution dashboard', 'HoDs, deans, T&P cells', 'The department-level view, and the reports that would otherwise be assembled by hand each accreditation cycle.', array['Cross-batch and cross-department comparison', 'Placement-readiness distribution by branch and year', 'Faculty delivery and review-turnaround metrics', 'NAAC / NBA export packs', 'Programme outcome and attainment mapping']::text[], 3)
) as v(name, audience, body, capabilities, sort_order)
where p.slug = 'lare-lms';
delete from public.product_journey_steps where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_journey_steps (product_id, step, actor, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('01', 'Institution', 'Cohort set up', 'Batches imported from your ERP or uploaded as a sheet. Faculty assigned, calendar mapped, track selected.', 1),
  ('02', 'Student', 'Baseline assessment', 'A short diagnostic places each student on the right rung so the cohort doesn''t move at one pace for everyone.', 2),
  ('03', 'Student', 'Project work', 'Sequenced problems, each producing an artefact. Reviewed against a rubric with written feedback, not just a score.', 3),
  ('04', 'Faculty', 'Review & intervene', 'Faculty grade submissions and act on the flags for students losing momentum, while there is still time.', 4),
  ('05', 'Student', 'Readiness score rises', 'The composite score moves as work lands, and shows the student exactly which component is holding it back.', 5),
  ('06', 'Institution', 'Placement handoff', 'The T&P cell filters by readiness, exports a recruiter-facing shortlist, and pushes it straight into LARE Drive.', 6)
) as v(step, actor, title, body, sort_order)
where p.slug = 'lare-lms';
delete from public.product_differentiators where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_differentiators (product_id, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('Built for the Indian academic calendar', 'Semesters, internal marks, electives, lab batches and attendance regulations are modelled in the data layer — not worked around with custom fields.', 1),
  ('Readiness, not completion', 'Completion percentage tells an institution nothing useful. Readiness scoring is the feature the platform is organised around.', 2),
  ('The AI mentor refuses to do the work', 'It is grounded in the student''s own track material and explicitly declines to produce submittable answers. An assistant that does the assignment destroys the signal the platform exists to generate.', 3),
  ('Runs on unreliable connectivity', 'Content caches locally and submissions queue offline. Built and tested against campus networks in tier-two and tier-three cities.', 4)
) as v(title, body, sort_order)
where p.slug = 'lare-lms';
delete from public.product_pricing_tiers where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_pricing_tiers (product_id, name, price, unit, summary, includes, cta, is_featured, sort_order)
select p.id, v.*
from public.products p, (values
  ('Department', '₹—', 'per student / year', 'A single department or branch running one or two tracks.', array['Up to 300 students', 'Student, faculty & HoD dashboards', 'Project-based tracks', 'Continuous assessment', 'Verifiable certificates', 'Email support']::text[], 'Request pricing', false, 1),
  ('Institution', '₹—', 'per student / year', 'Campus-wide deployment with placement integration.', array['Unlimited students', 'Everything in Department', 'Placement readiness scoring', 'LARE Drive integration', 'NAAC / NBA export packs', 'SSO & ERP sync', 'Named success manager']::text[], 'Request pricing', true, 2),
  ('Consortium', 'Custom', 'multi-campus', 'University systems, groups and government skill missions.', array['Multi-campus tenancy', 'Everything in Institution', 'Cross-campus benchmarking', 'White-labelling', 'Custom integrations & API access', 'On-site onboarding', 'Programme-level reporting']::text[], 'Talk to us', false, 3)
) as v(name, price, unit, summary, includes, cta, is_featured, sort_order)
where p.slug = 'lare-lms';
delete from public.product_faqs where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_faqs (product_id, question, answer, sort_order)
select p.id, v.*
from public.products p, (values
  ('Can we migrate content from our existing LMS?', 'Yes. We import SCORM packages, Moodle course exports and plain file structures. Content usually transfers in a week; the longer part is restructuring linear courses into project-based tracks, which we do with your faculty during onboarding.', 1),
  ('Does the AI mentor let students cheat?', 'It is deliberately constrained not to. It answers from the student''s own track material, explains concepts and points at the relevant module, and refuses to produce submittable code or prose. Every mentor interaction is logged and visible to faculty. A mentor that completes assignments would destroy the readiness signal the platform exists to produce.', 2),
  ('What happens to student data if we leave?', 'You export everything — student records, submissions, artefacts, scores and certificates — in open formats, and we delete our copy on written confirmation. This is in the contract, not just the sales conversation.', 3),
  ('Do students need reliable internet?', 'No. Track content caches on the device and submissions queue until the connection returns. We built it this way because we deliver on campuses where the network drops several times a day.', 4),
  ('How long does deployment take?', 'Two to four weeks for a department, four to eight for a campus-wide rollout including SSO, ERP sync and faculty training. The constraint is almost always your IT team''s availability for the integration work, so we plan around it up front.', 5),
  ('Is it accessible?', 'The student and faculty interfaces target WCAG 2.1 AA — keyboard operable throughout, screen-reader labelled, and tested at 200% zoom. We will share the current conformance report on request, including the gaps we are still working on.', 6)
) as v(question, answer, sort_order)
where p.slug = 'lare-lms';
delete from public.product_stats where product_id = (select id from public.products where slug = 'lare-lms');
insert into public.product_stats (product_id, label, value, suffix, sort_order)
select p.id, v.*
from public.products p, (values
  ('Partner institutions', 6, NULL, 1),
  ('Students trained', 13786, '+', 2),
  ('Programme completion', 95, '%', 3),
  ('Uptime', 99.9, '%', 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'lare-lms';

insert into public.products (slug, name, status, category, tagline, intro, problem_title, problem_body, solution_title, solution_body, content_status, published_at, sort_order)
values ('lare-drive', 'LARE Drive', 'Live', 'Assessment & hiring', 'Run the drive. Not the spreadsheet.', 'The assessment and hiring-drive engine behind our recruitment work — AI-assisted question generation, a real coding environment, defensible proctoring, interview workflow and a report that arrives while the decision still matters.', 'What actually goes wrong on drive day', array['Eight hundred candidates arrive. Four rooms, one of which has no working projector. The assessment platform was tested on the office network, not the campus network, and it starts timing out at candidate two hundred. Someone begins writing names on paper.', 'The panel interviews until seven in the evening against a rubric that was agreed verbally that morning and interpreted differently by each interviewer. Shortlisting happens in a corridor conversation.', 'Three weeks later a spreadsheet arrives. By then two of the strongest candidates have accepted elsewhere, and nobody can reconstruct why candidate 412 was rejected.', 'None of this is a hiring problem. It is an operations problem, and it is entirely solvable with software plus people who have run drives before.']::text[], 'Drive is the operations layer', array['One system holds registration, eligibility, assessment, proctoring, panel scheduling, rubric scoring and reporting. Because everything is in one place, the report is a query rather than a reconstruction — and it is available the moment the drive closes.', 'The assessment layer runs a real code execution environment against hidden test cases, so a coding round measures working code rather than syntax recall. Question sets are generated per candidate from a blueprint, which makes leaked papers largely worthless.', 'Proctoring produces evidence, not verdicts. The system flags what it observed; a human reviews every flag before it affects a candidate. Candidates are told in advance exactly what is monitored.']::text[], 'published', now(), 2)
on conflict (slug) do update set
  name = excluded.name,
  status = excluded.status,
  category = excluded.category,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem_title = excluded.problem_title,
  problem_body = excluded.problem_body,
  solution_title = excluded.solution_title,
  solution_body = excluded.solution_body,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.product_features where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_features (product_id, name, body, icon, sort_order)
select p.id, v.*
from public.products p, (values
  ('AI question generation', 'Generate per-candidate question sets from a role blueprint and difficulty curve. Every item is reviewable and editable before it goes live.', 'Sparkles', 1),
  ('Coding platform', 'Real execution across 14 languages against hidden test cases, with time and memory limits and partial scoring.', 'Terminal', 2),
  ('Remote proctoring', 'Tab-switch, face-absence and multi-face detection with a session recording. Flags are evidence for human review, never automatic disqualification.', 'Eye', 3),
  ('Drive orchestration', 'Registration, eligibility rules, slot allocation, venue capacity and check-in — the logistics, handled.', 'CalendarClock', 4),
  ('Interview workflow', 'Panel scheduling, structured rubrics, per-round scoring and written recommendations captured in the room rather than afterwards.', 'Users', 5),
  ('Mock drives', 'Full-fidelity practice runs for students on the real interface, so drive day is not their first encounter with it.', 'Repeat', 6),
  ('Reports in 48 hours', 'Per-candidate evidence, round-by-round scoring, funnel analytics and a shortlist you can act on immediately.', 'FileText', 7),
  ('Offline resilience', 'The assessment client buffers locally and syncs on reconnect. A network drop does not cost a candidate their attempt.', 'WifiOff', 8),
  ('Integrations', 'Push shortlists to your ATS, pull cohorts from LARE LMS, and wire the whole thing through the REST API.', 'Plug', 9)
) as v(name, body, icon, sort_order)
where p.slug = 'lare-drive';
delete from public.product_dashboards where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_dashboards (product_id, name, audience, body, capabilities, sort_order)
select p.id, v.*
from public.products p, (values
  ('Company dashboard', 'Recruiters & hiring managers', 'Create a drive, watch it run, decide from evidence.', array['Drive creation from role templates', 'Live progress: registered, checked in, in progress, completed', 'Candidate profiles with code, scores and proctoring evidence', 'Rubric-based panel scoring and consolidated recommendations', 'Funnel analytics and per-institution comparison', 'Shortlist export and ATS push']::text[], 1),
  ('Student dashboard', 'Candidates', 'Know what''s coming, practise on the real thing, see where you stand.', array['Upcoming drives with eligibility status', 'Mock drives on the identical interface', 'Attempt history with score breakdown', 'Practice sets targeted at weak areas', 'Interview schedule and result notifications']::text[], 2),
  ('Institution dashboard', 'Placement cells', 'The view your T&P cell has been building manually every placement season.', array['All drives on campus, one calendar', 'Student participation and conversion tracking', 'Branch-wise performance against recruiter expectations', 'Recruiter feedback aggregated across drives', 'Season reporting for management']::text[], 3)
) as v(name, audience, body, capabilities, sort_order)
where p.slug = 'lare-drive';
delete from public.product_journey_steps where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_journey_steps (product_id, step, actor, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('01', 'Company', 'Define the role', 'Role blueprint, eligibility rules and difficulty curve. The assessment is generated from this, not chosen from a catalogue.', 1),
  ('02', 'Institution', 'Publish to campus', 'The drive appears on the placement calendar; eligible students are notified and register in-platform.', 2),
  ('03', 'Student', 'Mock drive', 'Candidates practise on the exact interface, so drive day is about the questions rather than the software.', 3),
  ('04', 'Student', 'Assessment', 'Per-candidate question set, real code execution, proctored session, local buffering against network loss.', 4),
  ('05', 'Company', 'Review & shortlist', 'Scores, submitted code and proctoring evidence in one view. Flags reviewed by a human before anyone is cut.', 5),
  ('06', 'Company', 'Interview rounds', 'Panels scheduled automatically, scoring against the pre-agreed rubric, recommendations written in the room.', 6),
  ('07', 'All', 'Report in 48 hours', 'Company gets the shortlist and funnel. Institution gets participation and conversion. Students get their results.', 7)
) as v(step, actor, title, body, sort_order)
where p.slug = 'lare-drive';
delete from public.product_differentiators where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_differentiators (product_id, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('Built by people who run drives', 'Every feature exists because something went wrong on a real drive day. The offline buffering is there because a campus switch failed at candidate 200.', 1),
  ('Proctoring that survives a challenge', 'Flags are reviewed by humans and candidates are told in advance what is monitored. A drive that disqualifies people by algorithm will eventually be challenged, and should be.', 2),
  ('Generated question sets', 'Per-candidate generation from a blueprint means a leaked paper is worth very little, and difficulty stays comparable across candidates.', 3),
  ('Forty-eight hours, not three weeks', 'Because the data was structured during the drive rather than reconstructed after it, the report is a query. Speed here directly changes offer-acceptance rates.', 4)
) as v(title, body, sort_order)
where p.slug = 'lare-drive';
delete from public.product_pricing_tiers where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_pricing_tiers (product_id, name, price, unit, summary, includes, cta, is_featured, sort_order)
select p.id, v.*
from public.products p, (values
  ('Per drive', '₹—', 'per drive', 'One-off campus or walk-in drives.', array['Up to 500 candidates', 'Assessment & coding platform', 'Standard proctoring', 'Interview workflow', '48-hour report', 'Email support']::text[], 'Request pricing', false, 1),
  ('Annual', '₹—', 'per year', 'Organisations hiring continuously through the year.', array['Unlimited drives', 'Everything in Per drive', 'AI question generation', 'Custom rubrics & role templates', 'ATS integration', 'Analytics across drives', 'Named success manager']::text[], 'Request pricing', true, 2),
  ('Institution', 'Custom', 'per campus', 'Colleges running their own placement season on Drive.', array['Placement-cell dashboard', 'Unlimited mock drives for students', 'Recruiter onboarding', 'LARE LMS integration', 'Season reporting', 'On-site support on drive day']::text[], 'Talk to us', false, 3)
) as v(name, price, unit, summary, includes, cta, is_featured, sort_order)
where p.slug = 'lare-drive';
delete from public.product_faqs where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_faqs (product_id, question, answer, sort_order)
select p.id, v.*
from public.products p, (values
  ('How do you stop candidates from cheating?', 'Layered, and honestly: per-candidate generated question sets make leaked papers near-worthless, code is checked against hidden tests plus similarity analysis across the cohort, and proctoring flags tab switches, face absence and multiple faces. No proctoring is perfect. Ours is designed to be defensible when a candidate challenges a decision, which matters more than claiming it is airtight.', 1),
  ('What if a candidate''s internet drops mid-assessment?', 'The client buffers answers locally and syncs on reconnect, and the timer accounts for verified disconnection. The candidate resumes where they were. We built this because it happens on nearly every campus drive.', 2),
  ('Can we use our own question bank?', 'Yes. Import your existing bank, use AI generation, or mix both. Generated items always go through human review before a live drive — nothing reaches a candidate unreviewed.', 3),
  ('Which languages does the coding platform support?', 'C, C++, Java, Python, JavaScript, TypeScript, Go, Rust, Kotlin, Swift, C#, PHP, Ruby and SQL, each with configurable time and memory limits.', 4),
  ('Do you provide on-ground support on drive day?', 'Yes, and for anything above roughly 300 candidates we strongly recommend it. Coordinators handle check-in, queueing and incidents so your panel only interviews. We also run a dress rehearsal on the actual venue hardware the day before.', 5),
  ('How is candidate data handled?', 'Stored in India, encrypted at rest and in transit, retained for a contractually agreed window and then deleted. Candidates are told at registration what is collected, what is monitored and how long it is kept.', 6)
) as v(question, answer, sort_order)
where p.slug = 'lare-drive';
delete from public.product_stats where product_id = (select id from public.products where slug = 'lare-drive');
insert into public.product_stats (product_id, label, value, suffix, sort_order)
select p.id, v.*
from public.products p, (values
  ('Drives run', 10, NULL, 1),
  ('Partner institutions', 6, NULL, 2),
  ('Report turnaround', 48, 'h', 3),
  ('Languages supported', 14, NULL, 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'lare-drive';

insert into public.products (slug, name, status, category, tagline, intro, problem_title, problem_body, solution_title, solution_body, content_status, published_at, sort_order)
values ('vidya-verse', 'Vidya Verse', 'Pilot', 'Virtual practical labs', 'The experiment, when there is no laboratory.', 'A virtual environment where school students actually perform practical experiments — set up apparatus, take readings, make mistakes and repeat — rather than reading about them. Recognised as a Future Start-up at the RTIH Leaders Lens programme, and in pilot exploration with Andhra Pradesh government schools.', 'Practicals are the first thing a school drops', array['The practical component of Indian school science is the part most likely to be skipped. Apparatus is expensive, breaks, and is often locked in a cupboard because replacing it is not in the budget. A single lab serves several hundred students, so a ''practical'' becomes forty pupils watching one demonstration from the back of the room.', 'The result is students who can state Ohm''s law and have never built a circuit, who can define titration and have never watched an indicator change. They then meet the apparatus for the first time in a board practical exam, or in a first-year engineering lab, and it shows.', 'The gap is worst in exactly the schools that can least afford it — which is where the pilot is aimed.']::text[], 'A laboratory that costs nothing to break', array['Vidya Verse gives every student their own virtual bench. They select apparatus, assemble it, run the experiment, and get a wrong result when they set it up wrongly — because that is where the learning is.', 'Experiments are built against the state and NCERT practical syllabus, so a teacher can set the same experiment the curriculum already requires rather than working around a separate product.', 'It is designed for the hardware schools actually have: low-end lab desktops and shared tablets, on connections that drop.']::text[], 'published', now(), 3)
on conflict (slug) do update set
  name = excluded.name,
  status = excluded.status,
  category = excluded.category,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem_title = excluded.problem_title,
  problem_body = excluded.problem_body,
  solution_title = excluded.solution_title,
  solution_body = excluded.solution_body,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.product_features where product_id = (select id from public.products where slug = 'vidya-verse');
insert into public.product_features (product_id, name, body, icon, sort_order)
select p.id, v.*
from public.products p, (values
  ('Assemble, don''t watch', 'Students build the setup themselves. Apparatus can be connected wrongly, and doing so produces a wrong reading rather than an error message.', 'FlaskConical', 1),
  ('Curriculum-aligned', 'Experiments mapped to the state and NCERT practical syllabus, so it fits the lab record a school already has to maintain.', 'BookOpen', 2),
  ('Repeatable at no cost', 'Nothing is consumed and nothing shatters. A student can run the same titration twenty times.', 'Repeat', 3),
  ('Teacher view', 'Which students completed which experiment, how many attempts, and where the class consistently goes wrong.', 'Users', 4),
  ('Runs on school hardware', 'Built for low-end lab desktops and shared tablets, and tolerant of a connection that drops mid-session.', 'MonitorSmartphone', 5),
  ('Observation record', 'Readings and calculations captured as the student works, exportable into the lab record the school submits.', 'ClipboardList', 6)
) as v(name, body, icon, sort_order)
where p.slug = 'vidya-verse';
delete from public.product_differentiators where product_id = (select id from public.products where slug = 'vidya-verse');
insert into public.product_differentiators (product_id, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('Students perform, not observe', 'Most ''virtual lab'' products are an animation with a play button. If the student cannot set the apparatus up incorrectly, they are watching a video.', 1),
  ('Built for the schools that need it', 'The design constraint is a government school computer lab, not a well-funded private campus. That governs the hardware target and the bandwidth budget.', 2),
  ('Fits the existing lab record', 'Teachers are not asked to run a parallel system. The output slots into the practical record they already maintain.', 3)
) as v(title, body, sort_order)
where p.slug = 'vidya-verse';
delete from public.product_faqs where product_id = (select id from public.products where slug = 'vidya-verse');
insert into public.product_faqs (product_id, question, answer, sort_order)
select p.id, v.*
from public.products p, (values
  ('Does this replace a physical laboratory?', 'No, and we would not claim it does. Handling real apparatus matters. It replaces the far more common situation of no practical at all, and it lets students arrive at the real bench having already made their mistakes.', 1),
  ('Which syllabus do the experiments follow?', 'State board and NCERT practical syllabi. Tell us which board you follow and we will confirm coverage before you commit to anything.', 2),
  ('What hardware does a school need?', 'It is built for low-end lab desktops and shared tablets. If your lab machines run a current browser, they will run this. Sessions tolerate the connection dropping.', 3),
  ('Can we join the pilot?', 'The pilot is currently focused on Andhra Pradesh government schools. Get in touch with your board, student numbers and lab setup and we will tell you honestly whether the next cohort fits.', 4)
) as v(question, answer, sort_order)
where p.slug = 'vidya-verse';
delete from public.product_stats where product_id = (select id from public.products where slug = 'vidya-verse');
insert into public.product_stats (product_id, label, value, suffix, sort_order)
select p.id, v.*
from public.products p, (values
  ('Pilot region', 1, NULL, 1),
  ('Recognition', 1, NULL, 2)
) as v(label, value, suffix, sort_order)
where p.slug = 'vidya-verse';

insert into public.products (slug, name, status, category, tagline, intro, problem_title, problem_body, solution_title, solution_body, content_status, published_at, sort_order)
values ('sarkari-quest', 'Sarkari Quest', 'In development', 'Government-exam preparation', 'Every attempt counts. Now it''s on the record.', 'An AI-powered, gamified platform for Indian government-exam aspirants — UPSC, SSC, Banking, Railways, APPSC and TSPSC, and Andhra Pradesh and Telangana state jobs. Its signature is the Exam Passport: a lifelong, verified record of every attempt you have ever made.', 'Years of effort, and nothing to show for it', array['A government-exam aspirant may spend six years attempting UPSC, SSC, Banking and state exams. They sit dozens of papers. They clear prelims twice and miss the final cut by four marks. And at the end of it, if they step away, there is no record that any of it happened — no transcript, no evidence, nothing an employer can read.', 'The preparation market does nothing to help. It sells test series measured in question count, tracks nothing across exams, and has no interest in the aspirant''s history beyond the current subscription.', 'So the effort is invisible, the progress is unmeasurable, and the motivation to continue rests entirely on the aspirant.']::text[], 'The Exam Passport, and a reason to come back tomorrow', array['The Exam Passport is a permanent, verified record of every exam attempt: which exam, which attempt, marks, rank and result. It belongs to the aspirant, it persists across every exam and every year, and it can be shown to anyone. Years of serious effort become something legible instead of something that quietly disappears.', 'The rest of the experience is deliberately built like a game, because the hardest part of a multi-year preparation is turning up on a Tuesday in month nineteen. Aspirants earn XP, hold streaks, complete quests and unlock badges along a visible journey toward the job.', 'The AI layer sits underneath: adaptive practice targeted at the topics an aspirant actually loses marks on, drawn from their own attempt history rather than a generic syllabus order.']::text[], 'published', now(), 4)
on conflict (slug) do update set
  name = excluded.name,
  status = excluded.status,
  category = excluded.category,
  tagline = excluded.tagline,
  intro = excluded.intro,
  problem_title = excluded.problem_title,
  problem_body = excluded.problem_body,
  solution_title = excluded.solution_title,
  solution_body = excluded.solution_body,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.product_features where product_id = (select id from public.products where slug = 'sarkari-quest');
insert into public.product_features (product_id, name, body, icon, sort_order)
select p.id, v.*
from public.products p, (values
  ('Exam Passport', 'A lifelong verified record of every attempt — exam, date, marks, rank, result. Owned by the aspirant, portable, and readable by anyone they choose to show it to.', 'BadgeCheck', 1),
  ('Adaptive practice', 'Practice targeted at the topics where marks are actually being lost, derived from the aspirant''s own attempt history.', 'Brain', 2),
  ('XP and levels', 'Progress accrues visibly. A week of solid work moves a number that does not reset when a result goes badly.', 'Trophy', 3),
  ('Streaks', 'Daily consistency tracked and defended, because consistency is the variable that actually predicts outcomes.', 'Flame', 4),
  ('Quests', 'Structured multi-step objectives — finish a subject, hit an accuracy threshold, clear a mock at rank — rather than an undifferentiated question bank.', 'Swords', 5),
  ('Badges', 'Milestones for the things that are hard: a first prelims clear, a hundred-day streak, a subject mastered.', 'Medal', 6),
  ('Multi-exam coverage', 'UPSC, SSC, Banking, Railways, APPSC and TSPSC, and Andhra Pradesh and Telangana state jobs, in one continuous record.', 'Layers', 7),
  ('Mock exams', 'Full-length timed papers under exam conditions, with rank against the cohort.', 'Timer', 8),
  ('Journey map', 'The whole path to the job as one visible route, so an aspirant can see where they are rather than only what is next.', 'Map', 9)
) as v(name, body, icon, sort_order)
where p.slug = 'sarkari-quest';
delete from public.product_differentiators where product_id = (select id from public.products where slug = 'sarkari-quest');
insert into public.product_differentiators (product_id, title, body, sort_order)
select p.id, v.*
from public.products p, (values
  ('The Exam Passport has no equivalent', 'Every other platform''s record of you ends when your subscription does. This is a lifelong, verified, portable history of attempts — the thing an aspirant has never been able to show anyone.', 1),
  ('Gamified for endurance, not engagement', 'The mechanics target the actual failure mode of government-exam preparation: multi-year attrition. Streaks and quests exist to get someone to their desk in month nineteen, not to inflate daily active users.', 2),
  ('One record across every exam', 'Aspirants sit several exams across several years. Treating those as one continuous journey rather than separate products is the difference between a history and a receipt.', 3),
  ('Built for Indian state exams too', 'APPSC, TSPSC and state jobs are first-class here, not an afterthought behind the national exams.', 4)
) as v(title, body, sort_order)
where p.slug = 'sarkari-quest';
delete from public.product_faqs where product_id = (select id from public.products where slug = 'sarkari-quest');
insert into public.product_faqs (product_id, question, answer, sort_order)
select p.id, v.*
from public.products p, (values
  ('What exactly is the Exam Passport?', 'A permanent record of every government exam you have attempted: the exam, the attempt number, your marks, your rank and the result. It is yours, it persists across exams and years, and you can show it to anyone. It is the part of this we care most about getting right.', 1),
  ('How is a verified attempt different from one I just type in?', 'That distinction is the whole point, and it is the hardest problem in the product. Self-reported entries and verified entries will be visibly different in the Passport. The verification design is exactly what we are working through now.', 2),
  ('Which exams are covered?', 'UPSC, SSC, Banking, Railways, APPSC and TSPSC, plus Andhra Pradesh and Telangana state jobs. State exams are first-class, not an afterthought.', 3),
  ('Isn''t gamification a gimmick?', 'It is when it is bolted on to drive engagement metrics. Here it targets a specific, well-evidenced failure mode: multi-year preparation attrition. If a streak gets someone to their desk in month nineteen, it has done real work.', 4),
  ('When can I use it?', 'It is in development and we are not going to invent a launch date. Join the list and we will tell you when there is something real to try.', 5)
) as v(question, answer, sort_order)
where p.slug = 'sarkari-quest';
delete from public.product_stats where product_id = (select id from public.products where slug = 'sarkari-quest');
insert into public.product_stats (product_id, label, value, suffix, sort_order)
select p.id, v.*
from public.products p, (values
  ('Exam families', 6, '+', 1),
  ('State job tracks', 2, NULL, 2)
) as v(label, value, suffix, sort_order)
where p.slug = 'sarkari-quest';

-- ── Roadmap ──────────────────────────────────────────────────────────
delete from public.roadmap_items;
insert into public.roadmap_items (name, status, eta, category, body, product_id, sort_order) values
  ('Vidya Verse', 'Pilot', 'In pilot', 'Virtual practical labs', 'Virtual hands-on experiments for school students. In pilot exploration with Andhra Pradesh government schools, and recognised as a Future Start-up at the RTIH Leaders Lens programme.', (select id from public.products where slug = 'vidya-verse'), 1),
  ('Sarkari Quest', 'In development', 'Building', 'Government-exam preparation', 'Gamified, AI-assisted preparation for UPSC, SSC, Banking, Railways, APPSC and TSPSC — built around the Exam Passport, a lifelong verified record of every attempt.', (select id from public.products where slug = 'sarkari-quest'), 2),
  ('Exam Passport verification', 'Exploring', NULL, 'Verifiable credentialing', 'The hard half of Sarkari Quest: how an exam attempt becomes independently verifiable rather than self-reported, and who is able to confirm it.', NULL, 3);

-- ── Programmes (3) ────────────────────────────────────────────────
insert into public.programs (slug, name, full_name, partner, status, period, location, summary, context, delivery, compliance, content_status, published_at, sort_order)
values ('citd-hyderabad', 'CITD Hyderabad', 'Central Institute of Tool Design, Hyderabad', 'Ministry of MSME, Government of India', 'Active', '2023 — present', 'Andhra Pradesh · CITD, Ministry of MSME', 'Technical skilling delivery in partnership with CITD, a Government of India institute under the Ministry of MSME, covering applied software, cloud and data capability for engineering and diploma cohorts.', array['CITD has trained tool and die engineers for Indian manufacturing since 1968. As that manufacturing base digitises, the institute''s cohorts increasingly need software, cloud and data capability alongside mechanical fundamentals — and that capability is not something a mechanical engineering faculty can be expected to build overnight.', 'LARE delivers that layer: practitioner-led instruction, lab infrastructure, assessment and reporting that meets the documentation standards a central institute operates under.']::text[], array['On-site instruction at the CITD campus', 'LARE LMS for content, submissions and continuous assessment', 'LARE Drive for proctored end-of-module assessment', 'Monthly progress reporting to the institute', 'Audit-ready attendance and outcome documentation']::text[], array['Ministry of MSME reporting format', 'Biometric attendance records', 'Milestone-linked delivery', 'Audit-ready documentation trail']::text[], 'published', now(), 1)
on conflict (slug) do update set
  name = excluded.name,
  full_name = excluded.full_name,
  partner = excluded.partner,
  status = excluded.status,
  period = excluded.period,
  location = excluded.location,
  summary = excluded.summary,
  context = excluded.context,
  delivery = excluded.delivery,
  compliance = excluded.compliance,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.program_scope_items where program_id = (select id from public.programs where slug = 'citd-hyderabad');
insert into public.program_scope_items (program_id, title, body, sort_order)
select p.id, v.*
from public.programs p, (values
  ('Curriculum co-design', 'Modules designed jointly with CITD faculty so software content connects to the institute''s existing manufacturing and tool-design coursework rather than sitting beside it.', 1),
  ('Practitioner delivery', 'Working engineers delivering applied software, cloud and data modules on site, with LARE LMS carrying content, assessment and attendance.', 2),
  ('Lab enablement', 'Environment setup, tooling and reference material so the institute can continue running the practical components independently.', 3),
  ('Faculty development', 'Parallel FDP tracks that transfer teaching capability to CITD faculty over the life of the engagement.', 4),
  ('Assessment & certification', 'Proctored assessment on LARE Drive, with credentials tied to demonstrated work rather than attendance.', 5)
) as v(title, body, sort_order)
where p.slug = 'citd-hyderabad';
delete from public.program_outcomes where program_id = (select id from public.programs where slug = 'citd-hyderabad');
insert into public.program_outcomes (program_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.programs p, (values
  ('Students', 600, NULL, 'Across the CITD-ESDP cohorts', 1),
  ('Module tracks', 3, NULL, NULL, 2)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'citd-hyderabad';

insert into public.programs (slug, name, full_name, partner, status, period, location, summary, context, delivery, compliance, content_status, published_at, sort_order)
values ('msme-ramp', 'MSME RAMP', 'Raising and Accelerating MSME Performance', 'Ministry of MSME · World Bank-supported', 'Active', '2024 — present', 'Telangana & Andhra Pradesh', 'Digital capability building for MSMEs under RAMP, the World Bank-supported Government of India programme — technology assessment, adoption support and workforce training for small manufacturers and service businesses.', array['RAMP exists because Indian MSMEs generate a large share of employment and a small share of productivity growth, and the gap is substantially about technology adoption. A twenty-person manufacturer knows its scheduling is broken; it does not have anyone who can evaluate a system, run a migration, or train the floor on it.', 'LARE works at that scale. Engagements are short, specific and sized to what a small business can absorb — an assessment, one bottleneck removed, and the client''s own staff trained to keep it running after we leave.']::text[], array['On-site assessment and implementation', 'Local-language training material and delivery', 'Cluster workshops for shared problems', 'Post-implementation support window', 'RAMP-framework outcome reporting']::text[], array['RAMP outcome framework reporting', 'World Bank procurement standards', 'Beneficiary verification records', 'Third-party outcome audit']::text[], 'published', now(), 2)
on conflict (slug) do update set
  name = excluded.name,
  full_name = excluded.full_name,
  partner = excluded.partner,
  status = excluded.status,
  period = excluded.period,
  location = excluded.location,
  summary = excluded.summary,
  context = excluded.context,
  delivery = excluded.delivery,
  compliance = excluded.compliance,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.program_scope_items where program_id = (select id from public.programs where slug = 'msme-ramp');
insert into public.program_scope_items (program_id, title, body, sort_order)
select p.id, v.*
from public.programs p, (values
  ('Digital maturity assessment', 'A structured, on-site diagnostic of current systems, processes and capability, producing a written report the business owns and can act on with or without us.', 1),
  ('Technology adoption support', 'Selection, implementation and integration of systems sized to the business — usually ERP-lite, inventory, scheduling or basic analytics rather than a transformation programme.', 2),
  ('Workforce training', 'Training for existing staff on the systems adopted, delivered in the local language and on the shop floor where the work happens.', 3),
  ('Cluster programmes', 'Group interventions across an MSME cluster where businesses share a supply chain, so common problems are solved once.', 4),
  ('Outcome measurement', 'Baseline and follow-up measurement against agreed indicators, reported into the RAMP framework.', 5)
) as v(title, body, sort_order)
where p.slug = 'msme-ramp';
delete from public.program_outcomes where program_id = (select id from public.programs where slug = 'msme-ramp');
insert into public.program_outcomes (program_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.programs p, (values
  ('MSMEs engaged', 20, '+', NULL, 1),
  ('Clusters covered', 4, NULL, NULL, 2)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'msme-ramp';

insert into public.programs (slug, name, full_name, partner, status, period, location, summary, context, delivery, compliance, content_status, published_at, sort_order)
values ('skill-development', 'Skill Development', 'State Skill Missions & Sector Skill Councils', 'State skill missions, sector skill councils', 'Active', 'Ongoing', 'South India', 'Large-cohort skilling delivery under state and sector mandates — programme design, multi-centre trainer deployment, assessment and the compliance reporting public skilling requires.', array['Public skilling programmes are judged on placement, and placement is where most of them fail. Cohorts are enrolled against a target, trained on a generic syllabus, certified, and released into a market that was never consulted about what it needed.', 'We start at the other end. Which employers in this district are hiring, for what, at what wage — and then design backwards. It produces smaller cohorts and better numbers, and we would rather defend the second than the first.']::text[], array['District-level centre network', 'Standardised trainer onboarding and assessment', 'NSQF-aligned qualification mapping', 'Biometric attendance and beneficiary verification', 'Placement drives linked to the curriculum']::text[], array['NSQF qualification alignment', 'Sector skill council assessment standards', 'Biometric attendance', 'State skill mission reporting']::text[], 'published', now(), 3)
on conflict (slug) do update set
  name = excluded.name,
  full_name = excluded.full_name,
  partner = excluded.partner,
  status = excluded.status,
  period = excluded.period,
  location = excluded.location,
  summary = excluded.summary,
  context = excluded.context,
  delivery = excluded.delivery,
  compliance = excluded.compliance,
  content_status = excluded.content_status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.program_scope_items where program_id = (select id from public.programs where slug = 'skill-development');
insert into public.program_scope_items (program_id, title, body, sort_order)
select p.id, v.*
from public.programs p, (values
  ('Demand-led programme design', 'Employer demand mapped first; curriculum designed against it, with the sector skill council''s qualification pack as the compliance floor rather than the design input.', 1),
  ('Multi-centre delivery', 'Trainer deployment, centre coordination and standardised delivery across districts, with consistency verified by cross-centre assessment.', 2),
  ('Assessment & certification', 'NSQF-aligned assessment run on LARE Drive, with proctoring and evidence retention that survives audit.', 3),
  ('Placement linkage', 'Drives run through LARE Drive against the employers whose demand shaped the curriculum in the first place.', 4),
  ('Compliance reporting', 'Biometric attendance, beneficiary verification, milestone reporting and the documentation trail public audit requires.', 5)
) as v(title, body, sort_order)
where p.slug = 'skill-development';
delete from public.program_outcomes where program_id = (select id from public.programs where slug = 'skill-development');
insert into public.program_outcomes (program_id, label, value, suffix, note, sort_order)
select p.id, v.*
from public.programs p, (values
  ('Candidates enrolled', 3400, '+', '@placeholder', 1),
  ('Placement rate', 72, '%', '@placeholder', 2),
  ('Delivery centres', 11, NULL, '@placeholder', 3),
  ('Audit compliance', 100, '%', NULL, 4)
) as v(label, value, suffix, note, sort_order)
where p.slug = 'skill-development';

delete from public.collaboration_types;
insert into public.collaboration_types (name, body, count_label, sort_order) values
  ('Engineering colleges', 'Data analytics, AWS and AI/ML programmes, plus faculty development.', 'Eswar · R.V.R. & J.C.', 1),
  ('Degree & women''s colleges', 'Industrial training and data science awareness programmes.', 'Krishnaveni · Guntur Women''s', 2),
  ('MSME-ESDP', 'Web development skilling delivered under the MSME Entrepreneurship and Skill Development Programme.', 'Vagdevi College', 3),
  ('Central institutes', 'Delivery under central government mandate, to central-institute documentation standards.', 'CITD, Ministry of MSME', 4),
  ('MSME clusters', 'Digital capability building for small manufacturers and service businesses under RAMP.', '4 clusters', 5),
  ('State school education', 'Virtual practical labs for school science, currently in pilot exploration.', 'Andhra Pradesh — pilot', 6);

-- ── Blog posts (6) ────────────────────────────────────────────────
insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('completion-is-not-readiness', 'Completion is not readiness', 'Almost every learning platform reports completion percentage. It is the least useful number an institution can be given.', 'Skilling', 'LARE Editorial', array['Ask a placement cell what they need to know and they will tell you plainly: which of these students can I put in front of a recruiter next month without embarrassing the institution. It is a specific, answerable question. Almost no learning platform answers it.', 'What platforms report instead is completion. Ninety-one percent of the cohort finished the module. This is a measure of how many people reached the end of a sequence, which correlates with persistence and with how easy the sequence was, and almost not at all with capability.', 'The substitution happens because completion is trivial to instrument and readiness is not. Completion is a boolean on a row. Readiness requires deciding what capability means for a given role, finding proxies you can actually measure, weighting them, and then defending the weighting when someone disagrees with the result.', 'It is worth doing anyway. A readiness score that is sixty percent right is far more useful to a placement cell than a completion percentage that is perfectly accurate about the wrong thing.', 'The version we settled on has four components: reviewed project work, assessment history, consistency over time, and communication. Project work dominates, because it is the only component where a human has looked at something the student made and formed a judgement. The rest are corrections against it.', 'None of this is settled. We publish the weighting to institutions and expect argument about it, which is the point — a score nobody can interrogate is a score nobody should trust.']::text[], '6 min', 'published', '2026-07-15'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('what-goes-wrong-on-drive-day', 'What actually goes wrong on drive day', 'After three hundred campus drives, the failures are boringly consistent — and almost none of them are about candidate quality.', 'Recruitment', 'LARE Editorial', array['A campus drive looks like a hiring exercise. Operationally it is closer to running a small examination centre with a hiring decision bolted to the end, and it fails in the ways examination centres fail.', 'The single most common failure is network. A platform tested on an office connection meets a campus switch serving four hundred simultaneous assessment sessions, and starts dropping requests somewhere around candidate two hundred. Candidates lose attempts. Some are re-tested, some are not, and the results are no longer comparable.', 'The second is the rubric. Panels frequently begin interviewing against criteria agreed verbally that morning, which means four interviewers are applying four different standards. Nobody notices until someone asks, weeks later, why candidate 412 was rejected — and there is no answer on record.', 'The third is the report. It arrives as a spreadsheet, two to three weeks after the drive, by which point the strongest candidates have accepted offers elsewhere. Speed of decision is one of the highest-leverage variables in campus hiring and it is routinely surrendered to reporting lag.', 'All three are operations problems with software answers. Buffer locally and sync on reconnect. Force the rubric to be entered before the panel can score. Structure the data during the drive so the report is a query rather than an archaeology project.', 'The fourth failure has no software answer: nobody rehearsed. We now run a dress rehearsal on the actual venue hardware the day before every large drive. It is the highest-return hour in the entire operation.']::text[], '8 min', 'published', '2026-06-28'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('ai-mentor-that-refuses', 'Building an AI mentor that refuses to do the work', 'An assistant that completes the assignment destroys the only signal the platform exists to produce. Designing against that is harder than it sounds.', 'Product', 'LARE Editorial', array['The obvious version of an AI mentor is a chat box wired to a general model. Students love it immediately and it quietly ruins the platform, because every submission afterwards measures the model rather than the student.', 'This is not a hypothetical concern. It is the default outcome, and it arrives within about a fortnight of launch.', 'So the mentor is constrained in three ways. It is grounded in the student''s own track material and submission history rather than the open web, so its answers stay inside the course. It refuses to produce submittable output — it will explain a concept, walk through a similar problem, or point at the module, but it will not write the function. And every interaction is logged and visible to faculty.', 'The refusal behaviour is the difficult part. Students are inventive, and a request can be reframed until it no longer looks like a request for the answer. We handle this less through prompt instructions than through what the mentor can see: it is not given the assignment''s expected solution, so it is poorly positioned to produce one even when persuaded to try.', 'The visible logging matters more than we expected. Not as surveillance — students are told about it — but because knowing a reviewer can see the conversation changes what students ask for, and it turns out they mostly ask better questions.', 'The result is a mentor students rate lower on immediate helpfulness than an unconstrained model would score. We consider that the correct trade.']::text[], '7 min', 'published', '2026-06-10'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('designing-for-the-worse-network', 'Designing for the worse network', 'If your software only works on good connectivity, it does not work. Notes from building for tier-three campuses.', 'Engineering', 'LARE Editorial', array['Most Indian ed-tech is built and tested in Bengaluru, Hyderabad and Pune on fibre. It is then deployed to campuses where the connection drops several times an hour and upstream bandwidth is shared across a few hundred users.', 'The failure mode is not that the software is slow. It is that the software assumes the request will complete, and has no defined behaviour when it does not. A student submits an assignment, the request hangs, they refresh, and the work is gone.', 'Our rule is that any action a user takes must survive the network disappearing immediately afterwards. Submissions queue locally and sync when possible. Assessment answers are written to local storage on every change. The timer accounts for verified disconnection rather than punishing the candidate for it.', 'This is more work than it sounds, mostly because of conflict resolution — a student who submits offline on a phone and then opens the platform on a lab machine needs a defined outcome, not a race.', 'The compensation is that it also makes the software noticeably better on good connections, because you have been forced to stop treating the network as infallible. That was not the goal, but we will take it.']::text[], '5 min', 'published', '2026-05-22'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('msme-digitisation-small-steps', 'MSME digitisation works when it stays small', 'The transformation programme a twenty-person manufacturer needs is almost never a transformation programme.', 'Consulting', 'LARE Editorial', array['Walk into a forty-person component manufacturer and you will find the scheduling on a whiteboard, the inventory in a notebook, and the owner holding the whole system in their head. Every consultant''s instinct is to propose an ERP.', 'The ERP will fail. Not because it is the wrong software, but because there is nobody on site who can run a migration, clean the master data, train the floor, and absorb the disruption while continuing to ship orders. The capability required to adopt the solution exceeds the capability the solution is meant to supply.', 'What works is smaller. Pick the single bottleneck the owner already complains about. Remove it with the least software that will do the job. Train the two people who will operate it. Leave a runbook. Come back in a quarter.', 'Under RAMP this is also what the outcome framework rewards, which is unusually well-aligned incentives for a public programme. A measurable improvement in one process beats an ambitious plan that stalls at data migration.', 'The uncomfortable part is that it makes for a modest case study. We would rather have the modest case study.']::text[], '6 min', 'published', '2026-05-06'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

insert into public.blog_posts (slug, title, standfirst, category, author, body, reading_time, status, published_at)
values ('certificates-nobody-believes', 'The certificate problem', 'Recruiters have learned to ignore the certifications section. The sector did that to itself, and it is fixable.', 'Skilling', 'LARE Editorial', array['A recruiter scanning two hundred résumés does not read the certifications section. This is rational behaviour. The section has been so thoroughly diluted by certificates that attest to attendance, or to payment, that its information content has fallen close to zero.', 'The damage falls on the students who did the work. Their evidence has been debased by everyone else''s.', 'The fix is not a better-looking certificate or a blockchain. It is making the certificate point at something. Ours links to a public verification page listing the artefacts behind it — the reviewed submissions, the assessment record, the rubric applied. A recruiter who cares can inspect it in under a minute. One who does not can ignore it, as before.', 'This only works if the underlying assessment is real, which means being willing to fail people. A credential that everyone who enrols receives carries exactly as much information as no credential at all.', 'We have had institutions ask us to lower the bar so the pass rate looks better in their annual report. Declining that request is the entire product.']::text[], '5 min', 'published', '2026-04-19'::timestamptz)
on conflict (slug) do update set
  title = excluded.title,
  standfirst = excluded.standfirst,
  category = excluded.category,
  author = excluded.author,
  body = excluded.body,
  reading_time = excluded.reading_time,
  status = excluded.status,
  published_at = excluded.published_at
;

-- ── Case studies (4) ──────────────────────────────────────────────
insert into public.case_studies (slug, title, client, sector, service, year, challenge, approach, quote_text, quote_attribution, status, published_at, sort_order)
values ('multi-branch-placement-readiness', 'Making placement readiness visible across eleven branches', 'Engineering institution, Telangana', 'Higher education', 'LARE LMS', '2025', 'The placement cell was assembling readiness data by hand from eleven departments, each using a different format. By the time the picture was complete, the season had started.', array['Deployed LARE LMS across all branches with ERP-synced rosters', 'Replaced linear courses with project-based tracks producing reviewable artefacts', 'Introduced per-student readiness scoring visible to the T&P cell', 'Trained faculty on rubric-based review during a parallel FDP']::text[], 'Placeholder quote pending client approval. Replace with a real, attributable statement.', 'Head of Training & Placement — name pending', 'published', now(), 1)
on conflict (slug) do update set
  title = excluded.title,
  client = excluded.client,
  sector = excluded.sector,
  service = excluded.service,
  year = excluded.year,
  challenge = excluded.challenge,
  approach = excluded.approach,
  quote_text = excluded.quote_text,
  quote_attribution = excluded.quote_attribution,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.case_study_results where case_study_id = (select id from public.case_studies where slug = 'multi-branch-placement-readiness');
insert into public.case_study_results (case_study_id, label, value, suffix, sort_order)
select p.id, v.*
from public.case_studies p, (values
  ('Students onboarded', 2100, NULL, 1),
  ('Weeks to full deployment', 3, NULL, 2),
  ('Faculty review turnaround under 72h', 88, '%', 3),
  ('Increase in shortlist conversion', 31, '%', 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'multi-branch-placement-readiness';

insert into public.case_studies (slug, title, client, sector, service, year, challenge, approach, quote_text, quote_attribution, status, published_at, sort_order)
values ('eleven-centre-assessment', 'Running a proctored assessment across eleven district centres', 'State skill mission', 'Government', 'LARE Drive', '2025', 'A single-day assessment across eleven district centres with unreliable connectivity at four of them, and an audit requirement that every attempt be evidenced.', array['Offline-buffered assessment client with sync-on-reconnect', 'Per-candidate generated question sets from a common blueprint', 'Biometric attendance integrated with the assessment record', 'Dress rehearsal on actual centre hardware the preceding day']::text[], NULL, NULL, 'published', now(), 2)
on conflict (slug) do update set
  title = excluded.title,
  client = excluded.client,
  sector = excluded.sector,
  service = excluded.service,
  year = excluded.year,
  challenge = excluded.challenge,
  approach = excluded.approach,
  quote_text = excluded.quote_text,
  quote_attribution = excluded.quote_attribution,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.case_study_results where case_study_id = (select id from public.case_studies where slug = 'eleven-centre-assessment');
insert into public.case_study_results (case_study_id, label, value, suffix, sort_order)
select p.id, v.*
from public.case_studies p, (values
  ('Candidates assessed', 3400, NULL, 1),
  ('Attempts lost to connectivity', 0, NULL, 2),
  ('Results published', 48, 'h', 3),
  ('Audit compliance', 100, '%', 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'eleven-centre-assessment';

insert into public.case_studies (slug, title, client, sector, service, year, challenge, approach, quote_text, quote_attribution, status, published_at, sort_order)
values ('msme-scheduling-bottleneck', 'One bottleneck, removed', 'Component manufacturer, 40 staff', 'MSME manufacturing', 'Consulting · RAMP', '2025', 'Production scheduling lived on a whiteboard and in the owner''s head. Orders were missed when he travelled. Previous advice had been to implement a full ERP, which stalled at data migration.', array['Two-week diagnostic identifying scheduling as the single binding constraint', 'Deliberately declined the ERP scope and said so in writing', 'Deployed a lightweight scheduling system sized to the business', 'Trained two floor supervisors to operate it; left a runbook']::text[], NULL, NULL, 'published', now(), 3)
on conflict (slug) do update set
  title = excluded.title,
  client = excluded.client,
  sector = excluded.sector,
  service = excluded.service,
  year = excluded.year,
  challenge = excluded.challenge,
  approach = excluded.approach,
  quote_text = excluded.quote_text,
  quote_attribution = excluded.quote_attribution,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.case_study_results where case_study_id = (select id from public.case_studies where slug = 'msme-scheduling-bottleneck');
insert into public.case_study_results (case_study_id, label, value, suffix, sort_order)
select p.id, v.*
from public.case_studies p, (values
  ('Weeks to deployment', 2, NULL, 1),
  ('Reduction in missed delivery dates', 62, '%', 2),
  ('Staff fully trained', 2, NULL, 3),
  ('Consultant days after handover', 0, NULL, 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'msme-scheduling-bottleneck';

insert into public.case_studies (slug, title, client, sector, service, year, challenge, approach, quote_text, quote_attribution, status, published_at, sort_order)
values ('campus-drive-season', 'A full placement season on one platform', 'Autonomous engineering college', 'Higher education', 'LARE Drive', '2024', 'Thirty-one drives across a single season, each recruiter using their own assessment tool, and no consolidated view of student participation or outcomes.', array['Consolidated all drives onto LARE Drive with recruiter onboarding', 'Opened unlimited mock drives to students ahead of the season', 'Standardised rubrics agreed with each recruiter before drive day', 'On-ground coordination for every drive above 300 candidates']::text[], NULL, NULL, 'published', now(), 4)
on conflict (slug) do update set
  title = excluded.title,
  client = excluded.client,
  sector = excluded.sector,
  service = excluded.service,
  year = excluded.year,
  challenge = excluded.challenge,
  approach = excluded.approach,
  quote_text = excluded.quote_text,
  quote_attribution = excluded.quote_attribution,
  status = excluded.status,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order
;
delete from public.case_study_results where case_study_id = (select id from public.case_studies where slug = 'campus-drive-season');
insert into public.case_study_results (case_study_id, label, value, suffix, sort_order)
select p.id, v.*
from public.case_studies p, (values
  ('Drives run', 31, NULL, 1),
  ('Candidate assessments', 4800, NULL, 2),
  ('Median report turnaround', 48, 'h', 3),
  ('Increase in offers accepted', 22, '%', 4)
) as v(label, value, suffix, sort_order)
where p.slug = 'campus-drive-season';

-- ── Events (5) ────────────────────────────────────────────────────
insert into public.events (slug, title, event_type, mode, starts_on, ends_on, location, audience, capacity, fee, summary, registration_open, status, published_at)
values ('applied-ai-bootcamp-aug-2026', 'Applied AI Bootcamp', 'Bootcamp', 'Hybrid', '2026-08-18'::date, '2026-09-12'::date, 'Hyderabad · Hybrid', 'Final-year students & working engineers', 40, '₹—', 'Four weeks building and shipping LLM applications — retrieval grounding, evaluation, and the operational discipline of running models in production. Ends with a deployed project, reviewed.', true, 'published', now())
on conflict (slug) do update set
  title = excluded.title,
  event_type = excluded.event_type,
  mode = excluded.mode,
  starts_on = excluded.starts_on,
  ends_on = excluded.ends_on,
  location = excluded.location,
  audience = excluded.audience,
  capacity = excluded.capacity,
  fee = excluded.fee,
  summary = excluded.summary,
  registration_open = excluded.registration_open,
  status = excluded.status,
  published_at = excluded.published_at
;
delete from public.event_agenda_items where event_id = (select id from public.events where slug = 'applied-ai-bootcamp-aug-2026');
insert into public.event_agenda_items (event_id, time_label, item, sort_order)
select p.id, v.*
from public.events p, (values
  ('Week 1', 'Foundations: prompting, context, and where models fail', 1),
  ('Week 2', 'Retrieval grounding and evaluation harnesses', 2),
  ('Week 3', 'Building the project — supervised, reviewed', 3),
  ('Week 4', 'Deployment, monitoring and demonstration', 4)
) as v(time_label, item, sort_order)
where p.slug = 'applied-ai-bootcamp-aug-2026';

insert into public.events (slug, title, event_type, mode, starts_on, ends_on, location, audience, capacity, fee, summary, registration_open, status, published_at)
values ('lare-campus-hackathon-2026', 'LARE Campus Hackathon', 'Hackathon', 'On campus', '2026-09-26'::date, '2026-09-27'::date, 'Hyderabad', 'Students from partner institutions', 240, 'Free', 'Thirty-six hours on problem statements submitted by our MSME and government partners. Real constraints, real users, judged by the people who submitted the problem.', true, 'published', now())
on conflict (slug) do update set
  title = excluded.title,
  event_type = excluded.event_type,
  mode = excluded.mode,
  starts_on = excluded.starts_on,
  ends_on = excluded.ends_on,
  location = excluded.location,
  audience = excluded.audience,
  capacity = excluded.capacity,
  fee = excluded.fee,
  summary = excluded.summary,
  registration_open = excluded.registration_open,
  status = excluded.status,
  published_at = excluded.published_at
;
delete from public.event_agenda_items where event_id = (select id from public.events where slug = 'lare-campus-hackathon-2026');
insert into public.event_agenda_items (event_id, time_label, item, sort_order)
select p.id, v.*
from public.events p, (values
  ('Day 1 · 09:00', 'Problem statements released, teams formed', 1),
  ('Day 1 · 11:00', 'Build begins; mentors on the floor throughout', 2),
  ('Day 2 · 14:00', 'Submissions close', 3),
  ('Day 2 · 16:00', 'Judging and awards', 4)
) as v(time_label, item, sort_order)
where p.slug = 'lare-campus-hackathon-2026';

insert into public.events (slug, title, event_type, mode, starts_on, ends_on, location, audience, capacity, fee, summary, registration_open, status, published_at)
values ('fdp-cloud-devops-oct-2026', 'Faculty Development Programme — Cloud & DevOps', 'FDP', 'On campus', '2026-10-12'::date, '2026-10-16'::date, 'Hyderabad', 'Engineering faculty', 30, '₹—', 'Five days for faculty who will teach cloud and DevOps themselves — covering content, lab setup, assessment design and the material to run it next semester.', true, 'published', now())
on conflict (slug) do update set
  title = excluded.title,
  event_type = excluded.event_type,
  mode = excluded.mode,
  starts_on = excluded.starts_on,
  ends_on = excluded.ends_on,
  location = excluded.location,
  audience = excluded.audience,
  capacity = excluded.capacity,
  fee = excluded.fee,
  summary = excluded.summary,
  registration_open = excluded.registration_open,
  status = excluded.status,
  published_at = excluded.published_at
;
delete from public.event_agenda_items where event_id = (select id from public.events where slug = 'fdp-cloud-devops-oct-2026');
insert into public.event_agenda_items (event_id, time_label, item, sort_order)
select p.id, v.*
from public.events p, (values
  ('Day 1', 'Cloud fundamentals and lab environment setup', 1),
  ('Day 2', 'Containers, orchestration and CI/CD', 2),
  ('Day 3', 'Designing practical assessments that scale', 3),
  ('Day 4', 'Teaching practice and peer review', 4),
  ('Day 5', 'Course planning for your own semester', 5)
) as v(time_label, item, sort_order)
where p.slug = 'fdp-cloud-devops-oct-2026';

insert into public.events (slug, title, event_type, mode, starts_on, ends_on, location, audience, capacity, fee, summary, registration_open, status, published_at)
values ('placement-readiness-seminar-2026', 'Placement Readiness: What Recruiters Actually Screen For', 'Seminar', 'Online', '2026-08-05'::date, NULL, 'Online', 'T&P officers, HoDs, students', 500, 'Free', 'A ninety-minute session with recruiters who hire from campus, on what genuinely moves a shortlist decision — and what is ignored entirely.', true, 'published', now())
on conflict (slug) do update set
  title = excluded.title,
  event_type = excluded.event_type,
  mode = excluded.mode,
  starts_on = excluded.starts_on,
  ends_on = excluded.ends_on,
  location = excluded.location,
  audience = excluded.audience,
  capacity = excluded.capacity,
  fee = excluded.fee,
  summary = excluded.summary,
  registration_open = excluded.registration_open,
  status = excluded.status,
  published_at = excluded.published_at
;
delete from public.event_agenda_items where event_id = (select id from public.events where slug = 'placement-readiness-seminar-2026');
insert into public.event_agenda_items (event_id, time_label, item, sort_order)
select p.id, v.*
from public.events p, (values
  ('00:00', 'What the first thirty seconds of a résumé screen looks like', 1),
  ('00:30', 'Recruiter panel: three hiring managers, unscripted', 2),
  ('01:00', 'What institutions can change before next season', 3),
  ('01:15', 'Open questions', 4)
) as v(time_label, item, sort_order)
where p.slug = 'placement-readiness-seminar-2026';

insert into public.events (slug, title, event_type, mode, starts_on, ends_on, location, audience, capacity, fee, summary, registration_open, status, published_at)
values ('interview-skills-workshop-2026', 'Technical Interview Workshop', 'Workshop', 'Hybrid', '2026-07-30'::date, NULL, 'Hyderabad · Hybrid', 'Pre-final and final-year students', 80, '₹—', 'One day of live mock technical interviews with written feedback from practising engineers. Uncomfortable, and considerably more useful than another aptitude class.', true, 'published', now())
on conflict (slug) do update set
  title = excluded.title,
  event_type = excluded.event_type,
  mode = excluded.mode,
  starts_on = excluded.starts_on,
  ends_on = excluded.ends_on,
  location = excluded.location,
  audience = excluded.audience,
  capacity = excluded.capacity,
  fee = excluded.fee,
  summary = excluded.summary,
  registration_open = excluded.registration_open,
  status = excluded.status,
  published_at = excluded.published_at
;
delete from public.event_agenda_items where event_id = (select id from public.events where slug = 'interview-skills-workshop-2026');
insert into public.event_agenda_items (event_id, time_label, item, sort_order)
select p.id, v.*
from public.events p, (values
  ('09:30', 'How technical interviews are actually scored', 1),
  ('11:00', 'Mock round one — live, observed', 2),
  ('14:00', 'Mock round two — with feedback applied', 3),
  ('16:00', 'Written feedback and next steps', 4)
) as v(time_label, item, sort_order)
where p.slug = 'interview-skills-workshop-2026';

-- ── Testimonials (4) — held in draft pending consent
delete from public.testimonials;
insert into public.testimonials (quote, person_name, person_role, organisation, consent_given, consent_note, status, sort_order) values
  ('Placeholder testimonial pending consent. Replace with a real, attributable quote from a student.', 'Name pending', 'Student', 'Institution pending', false, 'Pending written approval from the named individual.', 'draft', 1),
  ('Placeholder testimonial pending consent. Replace with a real, attributable quote from a placement officer.', 'Name pending', 'Head of Training & Placement', 'Institution pending', false, 'Pending written approval from the named individual.', 'draft', 2),
  ('Placeholder testimonial pending consent. Replace with a real, attributable quote from a recruiter.', 'Name pending', 'Talent Acquisition Lead', 'Company pending', false, 'Pending written approval from the named individual.', 'draft', 3),
  ('Placeholder testimonial pending consent. Replace with a real, attributable quote from a programme stakeholder.', 'Name pending', 'Programme Officer', 'Department pending', false, 'Pending written approval from the named individual.', 'draft', 4);

-- ── Portfolio (9) ──────────────────────────────────────────────────
insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('placement-readiness-platform', 'Placement readiness platform', 'LMS', 'Education', '2024', 'Campus-wide readiness scoring and cohort management for a multi-branch engineering institution.', array['Next.js', 'FastAPI', 'PostgreSQL', 'Redis']::text[], true, 'published', 1)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('multi-centre-assessment-engine', 'Multi-centre assessment engine', 'Recruitment', 'Government', '2024', 'Proctored assessment across eleven district centres with offline resilience and biometric attendance.', array['React', 'Python', 'Docker', 'S3']::text[], true, 'published', 2)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('msme-production-scheduling', 'MSME production scheduling', 'Automation', 'Manufacturing', '2025', 'Replaced a whiteboard scheduling process for a 40-person component manufacturer under RAMP.', array['Django', 'PostgreSQL', 'Celery']::text[], true, 'published', 3)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('grounded-ai-mentor', 'Grounded AI mentor', 'AI', 'Education', '2025', 'Retrieval-grounded assistant constrained to a student''s own coursework, with refusal behaviour for submittable output.', array['Claude API', 'pgvector', 'FastAPI']::text[], true, 'published', 4)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('hospital-roster-automation', 'Hospital roster automation', 'Healthcare', 'Healthcare', '2023', 'Shift rostering and compliance tracking for a multi-speciality hospital group.', array['Node.js', 'MySQL', 'React']::text[], true, 'published', 5)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('departmental-erp-modernisation', 'Departmental ERP modernisation', 'ERP', 'Government', '2023', 'Phased migration of a legacy departmental system, each phase delivering standalone value.', array['Java', 'Oracle', 'Angular']::text[], true, 'published', 6)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('cluster-analytics-dashboard', 'Cluster analytics dashboard', 'Data', 'MSME', '2025', 'Shared supply-chain visibility across an MSME cluster of nineteen businesses.', array['dbt', 'BigQuery', 'Metabase']::text[], true, 'published', 7)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('field-force-mobile-app', 'Field-force mobile app', 'Mobile', 'Services', '2024', 'Offline-first field data capture for teams working outside network coverage.', array['React Native', 'SQLite', 'FastAPI']::text[], true, 'published', 8)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

insert into public.portfolio_projects (slug, title, category, sector, year, body, stack, is_anonymised, status, sort_order)
values ('cloud-landing-zone', 'Cloud landing zone', 'Cloud', 'Enterprise', '2024', 'Multi-account AWS landing zone with cost guardrails and centralised logging.', array['AWS', 'Terraform', 'CloudWatch']::text[], true, 'published', 9)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  sector = excluded.sector,
  year = excluded.year,
  body = excluded.body,
  stack = excluded.stack,
  is_anonymised = excluded.is_anonymised,
  status = excluded.status,
  sort_order = excluded.sort_order
;

delete from public.research_areas;
insert into public.research_areas (name, body, sort_order) values
  ('Assessment integrity', 'How to make remote assessment defensible rather than merely surveilled — measurement design, similarity analysis, and the review process around automated flags.', 1),
  ('Grounded educational AI', 'Constraining assistants so they explain without completing. Retrieval grounding, refusal behaviour, and measuring whether an assistant improved learning or replaced it.', 2),
  ('Readiness modelling', 'Composite scoring that predicts hiring outcomes better than marks do, and the fairness questions that come with any such model.', 3),
  ('Low-bandwidth delivery', 'Learning and assessment software that degrades gracefully on intermittent connections — local-first patterns, conflict resolution, sync.', 4),
  ('Skills-demand signalling', 'Extracting regional skills demand from hiring activity, and feeding it back into curriculum design faster than the accreditation cycle allows.', 5);

delete from public.publications;
insert into public.publications (title, venue, year, kind, body, sort_order) values
  ('Publication title pending', 'Venue pending', NULL, 'White paper', 'Placeholder entry. Replace with real publications, white papers or conference presentations, or remove the section.', 1);

-- ── Job postings (6) ────────────────────────────────────────────────
insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('senior-full-stack-engineer', 'Senior Full-Stack Engineer', 'Engineering', 'Hyderabad · Hybrid', 'Full-time', '4–7 years', 'Own significant surface area across LARE LMS and LARE Drive — from the assessment execution path to the institution-facing analytics layer.', array['Design and ship features across the Next.js frontend and FastAPI backend', 'Own the reliability of the assessment execution path during live drives', 'Work directly with institutions and recruiters to understand what breaks in the field', 'Review code and raise the bar on testing and observability', 'Take a rotation on drive-day support — everyone in engineering does']::text[], array['Four or more years building and operating production web applications', 'Strong TypeScript/React and Python, and comfort owning both ends of a feature', 'Practical relational database skill — schema design, query performance, migrations', 'Experience with something that had to work under poor network conditions', 'Willingness to talk to users directly rather than through a product proxy']::text[], array['Worked on assessment, proctoring or ed-tech systems', 'Experience with containerised code execution sandboxes', 'Exposure to Indian higher-education or government delivery']::text[], true, '2026-07-08'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('technical-trainer-cloud-devops', 'Technical Trainer — Cloud & DevOps', 'Delivery', 'Hyderabad · Travel required', 'Full-time', '3–6 years', 'Deliver cloud and DevOps programmes on campuses and at client sites, and help keep the curriculum honest against what the market is actually hiring for.', array['Deliver instructor-led cloud and DevOps modules to campus and corporate cohorts', 'Review student submissions with substantive written feedback', 'Keep curriculum current against live job descriptions in the sector', 'Run faculty development sessions so departments can teach the content themselves', 'Travel to partner campuses, roughly a week a month']::text[], array['Three or more years of hands-on cloud or DevOps work, not solely teaching', 'Depth in at least one of AWS, Azure or GCP, plus CI/CD and containers', 'Demonstrated ability to explain hard things clearly to a mixed-ability room', 'Comfortable being asked a question you don''t know the answer to, in front of ninety people']::text[], '{}'::text[], true, '2026-07-02'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('programme-manager-government', 'Programme Manager — Government Programmes', 'Programmes', 'Hyderabad', 'Full-time', '5–9 years', 'Run delivery and compliance for our CITD, RAMP and state skill mission engagements, where the reporting standard is as demanding as the delivery.', array['Own end-to-end delivery for assigned government programmes', 'Maintain the documentation and audit trail public programmes require', 'Coordinate trainers, centres and assessment schedules across districts', 'Interface with departmental stakeholders and prepare milestone reporting', 'Track outcomes against the programme framework and flag slippage early']::text[], array['Five or more years in programme or project management, ideally public-sector', 'Direct experience with government reporting, milestone contracts or audit', 'Comfort operating across field delivery and departmental stakeholders', 'Fluency in English and Telugu or Hindi']::text[], '{}'::text[], true, '2026-06-24'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('placement-partnerships-lead', 'Placement Partnerships Lead', 'Talent Solutions', 'Hyderabad · Travel required', 'Full-time', '3–6 years', 'Build and hold the employer relationships that our drives depend on, and make sure what we train towards matches what those employers actually hire for.', array['Develop employer relationships across enterprise, MSME and startup segments', 'Convert relationships into drives, and drives into repeat seasons', 'Feed real hiring requirements back into curriculum and assessment design', 'Work alongside placement cells at partner institutions', 'Own conversion and satisfaction metrics for your accounts']::text[], array['Three or more years in recruitment, staffing or campus partnerships', 'A track record of relationships that survived a bad quarter', 'Willingness to say no to a drive that will not work for either side']::text[], '{}'::text[], true, '2026-06-18'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('ux-engineer', 'UX Engineer', 'Engineering', 'Hyderabad · Hybrid', 'Full-time', '2–5 years', 'Own the interface quality of both platforms — including accessibility, which is a requirement here rather than a backlog item.', array['Design and build interface components across LMS and Drive', 'Own accessibility conformance and keep the audit current', 'Test on the hardware and networks our users actually have', 'Maintain the design system and keep drift out of it']::text[], array['Two or more years building production interfaces in React', 'Real WCAG knowledge — keyboard operation, screen readers, contrast', 'Design sensibility strong enough to push back on a bad spec']::text[], '{}'::text[], true, '2026-06-11'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

insert into public.job_postings (slug, title, department, location, employment_type, experience, summary, responsibilities, requirements, nice_to_have, is_active, posted_on)
values ('internship-engineering', 'Engineering Internship', 'Engineering', 'Hyderabad · Hybrid', 'Internship', 'Students & recent graduates', 'A six-month paid internship on real product work, with a named reviewer and a shipped feature at the end of it.', array['Work on a scoped area of LARE LMS or LARE Drive', 'Participate in code review, both directions', 'Ship at least one feature to production', 'Take part in drive-day support at least once']::text[], array['Final-year student or recent graduate', 'Evidence you can build something — a repository, a project, anything real', 'Working knowledge of JavaScript or Python']::text[], '{}'::text[], true, '2026-07-14'::date)
on conflict (slug) do update set
  title = excluded.title,
  department = excluded.department,
  location = excluded.location,
  employment_type = excluded.employment_type,
  experience = excluded.experience,
  summary = excluded.summary,
  responsibilities = excluded.responsibilities,
  requirements = excluded.requirements,
  nice_to_have = excluded.nice_to_have,
  is_active = excluded.is_active,
  posted_on = excluded.posted_on
;

delete from public.career_benefits;
insert into public.career_benefits (name, body, sort_order) values
  ('Genuine hybrid', 'Two days in office, three wherever you work best. Delivery and trainer roles travel, and we are upfront about how much.', 1),
  ('Learning budget', 'An annual budget for courses, certification and conferences. We would look ridiculous not offering this.', 2),
  ('Health cover', 'Medical insurance covering you, your partner, children and parents.', 3),
  ('Real ownership', 'Small teams, wide surface area. You will own something meaningful within your first quarter.', 4),
  ('Time that is actually off', 'Leave is expected to be taken. Drive-day rotations are compensated with time back.', 5),
  ('Move between functions', 'Engineers who want to train, trainers who want to build. Several people here have switched.', 6);

delete from public.culture_points;
insert into public.culture_points (title, body, sort_order) values
  ('We write things down', 'Decisions, proposals, post-mortems and the reasoning behind them. It is slower in the moment and much faster over a year, and it means someone who joins in March can understand a decision made in January.', 1),
  ('Everyone touches delivery', 'Engineers take drive-day rotations. Trainers review product changes. It is the cheapest way we know to stop the product drifting from what the field needs.', 2),
  ('Disagreement is expected', 'Including with whoever is most senior in the room. What we ask is that you disagree with a reason and commit once the decision is made.', 3),
  ('We are honest about the hard parts', 'Government programmes involve real bureaucracy. Drive days are long. Campus travel is tiring. We would rather you know that at interview than discover it in month two.', 4);
