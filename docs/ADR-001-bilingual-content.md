# ADR-001: Malayalam/English body content with inline `<Lang>` blocks

Status: Accepted (2026-12-04)

## Context
Every trip and place has structured front-matter (already bilingual through `*_ml` / `*_en`
fields) and a written guide body. The spec asked us to pick between paired files per language
and inline `<Lang>` components (SPEC §3, Open items). CLAUDE.md's repo layout says one MDX file
per trip and per place.

## Decision
One MDX file per trip/place. The body wraps each language in a `<Lang>` component:

```mdx
<Lang ml>
## ഒന്നാം ദിവസം
...
</Lang>
<Lang en>
## Day 1
...
</Lang>
```

- Each language has its own static route (ADR-002). At build time `<Lang>` renders only the
  blocks for the page's locale, so a page never ships the other language's text.
- If a file has no `<Lang en>` blocks, the English page shows the Malayalam body with a
  clearly labelled "English version coming soon" notice (lang="ml" on that block).
- `pnpm content:check` (Phase 2) reports trips with an unbalanced number of `ml`/`en` blocks.

## Implementation (2026-12-04, Phase 1 step 3)
- MDX files don't import `<Lang>`. A page renders a body with
  `<Content components={{ Lang: langComponents[locale] }} />`
  (`apps/web/src/components/lang/`): one variant per language, each with its language fixed.
  An earlier version read the language from `Astro.locals`; that broke when one page rendered
  several bodies, because every body saw the last value set.
- `bodyLocaleFor(body, pageLocale)` (`apps/web/src/i18n/body.ts`) picks the fallback language,
  and `langBlockCounts` is what `content:check` will use.

## Consequences
- Matches the one-file-per-trip layout; front-matter is never duplicated.
- Translations sit next to their source, so a missing or stale translation is easy to spot
  in review.
- Files get long. Accepted: a trip is read and edited as one unit.
- Translation tools can't take a whole file as-is; if the owner starts outsourcing
  translation, revisit with paired files.
