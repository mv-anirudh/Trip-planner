# SPEC — Travel itinerary site

Status: v1 build. Build starts 18 Dec 2026. Brand name is a placeholder (`BRAND_NAME`, see `packages/config/src/brand.ts`).

## 1. Product

**One-liner:** Clear trip itineraries in Malayalam, each starting from Kerala, each tied to a Reel/video.

_Owner update 2026-12-04: the itineraries are researched and shared through Instagram Reels, which are getting reach; they are not trips the owner has taken. Real trip photos and videos are limited for now. The site's job is to turn Reel viewers into readers with a stunning, easy-to-use itinerary page; trip-planning help (the AI agent and more) comes after launch._

**Who uses it:** Malayalis aged roughly 18–35, mostly on phones, arriving from an Instagram Reel or YouTube Short with one trip in mind. Secondary: friend groups deciding a trip over WhatsApp.

**Our edge vs big planners (Wanderlog, Mindtrip, Layla):** ready-made itineraries tied to a Reel people already liked, estimated ₹ budgets with sources, Kerala start points (Kochi, Kozhikode, Thiruvananthapuram, Kannur), Malayalam first, a monthly "where to go now" calendar. Don't try to build a giant places database.

**Content series at launch**
1. Northeast India
2. Budget international trips from India
3. Uttarakhand treks + vibe places
4. Matheran (and other one-off weekend spots later)

**Goals (first 3 months after launch)**
- 30% of viewers who tap the video link reach a trip page.
- Average time on trip pages ≥ 2 minutes.
- ~~First affiliate payout.~~ Affiliate links are deferred (owner, 2026-12-04).
- Site is a portfolio-quality engineering case study.

## 2. Pages and screens

All screens are designed at 390px first, then 768px and 1280px.

### v1 (launch)
| Route | Purpose | Key elements |
| --- | --- | --- |
| `/` | Home | Kuttan hero, "Where to go this month" cards (current month auto-selected), series tiles, latest trips, search box |
| `/trips/[slug]` | Trip page (most important) | Video embed (lazy), summary strip (days, ₹ total, best months, start city), day-by-day timeline, map of stops, budget split (travel/stay/food/entry/other), "How to reach from Kerala", "last checked" date, share to WhatsApp, related trips |
| `/months/[month]` | Month calendar | 12 month tabs (`jan`…`dec`), place cards grouped by series, filters: budget band, days, type (trek/relax/international) |
| `/series/[series]` | Series landing | Cover, intro, grid of places/trips |
| `/places/[slug]` | Place page | Season, permits/visa facts with sources, spots list, all trips at this place, FAQ |
| `/search` | Search | Client-side search over a prebuilt index (Pagefind or a small JSON index) |
| `/about`, `/privacy` | Static | Plain pages |
| `/admin` | Simple admin | Cloudflare Access protected. Edit `place_facts`, `month_picks`; see stale facts (> 90 days) |

### v2 (after launch)
- Saved trips (magic-link email login), "My trips" page, PDF export.
- Remix trip UI (days/budget/start city sliders) — the agent developer powers the logic.
- Ask Kuttan chat sheet — UI shell built by us behind a flag, intelligence by the agent developer.
- Newsletter signup ("next month's places").

### UX rules
- Answer above the fold: days, ₹ total, best months visible before the video loads.
- Sticky bottom bar on trip pages: Save · Share · Ask Kuttan (Ask hidden until the agent flag is on).
- Kuttan appears in hero, empty states, loading and 404 — not on every card.
- Trust: sources and "last checked" dates on facts; budgets labelled as estimates. The "we did this trip" badge appears only on a trip the owner actually took (`we_did_this: true`).
- Language toggle ML/EN in the header; remember choice in a cookie.
- Dark mode via `prefers-color-scheme` + toggle.

## 3. Content model (MDX in repo)

Content lives in Astro content collections with zod schemas in `packages/shared`.

