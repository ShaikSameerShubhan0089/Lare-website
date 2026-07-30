# LARE — Design Contract

> This file governs every visual decision in the codebase. If a component
> contradicts it, the component is wrong. Read this before writing any UI.

## 1. Position

LARE Cloud Solutions is an **industry-academia technology company**, selling to
university vice-chancellors, government department secretaries, MSME owners,
enterprise CHROs and final-year engineering students.

The brand mark is a glossy metallic navy-and-gold peacock on a lotus. The site is
built to match it: **depth, light, motion and craft** — the register of Apple,
Stripe and Linear rather than a flat document.

**Design system name: Luminous Depth.**

## 2. The alternation

The page moves between **light** and **dark** bands. This is the structural idea
the whole system rests on, and it is what stops a long page feeling like one flat
scroll.

- **Light bands** — pearl `#F7F9FC`, white glass, soft shadows, gradient mesh.
  Used for explanation: services, journeys, features, FAQs.
- **Dark bands** — navy-black `#060D1F`, glowing glass, aurora ribbons, gold.
  Used for drama: the argument, the platforms, outcomes, the closing CTA.

Implemented by `<Section tone="light|dark">`, which stamps `.surface-light` or
`.surface-dark`. Those classes **rebind the colour tokens**, so a card, button or
stat block adapts to whichever band it lands in with no props. Never hardcode a
band's colours into a component — read the tokens.

Never place more than two same-tone sections back to back.

## 3. Colour

Semantic tokens only. Never a raw hex in a component.

### Surface tokens — resolve per band

| Token | Light | Dark |
|---|---|---|
| `canvas` | `#F7F9FC` pearl | `#060D1F` navy-950 |
| `surface` | `#FFFFFF` | `#0F2149` navy-800 |
| `fg` | `#0A1633` | `#F7F9FC` |
| `fg-muted` | `#47597C` | `#AEC1E4` |
| `fg-subtle` | `#7A8AA8` | `#7E9AD0` |
| `hairline` | `#DBE3F0` | `#1E3666` |
| `accent` | `#1B3A6B` navy-600 | `#FFC94A` gold-400 |

### Brand — fixed on both bands

`navy-900 #0A1633` · `navy-800 #0F2149` · `navy-600 #1B3A6B` · `navy-400 #4E71B5`
`gold-500 #F5B60D` · `gold-400 #FFC94A` · `gold-300 #FFDE8A`

### Why `accent` is not gold on light

Raw gold `#F5B60D` is ~1.9:1 on pearl and fails WCAG AA badly for text. On light
bands the interactive accent is navy-600 (4.9:1); on dark bands gold-400 is
7.2:1 and is used freely. **Gold on a light band is decoration only** — rules,
glows, icon washes, large display fills. Never small text, never a link.

## 4. Depth

Depth is real in this system. Four tools, in order of preference:

1. **Glass** — `.glass` is the default card. Translucent fill + 1px border +
   `backdrop-blur-xl`. `.border-gradient` adds a masked 1px gradient edge.
2. **Elevation** — `shadow-soft` → `shadow-lift` → `shadow-float`. Multi-layer and
   low-opacity so it reads as depth, not a drop shadow. Light bands only.
3. **Glow** — `shadow-glow` (gold) and `shadow-glow-navy`. Dark bands only.
4. **Backdrops** — `<GradientMesh>` on light, `<Aurora>` on dark, `grid-fade` for
   structure. All pure CSS, `-z-10`, `pointer-events-none`.

Radii are generous: `rounded-2xl` (1.25rem) for cards, `rounded-3xl` (1.75rem) for
feature panels, `rounded-full` for every button and badge.

## 5. Typography

| Role | Family | Notes |
|---|---|---|
| Display | **Sora** | geometric, 400–800. Echoes the LARE logotype. |
| UI / body | **Inter Tight** | 400–600, tracking `-0.011em` |
| Label / data | **JetBrains Mono** | 500, uppercase, tracking `0.14em` |

Loaded via `next/font/google` in `lib/fonts.ts`. Never `@import` in CSS.

Scale runs `display-1` (hero, up to 5.5rem) → `display-4` → `lead` → `body` →
`caption` → `eyebrow`. Body measure caps at `66ch`, headlines at `20ch`.

**Gradient text** (`.text-gradient-gold`, `.text-gradient-navy`) is reserved for a
single emphasis phrase per section — the last line of a heading, at most. Applying
it to every heading is the fastest way to make a page look auto-generated.

## 6. Motion

Framer Motion, with **two systems used deliberately**:

- **Springs** for anything the user directly causes — hover, tap, tilt, layout
  change. Physics feels responsive precisely because it has no fixed duration.
  Exported as `SPRING`, `SPRING_SOFT`, `SPRING_SNAPPY` from `Reveal.tsx`.
- **Eased durations** for entrances, where a predictable duration keeps a
  staggered group reading as one movement rather than a scatter. One curve:
  `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-premium`).

Primitives:

