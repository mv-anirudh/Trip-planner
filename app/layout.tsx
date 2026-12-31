import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { preload } from "react-dom";
import { SITE, siteUrl, umamiId } from "@/lib/site";
import { KEEP_UTM_SCRIPT } from "@/lib/track";
import { NewYear } from "@/components/newyear/NewYear";
import "./globals.css";

// Latin carries the width axis so English headlines go condensed like the reels' posters.
// Malayalam is self-hosted as fixed weights (see globals.css and scripts/malayalam-font-cuts.py).
const noto = Noto_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-noto",
  display: "swap",
});

// Noto Sans keeps â‚¹ in its 284 KB latin-ext file. This 1.6 KB cut holds only â‚¹ (same weight and
// width axes), sits first in the font stack and claims nothing else, so that file never downloads.
const rupee = localFont({
  src: "./fonts/rupee.woff2",
  variable: "--font-rupee",
  weight: "100 900",
  display: "swap",
  fallback: [],
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+20B9" },
    { prop: "font-stretch", value: "62.5% 100%" },
  ],
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `${SITE.name} Â· Trip plans from the reels`,
    template: `%s Â· ${SITE.name}`,
  },
  description: "Day-by-day trip plans from the Kuttante Koode reels: route map, budget and what to book. Send it to your friends.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f7eed6",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The hero titles are Malayalam at 800, and they are the largest thing on most pages.
  // Fetch that one cut early; 400 and 700 load only when text in them is on screen.
  preload("/fonts/ml-800.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  const umami = umamiId();
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${rupee.variable} ${noto.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll starting states only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {umami && <script dangerouslySetInnerHTML={{ __html: KEEP_UTM_SCRIPT }} />}
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-sun">
          Skip to content
        </a>
        {children}
        <NewYear />
        {/* Visitor stats (Umami Cloud, no cookies). The budget planner keeps its choices in the
            ?query, so ignore the query and hash or every tap would count as a new page view. kkKeepUtm
            puts back the utm_ tags of the link they came from. */}
        {umami && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={umami}
            data-domains={siteUrl().hostname}
            data-exclude-search="true"
            data-exclude-hash="true"
            data-before-send="kkKeepUtm"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
