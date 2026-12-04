import { describe, expect, it } from 'vitest';
import { bodyLocaleFor, langBlockCounts } from './body';

const both = '<Lang ml>\n## ഒന്ന്\n</Lang>\n<Lang en>\n## One\n</Lang>\n<Lang ml>x</Lang>';
const mlOnly = '<Lang ml>\nമലയാളം\n</Lang>';

describe('langBlockCounts', () => {
  it('counts blocks per language', () => {
    expect(langBlockCounts(both)).toEqual({ ml: 2, en: 1 });
    expect(langBlockCounts(undefined)).toEqual({ ml: 0, en: 0 });
  });

  it('ignores words that only start with a locale code', () => {
    expect(langBlockCounts('<Lang english>x</Lang> <Lang mlx>y</Lang>')).toEqual({ ml: 0, en: 0 });
  });

  it('accepts explicit boolean props', () => {
    expect(langBlockCounts('<Lang en={true}>x</Lang>')).toEqual({ ml: 0, en: 1 });
  });
});

describe('bodyLocaleFor (ADR-001)', () => {
  it('renders the page language when the body has it', () => {
    expect(bodyLocaleFor(both, 'en')).toBe('en');
    expect(bodyLocaleFor(both, 'ml')).toBe('ml');
  });

  it('falls back to Malayalam on an English page with no English blocks', () => {
    expect(bodyLocaleFor(mlOnly, 'en')).toBe('ml');
  });

  it('keeps the page language when the body has no blocks at all', () => {
    expect(bodyLocaleFor('', 'en')).toBe('en');
  });
});
