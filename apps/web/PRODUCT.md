# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Malayalis aged roughly 18–35, almost always on a phone over Indian mobile data. They arrive from an Instagram Reel or YouTube Short with one trip already in mind and want to know straight away: how many days, how much in ₹, which months, and how to get there from Kerala. A second group is friend groups deciding a trip together over WhatsApp, passing a trip link around.

## Product Purpose
A Malayalam-first itinerary site that pairs with the owner's YouTube/Instagram travel channel. Every video links to one full trip page: a day-by-day plan, the exact ₹ budget per person, how to reach it from Kerala, and the best months. The site grows one trip at a time, as each video is published.

Success in the first three months after launch: 30% of viewers who tap the video link reach a trip page, at least 2 minutes average time on trip pages, the first affiliate payout, and a site good enough to show as a portfolio-quality engineering case study.

## Positioning
These are trips the owner actually did and filmed, with exact ₹ budgets, starting from Kerala's own cities (Kochi, Kozhikode, Thiruvananthapuram, Kannur), written in Malayalam first, plus a monthly "where to go now" calendar. Big planners (Wanderlog, Mindtrip, Layla) can't truthfully copy "we did this exact trip, here is the video and what it cost". The site doesn't try to be a giant places database.

## Operating Context
- Entry is almost always a link in a video description, bio or WhatsApp chat, opened in an in-app browser on a mid-range Android phone.
- Content series at launch: Northeast India, budget international trips from India, Uttarakhand treks and vibe places, Matheran and other weekend spots.
- The owner adds content as MDX files in the repo; each push rebuilds the static site.
- Pages: Home, Trip, Month, Series, Place, Search, About, Privacy, Affiliate disclosure, 404 (all v1).

## Capabilities and Constraints
- Malayalam is the default language at `/`; English lives under `/en/`. Every user-facing string exists in both.
- Facts (prices, visas, permits, timings) are never invented. Each comes from content with a source link and a "last checked" date. A missing fact shows as a visible TBD.
- Performance budget: under 100 KB of JS on trip pages and LCP under 2.5 s on 4G. Video embeds and maps load only when needed.
- Light and dark mode. WCAG AA contrast, 44px tap targets, keyboard navigable.
- No third-party trackers beyond Cloudflare Web Analytics.
- Brand name is undecided (`BRAND_NAME` placeholder in `packages/config/src/brand.ts`); it must never be hard-coded.
- The AI trip agent ("Ask Kuttan") is out of scope until after launch.

## Brand Commitments
- **Kuttan** is the guide character's name and voice. There is **no artwork yet**: use the name and voice only, in the hero, empty states, loading and 404 (not on every card), and leave clean slots for illustrations to be added later. Never invent mascot art.
- **Voice:** casual spoken Malayalam, like a friend explaining the trip, matching the videos. English travel words (train, homestay, permit) stay as people actually say them.
- Trust markers: "we did this trip" badge, "last checked" dates, exact ₹ amounts.

## Evidence on Hand
- Per trip, the owner will supply **only the video link** (YouTube and/or Instagram) and the written itinerary. There are **no trip photos, no receipt screenshots and no other imagery**.
- The video's own YouTube thumbnail is the only trip image. Download it at build time and self-host it, so readers make no request to YouTube until they tap play.
- No testimonials, follower counts, press or partner logos exist. Don't fabricate any.
- The planning doc (month-by-month table and place list) is not in the repo yet; seed trips are drafts with every fact TBD.

## Product Principles
1. **Answer above the fold.** Days, ₹ total, best months and start city are visible before anything else loads.
2. **Real over impressive.** Only real trips, real numbers and real sources. A visible TBD beats a plausible guess.
3. **Malayalam first, never English-only.** Malayalam is the primary reading experience, not a translation layer.
4. **Built for a phone on 4G.** 390px first; every byte and request has to earn its place.
5. **The video and the page work as a pair.** The page picks up where the video ends and leads back to it.

## Accessibility & Inclusion
WCAG AA: contrast, 44px tap targets, captions/labels on media, keyboard navigation. Malayalam needs extra line height and correct `lang` attributes throughout, because screen readers and font fallback depend on them.
