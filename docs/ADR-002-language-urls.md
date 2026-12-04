# ADR-002: Language URLs: Malayalam at `/`, English under `/en/`

Status: Accepted (2026-12-04)

## Context
SPEC §2 wants an ML/EN toggle remembered in a cookie; SPEC §7 wants `hreflang` and per-language
titles and descriptions. Search engines index URLs, not cookies, so a cookie-only toggle on one
URL would leave the English pages unindexable and `hreflang` meaningless.

## Decision
- Malayalam (default) lives at the unprefixed URL: `/trips/hornbill-festival-kohima`.
- English lives under `/en/`: `/en/trips/hornbill-festival-kohima`.
- Both are prebuilt static pages with `<link rel="alternate" hreflang>` pairs and
  `x-default` pointing to the Malayalam URL.
- The header toggle is a plain link to the other language's URL, and it also sets the `lang`
  cookie.
- A small inline script on Malayalam pages sends a reader whose cookie says `en` to the `/en/`
  equivalent. It never redirects crawlers (they carry no cookie) and is skipped when the URL
  carries `?lang=ml`, so links shared in Malayalam stay in Malayalam.

## Consequences
- Two static pages per piece of content; build time and asset count double (well within the
  Workers static-asset limits).
- The cookie redirect costs one extra navigation for returning English readers. It can move
  into the Worker later if that matters.
