# CLAUDE.md — Travel itinerary site

Read this file first, then `docs/SPEC.md` before any work. The spec is the source of truth for scope, screens, data model and phases. If something here conflicts with the spec, the spec wins; flag the conflict.

## What we're building
A Malayalam-first travel itinerary website that pairs with a YouTube/Instagram channel. Every video links to a full trip page (day-by-day plan, ₹ budget, how to reach from Kerala, best months).

**Out of scope for you: the AI trip agent ("Ask Kuttan", RAG).** Another developer owns it. Do NOT build retrieval, embeddings, prompts, Vectorize indexes or LLM calls. Your only agent-related work is the integration slot described in `docs/SPEC.md` → "Agent integration contract": a stub endpoint, shared types, and a chat UI shell behind a feature flag.

Working brand name: **BRAND_NAME** (not final). Never hard-code it. Read it from `packages/config/src/brand.ts` so a rename is a one-line change. The guide character is **Kuttan**.

## Stack (do not swap without asking)
- Hosting: Cloudflare (Workers + static assets). No Vercel, no AWS.
- Monorepo: pnpm workspaces + Turborepo.
- `apps/web`: Astro + MDX + Tailwind CSS, React islands only where interactivity is needed (map, chat, filters). Output static pages wherever possible.
- `apps/api`: Cloudflare Worker with Hono (TypeScript).
- Data: D1 (SQLite) via Drizzle ORM, KV for caching, R2 for media.
- AI agent: owned by another developer (see above). Leave Vectorize / Workers AI / AI Gateway bindings out of `wrangler.toml` until she adds them.
- Bot protection: Cloudflare Turnstile on forms (and later the chat).
- Tests: Vitest (+ `@cloudflare/vitest-pool-workers` for the API), Playwright for a few critical e2e flows.
- Language: TypeScript strict everywhere. Zod for all external input and content schemas.

## Repo layout
```
apps/web/          Astro site (pages, components, content collections)
apps/web/src/content/trips/*.mdx   one file per trip
apps/web/src/content/places/*.mdx  one file per place
apps/api/          Hono Worker (health, later: agent stub, admin, saves)
apps/api/src/agent/  RESERVED for the agent developer: only the stub + README lives here
packages/config/   brand, shared constants, Tailwind preset
packages/db/       Drizzle schema + migrations (D1)
packages/shared/   zod schemas + types shared by web and api (incl. agent contract types)
scripts/           seed, content checks, content export for the agent (JSON)
docs/              SPEC.md, decisions (ADR-*.md)
```

## Commands (keep these working; update this list if you add any)
- `pnpm install`
- `pnpm dev` — web + api locally (wrangler dev for api)
- `pnpm build`
- `pnpm test` — unit + worker tests
- `pnpm e2e` — Playwright
- `pnpm lint` / `pnpm typecheck`
- `pnpm format` / `pnpm format:check` — Prettier
- `pnpm db:migrate:local` / `pnpm db:migrate:remote`
- `pnpm content:export` — write all trips/places/facts to `dist/content.json` for the agent developer

## Rules
1. **Mobile first.** Design and test at 390px width first. Most traffic comes from Instagram/YouTube on phones over Indian mobile data.
2. **Performance budget:** trip pages < 100 KB JS, LCP < 2.5s on a mid-range Android over 4G. Lazy-load video embeds and maps. Images as AVIF/WebP from R2.
3. **Malayalam + English.** Every user-facing string goes through i18n (`ml` default, `en` toggle). Use a proper Malayalam web font paired with a Latin font; Malayalam needs extra line height. Set `lang` attributes correctly.
4. **Facts are never invented.** Prices, visa rules, permits, timings come only from content files or the `place_facts` table, each with `source_url` and `last_checked`. Show "last checked" on pages. If content is missing, render a clear placeholder and add a TODO — do not make up travel facts.
5. **Don't touch the agent's internals.** Keep `apps/api/src/agent/` limited to the stub. Changes to the agent contract types need a note in `docs/SPEC.md` so the agent developer sees them.
6. **Free-tier aware.** Cache reads in KV, keep D1 queries per request low, rate-limit write routes. Assume a viral spike can happen any day.
7. **Accessibility:** contrast AA, tap targets ≥ 44px, captions/labels on media, keyboard navigable.
8. **Dark mode** supported from the start via CSS variables.
9. **Affiliate links are deferred** (owner, 2026-12-04): no book buttons, `/go/*` or disclosure page in v1. When they return they go through `/go/:partner/:id` on the API (for click tracking) and pages show an affiliate disclosure.
10. **Privacy:** collect minimum data; strip personal info from `agent_logs`; no third-party trackers beyond Cloudflare Web Analytics.
11. **Secrets** only via `wrangler secret` / `.dev.vars` (gitignored). Never commit keys.
12. **Small PR-sized steps.** For each phase: plan first, then implement in slices, run tests + typecheck after each slice, and update `docs/SPEC.md` checkboxes and this file's commands when they change.
13. Record any significant technical choice in `docs/ADR-NNN-title.md` (context, decision, consequences).
14. **Honest positioning.** Itineraries are researched and shared through Reels, not trips the owner took. Never claim "we did this trip", "tested" or similar unless `we_did_this: true`; budgets are estimates.

## Definition of done (every task)
- Typecheck, lint and tests pass.
- Works at 390px and 1280px, light and dark.
- No hard-coded brand name or user-facing English-only strings.
- Spec checkbox ticked, and anything deferred noted under "Open items" in the spec.
