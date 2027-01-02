# Kuttante Koode · trip plans

Mobile-first itinerary pages for the [@kuttante_koode](https://www.instagram.com/kuttante_koode/) reels. Each reel gets one page, such as `/kolukkumalai-vattavada`. The page has an animated route map, a day-by-day plan, a budget planner for friends and a share button for WhatsApp.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is generated at build time, and there is no database or login.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build; fails if a trip file is invalid
npm start          # serve the production build
npm test           # budget maths and trip-file checks
npm run lint
```

Node 20.9 or newer.

## Add a new trip

1. Copy a file in `content/trips/` and rename it to the new slug, for example `content/trips/jibhi-winter.json`. The file name must match `slug`.
2. Fill in the fields (see below). Set `"status": "draft"` while you work. Drafts show in `npm run dev` but are left out of the live site.
3. Run `npm run build`. If a field is missing or wrong, the build stops and names the file and the field.
4. Set `"status": "published"`, commit and push. Vercel deploys it.

### Fields

| Field | What it is |
| --- | --- |
| `slug` | The URL: `kuttantekoode.in/<slug>`. Lowercase words joined by hyphens. |
| `shortSlugs` | Extra short links that redirect to the page, such as `["kolu"]`. UTM tags carry over (`/kolu?utm_source=ig`). |
| `order` | Newest is highest. The home page hero tours the newest eight, starting with the highest, and lists the newest six; `/trips` lists them all with search and filters. |
| `abroad` | `true` for a trip outside India, so it shows under the "Abroad" filter. |
| `title`, `titleMl` | Full trip name in English and Malayalam. Used for the browser tab and link previews. |
| `places` | The big hero lines. The first place is shown largest. Each has `name` and `nameMl`. |
| `titleSuffix` | Optional smaller line under the places, such as `in winter`. |
| `hook` | One line under the title: the reason to open the plan. |
| `tagline` | Short line for cards and link previews, such as `3 days · from Kochi`. |
| `shareText` | The WhatsApp message. The page link is added after it. |
| `scene` | Hero illustration: `tea` (hills, sunrise, tea rows), `snow` (snow ranges, falling snow) `pine` (deodar forest, a wooden homestay, the river, light snow) `valley` (Parvati valley at dusk: river, hot-spring steam, Tosh on the slope) `himal` (Nepal at dawn: the Machhapuchhre fishtail, Phewa Lake, a stupa with prayer flags) or `dal` (Kashmir on a winter evening: the Gulmarg gondola gliding up a snow slope, lit houseboats on Dal Lake, a shikara being paddled across) or `nilgiri` (Ooty on a misty morning: cars climbing the Coonoor ghat hairpins, Emerald Lake with pedal swans, tea terraces) or `andaman` (Thailand at sunset: Wat Arun lighting up across the river, Krabi's limestone karsts, a longtail boat motoring in, the flight from Kochi overhead) or `summit` (Kedarkantha before dawn: headlamps climbing the zigzag to the summit flag, lit tents at camp) or `desert` (Rajasthan at sunset: Jaisalmer Fort lighting up against the sun, a camel caravan crossing the dunes, a camp with a flickering fire) or `bhutan` (Paro at dawn: the sun behind Tiger's Nest on its cliff, pilgrims climbing the trail, prayer flags fluttering, mist between the pines) or `meghalaya` (Sohra in the rain: a waterfall down the gorge wall, trekkers crossing the double-decker root bridge in both directions, a boat on the Umngot's clear water, ferns swaying). or `pahalgam` (Pahalgam in deep winter: snow falling in three depths over Betaab's peaks and pines, a union taxi on the road and the Lidder running between white banks) or `lakshadweep` (Lakshadweep at sunrise: the sun behind the Kochi passenger ship on the open sea, palms swaying on a sand islet, a turquoise lagoon with coral showing and a tour boat rocking in front) or `radhanagar` (the Andamans on a clear day: the ship from Chennai in a turquoise bay, a rainforest headland, the flight home overhead, a white beach with tall trees) or `valparai` (Athirappilly Falls on a misty morning: bikes climbing the hairpins through the tea, the falls in three curtains, two friends riding past) or `coorg` (sunrise at Mandalpatti: hills rising out of a sea of clouds, jeep lights climbing to the viewpoint, a jeep full of friends and ripe coffee beside the road) or `tawang` (Tawang on a winter evening: the monastery lit on its snow ridge, prayer flags fluttering, a cab on snow chains and falling snow) or `dhanushkodi` (Dhanushkodi on a hazy afternoon: the train crossing the Pamban bridge on the horizon, the ruined church, and the road between two seas that stops at a pillar) or `gokarna` (Gokarna just after sunrise: two walkers on the cliff above Paradise Beach, five coves and red headlands running to the temple, a boat and a leaping dolphin) or `gavi` (Gavi at first light: the KSRTC bus crossing the Kakki dam between two forests, a hornbill over the reservoir, elephants at the stream). Every scene but `tea` uses light text. |
| `heroGradient` | Two colours for the sky, top to bottom, such as `["#f29a5a", "#f9e6c0"]`. |
| `accent` | The trip's accent colour. |
| `chips` | Up to 5 hero badges. `icon` is `season`, `days`, `budget`, `difficulty`, `cold`, `altitude`, `transport` or `flight`. The `budget` chip is shown dark. |
| `atAGlance` | Key facts. `icon` is `route`, `season`, `trick`, `transport`, `border`, `altitude`, `cold` or `flight`. Set `"highlight": true` on "the trick" to show it in yellow. |
| `route.stops` | Stops in order, with `name`, `nameMl`, `lat`, `lon`. |
| `route.lineGeoJSON` | A GeoJSON FeatureCollection of LineStrings. Each has `properties.mode` (`car`, `jeep`, `walk`, `train`, `toytrain`, `bus`, `boat`, `flight`) and `properties.approx`. Use mode `closed` with a `note` (such as `"Closed in winter (Kunzum Pass)"`) for a road that is shut: it is drawn grey and dashed. |
| `route.approx` | `true` shows the "approx. route" note. |
| `route.closeUp` | Optional second map for last stops too close to tell apart on the main one: `fromStop` (a stop number), `title` and `text`. |
| `flights` | Optional "Flight routes" section with its own map: `to`, `hubs` (airports with a non-stop flight), `origins` (Kerala airports, each with the hub it connects `via`, a `fare` with its date and a line of `text`), `bounds` for the map, `notes` and `checked`. |
| `infoChecked` | When timings and closures were last checked, such as `Dec 2026`. |
| `days` | `day` (number, a range like `"12–13"`, or a word like `"Buffer"`), `title`, `steps` (`time` is optional), `tips`, `warnings` and `night` (a place, or `null`). |
| `moreDays` | Optional places to add with extra days: `name`, `from` (distance or how to get there) and `text`. |
| `budget` | See below. |
| `beforeYouGo` | Lists for `book`, `money`, `packing` (becomes the tickable checklist) and `safety`. |
| `reels` | `{ "platform": "instagram" \| "youtube", "url", "title" }`. While this is empty, "Watch the reel" opens the Instagram profile. |
| `pdf` | Optional link to the trip's PDF: a Google Drive share link, or a file put in `public/pdf/` and written as `/pdf/<name>.pdf`. The end card shows "Download the PDF"; without it, the button prints the page to PDF (which in-app browsers such as Instagram's cannot do, so give every trip a PDF). |
| `sources` | Links used to check the facts. Shown in small print at the bottom. |

### Adding a scene

1. Add the name to `scene` in `lib/schema.ts`.
2. Draw the hero in `components/scenery/scenes/<name>.tsx`, with any computed shapes in `components/scenery/shapes/<name>.ts`.
3. List it in both `components/scenery/HeroScene.tsx` (drawn on the server) and `components/scenery/LazyScene.tsx` (the home tour, which downloads one scene at a time).
4. Draw the card picture in `components/home/PosterArt.tsx`. It is served as `/posters/<name>.svg`, so styles from `globals.css` do not reach it.

TypeScript reports a scene that is missing from any of these lists.

### Budget

```json
"budget": {
  "status": "ready",
  "groupDefault": 4,
  "basisNote": "One car from Kochi, budget homestays",
  "items": [
    { "label": "Fuel", "basis": "perVehicle", "capacity": 5, "min": 3200, "max": 3200 },
    { "label": "Jeep", "basis": "perVehicle", "capacity": 6, "min": 3100, "max": 3500 },
    { "label": "Stay", "basis": "perPerson", "min": 750, "max": 1100 }
  ],
  "midRange": { "min": 9000, "max": 11000, "note": "For a group of 4." },
  "notes": ["Christmas and New Year rates can be higher."],
  "lastChecked": "Dec 2026"
}
```

- `perPerson`: each person pays this.
- `perGroup`: one cost shared by everyone, such as fuel for one car.
- `perVehicle`: cost per vehicle that seats `capacity` people. With 7 people and a 6-seat jeep, it counts 2 jeeps. Add `"unit": "room"` for a room shared by `capacity` people: one person pays the whole room, four people take two rooms.

The page is a planner: people set how many are going (any number from 1 up) and switch off lines they don't need. The choices go into the link (`?people=6&skip=fuel`), so "Send to the group" opens the same plan for everyone. Totals round to the nearest ₹100. Keep the budget chip in the hero in step with that total; `npm test` checks it. Set `"status": "todo"` to show "Budget coming soon" instead. Set `"partial": true` when the lines cover only part of the trip: the home page then shows no total and leaves the trip out of "Starts under ₹10k". Add `"estimate": true` to a line when no proper source was found (only blogs, operators or a guess): it is tagged "Rough estimate", and the planner warns that the total is approximate.

### Route lines from a reel's map

The reels' map builder already makes the route. To turn its JSON into `route.lineGeoJSON`:

```bash
node scripts/reels-map-to-geojson.mjs path/to/kolumap.json drive1:car jeep:jeep:approx walk:walk:approx drive2:car:approx
```

Each argument is `<leg in the JSON>:<mode>[:approx]`. The script simplifies the lines (to about 65 m) and prints the FeatureCollection to paste in.

## Add an event guide or a place

Event guides (New Year's Eve, a festival week) are not trips: they live in `content/events/<slug>.json`, and show at `/events/<slug>`. Nothing on the site lists them any more: the leave calendar at `/holidays` took their place, and `/events` redirects there. `shortSlugs` become short links (`/newyear`).

- **Add a place** to a guide: add an entry to `places` with `lat`/`lon` (the pin), `pin` (its map label), the card text and a `link`. Where a site blocks visitors who arrive from a link (BookMyShow does), leave `link` out and say where to book in `bookHint` instead. Tags must be ids from the guide's `filters`. If a label would collide with its neighbour, set `"labelSide": "left"`. If the place is outside the map, widen `bounds`.
- **Add a guide**: copy an existing file, give it a new `slug` (matching the file name), `countdownTo`, `endsAt`, `bounds` and `home` (the state to light up, named as in `data/india-states.geojson`).

`npm test` checks every guide file and that every pin sits on its map.

## Leave calendar

`/holidays` (short links `/leave`, `/calendar`) is built from `content/holidays/2027.json`: the public holidays, and the long weekends with the leave to take and trips that fit. `npm test` checks that every break is made only of weekends, holidays and the listed leave, and that the suggested trips fit in it. The PDF is `public/pdf/leave-calendar-2027.pdf`.

## Add a trek

Trek guides live in `content/treks/<slug>.json`, are checked against `lib/trekSchema.ts`, show at `/treks/<slug>` and are listed at `/treks`. The highest `order` is the featured trek there and on the home page. Set `tripSlug` instead of `guide` if the trek already has a full trip page. Inside `guide`, `dayBefore`, `stays` and `training` are optional; leave them out to hide those sections.

## Information pages

`/faq`, `/contact`, `/privacy` and `/terms` use `components/info/InfoPage.tsx`. Update `/privacy` whenever the site starts collecting anything or changes a third-party service (for example when the host moves to Cloudflare or an interest form is added). Listing and information pages share `components/brand/SiteHeader.tsx`.

## Deploy on Vercel

1. Import the GitHub repo at vercel.com/new. The defaults work (framework: Next.js).
2. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://kuttantekoode.in`) once a domain is connected. Without it, link previews and the sitemap use the Vercel production address.
3. Push to `main` to deploy.

