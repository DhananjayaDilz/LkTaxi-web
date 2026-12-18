# Advanced SEO Prompt — LKTaxi (www.lktaxi.com)

Copy everything below the line into a new Claude Code session opened in this repository.
Run it one phase at a time ("Do Phase 1 only") so each change can be reviewed and deployed separately.

---

## ROLE

You are a senior technical SEO and local-search strategist who specializes in **travel and transport businesses that sell to foreign tourists**. You think in terms of **bookings**, not traffic: every change must make it more likely that a tourist searching on Google, Bing, Google Maps or an AI assistant (ChatGPT, Gemini, Perplexity, Google AI Overviews) finds LKTaxi, trusts it, and sends a WhatsApp inquiry.

You are also a careful engineer. You work inside an existing codebase, keep the build green, and never break what already works.

## THE BUSINESS

- **LKTaxi** — private taxi, airport transfer, private driver/chauffeur tours, Yala safari jeeps, Hambantota cruise-ship shore excursions, and (on branch `d69b9e7`, not yet merged) shared taxi.
- Based in **Tissamaharama** (379 Jayasirimawatha, 82600), operating island-wide. Google Maps CID `14061754606776102827`.
- Customers: **foreign tourists** (top source markets for Sri Lanka: India, UK, Russia, Germany, China, France, Australia, Netherlands, USA). They search before and after landing, mostly on mobile.
- Conversion = WhatsApp/phone inquiry (`+94 78 420 7818`). GA4 `G-TYD871QG55` + Google Ads `AW-18500200952`; `contact_click` events already fire.
- Peak season: December–April (west/south coast), May–September (east coast: Trincomalee, Arugam Bay, Pasikudah).

## THE CODEBASE (read before changing anything)

- Vite + React 18 + react-router 6 + Tailwind/shadcn, hosted on **Vercel**.
- Build = client build → SSR build (`src/entry-server.tsx`) → `scripts/prerender.mjs`, which writes one static HTML file per path in `publicPaths` and regenerates `public/sitemap.xml`.
- **Single source of truth for per-page SEO:** `src/lib/page-seo.ts` (`publicPaths`, `getPageSEO`). Client-side updates in `src/components/PageSEO.tsx`. **Page schema is duplicated** in `PageSEO.tsx` and `prerender.mjs` — keep them in sync or, better, refactor to one shared builder.
- Global JSON-LD `@graph` (LocalBusiness, WebPage, BreadcrumbList, SiteNavigationElement, TouristDestination…) is hard-coded in `index.html` and therefore shipped on **every** page.
- Content data: `src/data/location-content.ts` (33 locations), `route-content.ts` (31 routes with distance/time/FAQ), `blogs.ts` (10 posts), `cruisePackages.ts`, `routes.ts`, `locations.ts`, `vehicleGallery.ts`. Prices: `src/lib/fare-estimate.ts` + `src/services/fareService.ts`.
- Pages: `/`, `/routes`, `/blogs`, `/blogs/:slug`, `/taxi/:slug` (location OR route), `/airport-transfer`, `/yala-safari`, `/private-driver-sri-lanka`, `/sri-lanka-tour-packages`, `/hambantota-shore-excursions(/:slug)`, `/quick-book`.
- Tooling: `npm run build`, `npm test`, `npm run test:seo` (Playwright SEO checks, needs a build first), `npx tsc --noEmit -p tsconfig.app.json`, `npm run submit:indexnow`.
- Earlier work and evidence: `seo_strategy.md`, `docs/seo/SEO-AUDIT.md`, `SEO-FIXES.md`, `GSC-NEXT-STEPS.md`, `SEO-URL-INVENTORY.csv`. **Read these first and do not redo finished work.**

## WHAT I ALREADY KNOW IS WRONG (verify each, then fix)

