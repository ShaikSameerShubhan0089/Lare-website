# Architecture

Why the pieces are arranged this way, and where the seams are.

---

## 1. Shape

```
Browser
   │
   ├── Next.js 15 (App Router)
   │     • 47 routes, all prerendered at build time
   │     • Content read from typed modules, not fetched
   │     • /api/* rewritten to the backend (next.config.ts)
   │
   └── FastAPI
         • 9 routers, 14 tables
         • SQLAlchemy 2 → SQLite (dev) / Postgres (prod)
         • Backgrounded SMTP, best-effort
```

The frontend renders entirely from build-time content. The backend exists for
**writes** — enquiries, leads, registrations, applications — plus the job list and
the assistant. Nothing on the public site blocks on an API call, so the marketing
site stays up even if the backend is down.

## 2. Why content lives in TypeScript

`frontend/content/*.ts` is the single source of truth for every page.

The alternative — a CMS or a database — was rejected for now because:

- **Search comes free and can't drift.** `content/search-index.ts` derives the ⌘K
  index from the same modules the pages render from. A separately-maintained index
  is a guaranteed source of stale results.
- **Type safety across ~40 routes.** Adding a required field to `Product` produces
  compile errors at every consumer, rather than blank sections discovered in
  production.
- **Zero runtime cost.** Content is inlined at build time; there is no query, no
  cache, and no CMS outage.

The cost is that editing copy requires a deploy. That is the right trade while the
site is engineer-maintained and the wrong one as soon as it isn't — the migration
path is to replace the module bodies with CMS fetches behind the same exported
types, which leaves every page component untouched.

## 3. Page templates

Three families of page share a structure, so they share code:

| Template | Drives |
|---|---|
| `ServicePageTemplate` | 4 service routes |
| `ProductPageTemplate` | 2 product routes |
| `ProgramPageTemplate` | 3 programme routes |

Each route file is then ~15 lines: fetch the entry from the registry, set metadata,
render the template. Adding a fourth service is a content edit plus a stub file.

## 4. Client/server boundary

Server components by default. Client components exist only where interactivity is
genuinely required:

- `Navbar` — mega-menu state, scroll, Escape handling
- `CommandSearch` — ⌘K dialog
- `AssistantPanel` — chat state
- `Reveal`, `StatCounter` — scroll-triggered motion
- Everything in `components/forms/`
- `PortfolioGrid`, `SearchResults` — filter state

`PortfolioGrid` is deliberately split out from its page so `/portfolio` stays a
server component and can export `metadata` — a client component cannot.

## 5. Motion and 3D

One primitive, `Reveal`, wraps the entrance animations defined in DESIGN.md §6. It
checks `useReducedMotion()` and renders statically when set, so honouring the
preference is automatic rather than something each component must remember.

`StatCounter` runs a `requestAnimationFrame` loop rather than animating with a
library, because it needs to format the number with `toLocaleString("en-IN")` on
every frame — Indian digit grouping, and tabular figures so the width doesn't jitter.

`TiltCard` drives its rotation and spotlight from Framer motion values rather than
React state, so moving the pointer across a card does not re-render its subtree.

### React 19 is not optional — don't downgrade it

**Next 15 vendors React 19 for App Router client components regardless of what
`package.json` says.** With `react@18.3.1` installed, the server and the TypeScript
types saw React 18 while client components were handed Next's bundled React 19,
which exposes `__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`
instead of React 18's `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`.

`@react-three/fiber` v8 reads the React 18 name and crashed at runtime with
`Cannot read properties of undefined (reading 'ReactCurrentOwner')` — a *runtime*
failure only, so the build and typecheck both passed clean and hid it.

The stack is therefore pinned:

| Package | Version | Why |
|---|---|---|
| `react` / `react-dom` | `~19.2.8` | tilde, not caret — R3F v9 requires `>=19 <19.3` |
| `@react-three/fiber` | `^9` | first version built for React 19 |
| `@react-three/drei` | `^10` | requires R3F v9 |
| `next-themes` | `^0.4` | React 19 support |

If the 3D ever throws on React internals again, this mismatch is the first thing
to check.

### The environment map is generated, not downloaded

`<Environment preset="…">` in drei fetches a multi-megabyte HDR from a third-party
CDN on every cold load. `HeroScene` uses in-scene `<Lightformer>`s at 64px baked
once (`frames={1}`) instead — no external request, no payload, and it keeps the
lighting on-brand (gold key, navy fill).

**The 3D scene is gated, not merely lazy.** `components/three/Scene3D.tsx` checks
reduced-motion, viewport size, `hardwareConcurrency`, `connection.saveData`,
`effectiveType` and WebGL availability *before* the ~150kb Three.js chunk is
requested, then waits for `requestIdleCallback`. On a tier-3 campus connection the
bundle is never fetched at all.