- `<Reveal variant="up|scale|left|right|blur|rise">` — 0.75s, stagger 0.08s
  capped at 8. Pass `spring` to switch it to physics.
- `<RevealWords>` — word-by-word rise for hero headlines, 0.05s apart.
- `<Parallax distance>` — scroll-linked translation, run through a spring so it
  *lags* the scroll slightly. Rigid tracking reads as jitter; lag reads as depth.
- `<ScrollProgress>` — spring-damped reading position in the header.
- `<TiltCard>` — pointer-driven 3D tilt, cursor-following spotlight, directional
  glare, and a spring `z` lift. All on motion values, so pointer movement touches
  only the compositor and never re-renders the subtree. Mouse pointers only.

Counters count up once on entry, never loop. Buttons get a single sheen sweep, not
a loop.

**Everything respects `prefers-reduced-motion`.** `Reveal`, `Parallax`, `TiltCard`
and `Scene3D` all check it and degrade to static; a global CSS block collapses
remaining durations.

## 7. The hero visual

`components/visual/FlowField.tsx` — a **2D canvas flow field**, no WebGL.

### What it is

~2,600 particles advect through a multi-octave sine vector field and are drawn as
short segments. A low-alpha fill each frame *decays* the previous frame rather than
clearing it — that single line is what turns discrete dots into continuous
luminous ribbons. Over it sits a warm off-centre bloom and a light vignette.

Dimensionality comes from **three parallax depth layers**, not from real 3D. Each
particle carries a `z` that drives its size, speed, opacity and pointer offset:
near ribbons are bright, fast and thick; far ribbons are dim, slow and thin. That
reads as depth for a fraction of the cost.

The palette is the brand: navy through periwinkle (hue 214–232) for the body, with
a **14% gold minority** for the highlights — the logo's navy mass and gold accents.

### Deliberately absent

Node-and-link graphs, lightning arcs, travelling pulses, chromatic aberration,
floating solids, orbiters, wireframes, rotating spheres. The first four are the
"neural network" cliché; the rest are the Three.js-demo cliché. This is silk.

### Why not WebGL

An earlier version was a GLSL-displaced surface via react-three-fiber. It looked
adequate and cost **669 kB** of Three.js, plus a shader-compile step, a GPU context,
and a hard coupling to the React version (R3F v8 crashed on Next's vendored React
19). The canvas version looks better, costs nothing near that, and removed four
dependencies.

If it ever comes back: no discrete objects, and the body stays dark with light on
the edges — a lit interior reads as a planet.

### The gate

`<HeroVisual>` lazy-loads behind a capability check and a static poster. Skipped
for ≤4 cores, Save-Data and 2g. Phone viewports **do** get it — unlike WebGL it is
cheap enough — at reduced density via the area-based particle count.

The loop also `IntersectionObserver`-pauses when scrolled out of view: a hero
animation must not burn CPU while someone reads the footer. Under
`prefers-reduced-motion` it renders ~90 frames once and stops, giving the
composition without the movement.

The poster is layered radial gradients matched to the field's palette and light
direction, so the cross-fade is invisible. **It must look good enough to ship on
its own.**

## 7a. States

`components/ui/States.tsx` is the single source for every async surface, so
loading, empty, error and success read as one system rather than being improvised
per form: `Skeleton`, `SkeletonCard`, `SkeletonTable`, `Spinner`, `LoadingState`,
`EmptyState`, `NoResultsState`, `ErrorState`, `SuccessState`, `InlineError`.

Skeletons use a masked gradient **sweep**, not a pulsing opacity — a pulse reads as
"broken", a sweep reads as "loading". Skeletons mirror the shape of the content
they replace so nothing shifts when data lands.

## 8. Prohibitions

| Banned | Why |
|---|---|
| Violet→pink "AI" gradients | Not our palette. Navy and gold only. |
| Gradient text on every heading | Reserved for one phrase per section. |
| Gold text on light bands | ~1.9:1 contrast. Fails AA. |
| Raw hex in a component | Breaks the light/dark alternation. |
| Hardcoding band colours | Same. Read the tokens. |
| Emoji as iconography | `lucide-react`, 1.5–2px stroke. |
| Stock photos of people at laptops | Use typography, data, 3D and diagrams. |
| Third-party logos without written permission | Legal exposure. |
| Autoplaying looping animation in the viewport | Distracting; battery cost. |
| WebGL without the capability gate | Breaks the low-end promise in §7. |

## 9. Accessibility floor

WCAG 2.1 AA. Semantic landmarks, one `h1` per page, no skipped heading levels,
everything keyboard-reachable, focus rings never removed (`ring-accent` at 2px
offset, and the offset colour tracks the band). Mega-menu operable by keyboard with
`Escape` to close. All decorative layers `aria-hidden`. `prefers-reduced-motion`
honoured throughout.

Glass surfaces must still clear 4.5:1 for body text against their *effective*
composited background — check with the blur applied, not against the token alone.

**Not yet done:** no screen-reader pass, no automated axe run. Both before launch.