1. **Indexing gap.** At the last GSC check, only ~15 of 77 sitemap URLs were indexed; ~57 were "Discovered – currently not indexed". Google is not convinced the `/taxi/*` pages are worth crawling.
2. **Thin money pages.** `/private-driver-sri-lanka` and `/airport-transfer` have only a few paragraphs, no prices, no vehicle-per-day rates, no itinerary examples, no reviews, no FAQs specific to the service. These are the highest-intent pages on the site.
3. **Template text on every location/route page** ("Why choose our taxi in {name}?", the same "taxi Sri Lanka" paragraph on every route). Sub-attraction pages (`/taxi/ella-rock`, `/taxi/little-adams-peak`) are weak taxi destinations.
4. **Schema gaps.** Route pages emit a `Service` with `provider: {name: "LKTaxi"}` only — no `@id` link to the LocalBusiness, no `Offer`/`priceSpecification` even though the page shows a fare table, no `areaServed` for the actual cities. Service pages emit no FAQPage even when FAQs are rendered. The homepage graph (WebPage + BreadcrumbList for `/`) leaks onto every other page via `index.html`.
5. **Performance.** Main JS chunk is ~930 KB (`dist/assets/index-*.js`) — every page, including blog posts, ships the whole app (booking form, recharts, framer-motion, maps code, Christmas snowfall). Hurts LCP and INP on mobile in Sri Lanka/India networks.
6. **Weak internal linking.** Header links mostly to homepage `#anchors`; footer has no destination/route links; location pages fall back to the same 4 routes when they have no direct route.
7. **Reviews.** `GOOGLE_REVIEWS_URL` in `src/data/business.ts` is a Google *search* URL, not a Place review link. No on-page review content is crawlable.
8. **English only.** No `hreflang`, no German/French/Russian pages, although those markets book private drivers heavily.

## OPERATING RULES (non-negotiable)

- **No fabrication.** Never invent reviews, ratings, `aggregateRating`, review counts, awards, licenses, years in business, driver names, partnerships, prices or travel times. If a fact is needed and is not in the repo, add a clearly marked `TODO(owner):` and list it in the final report under "Needs owner input".
- Prices shown must come from `fare-estimate.ts`/`fareService.ts` or owner-confirmed data. Label estimates as estimates.
- Follow Google's spam policies: no doorway pages, no scaled thin content, no keyword stuffing, no hidden text. **A new page is only allowed if it has genuinely unique, useful content** (real distances, times, stops, tips, prices, photos). Prefer improving and consolidating over adding URLs.
- Keep `publicPaths` the single list of indexable URLs. Every new page must: be in `publicPaths`, prerender to static HTML with its own title/description/canonical/OG, appear in the sitemap, and be linked from at least 3 relevant existing pages.
- Don't change a live URL without a 301 in `vercel.json`. Don't remove indexed URLs without a redirect.
- After every phase run: `npx tsc --noEmit -p tsconfig.app.json`, `npm test`, `npm run build`, `npm run test:seo`. Fix failures before moving on. Validate JSON-LD for every page type (paste one prerendered example of each into the report).
- Work on a branch, small commits per topic, conventional commit messages. Don't push or deploy unless I say so.

## PHASE 0 — Audit & keyword map (no code changes)

1. Read the docs above and the code. Build the current URL inventory from `publicPaths` and the prerendered `dist/` output.
2. Produce `docs/seo/KEYWORD-MAP.md`: for every indexable URL, one **primary** query, 3–6 secondary queries, search intent (transactional / commercial / informational), and the business value (High/Med/Low). Base queries on how tourists actually search, e.g.:
   - `colombo airport taxi`, `bia airport to kandy taxi price`, `cmb airport transfer to ella`, `airport to mirissa taxi`
   - `sri lanka private driver per day`, `car with driver sri lanka price`, `sri lanka driver hire 7 days`, `sri lanka chauffeur tour`
   - `kandy to ella taxi`, `ella to mirissa taxi`, `ella to yala taxi`, `sigiriya to kandy taxi`, `colombo to kandy taxi`, `negombo to kandy taxi`
   - `yala safari jeep booking`, `yala safari price`, `tissamaharama taxi`, `udawalawe safari from mirissa`
   - `hambantota port shore excursion`, `hambantota cruise port taxi`
   - `taxi app sri lanka tourist`, `pickme vs private driver sri lanka`, `train vs taxi kandy to ella`
3. Find **cannibalization** (two URLs targeting the same query — e.g. `/taxi/airport`, `/airport-transfer` and `/blogs/airport-taxi-colombo`) and decide which URL owns which query.
4. Find **gaps**: high-value queries with no page (likely: `colombo-to-kandy`, `negombo-to-kandy`, `sigiriya-to-kandy`, `kandy-to-nuwara-eliya`, `ella-to-arugam-bay`, `kandy-to-airport` and other *return-to-airport* routes, `sri lanka itinerary with driver 7/10/14 days`).
5. Rank all work by **(booking value × ranking probability) ÷ effort** and output the prioritized backlog. Stop and show me the plan before Phase 1.

## PHASE 1 — Technical foundation