That matters because the rest of this build is engineered around exactly those
conditions. The CSS `ScenePoster` fallback is therefore treated as a first-class
deliverable rather than a placeholder — it is what a large share of LARE's actual
audience will see.

### Surface alternation

`<Section tone="light|dark">` stamps a class that **rebinds the CSS colour tokens**
for its whole subtree. A card written once works on both bands with no props and no
theme context. This is why `StatCounter` lost its old `onInk` prop: the information
now lives in the cascade, where it cannot get out of sync.

## 6. Backend decisions

### Config in one place, validated at boot

`config.py` owns every environment read. `validate()` runs on startup and logs what
is missing, so a misconfigured deployment says so in the boot log rather than
surfacing as a 500 on the first login.

Empty env vars are treated as unset (`DATABASE_URL=` in a `.env` means "use the
default", not "use the empty string") — `os.getenv` alone gets this wrong.

### bcrypt directly, not passlib

passlib has been unmaintained since 2020 and mis-detects bcrypt ≥ 4.1, logging a
spurious error on every hash. `auth.py` calls bcrypt directly.

Passwords are SHA-256'd and base64'd before hashing. bcrypt silently ignores
everything past 72 bytes, which would make two long passwords sharing a prefix
interchangeable; pre-hashing keeps the whole password significant.

### PyJWT, not python-jose

python-jose was last released in 2021 and pulls in `cryptography` — a compiled
dependency — for no benefit here. PyJWT is maintained and needs nothing compiled
for HS256.

### Route ordering

`GET /api/jobs/{slug}` is registered **last** in `routes/jobs.py`. FastAPI matches in
declaration order, so a path parameter declared early swallows every literal
sibling: `/api/jobs/my-applications` would be read as a job slug and 404. This bit
us during development; the comment in the file exists to stop it recurring.

### Email is best-effort

Every send is backgrounded via `BackgroundTasks` and every failure is logged rather
than raised. A candidate must not lose an application because Gmail rate-limited us.
There is no retry queue — if delivery reliability starts mattering, that is the
next thing to add.

### One table for five lead types

Demo, callback, proposal, meeting and brochure requests all differ only by intent,
so they share the `leads` table with an `intent` column. Five near-identical tables
would have meant five near-identical routers.

### Admin auth is a shared key

Admin endpoints check `X-API-Key` rather than a role on `User`, because they are
internal-operations endpoints, not a customer-facing admin surface. Comparison is
constant-time so the key can't be recovered by timing. When a real admin UI is
needed, this should become proper RBAC.

## 7. Security posture

**Done:**
- Résumé uploads validated by magic bytes (`%PDF`), not extension — and stored
  under a generated UUID filename, so an uploaded name can never influence the path
- Login returns one message for both unknown-email and wrong-password, so the
  endpoint can't be used to enumerate registered addresses
- Downloads use an allow-list mapping id → filename; `document_id` never reaches
  the filesystem, so there is no traversal surface
- CORS origins entirely env-driven; localhost only added when `DEBUG=true`
- Security headers set in `next.config.ts`
- No `/api/test-email`-style diagnostic endpoint. `/api/health` reports *whether*
  subsystems are configured, never variable names or values

**Known gaps:**
- JWT in `localStorage` — XSS-exposed. Fine for a careers account; move to httpOnly
  cookies before this auth guards anything sensitive.
- No rate limiting on public POST endpoints. Add it before launch (slowapi, or at
  the edge) — the contact and lead endpoints are spammable as they stand.
- No CSRF protection; not currently needed with Bearer tokens and no cookie auth,
  but revisit if auth moves to cookies.
- `create_all()` is not migrations. Add Alembic before the first production schema
  change.

## 8. Accessibility

Targeting WCAG 2.1 AA (DESIGN.md §8). Structurally in place: semantic landmarks,
one `h1` per page, skip link, keyboard-operable mega-menu with Escape to close,
visible focus rings that are never removed, labelled form controls with
`aria-describedby` hints, `role="alert"` on errors, `aria-pressed` on toggles, and
`prefers-reduced-motion` honoured globally.

**Not yet done:** no screen-reader pass with NVDA or JAWS, and no automated axe run.
Both should happen before launch.

## 9. Performance

Every route is static or SSG — there is no server rendering on request. Shared JS is
~103 kB and the heaviest route is ~172 kB first-load.

Deliberate choices: fonts via `next/font` (self-hosted, preloaded) rather than a CSS
`@import`, which blocks first paint; no map iframe on `/contact` (a link instead —
an embed costs ~300 kB and sets third-party cookies); no icon library beyond
tree-shaken `lucide-react` imports; no chart or animation library.
