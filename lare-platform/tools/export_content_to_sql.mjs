/**
 * Generates supabase/migrations/0011_seed_content.sql from frontend/content/*.ts.
 *
 * The TypeScript content registry is the source of truth for what the site
 * renders. Hand-writing the equivalent INSERTs would guarantee the two drift
 * apart the first time someone edits a FAQ. So we read the actual modules and
 * emit SQL from them.
 *
 *   node tools/export_content_to_sql.mjs
 *
 * Requires Node >= 22.6 — it imports the .ts modules directly using native type
 * stripping, so there is no build step and no transpiler dependency.
 */

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "frontend", "content");
const outFile = join(root, "supabase", "migrations", "0011_seed_content.sql");

const load = (name) => import(`file://${join(contentDir, name)}.ts`);

// ── SQL literal helpers ─────────────────────────────────────────────────────
// standard_conforming_strings is on by default, so a backslash is just a
// backslash and doubling the quote is the whole of the escaping rule.
const q = (v) => (v === null || v === undefined ? "NULL" : `'${String(v).replace(/'/g, "''")}'`);
const num = (v) => (v === null || v === undefined ? "NULL" : String(v));
const bool = (v) => (v ? "true" : "false");
const arr = (v) =>
  !v || v.length === 0 ? "'{}'::text[]" : `array[${v.map(q).join(", ")}]::text[]`;

/** Emit a value that may legitimately be an em-dash placeholder rather than data. */
const orNull = (v) => (v === undefined || v === null || v === "—" ? "NULL" : q(v));

const out = [];
const w = (s = "") => out.push(s);

w(`-- ============================================================================`);
w(`-- 0011 — Seed: catalogue and knowledge content`);
w(`-- ============================================================================`);
w(`-- GENERATED FILE — do not edit by hand.`);
w(`--`);
w(`--   node tools/export_content_to_sql.mjs`);
w(`--`);
w(`-- Source: frontend/content/*.ts, which remains the editing surface until a`);
w(`-- CMS front-end exists. Regenerate after changing any content module.`);
w(`--`);
w(`-- Child rows are deleted and reinserted wholesale rather than upserted: they`);
w(`-- have no natural key, and their order is the content, so reconciling them`);
w(`-- row by row would be more code for a worse result.`);
w(`-- No BEGIN/COMMIT here on purpose. tools/migrate.py runs each migration in`);
w(`-- its own transaction; a COMMIT inside the file would end the runner's`);
w(`-- transaction early and defeat its rollback-on-failure entirely.`);
w(`-- ============================================================================`);
w();

/**
 * Insert a parent row keyed by slug, then replace all of its child rows.
 *
 * @param table       parent table name
 * @param cols        {column: sqlLiteral} for the parent
 * @param children    [{ table, fk, rows: [{column: sqlLiteral}] }]
 */
function upsertWithChildren(table, keyCol, cols, children) {
  const names = Object.keys(cols);
  w(`insert into public.${table} (${names.join(", ")})`);
  w(`values (${names.map((n) => cols[n]).join(", ")})`);
  w(`on conflict (${keyCol}) do update set`);
  w(
    names
      .filter((n) => n !== keyCol)
      .map((n) => `  ${n} = excluded.${n}`)
      .join(",\n")
  );
  w(`;`);
  for (const child of children ?? []) {
    if (!child.rows.length) continue;
    w(
      `delete from public.${child.table} where ${child.fk} = (select id from public.${table} where ${keyCol} = ${cols[keyCol]});`
    );
    const childCols = Object.keys(child.rows[0]);
    w(`insert into public.${child.table} (${child.fk}, ${childCols.join(", ")})`);
    w(`select p.id, v.*`);
    w(`from public.${table} p, (values`);
    w(
      child.rows
        .map((r) => `  (${childCols.map((c) => r[c]).join(", ")})`)
        .join(",\n")
    );
    w(`) as v(${childCols.join(", ")})`);
    w(`where p.${keyCol} = ${cols[keyCol]};`);
  }
  w();
}