### Trip front-matter (`apps/web/src/content/trips/*.mdx`)
```yaml
slug: hornbill-festival-kohima
title_ml: "..."
title_en: "Hornbill Festival, Kohima: 5 days from Kochi"
series: northeast            # northeast | international | uttarakhand | weekend
place: kohima                # places/<slug>
days: 5
budget_inr: 24870            # estimated, per person
budget_split: { travel: 0, stay: 0, food: 0, entry: 0, other: 0 }
start_city: kochi            # kochi | kozhikode | thiruvananthapuram | kannur
best_months: [dec]
video: { youtube_id: "", instagram_url: "" }
cover: r2://covers/hornbill.avif
last_checked: 2026-12-04
we_did_this: false           # true only if the owner actually took this trip
itinerary:
  - day: 1
    title_en: "..."
    stops: [{ name: "...", lat: 0, lng: 0, note_en: "", cost_inr: 0 }]
    stay: "..."
reach_from_kerala:
  - mode: flight | train | bus
    route_en: "Kochi → Guwahati → Dimapur"
    approx_hours: 0
    approx_cost_inr: 0
```
**Implemented schema (Phase 1 step 3, `packages/shared/src/content.ts`)** differs from the example above in these ways:
- A fact we don't have yet is `null` (shown as "TBD"); an empty list means TBD for `best_months`, `itinerary` and `reach_from_kerala`. `days`, `budget_inr`, each `budget_split` part, `start_city`, `last_checked`, coordinates and reach hours/costs can be `null`.
- New `status: draft | published` (default `draft`). A published trip may have no TBD left; the schema rejects it otherwise.
- `budget_split` must add up to `budget_inr` once every part is known. Itinerary days are numbered 1..n, one per day.
- Stops gain optional `name_ml` and `note_ml`; reach entries gain `route_ml`. Places gain `state_or_country_ml` (rule 3: no English-only text on Malayalam pages).
- Empty strings for `video.*` and `cover` mean "none".
- No `affiliate` field while affiliate links are deferred. `budget_inr` is an estimate; `we_did_this` defaults to `false`.

Body = the written guide (Malayalam with English toggle via `<Lang>` components or paired files — choose one approach and record it in an ADR).

### Place front-matter (`places/*.mdx`)
`slug, name_ml, name_en, state_or_country, series, lat, lng, best_months[], tags[]`.

### Seed content
Seed with the month-by-month table and place list from the planning doc (Northeast, Budget international, Uttarakhand, Matheran). **Any fact not provided must be a visible placeholder (`TBD`), never invented.**

## 4. Database (D1 via Drizzle)

_Deferred to Phase 5 (§8). Until then, place facts and month picks live in MDX/content files with the same fields._

| Table | Columns | Notes |
| --- | --- | --- |
| `place_facts` | id, place_slug, fact_type (visa/permit/timing/price/other), label_en, label_ml, value, source_url, last_checked, updated_at | Admin-editable; shown on place + trip pages |
| `month_picks` | id, month (1–12), place_slug, series, note_en, note_ml, sort | Drives `/months/*` |
| `affiliate_links` | id, partner, place_slug, url, active | Deferred with affiliate links (§8 Later) |
| `affiliate_clicks` | id, link_id, trip_slug, ts, country, referer_host | Deferred; no IP stored |
| `users` | id, email, lang_pref, created_at | v2 |
| `saved_trips` | id, user_id, trip_slug, params_json, created_at | v2 |
| `content_gaps` | id, question_hash, lang, count, last_seen | Written by the agent developer later; create the table now |

Static pages read facts at build time; a deploy hook rebuilds the site when admin edits facts. KV caches API reads for 5 minutes.

## 5. API (Hono Worker)

_`/health` comes in Phase 3 (launch); the `/agent/ask` stub in Phase 4; `/go/*` when affiliate links return (§8 Later); the rest in Phase 5._

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Liveness |
| GET | `/go/:partner/:id` | Affiliate redirect + click log (deferred) |
| GET | `/facts/:place` | Facts for a place (KV-cached) |
| POST | `/admin/facts` etc. | CRUD for admin tables (Cloudflare Access JWT required) |
| POST | `/admin/rebuild` | Trigger web deploy hook |
| POST | `/agent/ask` | **Stub only** — see contract below |
| POST | `/saves` | v2 |

Validation with zod. Errors as `{ error: { code, message } }`. Rate limit write routes.

## 6. Agent integration contract (stub only — agent developer owns the internals)

_Scheduled after launch (§8 Phase 4). Not part of the initial build._

We build: shared types, a stub endpoint returning a fixed demo response, the chat UI shell behind `FEATURE_AGENT=false`, and a content export. We do **not** build retrieval, embeddings, prompts or model calls.

