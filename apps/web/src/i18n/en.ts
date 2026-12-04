import type { Messages } from './types';

/** English UI strings. Keys must match `ml.ts` exactly. */
export const en = {
  'site.skipToContent': 'Skip to main content',
  'site.homeLink': '{brand}: home page',
  'lang.switchToOther': 'Read this page in Malayalam',
  'home.title': '{brand}: {tagline}',
} as const satisfies Messages;