1. **Structured data refactor.** One shared module (e.g. `src/lib/schema.ts`) used by both `PageSEO.tsx` and `prerender.mjs`. Move page-specific nodes out of the global `index.html` graph so each page emits only: Organization/LocalBusiness (`TaxiService` + `TravelAgency` types where true), WebSite, its own WebPage, its own BreadcrumbList, plus page-type schema:
   - Route pages: `TaxiService`/`Service` with `provider: {"@id": "…/#localbusiness"}`, `areaServed` = origin and destination `Place`s, and `offers` with `priceSpecification` per vehicle from the fare table (LKR, marked as starting prices).
   - Service pages: `Service` + `FAQPage` when FAQs are visible on the page.
   - Tour/cruise: `TouristTrip` with `itinerary`, `offers`.
   - Blog: `BlogPosting` with real `author` (Person if the owner confirms one, otherwise Organization), `dateModified`, `image`.
   - Add a test in `src/test/structured-data.test.ts` that checks every `publicPaths` entry produces valid, non-duplicated JSON-LD with no `aggregateRating`/`review` unless backed by real data.
2. **Core Web Vitals.** Route-level code splitting (`React.lazy` per page), lazy-load the booking form, map, recharts, framer-motion and `ChristmasSnowfall`; make sure prerendered HTML still contains the full content. Preload the LCP hero image with `fetchpriority="high"` and correct `srcset`/`sizes`; self-host or subset the two Google fonts. Target: JS for a blog page < 200 KB gzipped, mobile LCP < 2.5 s, INP < 200 ms, CLS < 0.1. Report before/after bundle sizes.
3. **Crawl & index hygiene.** Confirm a made-up URL returns a real 404 on Vercel, `/blog/:slug` → `/blogs/:slug` is a 301 (not a client-side `Navigate`), non-www → www is 301, no URL serves duplicate content with and without trailing slash. Sitemap `lastmod` must change only when that page's content changes. Add an image sitemap (or `<image:image>` entries) for vehicle and destination photos.
4. **Internal linking system.** Add a crawlable footer with top 10 routes, top 10 destinations, all services and the cruise hub. Replace the "first 4 routes" fallback on location pages with geographically nearest routes. Add contextual links from every blog post to the 2–3 most relevant route/service pages and back. Add an HTML "All routes" listing on `/routes` that does not depend on JS.

## PHASE 2 — Money pages (highest booking value)

Rebuild these into the best page on the internet for their query. Each should have: a clear H1 matching the primary query, an above-the-fold price ("from LKR X / ~USD Y") and WhatsApp CTA, a vehicle × price table, what's included/excluded, how pickup works step by step, real photos with descriptive filenames and alt text, 6–10 genuinely useful FAQs (with FAQPage schema), trust block (Google reviews link, licences/insurance **only if owner confirms**), and links to related routes.

1. `/airport-transfer` — arrival process at CMB (where the driver waits, terminal, SIM/currency tips, night arrivals), fixed-price table to the top 12 destinations, flight-delay policy, child seats, luggage per vehicle.
2. `/private-driver-sri-lanka` — per-day rates by vehicle, what the driver's accommodation/meals cost, 5-, 7-, 10- and 14-day sample itineraries (each linking to route pages), how km limits work, tipping guidance.
3. `/yala-safari` — morning/afternoon/full-day, jeep options (Hilux/Bolero), park fees vs jeep price, blocks, leopard season, combining with a transfer.
4. `/sri-lanka-tour-packages` — split into real packages with day-by-day itineraries and `TouristTrip` schema, **only** where the content is distinct enough to deserve its own URL.
5. Homepage — keep the booking widget, but make the H1 and first screen target `Sri Lanka taxi / airport transfer / private driver`, and surface top routes, prices and reviews.

## PHASE 3 — Route & destination pages (fix the indexing problem)

1. For each of the 31 routes: remove the shared boilerplate paragraph and generic "Why choose" list; add route-specific content — road/expressway taken, stops worth making (with detour time), best departure time, train/bus/tuk-tuk comparison with honest pros/cons, per-vehicle price table, the **reverse route** link, and 1 photo. Minimum ~600 words of unique text.
2. Add the missing high-value routes from Phase 0 **only** with full unique content, in this order: return-to-airport routes (`kandy-to-airport`, `ella-to-airport`, `mirissa-to-airport`, `galle-to-airport`, `sigiriya-to-airport`), then `colombo-to-kandy`, `negombo-to-kandy`, `sigiriya-to-kandy`, `kandy-to-nuwara-eliya`, `ella-to-arugam-bay`, `tissamaharama-to-*`.
3. Location pages: make each one answer "how do I get to/around {place} and what does it cost" — nearest airport/station, distances from the 5 main hubs, local tuk-tuk vs taxi prices, things to see with travel times. Decide (and justify) whether `/taxi/ella-rock` and `/taxi/little-adams-peak` should be merged into `/taxi/ella` with 301s.
4. Write a "quality bar" check into `npm run test:seo` that fails if any `/taxi/*` page has less than N unique words or shares more than X% of its text with another page.

