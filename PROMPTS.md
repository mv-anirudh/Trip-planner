# Claude Code prompts

Setup: create an empty folder, put `CLAUDE.md` in its root and `SPEC.md` in `docs/`, then run `claude` in that folder. Paste one prompt per phase. Start each phase in a fresh session (or `/clear`) so context stays small.

---

## Prompt 0 — Plan check (run first, once)

```
Read CLAUDE.md and docs/SPEC.md fully. Don't write code yet.

1. Summarise the product, stack and Phase 1 scope in 10 bullet lines.
2. List anything in the spec that is ambiguous, risky on Cloudflare's free plan, or conflicts with the stack, and propose a fix for each.
3. Propose the exact folder tree and package list for Phase 1, with versions.
4. Draft ADR-001 (Malayalam/English content approach: paired MDX files vs inline <Lang> components) with a recommendation.

Wait for my approval before creating files.
```

## Prompt 1 — Phase 1: foundation + static site

```
Implement Phase 1 from docs/SPEC.md section 8, following CLAUDE.md rules.

Work in this order, and after each step run typecheck, lint and tests, then show me a short summary before continuing:
1. Monorepo scaffold (pnpm + Turborepo, TS strict, ESLint, Prettier, Vitest, Playwright) and packages/config with brand.ts and the Tailwind preset (light + dark tokens).
2. i18n: Malayalam default, English toggle in the header, cookie to remember it, Malayalam web font with correct line height.
3. Content collections + zod schemas in packages/shared, matching SPEC section 3. Seed 3 sample trips and their places. Where a real fact is missing use a visible "TBD" placeholder. Never invent prices, timings, visa or permit details.
4. Layout + design system: header, footer, bottom sticky bar on trip pages, cards, summary strip, timeline, budget split bar, buttons. Mobile 390px first.
5. Pages: Home, Trip, Month, Series, Place, Search, About, Privacy, Affiliate disclosure, 404.
6. Lazy map island (MapLibre GL) and lazy YouTube embed (facade until tapped).
7. Cloudflare deploy config (wrangler) for preview + production, plus a README section on deploying.

Finish by running Lighthouse (mobile) on one trip page and reporting the scores and the JS size. Tick the Phase 1 checkboxes in docs/SPEC.md and list anything deferred under "Open items".
```

## Prompt 2 — Phase 2: real content + SEO on the free address

```
Implement Phase 2 from docs/SPEC.md section 8 (plan changed 2026-12-04: no custom domain and no database yet).
- Place facts in the place MDX files (same fields as the place_facts table in section 4, each with source_url and last_checked), shown on place and trip pages with "last checked".
- Month picks as a content file driving /months/*.
- `pnpm content:check` that fails if a trip has missing required fields, TBD in published trips, last_checked older than 90 days, or unbalanced <Lang> blocks.
- Sitemap, robots, hreflang, per-trip Open Graph images (generated at build), structured data (TouristTrip, FAQPage), all on the *.workers.dev address.
Run all checks and update the spec checkboxes.
```

## Prompt 3 — Phase 3: launch on the custom domain

```
Implement Phase 3 from docs/SPEC.md section 8.
- Domain setup steps written in README (I'll do the DNS myself); switch `site` and re-check canonical, hreflang and sitemap URLs.
- apps/api: minimal Hono Worker with /health (no database).
- /go/:partner/:id on the API (302 + click log via Workers Analytics Engine, see the risks in section 9). Affiliate links in a typed config file until the database exists.
- Turnstile on any form that exists, CSP headers.
Run all checks and update the spec checkboxes.
```

## Prompt 4 — Phase 4: agent slot (stub only, after launch)

```
Implement Phase 4 from docs/SPEC.md section 8 and section 6. Another developer owns the agent; do NOT build retrieval, embeddings, prompts or model calls.
- packages/shared/src/agent.ts with the exact types in the spec.
- apps/api: add POST /agent/ask to the existing Worker (no database). The stub validates AskRequest with zod, verifies Turnstile, returns a canned AskResponse citing one seeded trip. Leave a clear TODO and keep code isolated in apps/api/src/agent/.
- apps/api/src/agent/README.md: how to plug in, the contract, which wrangler bindings she should add (Vectorize, AI, AI Gateway) and where.
- Chat sheet UI (bottom sheet on mobile, side panel on desktop) behind FEATURE_AGENT. Renders answer markdown, citations as links, and TripCards. Loading and error states with Kuttan.
- `pnpm content:export` → dist/content.json with trips, places and facts (with source_url and last_checked), read from the MDX content.
Add tests for the stub and the export.
```

## Prompt 4b — Phase 5: backend + admin (only when needed, see the triggers in SPEC section 8)

```
Implement Phase 5 from docs/SPEC.md.
- packages/db: Drizzle schema for every table in section 4, migrations, local + remote migrate scripts, a seed script that imports the facts and month picks from the MDX content.
- apps/api: all routes in section 5 (except /saves), zod validation, consistent error shape, caching for GET routes, simple rate limiting on write routes (follow the free-plan risks in section 9).
- /admin in apps/web: protected by Cloudflare Access (verify the JWT in the API). Screens: facts, month picks, affiliate links, stale-facts list (> 90 days), "Rebuild site" button calling the deploy hook.
- Trip and place pages read facts from D1 at build time and show "last checked".
- Worker tests with @cloudflare/vitest-pool-workers for every route.
Stay within D1 free-tier limits; explain the expected reads per page view.
```

## Prompt 5 — Review pass (run any time)

```
Review the repo against CLAUDE.md and docs/SPEC.md as a strict senior reviewer.
Check: performance budget, accessibility, i18n coverage (no hard-coded strings), brand not hard-coded, no invented travel facts, free-tier risks, security of /admin and API, test gaps.
Report findings ranked by severity with file:line, then fix the high-severity ones after I approve.
```

---

## Tips
- Keep sessions short; `/clear` between phases.
- If Claude Code proposes changing the stack, ask it to write an ADR first.
- Commit after every green step so you can roll back.
- Phase order changed on 2026-12-04 (see SPEC section 8): static site, then content + SEO, then the domain launch; the AI agent slot comes after launch, and the backend only when needed.
- When the agent developer starts, share `docs/SPEC.md` section 6, `apps/api/src/agent/README.md` and `dist/content.json`.
