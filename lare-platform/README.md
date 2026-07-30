# LARE Cloud Solutions — Digital Experience Platform

Marketing site, lead-capture layer, event and partner pipelines, and careers system
for LARE Cloud Solutions. 47 routes, Next.js 15 + FastAPI.

> Built alongside — never modifying — the reference GenZify codebase in
> `../SMR Technologies/`. Same architecture and feature set, deliberately different
> visual identity. See [`DESIGN.md`](./DESIGN.md).

---

## Quick start

Two terminals.

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
cp .env.example .env
```

Generate the two required secrets and paste them into `.env`:

```bash
python -c "import secrets; print('JWT_SECRET=' + secrets.token_urlsafe(48))"
python -c "import secrets; print('ADMIN_API_KEY=' + secrets.token_urlsafe(32))"
```

Then:

```bash
python init_db.py               # creates tables, seeds job postings
uvicorn main:app --reload       # http://localhost:8000
```

API docs at <http://localhost:8000/api/docs>. `/api/health` reports which
subsystems are configured.

Without `SMTP_USER` / `SMTP_PASSWORD`, emails are written to the log instead of
sent — local development needs no mail credentials.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev                     # http://localhost:3000
```

`/api/*` is proxied to the backend by `next.config.ts`, so no CORS setup is needed
in development.

### Running the production build

```bash
npm run serve        # clean, build, then start — use this
```

Not `npm run build` followed by `npm start` from a shell where `.next` might be
stale. **Deleting `.next` while `next start` is running produces a failure that
looks exactly like a CSS bug and isn't**: the server keeps serving cached HTML
referencing asset hashes that no longer exist on disk, every stylesheet returns
`400`, and every page renders as unstyled serif text.

`prestart` now blocks that. It checks `BUILD_ID` and `static/css` before the
server boots and exits with an instruction rather than letting you debug a
phantom:

```
Cannot start: the production build is missing or incomplete.
  · `.next/static/css` is empty — stylesheets will 400 and every page will render unstyled.
Fix:  npm run serve
```

| Script | Does |
|---|---|
| `npm run dev` | dev server |
| `npm run serve` | clean → build → start (the safe one) |
| `npm run clean` | remove `.next` |
| `npm run build:clean` | clean → build |
| `npm start` | start, guarded by `prestart` |

If pages ever render unstyled: check `.next/BUILD_ID` is non-empty and
`.next/static/css` is non-empty. If either is wrong, `npm run serve`.

### Exposing the dev server (tunnels, phones, other machines)

Two things have to be right, and both are already configured:

1. **`NEXT_PUBLIC_API_URL` must stay empty.** It is baked into the browser bundle,
   so a localhost value breaks every form for anyone who is not on your machine.
   Point `BACKEND_URL` at the backend instead — that one is read server-side, by
   the proxy.
2. **The tunnel host must be in `allowedDevOrigins`.** `next.config.ts` covers
   devtunnels, ngrok, cloudflared and localtunnel. Note the `**`: Next's matcher
   treats a single `*` as exactly one label, so `*.devtunnels.ms` will **not**
   match `abc-3000.inc1.devtunnels.ms`. For anything else, set `DEV_ORIGIN`.

If `/_next/static/*` returns 404 (which the browser reports misleadingly as
"MIME type is not executable"), the dev server is almost always stale — restart it.
A 403 on those paths is the origin check, not staleness.

---

## Layout

