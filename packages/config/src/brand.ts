/**
 * Single source of truth for the brand. The name is a placeholder until the
 * owner picks one: renaming the site is a change to `name` only.
 *
 * Colours must stay in step with the custom properties in
 * `tailwind/theme.css` (a unit test checks this). They are used outside CSS,
 * e.g. for <meta name="theme-color"> and generated Open Graph images.
 */
export const brand = {
  name: 'BRAND_NAME',
  /** The guide character who appears in the hero, empty states, loading and 404. */
  guide: { ml: 'കുട്ടൻ', en: 'Kuttan' },
  // TODO(owner): Malayalam tagline needs a native-speaker review before launch.
  tagline: {
    ml: 'കേരളത്തിൽ നിന്ന് തുടങ്ങുന്ന, ഞങ്ങൾ പോയി നോക്കിയ യാത്രാ പ്ലാനുകൾ',
    en: 'Tested trip plans that start from Kerala',
  },
  /**
   * PROVISIONAL palette: structural placeholder so light/dark tokens work from
   * day one. The real visual direction is decided in Phase 1 step 4.
   */
  colors: {
    light: { surface: '#fbf8f3', ink: '#24201b', accent: '#1f6b4f' },
    dark: { surface: '#1b1815', ink: '#efebe4', accent: '#7fcfa8' },
  },
} as const;

export type Brand = typeof brand;
