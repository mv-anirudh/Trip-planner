/**
 * Content collections (SPEC §3). Schemas live in @travel/shared so the API,
 * `content:check` and `content:export` validate exactly the same shape.
 * The front-matter `slug` becomes the entry id.
 */
import { placeSchema, tripSchema } from '@travel/shared/content';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const trips = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/trips' }),
  schema: tripSchema,
});

const places = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/places' }),
  schema: placeSchema,
});

export const collections = { trips, places };
