import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Sans_Malayalam } from "next/font/google";
import localFont from "next/font/local";
import { SITE, siteUrl } from "@/lib/site";
import "./globals.css";

// Latin carries the width axis so English headlines go condensed like the reels' posters.
// Malayalam stays weight-only: the width axis would cost ~60 KB more on slow hill networks.
const noto = Noto_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-noto",
  display: "swap",
});
const notoMl = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-ml",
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
  return (
    <html lang="en" className={`${rupee.variable} ${noto.variable} ${notoMl.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll starting states only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
