import type { Locale } from '@travel/config/constants';

/** Matches the opening tag of a `<Lang ml>` / `<Lang en>` block in an MDX body. */
const langTag = (locale: Locale) =>
  new RegExp(String.raw`<Lang\b[^>]*\s${locale}(?=[\s/>=])[^>]*>`, 'g');

/** How many `<Lang>` blocks the body has per language (for `content:check`, ADR-001). */
export function langBlockCounts(body: string | undefined): Record<Locale, number> {
  return {
    ml: body?.match(langTag('ml'))?.length ?? 0,
    en: body?.match(langTag('en'))?.length ?? 0,
  };
}

/**
 * Which language's blocks to render for a page (ADR-001). An English page
 * whose file has no English blocks yet shows the Malayalam body instead, with
 * an "English version coming soon" notice.
 */
export function bodyLocaleFor(body: string | undefined, pageLocale: Locale): Locale {
  const counts = langBlockCounts(body);
  if (counts[pageLocale] > 0) return pageLocale;
  return counts.ml > 0 ? 'ml' : pageLocale;
}
