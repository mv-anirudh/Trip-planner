import { describe, expect, it } from 'vitest';
import { placeSchema, tbdFields, tripSchema } from '../src/content';

/** A draft trip where every fact is TBD: the smallest valid front-matter. */
const draft = {
  slug: 'sample-trip',
  title_ml: 'സാമ്പിൾ',
  title_en: 'Sample',
  series: 'northeast',
  place: 'sample-place',
  days: null,
  budget_inr: null,
  budget_split: { travel: null, stay: null, food: null, entry: null, other: null },
  start_city: null,
  best_months: [],
  last_checked: null,
  itinerary: [],
  reach_from_kerala: [],
};

/** A fully known trip. Numbers are test fixtures, not travel facts. */
const complete = {
  ...draft,
  days: 2,
  start_city: 'kochi',
  budget_inr: 100,
  budget_split: { travel: 40, stay: 30, food: 20, entry: 5, other: 5 },
  best_months: ['dec'],
  last_checked: new Date('2026-12-01'),
  itinerary: [
    {
      day: 1,
      title_ml: 'ഒന്ന്',
      title_en: 'One',
      stops: [{ name: 'A', lat: 1, lng: 2 }],
    },
    {
      day: 2,
      title_ml: 'രണ്ട്',
      title_en: 'Two',
      stops: [{ name: 'B', lat: 3, lng: 4 }],
    },
  ],
  reach_from_kerala: [
    { mode: 'train', route_en: 'Kochi → X', approx_hours: 10, approx_cost_inr: 50 },
  ],
};

const issues = (input: unknown) =>
  tripSchema.safeParse(input).error?.issues.map((i) => `${i.path.join('.')}: ${i.message}`) ?? [];

describe('tripSchema', () => {
  it('accepts a draft where every fact is TBD', () => {
    const trip = tripSchema.parse(draft);
    expect(trip.status).toBe('draft');
    expect(trip.we_did_this).toBe(false);
    expect(trip.video).toEqual({ youtube_id: null, instagram_url: null });
  });

  it('lists every TBD fact of a draft', () => {
    expect(tbdFields(tripSchema.parse(draft))).toEqual([
      'days',
      'budget_inr',
      'budget_split.travel',
      'budget_split.stay',
      'budget_split.food',
      'budget_split.entry',
      'budget_split.other',
      'start_city',
      'best_months',
      'last_checked',
      'itinerary',
      'reach_from_kerala',
    ]);
  });

  it('keeps last_checked as a YYYY-MM-DD string', () => {
    expect(tripSchema.parse(complete).last_checked).toBe('2026-12-01');
    expect(tripSchema.parse({ ...complete, last_checked: '2026-11-30' }).last_checked).toBe(
      '2026-11-30',
    );
  });

  it('treats the SPEC example empty video strings as missing', () => {
    const trip = tripSchema.parse({ ...draft, video: { youtube_id: '', instagram_url: '' } });
    expect(trip.video).toEqual({ youtube_id: null, instagram_url: null });
  });

  it('publishes a trip with no TBD left', () => {
    const trip = tripSchema.parse({ ...complete, status: 'published' });
    expect(tbdFields(trip)).toEqual([]);
  });

  it('refuses to publish a trip with TBD facts', () => {
    const errors = issues({ ...complete, status: 'published', budget_inr: null });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/^status: .*budget_inr/);
  });

  it('checks the budget split adds up to the total', () => {
    expect(issues({ ...complete, budget_inr: 101 })).toEqual([
      'budget_split: budget split adds up to ₹100, not budget_inr ₹101',
    ]);
  });

  it('skips the sum check while any part is TBD', () => {
    expect(issues({ ...complete, budget_split: { ...complete.budget_split, food: null } })).toEqual(
      [],
    );
  });

  it('wants itinerary days numbered 1..n', () => {
    const [first, second] = complete.itinerary;
    expect(issues({ ...complete, itinerary: [first, { ...second, day: 3 }] })).toEqual([
      'itinerary.1.day: expected day 2, got 3',
    ]);
  });

  it('wants one itinerary entry per day', () => {
    expect(issues({ ...complete, days: 3 })).toEqual([
      'itinerary: trip has 3 days but the itinerary lists 2',
    ]);
  });

  it.each([
    ['slug', 'Hornbill Festival'],
    ['series', 'europe'],
    ['start_city', 'chennai'],
    ['best_months', ['december']],
    ['budget_inr', 24870.5],
    ['budget_inr', -1],
    ['cover', 'https://example.com/x.avif'],
  ])('rejects a bad %s', (field, value) => {
    expect(issues({ ...draft, [field]: value }).length).toBeGreaterThan(0);
  });

  it('rejects a malformed YouTube id', () => {
    expect(issues({ ...draft, video: { youtube_id: 'not-an-id' } }).length).toBeGreaterThan(0);
  });
});

describe('placeSchema', () => {
  const place = {
    slug: 'sample-place',
    name_ml: 'സ്ഥലം',
    name_en: 'Place',
    state_or_country: 'Nagaland',
    state_or_country_ml: 'നാഗാലാൻഡ്',
    series: 'northeast',
    lat: null,
    lng: null,
    best_months: [],
  };

  it('accepts a place with TBD coordinates and months', () => {
    expect(placeSchema.parse(place).tags).toEqual([]);
  });

  it('rejects out-of-range coordinates', () => {
    expect(placeSchema.safeParse({ ...place, lat: 91 }).success).toBe(false);
    expect(placeSchema.safeParse({ ...place, lng: -181 }).success).toBe(false);
  });
});
