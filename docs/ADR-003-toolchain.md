# ADR-003: Toolchain versions and static build

Status: Accepted (2026-12-04)

## Context
The stack is fixed by CLAUDE.md. We checked the versions that were current on 2026-12-04 for
peer-dependency fit.

## Decision
- **Node 24 LTS** (`.nvmrc`, `engines`). Astro 7 requires Node >= 22.23.4.
- **TypeScript 6.0**, not 7.0: typescript-eslint 8.x supports `<6.1`, and `@astrojs/check`
  supports `^5 || ^6`. Revisit when both support TS 7.
- **Vitest 4.1**, not 5.x: `@cloudflare/vitest-pool-workers` (needed for API tests in Phase 3)
  peers on `vitest ^4.1`.
- **pnpm 10** (pinned through `packageManager`). Dependency install scripts are allowed only
  for `esbuild`, `sharp` and `workerd`.
- **Tailwind CSS v4.** v4 is configured in CSS, so the shared "Tailwind preset" is
  `packages/config/src/tailwind/theme.css` (semantic colour tokens backed by CSS variables),
  not a JS preset.
- **Astro static output with no SSR adapter.** Every page is prebuilt. The site deploys as
  Workers static assets; the API is a separate Hono Worker (`apps/api`). The Cloudflare
  adapter is added only if a page ever needs on-request rendering.
- **ESLint 10** flat config. `eslint-plugin-jsx-a11y` does not support ESLint 10 yet; JSX
  accessibility linting is added with the first React island (Phase 1 step 4), through
  `eslint-plugin-jsx-a11y-x` or whatever then supports ESLint 10.

## Consequences
- Contributors need Node 24; `engine-strict` makes an older Node fail fast on install.
- TypeScript 7's faster compiler is deferred.
