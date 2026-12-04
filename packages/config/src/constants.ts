export const LOCALES = ['ml', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ml';

/** Cookie that remembers the reader's language choice. */
export const LOCALE_COOKIE = 'lang';
/** Cookie that remembers an explicit light/dark choice (absent = follow the system). */
export const THEME_COOKIE = 'theme';

export const SERIES = ['northeast', 'international', 'uttarakhand', 'weekend'] as const;
export type Series = (typeof SERIES)[number];

export const START_CITIES = ['kochi', 'kozhikode', 'thiruvananthapuram', 'kannur'] as const;
export type StartCity = (typeof START_CITIES)[number];

// prettier-ignore
export const MONTHS = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
] as const;
export type Month = (typeof MONTHS)[number];

/** Facts older than this are flagged as stale (spec: admin stale-facts list, content check). */
export const STALE_AFTER_DAYS = 90;

/** Performance budget for trip pages, in bytes of JavaScript (CLAUDE.md rule 2). */
export const TRIP_PAGE_JS_BUDGET_BYTES = 100 * 1024;
