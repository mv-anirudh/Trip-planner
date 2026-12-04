// @ts-check
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Static output: pages are prebuilt and served as Workers static assets (ADR-003).
// React islands are added in later Phase 1 steps.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx()],

  // ADR-002: Malayalam at `/`, English under `/en/`. Keep in step with
  // LOCALES / DEFAULT_LOCALE in @travel/config/constants (a unit test checks this).
  i18n: {
    locales: ['ml', 'en'],
    defaultLocale: 'ml',
    routing: { prefixDefaultLocale: false },
  },

  // Fonts are downloaded at build time and self-hosted: no third-party request
  // at runtime (CLAUDE.md rule 10). Two weights, script subsets only.
  // PROVISIONAL pairing until the Phase 1 step 4 visual direction: Noto Sans
  // and Noto Sans Malayalam are drawn as one family, so x-height and weight
  // agree when Malayalam and Latin (₹ amounts, place names) share a line.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Noto Sans Malayalam',
      cssVariable: '--font-malayalam',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['malayalam'],
      display: 'swap',
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Noto Sans',
      cssVariable: '--font-latin',
      weights: [400, 700],
      styles: ['normal'],
      // No latin-ext: it costs ~57 KB a weight just for ₹ (U+20B9). The ₹ sign
      // comes from the Malayalam subset (24 KB), which English pages load anyway
      // because the language toggle is written in Malayalam.
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['sans-serif'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
