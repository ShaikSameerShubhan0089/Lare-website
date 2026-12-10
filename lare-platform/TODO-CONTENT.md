# TODO — Content to replace before launch

> **Updated with real data.** Headline figures, the four-product portfolio, CITD
> and RAMP numbers are now company-supplied. Company facts, leadership, partner
> institutions and milestones were taken from the
> [company LinkedIn profile](https://www.linkedin.com/company/lare-cloud-solutions/).
>
> **Corrections that came out of that** — the earlier placeholders were wrong on
> all of these:
>
> | Field | Was (invented) | Now |
> |---|---|---|
> | Founded | 2019 | **2024** |
> | Headquarters | Hyderabad, Telangana | **Guntur, Andhra Pradesh 522007** |
> | Students trained | 12,400+ | **13,786+** |
> | Partner institutions | 68 | **6** |
> | Hiring drives | 340+ | **10** |
> | Completion | 91% | **95%** |
> | CITD | 1,200+ trainees, 6 tracks | **600 students, 3 module tracks** |
> | MSME RAMP | 180+ MSMEs | **20+ MSMEs**, 4 clusters |
> | Products | 2 | **4** — LARE LMS, LARE Drive, Vidya Verse, Sarkari Quest |
>
> **Leadership photographs are now in.** Six portraits supplied and normalised to
> 640×800 (`tools/make_team_photos.py`; the CFO's from `frontend/pics/CFO.png`).
> The `/about/leadership` page has founding, finance and advisory committees.
> Every card lists both companies, LARE Consulting and Technologies first, as
> confirmed by the company.
>
> Still needed from you:
>
> | Item | Where | Note |
> |---|---|---|
> | **Leadership biographies** | `content/company.ts` | Cards show role + expertise chips only. |
> | **Phone number** | `content/site.ts` → `site.phone` | Still `+91 00000 00000`; not listed publicly. |
> | **Programme photography** | `/about/gallery` | Nine named shots. Page is a shot list, not stock images. |
> | **Case-study images** | `/success-stories` | Slots ready; LinkedIn post images are not reachable by page fetch. Send files or post URLs. |
>
> Advisory designations are now set: **Sumanth K — Co-founder & Chief Adviser**,
> **Srikanth K — Co-founder & Adviser**. Both are co-founders; the title carries
> that rather than listing them twice across two sections.
>
> Also dropped: **Keerthi Swetha Sri Kapilavayi**, who appeared on LinkedIn but was
> not in the list you gave. Say the word and she goes back in.

Everything invented is listed here with its file path. Nothing on the site claims a
real third-party name, logo or endorsement, and no figure is presented as verified
when it isn't — but **the site should not go live until the items marked 🔴 are
resolved.**

Search the codebase for `@placeholder` and `TODO-CONTENT` to find these in situ.

---

## 🔴 Blocking — legally or reputationally risky if published as-is

| What | Where | Why it blocks |
|---|---|---|
| Privacy policy | `frontend/app/(marketing)/legal/privacy/page.tsx` | Good-faith draft, **not reviewed by counsel**. LARE processes student data including minors, so the DPDP Act 2023 consent notice, grievance-officer designation and children's-data provisions all apply. |
| Terms of service | `frontend/app/(marketing)/legal/terms/page.tsx` | Same — draft, unreviewed. |
| All outcome metrics | `content/site.ts`, `content/services.ts`, `content/products.ts`, `content/programs.ts`, `content/knowledge.ts` | Every number is invented. Publishing unverified figures about placement rates and government programmes is a real exposure. Each is marked `@placeholder`. |
| CITD Hyderabad programme detail | `content/programs.ts` → `citd-hyderabad` | Reconstructed from your brief, **not from the MoU**. Scope, period and beneficiary numbers must be checked against the actual agreement before publication. |
| MSME RAMP programme detail | `content/programs.ts` → `msme-ramp` | Same. Also confirm exactly how you may describe the World Bank association. |
| Testimonials | `content/knowledge.ts` → `testimonials` | All placeholders. Publish only with **written consent and attribution**. |
| Case study client quotes | `content/knowledge.ts` → `caseStudies[].quote` | Same. |
| Company registered address | `content/site.ts` → `site.address` | Currently "Hyderabad, Telangana" only. |
| Phone number | `content/site.ts` → `site.phone` | Currently `+91 00000 00000`. |

---

## 🟡 Needed before launch, lower risk

| What | Where | Notes |
|---|---|---|
| Leadership names, roles, bios | `content/company.ts` → `leadership` | Six entries, all "Name Pending". The page renders an honest notice until replaced. No photo slots yet — add them once you have real photographs. |
| Company founding year | `content/site.ts` → `site.founded` | Currently `2019`. |
| Milestone timeline | `content/company.ts` → `milestones` | Nine entries, dates illustrative. |
| Production domain | `content/site.ts` → `site.url` | Currently `lareitcloudsolutions.com`. Drives canonical URLs, sitemap and JSON-LD. |
| Portal URLs | `content/site.ts` → `portals` | Five placeholder subdomains. |
| Social media links | `content/site.ts` → `site.social` | Four placeholder handles. |
| Partner names | `content/company.ts` → `partnerCategories` | All "pending". **No third-party logos are rendered anywhere** — that's deliberate, don't add any without written permission. |
| Pricing figures | `content/products.ts` → `pricing` | All `₹—`. Pages state that pricing is indicative and route to "request pricing", so this is safe to ship, but you'll convert better with real numbers. |
| Event fees | `content/knowledge.ts` → `events` | All `₹—`. |
| Job postings | `content/careers.ts` + `backend/init_db.py` | Six invented roles. **Both files** need updating — the frontend copy is the fallback when the API is unreachable. |
| Portfolio projects | `content/company.ts` → `portfolio` | Nine anonymised projects, representative rather than real. |
| Blog articles | `content/knowledge.ts` → `posts` | Six articles written in LARE's voice. Read them — they take positions you may not want to take publicly. Author is "LARE Editorial" throughout. |
| Publications | `content/company.ts` → `publications` | One placeholder. `/research` currently shows an honest "nothing published yet" state — either populate or leave it. |

---

## 🟢 Assets to produce

| What | Where it's referenced | Status |
|---|---|---|
| Logo files | One set per company in `frontend/logos/` (`Laretechnologies*.png` for the parent, `Larecloud*.png` for LARE Cloud Solutions) → `tools/make_brand_assets.py` generates `public/lct-*.png`, `public/cloud-*.png`, both favicons and `public/og-image.png`. Parent files replaced with sharper exports (logo 1402×1122, mark 433×466). The logo now reads "Consulting & Technologies Pvt. Ltd.", matching the site. | ✅ Done |
| OG image | `frontend/public/og-image.png` (1200×630), wired in `app/layout.tsx` | ✅ Done |
| Favicon | `frontend/app/icon.png` (512) + `apple-icon.png` (180) — Next picks these up by filename | ✅ Done |
| **Reversed / knockout logo** | — | 🔴 **Needed.** See below. |
| Photography | `frontend/app/(marketing)/about/gallery/page.tsx` — the page is a **shot list**, naming the nine photographs needed. Doubles as a brief for the photo session. | Outstanding |
| Downloadable documents | `backend/documents/` — six files, names listed in `backend/routes/downloads.py` `DOCUMENTS`. Until they exist, requests are logged and the requester is told it's being finalised (no dead link, no silent failure). | Outstanding |
| Press coverage | `frontend/app/(marketing)/about/media/page.tsx` — currently an honest empty state. | Outstanding |

### Regenerating the assets

Both sources arrive as **opaque navy artwork on a near-white field** — `icon.png` is
RGBA but its alpha channel is 100% opaque, so the mode alone is not a signal. The
generator flattens onto white, then flood-fills inward from the four corners: keying
on colour globally would eat the light highlights inside the artwork, whereas flood
fill only removes background actually connected to the edge and stops cleanly at the
baked-in drop shadow.

If you replace the logos again, drop the new files into `frontend/logos/` keeping the
names `logo.png` and `icon.png`, then:

```bash
pip install Pillow
python tools/make_brand_assets.py
```

It prints the trimmed dimensions — check them against the intrinsic `width`/`height`
props in `components/ui/Logo.tsx`, currently `828x908` (lockup) and `352x522` (mark).

### 🔴 Still needed: a light/reversed colourway

The artwork is navy with no light version, so on a dark surface it disappears. The
site has two permanently-dark surfaces — the footer and the auth panel — plus a full
dark mode. `components/ui/Logo.tsx` works around this by setting the artwork on a
paper-coloured plate (`onInk`, plus `dark:` variants). That is a legitimate, common
pattern, but it reads as a light chip pasted onto a dark page.

Ask your designer for a **reversed logo** — mark and wordmark in paper/white — then
drop it in as reversed versions of `public/lct-*.png` and `public/cloud-*.png` and
switch the `onInk` branch in `Logo.tsx` to use it instead of the plate. A handful of
lines.

### Optional: brand palette

Your logo is navy `#1B3A6B`-ish with a gold accent. The site's design system uses
`ink #0F1B2D` (close enough to read as the same family) and `ember #C2410C` as the
single accent. The gold was **not** adopted as the accent deliberately: at roughly
`#F5B60D` it has a ~1.9:1 contrast ratio on paper, which fails WCAG AA badly for
links, buttons and small text. If you want gold in the palette, it works as a
decorative rule or a large-area fill, not as an interactive colour.

---

## Functional gaps (not content)

1. **Site assistant is a keyword router, not an LLM.** `backend/routes/assistant.py` matches
   intents and returns links; `components/layout/AssistantPanel.tsx` falls back to local
   content search if the API is down. To make it real, replace `route()` with a Claude API
   call grounded in `frontend/content/`. Keep the refusal behaviour — it must never invent a
   price, a metric or a commitment.

2. **No CMS.** Content lives in typed modules under `frontend/content/`. That's fast and
   type-safe, but every edit needs a deploy. If non-engineers must edit copy, the migration
   path is to swap those modules for a headless CMS behind the same interfaces.

3. **`create_all` is not migrations.** `backend/main.py` creates tables on boot, which does
   not apply changes to existing tables. Add Alembic before the first production schema change.

4. **Email is best-effort.** Sends are backgrounded and failures are logged, never raised —
   a candidate won't lose an application because SMTP was down. There is no retry queue.

5. **JWT lives in `localStorage`.** Matches the GenZify pattern and is XSS-exposed. Acceptable
   for a careers account; move to httpOnly cookies before this auth guards anything sensitive.

6. **Analytics not wired.** No provider is installed. Add your choice in `app/layout.tsx`.