```
lare-platform/
├── DESIGN.md              Design contract — read before touching any UI
├── TODO-CONTENT.md        Every placeholder, with file paths
├── ARCHITECTURE.md        How it fits together and why
│
├── frontend/
│   ├── app/
│   │   ├── (marketing)/   Public site — 40 routes
│   │   ├── auth/          Careers login / register / dashboard
│   │   ├── layout.tsx     Shell, SEO metadata, JSON-LD
│   │   ├── sitemap.ts     Generated from the content registry
│   │   └── globals.css    Design tokens + component primitives
│   ├── components/
│   │   ├── ui/            Design-system primitives
│   │   ├── layout/        Navbar (mega-menu), Footer, ⌘K search, assistant
│   │   ├── forms/         Contact, lead, newsletter, event, apply, auth
│   │   ├── home/          Homepage sections
│   │   └── shared/        Page templates (service / product / programme)
│   ├── content/           ← Single source of truth for pages AND search
│   └── lib/               fonts, utils
│
└── backend/
    ├── main.py            App factory, CORS, router registration
    ├── config.py          All environment handling + startup validation
    ├── models.py          14 tables
    ├── schemas.py         Pydantic request/response models
    ├── auth.py            bcrypt + PyJWT, admin key gate
    ├── email_utils.py     Best-effort SMTP
    ├── init_db.py         Table creation + job seeding
    └── routes/            9 routers
```

### The content registry

Everything on the public site — copy, offerings, features, pricing, articles,
events, roles — lives in typed modules under `frontend/content/`. Pages read from
it, and `content/search-index.ts` derives the ⌘K search index from the same data,
so search can never drift out of sync with the site.

Editing copy means editing one of those files. There is no CMS yet; see
`TODO-CONTENT.md`.

---

## API

| Method | Path | Auth |
|---|---|---|
| POST | `/api/contact` | — |
| POST | `/api/newsletter/subscribe` · `/unsubscribe` | — |
| POST | `/api/leads` | — |
| POST | `/api/events/register` | — |
| GET | `/api/events/{slug}/seats` | — |
| POST | `/api/partners/apply` | — |
| POST | `/api/onboarding` | — |
| POST | `/api/downloads/request` | — |
| GET | `/api/downloads/{id}/file` | — |
| POST | `/api/assistant` | — |
| GET | `/api/jobs` · `/api/jobs/{slug}` | — |
| POST | `/api/auth/register` · `/api/auth/login` | — |
| GET | `/api/auth/me` | Bearer |
| POST | `/api/jobs/apply` | Bearer |
| GET | `/api/jobs/my-applications` | Bearer |
| GET | `/api/contact` · `/api/leads` · `/api/events` · `/api/onboarding` · `/api/downloads` · `/api/newsletter` · `/api/partners/applications` · `/api/jobs/admin/applications` | `X-API-Key` |
| PATCH | `/api/leads/{id}` · `/api/jobs/admin/applications/{id}` | `X-API-Key` |

---

## Deployment

**Frontend** — Netlify (`netlify.toml` included) or Vercel. Set
`NEXT_PUBLIC_API_URL` to the backend origin, or leave it empty and keep the
`next.config.ts` rewrite proxy.

**Backend** — any platform that reads a `Procfile` (Railway, Render, Fly). Set
every variable from `.env.example`; `DATABASE_URL` should point at Postgres.
Add the production site origin to `CORS_ORIGINS` and leave `DEBUG=false`.

Note that résumés are written to `backend/uploads/` on local disk. On a platform
with an ephemeral filesystem, move that to object storage before launch.

---

## Dependency constraint

`react` / `react-dom` are pinned with a **tilde** (`~19.2.8`), not a caret.
`@react-three/fiber` v9 requires `>=19 <19.3`, and Next 15 hands client components
its own vendored React 19 regardless of what is installed. Loosening this pin
reintroduces a runtime-only crash in the 3D scene that the build will not catch.
See ARCHITECTURE.md §5.

## Verified

- `npm run build` — clean, 66 static pages, all prerendered static or SSG
- `npx tsc --noEmit` — no type errors
- Headless Chrome against the **production** build: homepage mounts a live WebGL
  context (`canvas` + `webgl2`), 24 glass panels, 5 dark / 6 light bands;
  `/products/lare-drive` renders 36 glass panels across 7+7 bands. **Zero console
  errors and zero page exceptions on both.**
- Backend endpoints exercised end to end: contact, newsletter (incl. idempotent
  re-subscribe), leads, event registration (incl. 409 on duplicate and seat cap),
  partner application, onboarding, download request, assistant routing,
  register → login → apply with PDF upload → status visible on dashboard, and
  every admin route behind its key.
- Résumé upload rejects a non-PDF by magic bytes, not just by extension.
