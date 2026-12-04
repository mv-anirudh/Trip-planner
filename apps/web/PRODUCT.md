# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Malayalis aged roughly 18–35, almost always on a phone over Indian mobile data. They arrive from one of the owner's Instagram Reels (or a YouTube Short) with one trip already in mind and want to know straight away: how many days, how much in ₹, which months, and how to get there from Kerala. A second group is friend groups deciding a trip together over WhatsApp, passing a trip link around.

## Product Purpose
A Malayalam-first itinerary site for the owner's Instagram Reels. The owner researches trip itineraries and shares them as Reels, which are getting reach; the owner has not taken these trips. Each Reel links to one full trip page: a day-by-day plan, an estimated ₹ budget per person, how to reach it from Kerala, and the best months. The site grows one itinerary at a time, as each Reel is published.

The UI has to be stunning: its first job is to make Reel viewers want to open the site and keep exploring it. Later the site becomes a planning tool (an AI agent and other features that help people plan their own trip), but not in v1.

Success in the first three months after launch: 30% of viewers who tap the Reel link reach a trip page, at least 2 minutes average time on trip pages, and a site good enough to show as a portfolio-quality engineering case study. (Affiliate income is deferred.)

## Positioning
A ready-made, day-by-day itinerary for a trip the reader already saw and liked in a Reel, starting from Kerala's own cities (Kochi, Kozhikode, Thiruvananthapuram, Kannur), written in casual Malayalam first, with estimated ₹ budgets and sourced facts, plus a monthly "where to go now" calendar. Big planners (Wanderlog, Mindtrip, Layla) are generic and English-first; they don't start from Kochi or speak like a Malayali friend. The site doesn't try to be a giant places database, and it never claims the owner took a trip they didn't.

## Operating Context
- Entry is almost always the link from a Reel (bio link or caption), or a WhatsApp chat,, opened in an in-app browser on a mid-range Android phone.
- Content series at launch: Northeast India, budget international trips from India, Uttarakhand treks and vibe places, Matheran and other weekend spots.
- The owner adds content as MDX files in the repo; each push rebuilds the static site.
- Pages: Home, Trip, Month, Series, Place, Search, About, Privacy, 404 (all v1).
- No affiliate links, book buttons or affiliate disclosure in v1 (owner decision); they may return later.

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
- Trust markers: sources and "last checked" dates on facts, budgets clearly labelled as estimates. Never say "we did this trip", "tested" or "real trip" unless a trip is marked `we_did_this: true`.

## Evidence on Hand
- Per trip, the owner supplies the **Reel link** (Instagram, sometimes YouTube) and the written itinerary. Real trip photos and videos are **limited for now**; there are no receipts.
- Assume a trip may have **no image at all**. Instagram post images can't be reliably downloaded at build time. When a YouTube video exists, its thumbnail can be downloaded at build time and self-hosted. The design must be stunning through typography, colour, maps, illustration slots and data (days, ₹, months) rather than photography.
- Using third-party photos (e.g. openly licensed ones with attribution) is an open decision for the owner, not a default.
- No testimonials, follower counts, press or partner logos exist. Don't fabricate any.
- The planning doc (month-by-month table and place list) is not in the repo yet; seed trips are drafts with every fact TBD.

## Product Principles
1. **Answer above the fold.** Days, ₹ total, best months and start city are visible before anything else loads.
2. **Honest over impressive.** Researched itineraries are presented as researched; numbers are estimates with sources. A visible TBD beats a plausible guess.
3. **Malayalam first, never English-only.** Malayalam is the primary reading experience, not a translation layer.
4. **Built for a phone on 4G.** 390px first; every byte and request has to earn its place.
5. **The Reel and the page work as a pair.** The page picks up where the Reel ends and leads back to it.
6. **Stunning is the entry ticket.** The visual quality is what earns the click from a Reel; it has to hold up on a mid-range phone without photos.

## Accessibility & Inclusion
WCAG AA: contrast, 44px tap targets, captions/labels on media, keyboard navigation. Malayalam needs extra line height and correct `lang` attributes throughout, because screen readers and font fallback depend on them.
