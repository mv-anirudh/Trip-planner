import { DEFAULT_LOCALE, LOCALES, type Locale } from '@travel/config/constants';
import { en } from './en';
import { ml } from './ml';
import type { MessageKey, Messages } from './types';

export type { MessageKey, Messages };

export const messages: Record<Locale, Messages> = { ml, en };

/** Each language's name written in that language, for the toggle. Never translated. */
export const LOCALE_AUTONYMS: Record<Locale, string> = { ml: 'മലയാളം', en: 'English' };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Narrows Astro's `currentLocale` (a plain string) to our Locale type. */
export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export type TranslateParams = Record<string, string | number>;

/**
 * Looks up a UI string and fills `{name}` placeholders. A placeholder with no
 * matching param is left as-is so a missing value is visible, not silently blank.
 */
export function translate(locale: Locale, key: MessageKey, params?: TranslateParams): string {
  const template = messages[locale][key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

/** Returns a `t(key, params)` bound to one locale, for use in a page or component. */
export function useTranslations(locale: Locale) {
  return (key: MessageKey, params?: TranslateParams) => translate(locale, key, params);
}

/** The language a pathname belongs to: `/en` or `/en/...` is English, everything else Malayalam. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** Removes the language prefix: `/en/trips/x` → `/trips/x`, `/en` → `/`. */
export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === DEFAULT_LOCALE) return pathname || '/';
  const rest = pathname.slice(locale.length + 1);
  return rest === '' ? '/' : rest;
}

/**
 * Builds the URL of a page in a language (ADR-002). `path` is the
 * language-neutral path, e.g. `/trips/x`; a prefixed path is also accepted.
 */
export function localizePath(path: string, locale: Locale): string {
  const neutral = stripLocale(path.startsWith('/') ? path : `/${path}`);
  if (locale === DEFAULT_LOCALE) return neutral;
  return neutral === '/' ? `/${locale}/` : `/${locale}${neutral}`;
}

/** Every language version of the current page, for hreflang links and the toggle. */
export function alternates(pathname: string): { locale: Locale; path: string }[] {
  return LOCALES.map((locale) => ({ locale, path: localizePath(pathname, locale) }));
}