/** Replace an entire flat table. */
function replaceTable(table, rows) {
  w(`delete from public.${table};`);
  if (!rows.length) return w();
  const cols = Object.keys(rows[0]);
  w(`insert into public.${table} (${cols.join(", ")}) values`);
  w(rows.map((r) => `  (${cols.map((c) => r[c]).join(", ")})`).join(",\n") + ";");
  w();
}

// ── Services ────────────────────────────────────────────────────────────────
{
  const { services } = await load("services");
  w(`-- ── Services (${services.length}) ${"─".repeat(50)}`);
  services.forEach((s, i) => {
    upsertWithChildren(
      "services",
      "slug",
      {
        slug: q(s.slug),
        index_label: q(s.index),
        name: q(s.name),
        tagline: q(s.tagline),
        intro: q(s.intro),
        problem: q(s.problem),
        approach: arr(s.approach),
        audiences: arr(s.audiences),
        status: `'published'`,
        published_at: `now()`,
        sort_order: num(i + 1),
      },
      [
        {
          table: "service_offerings",
          fk: "service_id",
          rows: s.offerings.map((o, j) => ({
            name: q(o.name),
            summary: q(o.summary),
            detail: q(o.detail),
            duration: orNull(o.duration),
            format: orNull(o.format),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "service_outcomes",
          fk: "service_id",
          rows: s.outcomes.map((o, j) => ({
            label: q(o.label),
            value: num(o.value),
            suffix: orNull(o.suffix),
            note: orNull(o.note),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "service_faqs",
          fk: "service_id",
          rows: s.faqs.map((f, j) => ({
            question: q(f.q),
            answer: q(f.a),
            sort_order: num(j + 1),
          })),
        },
      ]
    );
  });
}

// ── Products ────────────────────────────────────────────────────────────────
{
  const { products, roadmap } = await load("products");
  w(`-- ── Products (${products.length}) ${"─".repeat(50)}`);
  products.forEach((p, i) => {
    upsertWithChildren(
      "products",
      "slug",
      {
        slug: q(p.slug),
        name: q(p.name),
        status: q(p.status),
        category: q(p.category),
        tagline: q(p.tagline),
        intro: q(p.intro),
        problem_title: q(p.problem.title),
        problem_body: arr(p.problem.body),
        solution_title: q(p.solution.title),
        solution_body: arr(p.solution.body),
        content_status: `'published'`,
        published_at: `now()`,
        sort_order: num(i + 1),
      },
      [
        {
          table: "product_features",
          fk: "product_id",
          rows: (p.features ?? []).map((f, j) => ({
            name: q(f.name),
            body: q(f.body),
            icon: q(f.icon),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_dashboards",
          fk: "product_id",
          rows: (p.dashboards ?? []).map((d, j) => ({
            name: q(d.name),
            audience: q(d.audience),
            body: q(d.body),
            capabilities: arr(d.capabilities),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_journey_steps",
          fk: "product_id",
          rows: (p.journey ?? []).map((s, j) => ({
            step: q(s.step),
            actor: q(s.actor),
            title: q(s.title),
            body: q(s.body),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_differentiators",
          fk: "product_id",
          rows: (p.differentiators ?? []).map((d, j) => ({
            title: q(d.title),
            body: q(d.body),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_pricing_tiers",
          fk: "product_id",
          rows: (p.pricing ?? []).map((t, j) => ({
            name: q(t.name),
            price: q(t.price),
            unit: q(t.unit),
            summary: q(t.summary),
            includes: arr(t.includes),
            cta: q(t.cta),
            // The middle tier is the one the page highlights.
            is_featured: bool(p.pricing.length === 3 && j === 1),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_faqs",
          fk: "product_id",
          rows: (p.faqs ?? []).map((f, j) => ({
            question: q(f.q),
            answer: q(f.a),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "product_stats",
          fk: "product_id",
          rows: (p.stats ?? []).map((s, j) => ({
            label: q(s.label),
            value: num(s.value),
            suffix: orNull(s.suffix),
            sort_order: num(j + 1),
          })),
        },
      ]
    );
  });

  w(`-- ── Roadmap ${"─".repeat(58)}`);
  w(`delete from public.roadmap_items;`);
  const cols = ["name", "status", "eta", "category", "body", "product_id", "sort_order"];
  w(`insert into public.roadmap_items (${cols.join(", ")}) values`);
  w(
    roadmap
      .map((r, i) => {
        // Link the roadmap entry to its product when the names line up, so the
        // product page can show its own roadmap without a string match.
        const match = products.find((p) => p.name === r.name);
        const pid = match
          ? `(select id from public.products where slug = ${q(match.slug)})`
          : "NULL";
        return `  (${q(r.name)}, ${q(r.status)}, ${orNull(r.eta)}, ${q(r.category)}, ${q(r.body)}, ${pid}, ${i + 1})`;
      })
      .join(",\n") + ";"
  );
  w();
}

// ── Programmes ──────────────────────────────────────────────────────────────
{
  const { programs, collaborationTypes } = await load("programs");
  w(`-- ── Programmes (${programs.length}) ${"─".repeat(48)}`);
  programs.forEach((p, i) => {
    upsertWithChildren(
      "programs",
      "slug",
      {
        slug: q(p.slug),
        name: q(p.name),
        full_name: q(p.fullName),
        partner: q(p.partner),
        status: q(p.status),
        period: orNull(p.period),
        location: orNull(p.location),
        summary: q(p.summary),
        context: arr(p.context),
        delivery: arr(p.delivery),
        compliance: arr(p.compliance),
        content_status: `'published'`,
        published_at: `now()`,
        sort_order: num(i + 1),
      },
      [
        {
          table: "program_scope_items",
          fk: "program_id",
          rows: p.scope.map((s, j) => ({
            title: q(s.title),
            body: q(s.body),
            sort_order: num(j + 1),
          })),
        },
        {
          table: "program_outcomes",
          fk: "program_id",
          rows: p.outcomes.map((o, j) => ({
            label: q(o.label),
            value: num(o.value),
            suffix: orNull(o.suffix),
            note: orNull(o.note),
            sort_order: num(j + 1),
          })),
        },
      ]
    );
  });

  replaceTable(
    "collaboration_types",
    collaborationTypes.map((c, i) => ({
      name: q(c.name),
      body: q(c.body),
      count_label: orNull(c.count),
      sort_order: num(i + 1),
    }))
  );
}

// ── Knowledge ───────────────────────────────────────────────────────────────
{
  const { posts, caseStudies, events, testimonials } = await load("knowledge");

  w(`-- ── Blog posts (${posts.length}) ${"─".repeat(48)}`);
  posts.forEach((p) => {
    upsertWithChildren("blog_posts", "slug", {
      slug: q(p.slug),
      title: q(p.title),
      standfirst: q(p.standfirst),
      category: q(p.category),
      author: q(p.author),
      body: arr(p.body),
      reading_time: orNull(p.readingTime),
      status: `'published'`,
      published_at: `${q(p.date)}::timestamptz`,
    });
  });

  w(`-- ── Case studies (${caseStudies.length}) ${"─".repeat(46)}`);
  caseStudies.forEach((c, i) => {
    upsertWithChildren(
      "case_studies",
      "slug",
      {
        slug: q(c.slug),
        title: q(c.title),
        client: q(c.client),
        sector: q(c.sector),
        service: q(c.service),
        year: orNull(c.year),
        challenge: q(c.challenge),
        approach: arr(c.approach),
        quote_text: c.quote ? q(c.quote.text) : "NULL",
        quote_attribution: c.quote ? q(c.quote.attribution) : "NULL",
        status: `'published'`,
        published_at: `now()`,
        sort_order: num(i + 1),
      },
      [
        {
          table: "case_study_results",
          fk: "case_study_id",
          rows: c.results.map((r, j) => ({
            label: q(r.label),
            value: num(r.value),
            suffix: orNull(r.suffix),
            sort_order: num(j + 1),
          })),
        },
      ]
    );
  });

  w(`-- ── Events (${events.length}) ${"─".repeat(52)}`);
  events.forEach((e) => {
    upsertWithChildren(
      "events",
      "slug",
      {
        slug: q(e.slug),
        title: q(e.title),
        event_type: q(e.type),
        mode: q(e.mode),
        starts_on: `${q(e.date)}::date`,
        ends_on: e.endDate ? `${q(e.endDate)}::date` : "NULL",
        location: q(e.location),
        audience: q(e.audience),
        capacity: num(e.seats),
        fee: orNull(e.fee),
        summary: q(e.summary),
        registration_open: bool(e.registrationOpen),
        status: `'published'`,
        published_at: `now()`,
      },
      [
        {
          table: "event_agenda_items",
          fk: "event_id",
          rows: (e.agenda ?? []).map((a, j) => ({
            time_label: q(a.time),
            item: q(a.item),
            sort_order: num(j + 1),
          })),
        },
      ]
    );
  });

  // Testimonials stay in draft: the check constraint refuses to publish one
  // without recorded consent, and none of these have been signed off yet.
  w(`-- ── Testimonials (${testimonials.length}) — held in draft pending consent`);
  replaceTable(
    "testimonials",
    testimonials.map((t, i) => ({
      quote: q(t.quote),
      person_name: q(t.name),
      person_role: q(t.role),
      organisation: q(t.org),
      consent_given: `false`,
      consent_note: q("Pending written approval from the named individual."),
      status: `'draft'`,
      sort_order: num(i + 1),
    }))
  );
}

// ── Portfolio ───────────────────────────────────────────────────────────────
{
  const { portfolio, researchAreas, publications } = await load("company");

  const slugify = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  w(`-- ── Portfolio (${portfolio.length}) ${"─".repeat(50)}`);
  portfolio.forEach((p, i) => {
    upsertWithChildren("portfolio_projects", "slug", {
      slug: q(slugify(p.title)),
      title: q(p.title),
      category: q(p.category),
      sector: q(p.sector),
      year: orNull(p.year),
      body: q(p.body),
      stack: arr(p.stack),
      // Client names are withheld until each engagement approves attribution.
      is_anonymised: `true`,
      status: `'published'`,
      sort_order: num(i + 1),
    });
  });

  replaceTable(
    "research_areas",
    researchAreas.map((r, i) => ({
      name: q(r.name),
      body: q(r.body),
      sort_order: num(i + 1),
    }))
  );

  replaceTable(
    "publications",
    publications.map((p, i) => ({
      title: q(p.title),
      venue: orNull(p.venue),
      year: orNull(p.year),
      kind: orNull(p.type),
      body: orNull(p.body),
      sort_order: num(i + 1),
    }))
  );
}

// ── Careers ─────────────────────────────────────────────────────────────────
{
  const { jobs, benefits, culture } = await load("careers");

  w(`-- ── Job postings (${jobs.length}) ${"─".repeat(48)}`);
  jobs.forEach((j) => {
    upsertWithChildren("job_postings", "slug", {
      slug: q(j.slug),
      title: q(j.title),
      department: orNull(j.department),
      location: orNull(j.location),
      employment_type: q(j.type),
      experience: orNull(j.experience),
      summary: orNull(j.summary),
      responsibilities: arr(j.responsibilities),
      requirements: arr(j.requirements),
      nice_to_have: arr(j.niceToHave),
      is_active: `true`,
      posted_on: `${q(j.posted)}::date`,
    });
  });

  replaceTable(
    "career_benefits",
    benefits.map((b, i) => ({ name: q(b.name), body: q(b.body), sort_order: num(i + 1) }))
  );
  replaceTable(
    "culture_points",
    culture.map((c, i) => ({ title: q(c.title), body: q(c.body), sort_order: num(i + 1) }))
  );
}

writeFileSync(outFile, out.join("\n"), "utf8");

const bytes = Buffer.byteLength(out.join("\n"), "utf8");
console.log(`Wrote ${outFile}`);
console.log(`${out.length} lines, ${(bytes / 1024).toFixed(1)} kB`);
