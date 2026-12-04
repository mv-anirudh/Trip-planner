import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { placeSchema, tripSchema, type Place, type Trip } from '@travel/shared/content';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { langBlockCounts } from '../src/i18n/body';

const contentDir = fileURLToPath(new URL('../src/content/', import.meta.url));

/** Reads every MDX file in a collection folder as front-matter + body. */
function readCollection(folder: string) {
  const dir = join(contentDir, folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const source = readFileSync(join(dir, file), 'utf8');
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
      if (!match) throw new Error(`${folder}/${file}: no front-matter`);
      return { file, data: parse(match[1] ?? '') as unknown, body: match[2] ?? '' };
    });
}

const tripFiles = readCollection('trips');
const placeFiles = readCollection('places');

describe.each([
  ['trips', tripFiles, tripSchema],
  ['places', placeFiles, placeSchema],
] as const)('%s', (_name, files, schema) => {
  it('has content', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((f) => [f.file, f] as const))('%s matches the schema', (_file, f) => {
    const result = schema.safeParse(f.data);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  it.each(files.map((f) => [f.file, f] as const))('%s is named after its slug', (file, f) => {
    expect((f.data as { slug?: string }).slug).toBe(basename(file, '.mdx'));
  });

  it.each(files.map((f) => [f.file, f] as const))('%s has a Malayalam body', (_file, f) => {
    expect(langBlockCounts(f.body).ml).toBeGreaterThan(0);
  });

  // Prettier (MDX 1 only) rewrites {/* comments */} as {/_ ... _/}, which MDX then
  // renders as visible text. MDX is in .prettierignore; this catches a regression.
  it.each(files.map((f) => [f.file, f] as const))('%s has intact MDX comments', (_file, f) => {
    expect(f.body).not.toMatch(/\{\/_|_\/\}/);
  });
});

describe('references between collections', () => {
  const places = new Map<string, Place>(
    placeFiles.map((f) => {
      const place = placeSchema.parse(f.data);
      return [place.slug, place];
    }),
  );
  const trips: Trip[] = tripFiles.map((f) => tripSchema.parse(f.data));

  it.each(trips.map((t) => [t.slug, t] as const))('%s points at a known place', (_slug, trip) => {
    expect([...places.keys()]).toContain(trip.place);
  });

  it.each(trips.map((t) => [t.slug, t] as const))(
    '%s is in the same series as its place',
    (_slug, trip) => {
      expect(places.get(trip.place)?.series).toBe(trip.series);
    },
  );
});