```ts
// packages/shared/src/agent.ts
export type AskRequest = {
  question: string;            // max 500 chars
  lang: 'ml' | 'en';
  context?: { tripSlug?: string; placeSlug?: string; month?: number };
  sessionId: string;
  turnstileToken: string;
};
export type TripCard = { slug: string; title: string; days: number; budgetInr: number; cover?: string };
export type Citation = { kind: 'trip' | 'place' | 'fact'; slug: string; label: string; url: string };
export type AskResponse = {
  answer: string;              // markdown, short
  citations: Citation[];       // must be non-empty unless `noAnswer` is true
  cards: TripCard[];
  noAnswer: boolean;           // true when no source found
  traceId: string;
};
```
- Endpoint: `POST /agent/ask` → `AskResponse`. Stub returns a canned answer with one citation to a seeded trip.
- Streaming: leave room for SSE (`Accept: text/event-stream`) but stub can return JSON.
- `pnpm content:export` writes `dist/content.json` (trips, places, facts with sources and `last_checked`) for her ingest pipeline.
- `apps/api/src/agent/README.md` explains where she plugs in and which bindings she'll add to `wrangler.toml`.

## 7. Non-functional
- Performance budget: < 100 KB JS on trip pages, LCP < 2.5s on 4G mid-range Android.
- SEO: per-page title/description in both languages, `hreflang`, Open Graph images per trip, sitemap, structured data (`TouristTrip`, `FAQPage` where relevant). Target "Kochi to X" style queries.
- Analytics: Cloudflare Web Analytics only.
- Accessibility: WCAG AA basics.
- Security: Cloudflare Access on `/admin`, Turnstile on forms, CSP headers, secrets via wrangler.

## 8. Phases and acceptance criteria

### Phase 1 — Foundation + static site (18–31 Dec 2026)
- [x] Monorepo, pnpm, Turborepo, TypeScript strict, lint, Vitest, Playwright set up.
- [x] `packages/config/brand.ts` with name, tagline, colours; Tailwind preset; light/dark tokens. (Colours provisional until step 4.)
- [x] i18n (ml default, en) with header toggle; Malayalam font loaded and tested. (ADR-004 for fonts.)
- [x] Content collections + zod schemas; 3 sample trips and their places seeded (placeholders where facts are missing). (Drafts; every fact TBD until the planning doc arrives.)
- [ ] Pages: Home, Trip, Month, Series, Place, About, Privacy, 404. Stunning UI is the priority: it is what turns Reel viewers into readers.
- [ ] Map (lazy-loaded island, free tiles e.g. MapLibre + OSM-based tiles) and lazy video embed.
- [ ] Search page working on built index.
- [ ] Deployed to Cloudflare (preview + production) on the free `*.workers.dev` address, Lighthouse mobile ≥ 90 on Trip page.

_Plan changed on 2026-12-04 (owner decision): the custom domain takes time, and nothing in v1 needs a database yet, so launch work that doesn't need the domain moves up, the domain moves to Phase 4, and the backend waits until a feature actually needs it. Later the same day the owner also moved the AI agent slot to after launch: v1 is a stunning itinerary site, one trip per video, with every v1 page in §2. Old phase numbers: old 2 → split into new 2 and 3; old 4 (agent) → new 4; old 3 (backend) → new 5; old 5 → new 6. Dates after Phase 1 are to be re-set by the owner._

### Phase 2 — Real content + SEO on the free address
Runs on the `*.workers.dev` address from Phase 1; moving to the custom domain later is a config change (`site` in `astro.config.mjs`).
- [ ] Place facts (visa/permit/timing/price) in the place MDX files, each with `source_url` and `last_checked`, shown on place and trip pages. Same fields as the `place_facts` table in §4, so they can move to D1 later without changing pages.
- [ ] Month picks as a content file (instead of the `month_picks` table) driving `/months/*`.
- [ ] `pnpm content:check`: required fields, no TBD in published trips, `last_checked` older than 90 days, balanced `<Lang>` blocks.
- [ ] Sitemap, robots, hreflang, structured data (`TouristTrip`, `FAQPage`), per-trip Open Graph images.
- [ ] 5 itineraries published, each linked from its Reel (owner supplies content).

### Phase 3 — Launch on the custom domain (was the domain part of old Phase 2)
- [ ] Custom domain on Cloudflare; switch `site` and re-check canonical/hreflang/sitemap URLs.
- [ ] Minimal Hono Worker (`apps/api`) with `/health`.
- [ ] Turnstile on any form that exists by then; CSP headers.

### Phase 4 — Agent slot (after launch; owner decision 2026-12-04)
Not part of the initial build: v1 is the itinerary site. Hidden UI hooks already planned (the "Ask Kuttan" button behind `FEATURE_AGENT`) stay off until this phase.
- [ ] Shared agent types, `/agent/ask` stub on the existing Worker, `apps/api/src/agent/README.md`. No database.
- [ ] Chat sheet UI shell (bottom sheet on mobile, side panel on desktop) behind `FEATURE_AGENT`.
- [ ] `pnpm content:export` (reads the MDX content, so it works without D1).