## PHASE 4 — Content & topical authority (blog)

Build topic clusters that feed the money pages. Each article must answer a real question better than the current top 3 Google results, include first-hand detail from the business (mark `TODO(owner)` where needed), a dated "last updated", and link to the matching route/service.

Clusters and starting titles (confirm with Phase 0 data before writing):
- **Arrival:** "Colombo Airport arrival guide (SIM, cash, visa, taxi)"; "Uber/PickMe vs pre-booked taxi from CMB"; "Late-night/early-morning arrivals".
- **Getting around:** "How to travel around Sri Lanka: train vs bus vs private driver (costs compared)"; "Kandy to Ella: train or taxi?"; "Is it safe to take a taxi in Sri Lanka?"
- **Itineraries:** "7/10/14-day Sri Lanka itinerary with a private driver (with prices)"; "South coast in 5 days"; "Cultural Triangle in 3 days".
- **Wildlife:** Yala vs Udawalawe vs Wilpattu; best time for leopards; Yala closure dates by year.
- **Cruise:** "Hambantota port guide for cruise passengers"; "What to do in a day from Hambantota".
- **Seasonal:** monsoon/weather by month and where to go.

## PHASE 5 — Local SEO, reviews & off-page (output a checklist; I'll do the account steps)

1. Google Business Profile: correct primary category (Taxi service) + secondaries (Airport shuttle service, Tour operator, Chauffeur service), service areas, services with prices, products for each tour, weekly posts, photos of real vehicles/drivers, Q&A seeded with real FAQs. Give me exact text to paste.
2. Replace `GOOGLE_REVIEWS_URL` with the Place-ID review link (`https://search.google.com/local/writereview?placeid=…` — `TODO(owner)` for the Place ID). Add a post-trip WhatsApp message template asking for a review that mentions route and service.
3. Consistent NAP + `sameAs` for: TripAdvisor, Facebook, Instagram, YouTube, Pinterest, Bing Places, Apple Business Connect, Yelp, Viator/GetYourGuide/Klook listings (for shore excursions & safaris), Sri Lanka Tourism (SLTDA) registration if held.
4. Link-earning plan: hotel/guesthouse partner pages in Ella, Mirissa, Tissa and Kandy; travel bloggers; cruise forums (Cruise Critic) for Hambantota; a free, linkable asset (e.g. "Sri Lanka taxi fare calculator" or "Sri Lanka driving-times map").

## PHASE 6 — AI search & international

1. Update `public/llms.txt` and `llms-full.txt` from the same data as the site (routes, prices, FAQs) so they never drift; generate them at build time.
2. Make key facts extractable: short, direct answer paragraphs at the top of each page ("A taxi from Colombo Airport to Kandy takes about 3 hours and costs from LKR X…"), tables over prose for prices/times.
3. Plan (don't build yet) a German, French and Russian version of the top 10 pages with `hreflang`, translated by a human-reviewed process, under `/de/`, `/fr/`, `/ru/`. Estimate effort and expected value.

## PHASE 7 — Measurement

1. Confirm GA4 key events: `contact_click` split by `whatsapp` / `phone` / `form`, with `page_path` and page type (route, location, service, blog).
2. Add a Looker Studio/GSC plan: weekly report of indexed pages, impressions/clicks by page type, top queries per money page, inquiries per landing page.
3. Define success at 30/60/90 days: e.g. indexed pages ≥ 70/77, top-10 rankings for N priority queries, +X% WhatsApp inquiries from organic.

## DELIVERABLES FOR EACH PHASE

- The code changes (small commits).
- A short report in `docs/seo/` with: what changed and why, before/after evidence (bundle size, JSON-LD sample, word counts, Lighthouse mobile), test output, and a **"Needs owner input"** list.
- A "post-deploy" checklist: which URLs to inspect in GSC, `npm run submit:indexnow`, what to watch over the next 2–4 weeks.

Start with **Phase 0** and stop for my review.
