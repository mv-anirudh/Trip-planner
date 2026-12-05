/** Channel details used across the site. Fill youtube in when the channel link is ready. */
export const SITE = {
  name: "Kuttante Koode",
  nameMl: "കുട്ടന്റെ കൂടെ",
  handle: "@kuttante_koode",
  instagram: "https://www.instagram.com/kuttante_koode/",
  youtube: null as string | null,
  /** Tip jar, shown in the footer and on About. */
  coffee: "https://buymeacoffee.com/mvanirudh" as string | null,
  /**
   * Umami Cloud website ID (Settings → Websites → Edit). Visitor stats load only on the live
   * production site. The UMAMI_WEBSITE_ID environment variable on Vercel overrides this.
   */
  umamiWebsiteId: "fc4f15c3-061c-40e3-82b8-20dcb9d6bdc1" as string | null,
};

/** The Umami website ID, but only for the production deployment, so previews and local runs aren't counted. */
export function umamiId(): string | null {
  if (process.env.VERCEL_ENV !== "production") return null;
  return process.env.UMAMI_WEBSITE_ID || SITE.umamiWebsiteId;
}

/** Absolute site URL for metadata and link previews. */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}