### Phase 5 — Backend + admin (was Phase 3; start only when needed)
Start this when one of these is true: someone other than the owner edits facts, facts change often enough that editing MDX and pushing is a burden, the agent developer needs `content_gaps`, or v2 features need storage.
- [ ] D1 schema + migrations via Drizzle; seed script (imports the MDX facts and month picks).
- [ ] Hono API routes in section 5; caching; rate limiting.
- [ ] `/admin` behind Cloudflare Access: facts, month picks, affiliate links, stale-facts list; rebuild hook. (Affiliate links screen only once affiliate links return.)
- [ ] Trip/place pages read facts from D1 at build time with "last checked".

### Phase 6 — v2 features (was Phase 5)
- [ ] Magic-link auth, saved trips, PDF export, WhatsApp share polish.
- [ ] Remix UI wired to the agent endpoint once the agent developer ships it.
- [ ] Newsletter signup.

### Later — Affiliate links (removed from v1 by the owner, 2026-12-04)
- [ ] `/go/:partner/:id` redirects with click logging (Analytics Engine, see §9 risks), `affiliate` field on trips, book buttons, `/affiliate-disclosure` page, CLAUDE.md rule 9.

## 9. Open items
- Final brand name + domain.
- ~~Malayalam/English body content approach~~: decided in ADR-001 (inline `<Lang>` blocks). Language URLs are in ADR-002 (`/` = ML, `/en/` = EN). Toolchain versions are in ADR-003. Fonts are in ADR-004.
- Affiliate programs: deferred until affiliate links return (§8 Later).
- **Planning doc missing from the repo.** §3 "Seed content" refers to a month-by-month table and place list that isn't in `docs/`. Until the owner adds it (e.g. `docs/planning.md`), seed trips use real place names only, and every price, timing, permit and visa fact is `TBD`.

- **Malayalam UI strings need a native-speaker review** before launch (`apps/web/src/i18n/ml.ts`, brand tagline).
- **Dark-mode toggle button** is not built yet: the theme cookie and head script are in place (step 2); the button comes with the header in step 4.
- **`site` URL** is unset in `astro.config.mjs`, so canonical and hreflang URLs use the build host until the domain is chosen (Phase 2).
- **Local Node:** this machine's global Node is 22.12; a project-only Node 24 lives in `.tools/node` (gitignored). Put it first on PATH, or install Node 24 globally.

### Risks found in the plan check (2026-12-04)
Re-check these against Cloudflare's current free-plan limits before Phase 3; the limits change.
- **KV writes (free plan: about 1,000 a day).** "KV caches API reads for 5 minutes" (§4) means one KV write per key every 5 minutes. With about 60 places that's about 17,000 writes a day, so the cap runs out by mid-morning. Plan: cache GET responses with the Workers Cache API (`caches.default`, no write quota). Keep KV for rarely-changing data, refreshed when admin saves. The §4 wording gets updated in Phase 3.
- **Rate limiting** must not count requests in KV, for the same reason. Plan: the Workers Rate Limiting binding if the free plan offers it, else a SQLite-backed Durable Object.
- **Click logging** (`affiliate_clicks`, deferred with affiliate links) is one D1 write per click; a viral spike could reach the daily write cap. Plan: Workers Analytics Engine for raw clicks, with daily rollups into D1.
- **Map JS vs the 100 KB budget.** MapLibre GL alone is several hundred KB. Plan: show a static placeholder first and load MapLibre only when the reader taps "Show map"; it is excluded from the initial-load budget, and that exclusion is documented. Tiles: the OSM Foundation tile servers' usage policy forbids this kind of app use. Use OpenFreeMap (free, no key) or a Protomaps `.pmtiles` extract on R2.
- **Open Graph images in Malayalam.** Satori/resvg-style OG generators don't shape complex scripts, so Malayalam conjuncts would render broken. Plan (Phase 2): render OG images with English titles plus the brand, or pre-render through a headless browser at build time.
- **Malayalam font weight.** A full Malayalam font with several weights costs a lot over Indian 4G. Plan: subset WOFF2 (Malayalam + Latin ranges), at most 2 weights, preload one, `font-display: swap`.
- **`r2://` cover images.** Needs a build-time resolver to a public R2 URL. Plan: optimise images to AVIF/WebP at build and upload them; avoid on-the-fly Image Transformations (limited free quota).
- **`budget_split` zeros in the §3 example.** The schema will accept `TBD` (null) per field and, when all fields are known, check that they add up to `budget_inr`.
