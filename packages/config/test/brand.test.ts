import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { brand } from '../src/brand';

const css = readFileSync(
  fileURLToPath(new URL('../src/tailwind/theme.css', import.meta.url)),
  'utf8',
);

/** Returns the value of `--name` inside the first block whose selector matches. */
function cssVar(selector: string, name: string): string | undefined {
  const start = css.indexOf(selector);
  if (start === -1) return undefined;
  const block = css.slice(start, css.indexOf('}', start));
  return new RegExp(`--${name}:\\s*([^;]+);`).exec(block)?.[1]?.trim();
}

describe('brand', () => {
  it('keeps the placeholder name until the owner picks one', () => {
    expect(brand.name).toBeTruthy();
  });

  it('has the tagline in both languages', () => {
    expect(brand.tagline.ml).toMatch(/[\u0D00-\u0D7F]/);
    expect(brand.tagline.en.length).toBeGreaterThan(0);
  });

  it.each(['surface', 'ink', 'accent'] as const)('light %s matches theme.css', (key) => {
    expect(cssVar(':root {', key)).toBe(brand.colors.light[key]);
  });

  it.each(['surface', 'ink', 'accent'] as const)('dark %s matches theme.css', (key) => {
    expect(cssVar(":root[data-theme='dark']", key)).toBe(brand.colors.dark[key]);
    expect(cssVar('@media (prefers-color-scheme: dark)', key)).toBe(brand.colors.dark[key]);
  });
});