After deploying, paste a trip link into WhatsApp to check the preview image. Then run [PageSpeed Insights](https://pagespeed.web.dev/) on it.

## How it's put together

- `content/trips/*.json` holds one file per trip, checked against `lib/schema.ts` at build time.
- `app/[slug]/page.tsx` is the trip page. `opengraph-image.tsx` makes its link preview. Previews use the English title, because the image renderer can't shape Malayalam.
- The route map's preview is an SVG drawn at build time (`lib/geo.ts`), using real state boundaries in `data/india-states.geojson`, and country outlines in `data/countries.geojson` for trips abroad (made with `scripts/neighbour-countries.mjs`). The live MapLibre map and its tiles (OpenFreeMap) load only after someone taps "Open live map".
- Sharing uses the phone's share sheet where the browser has one. Otherwise it is a WhatsApp link, so it works in Instagram's in-app browser. Packing ticks are saved in localStorage when the browser allows it.
- The theme is light only. The page tells in-app browsers not to auto-darken it.
- Visitor stats come from Umami Cloud (no cookies). The script loads only on the production deployment (`SITE.umamiWebsiteId` in `lib/site.ts`, or `UMAMI_WEBSITE_ID` on Vercel). Clicks are tagged with `ev()` from `lib/track.ts`; the dashboard lists them under Events.
- Noto Sans Malayalam is self-hosted in `public/fonts` as three fixed weights (400, 700, 800), about 24 KB each, made with `scripts/malayalam-font-cuts.py`. Only the 800 cut used by the hero titles is preloaded.
- Fonts are Noto Sans (with a width axis for the condensed headings) and Noto Sans Malayalam, self-hosted through `next/font`. `app/fonts/rupee.woff2` is a 1.6 KB cut of Noto Sans that holds only ₹. Without it, every page with a price downloads a 284 KB font file for that one character.
- "Save as PDF" prints the page with print styles. There is no separate PDF file.

## Credits

- State boundaries: [DataMeet](https://github.com/datameet/maps), CC BY 2.5 IN.
- Country outlines: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- Live map: © OpenStreetMap contributors, tiles by OpenFreeMap.
- Fonts: Noto Sans and Noto Sans Malayalam, SIL Open Font License.
- Illustrations: drawn in code from the Kuttante Koode reels' flat kit.

Every page ends with a disclaimer: the plans are sample itineraries for reference, and prices are approximate.
