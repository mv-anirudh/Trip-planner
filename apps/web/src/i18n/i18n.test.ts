import { DEFAULT_LOCALE, LOCALES } from '@travel/config/constants';
import { describe, expect, it } from 'vitest';
import astroConfig from '../../astro.config.mjs';
import {
  alternates,
  localeFromPath,
  localizePath,
  messages,
  stripLocale,
  toLocale,
  translate,
} from './index';

const MALAYALAM = /[ഀ-ൿ]/;

describe('dictionaries', () => {
  it('have the same keys in every language', () => {
    const mlKeys = Object.keys(messages.ml).sort();
    for (const locale of LOCALES) {
      expect(Object.keys(messages[locale]).sort()).toEqual(mlKeys);
    }
  });

  it('have no empty strings', () => {
    for (const locale of LOCALES) {
      for (const [key, value] of Object.entries(messages[locale])) {
        expect(value.trim(), `${locale}:${key}`).not.toBe('');
      }
    }
  });

  it('use the same placeholders in every language', () => {
    const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const [key, value] of Object.entries(messages.ml)) {
      expect(placeholders(messages.en[key as keyof typeof messages.en]), key).toEqual(
        placeholders(value),
      );
    }
  });

  it('write Malayalam strings in Malayalam unless they are only placeholders', () => {
    for (const [key, value] of Object.entries(messages.ml)) {
      const text = value.replace(/\{\w+\}/g, '').replace(/[\s:]/g, '');
      if (text) expect(value, key).toMatch(MALAYALAM);
    }
  });
});

describe('translate', () => {
  it('fills placeholders', () => {
    expect(translate('en', 'site.homeLink', { brand: 'X' })).toBe('X: home page');
  });

  it('leaves a missing placeholder visible', () => {
    expect(translate('en', 'site.homeLink')).toBe('{brand}: home page');
    expect(translate('en', 'site.homeLink', {})).toBe('{brand}: home page');
  });
});

describe('locale paths (ADR-002)', () => {
  it.each([
    ['/', 'ml'],
    ['/trips/x', 'ml'],
    ['/en', 'en'],
    ['/en/', 'en'],
    ['/en/trips/x', 'en'],
    ['/english-trip', 'ml'],
    ['/ml/trips/x', 'ml'],
  ] as const)('localeFromPath(%s) = %s', (path, locale) => {
    expect(localeFromPath(path)).toBe(locale);
  });

  it.each([
    ['/', '/'],
    ['/en', '/'],
    ['/en/', '/'],
    ['/en/trips/x', '/trips/x'],
    ['/trips/x', '/trips/x'],
    ['/english-trip', '/english-trip'],
  ])('stripLocale(%s) = %s', (path, expected) => {
    expect(stripLocale(path)).toBe(expected);
  });

  it.each([
    ['/', 'ml', '/'],
    ['/', 'en', '/en/'],
    ['/trips/x', 'en', '/en/trips/x'],
    ['/en/trips/x', 'ml', '/trips/x'],
    ['/en/trips/x', 'en', '/en/trips/x'],
    ['trips/x', 'en', '/en/trips/x'],
  ] as const)('localizePath(%s, %s) = %s', (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });

  it('lists every language version of a page', () => {
    expect(alternates('/en/trips/x')).toEqual([
      { locale: 'ml', path: '/trips/x' },
      { locale: 'en', path: '/en/trips/x' },
    ]);
  });

  it('falls back to the default locale for unknown values', () => {
    expect(toLocale(undefined)).toBe(DEFAULT_LOCALE);
    expect(toLocale('fr')).toBe(DEFAULT_LOCALE);
    expect(toLocale('en')).toBe('en');
  });
});

describe('astro.config i18n', () => {
  it('matches the shared constants', () => {
    expect(astroConfig.i18n?.locales).toEqual([...LOCALES]);
    expect(astroConfig.i18n?.defaultLocale).toBe(DEFAULT_LOCALE);
  });
});
