import type { Locale } from '@travel/config/constants';
import LangEn from './LangEn.astro';
import LangMl from './LangMl.astro';

/** The `<Lang>` implementation to pass to an MDX body rendered in each language. */
export const langComponents: Record<Locale, typeof LangMl> = { ml: LangMl, en: LangEn };
