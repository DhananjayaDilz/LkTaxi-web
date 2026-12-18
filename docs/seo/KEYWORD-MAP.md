# LKTaxi — Phase 0: Audit, Keyword Map and Prioritized Backlog

**Date:** 2026-12-18
**Scope:** Phase 0 of `docs/seo/ADVANCED-SEO-PROMPT.md`. No site code was changed.
**Build measured:** branch `ach/feat-advance-seo` at `de56ba2`, `npm run build`, 85 prerendered pages. The shared-taxi page (`d69b9e7`, another branch) is not included.

---

## 1. Evidence and its limits

| Source | Used? | Notes |
|---|---|---|
| Prerendered HTML in `dist/` | **Yes** | Word counts, unique text, H1, titles, internal links and JSON-LD for all 85 pages. Method is in the appendix |
| Earlier audits in `docs/seo/` | **Yes** | GSC numbers (about 15 of 77 indexed, 57 "Discovered – currently not indexed") are from **October 2026** and may have changed |
| Competitor results (general web search, US) | **Yes** | Used to see who ranks and how they present prices. Not a Google ranking report |
| Google Search Console | **No access** | Current indexing, queries, clicks and positions are unknown |
| Keyword Planner / Ahrefs / Semrush | **No access** | **Every "Value" label below is a judgment of booking value, not a measured search volume** |

**The single most useful thing you can give me before Phase 1:** a GSC export (Performance → last 3 months → Queries and Pages tabs, plus Indexing → Pages → "Not indexed" list). With it I can replace the judgment labels with real data.

---

## 2. What the measurements show

"Unique text" = the share of a page's 8-word phrases that appear on fewer than 3 other pages. Text repeated on many pages (header, services block, about block, generic FAQ, contact) counts as shared.

| Page type | Pages | Words on page | Unique text | Finding |
|---|---|---|---|---|
| Blog posts | 10 | 430–1,970 | **92–98%** | Healthy. The best content on the site |
| Cruise excursion pages | 4 | 800–1,080 | **78–83%** | Healthy |
| Route pages (non-airport) | 18 | 1,240–1,530 | 16–29% | ~200–430 unique words buried in ~1,000 words of repeated blocks |
| Route pages `airport-to-*` | 13 | 1,270–1,490 | **15–25%** | Weakest pages on the site, yet the highest booking value |
| Location pages | 33 | 830–1,100 | 27–47% | 230–520 unique words; same "Why choose our taxi in {name}?" list on all 33 |
| Service pages | 4 | 650–790 | **25–45%** | `/airport-transfer` ≈196 unique words, `/private-driver-sri-lanka` ≈192, `/sri-lanka-tour-packages` ≈220 |
| Homepage | 1 | 1,975 | 40% | OK for a homepage |

**What this means.** Google decides whether to crawl a URL partly from how valuable similar URLs on the site were. 64 `/taxi/*` pages that are 70–85% the same text explain the October "Discovered – currently not indexed" result better than any other cause. The fix is to **cut repeated blocks and add route-specific facts**, not to add more pages.

### Other confirmed problems

1. **Conflicting structured data on every page.** The global graph in `index.html` ships a `WebPage` node with `url = https://www.lktaxi.com/` and a homepage `BreadcrumbList` on **all** pages. On `/taxi/airport-to-kandy`, for example, the canonical tag says "this is the Kandy route page" but the JSON-LD says "this page is the homepage", and there are two breadcrumb trails.
2. **Route `Service` schema is detached.** It has `provider: {name: "LKTaxi"}` with no `@id` link to the business, no origin/destination, and no price, even though the page shows a fare table.
3. **Airport naming doesn't match what tourists search.** H1s read "Taxi from **Bandaranaike International Airport (CMB)** to Kandy". Competitors and searchers say "Colombo airport to Kandy taxi". Airport route titles are 66–71 characters and descriptions 170–175 characters, so Google cuts both off.
4. **Location H1s** all read "Professional {X} Taxi Service". Nobody searches the word "Professional".
5. **Internal links are weak below the top level.** 22 of 33 location pages and 8 of 10 blog posts are linked from only 1–3 pages. The "85" in the tables means a link in the header or footer on every page.
6. **JavaScript.** One 933 KB main bundle loads on every page, including blog posts (map, charts, animations and Christmas snowfall included).
7. **Price presentation.** Competitors (Lakpura, 12Go, Viator, Uber Intercity) lead with **"from US$X per vehicle, tolls included"**. LKTaxi shows LKR first and "Starting From" only on route pages, and nowhere on `/airport-transfer`.

### Your prices are competitive — show them

Computed from `fareService.ts` per-km rates and `route-content.ts` distances, at `USD_TO_LKR = 300` (from `fare-estimate.ts`; **TODO(owner): confirm this exchange rate**):

| Route | LKTaxi Wagon R / Sedan | Competitors seen (whole car) |
|---|---|---|
| Colombo airport → Kandy (110 km) | ~$44 / ~$51 | $50–75 ([Lakpura](https://www.lakpura.com/products/colombo-cmb-airport-to-kandy-city-transfer), [Pelago](https://www.pelago.com/en/activity/psq1a8x78-colombo-airport-to-kandy-taxi-colombo), [12Go](https://12go.asia/en/taxi/colombo/kandy)) |
| Colombo airport → Mirissa (190 km) | ~$76 / ~$89 | $73–85 ([Lakpura](https://www.lakpura.com/products/colombo-cmb-airport-to-mirissa-city-transfer), [ColomboNow/Viator](https://colombonow.com/airport-taxi-transfers-from-colombo-airport-to-mirissa/)) |
| Kandy → Ella (140 km) | ~$56 / ~$65 | $37–90 ([12Go](https://12go.com/en/taxi/kandy/ella), [Kiwitaxi](https://kiwitaxi.com/en/sri-lanka/kandy-ella), [Uber Intercity](https://www.uber.com/in/en/r/intercity/kandy-central-to-ella-uva)) |
| Private driver, per day | not published | ~$45–75/day + driver's food & lodging; vans ~$113/day with 180 km ([Lakpura](https://www.lakpura.com/pages/taxi)) |

**Data to verify (TODO(owner)):** `airport-to-kandy` says 3.5–4 hours for 110 km. Lakpura lists 114 km in about 2h 17m via the expressways. If ours is outdated, the page looks less credible than the competitor's.

---

## 3. Cannibalization: which URL owns which query

| Query | Competing URLs today | Decision |
|---|---|---|
| colombo airport taxi / cmb airport taxi / airport transfer sri lanka | `/airport-transfer` (196 unique words), `/taxi/airport` (519), `/blogs/airport-taxi-colombo` (1,927 words, 25 pages link to it) | **`/airport-transfer` owns it.** Move the transactional parts of the blog (prices, how pickup works) into `/airport-transfer`. Refocus the blog on informational queries (arrival process, SIM, currency, E03). Turn `/taxi/airport` into the "airport departures and pickups by destination" hub, linking every `airport-to-*` route |
| taxi sri lanka / taxi lanka / srilankan taxi / how to book a taxi in sri lanka | `/blogs/taxi-sri-lanka-guide`, `/blogs/taxi-lanka-srilankan-taxi`, homepage | **Homepage owns "taxi sri lanka".** The two blogs overlap heavily: **merge into one** (keep `taxi-sri-lanka-guide`), 301 the other |
| colombo airport to colombo city | `/taxi/airport-to-colombo` (253 unique words), `/blogs/colombo-airport-to-city-guide` | Route page owns "taxi"/"transfer" queries. Blog owns "best way / bus / train" queries. Cross-link both |
| airport to galle / kandy / ella travel time | `/blogs/colombo-airport-to-galle-kandy-ella-sigiriya-guide` + individual `airport-to-*` routes | Blog is the comparison hub, routes own each "X taxi" query. Each blog section links to its route page |
| yala safari booking / yala jeep | `/yala-safari`, `/hambantota-shore-excursions/yala-safari`, `/blogs/yala-national-park-safari-guide`, `/taxi/yala` | `/yala-safari` owns booking. Cruise page owns "from Hambantota port". Blog owns "guide / best time / costs". `/taxi/yala` owns "taxi to Yala" |
| ella taxi | `/taxi/ella`, `/taxi/ella-rock`, `/taxi/little-adams-peak` | **Merge both sub-attraction pages into `/taxi/ella`** as sections, with 301s |

---

## 4. Keyword map: money and hub pages

| URL | Primary query | Secondary queries | Intent | Value |
|---|---|---|---|---|
| `/` | sri lanka taxi | taxi sri lanka; sri lanka private taxi; sri lanka taxi booking; sri lanka transfers | Transactional | High |
| `/airport-transfer` | colombo airport transfer | colombo airport taxi; cmb airport taxi; bandaranaike airport pickup; katunayake airport taxi; colombo airport taxi price | Transactional | **Highest** |
| `/private-driver-sri-lanka` | sri lanka private driver | car with driver sri lanka; sri lanka driver hire per day; sri lanka chauffeur; private driver sri lanka price; sri lanka driver for 7 / 10 / 14 days | Transactional | **Highest** (multi-day = largest order value) |
| `/yala-safari` | yala safari booking | yala safari jeep; yala safari price; yala safari from tissamaharama; private yala safari; yala half day / full day safari | Transactional | High |
| `/sri-lanka-tour-packages` | sri lanka tour packages with driver | sri lanka round tour; sri lanka itinerary with driver; private tour sri lanka | Commercial | High |
| `/routes` | sri lanka taxi fares | sri lanka taxi price list; sri lanka transfer prices; distance between cities sri lanka | Commercial | Med |
| `/hambantota-shore-excursions` | hambantota shore excursions | hambantota cruise port tours; hambantota port taxi; things to do hambantota cruise | Transactional | Med (niche, little competition) |
| `/hambantota-shore-excursions/yala-safari` | yala safari from hambantota port | hambantota cruise yala safari | Transactional | Med |
| `/hambantota-shore-excursions/udawalawe-elephant-safari` | udawalawe safari from hambantota | hambantota cruise udawalawe | Transactional | Med |
| `/hambantota-shore-excursions/hambantota-city-tour` | hambantota city tour | hambantota port tour; what to do in hambantota | Transactional | Low–Med |
| `/blogs` | sri lanka travel guides | — | Informational | Low |

## 5. Keyword map: blog posts

| URL | Primary query | Supports (link to) | Value |
|---|---|---|---|
| `/blogs/airport-taxi-colombo` | colombo airport arrival guide (after refocus, see §3) | `/airport-transfer` | Med |
| `/blogs/colombo-airport-to-galle-kandy-ella-sigiriya-guide` | colombo airport to kandy / galle / ella travel time | each `airport-to-*` route | Med |
| `/blogs/airport-pickup-taxi-colombo-night-arrival` | colombo airport at night | `/airport-transfer` | Med |
| `/blogs/colombo-airport-to-city-guide` | colombo airport to city | `/taxi/airport-to-colombo` | Med |
| `/blogs/taxi-sri-lanka-guide` | how to book a taxi in sri lanka | homepage, `/routes` | Med |
| `/blogs/taxi-lanka-srilankan-taxi` | → **merge into the post above** | — | — |
| `/blogs/yala-national-park-safari-guide` | yala national park safari guide | `/yala-safari` | Med |
| `/blogs/yala-national-park-reopening-2026` | yala closing / reopening dates | `/yala-safari` | Low (seasonal; update yearly rather than make a new post) |
| `/blogs/sigiriya-rock-fortress-travel-guide` | sigiriya travel guide | `/taxi/sigiriya`, `/taxi/kandy-to-sigiriya` | Low–Med |
| `/blogs/best-places-to-visit-sri-lanka` | best places to visit in sri lanka | `/sri-lanka-tour-packages`, `/private-driver-sri-lanka` | Low (very competitive; good for links, not rankings) |

## 6. Keyword map: route pages (31)

"Value" is booking value: airport transfers and the main tourist circuit are High; very short hops that tourists usually do by tuk-tuk are Low. Secondary queries include the **reverse direction**, because one page should cover both (see §8). Airport routes are the exception: trips *to* the airport get their own pages.

| URL | Primary query | Secondary queries | Intent | Value | Unique words (share) | Pages linking in |
|---|---|---|---|---|---|---|
| `/taxi/colombo-to-ella` | colombo to ella taxi | colombo to ella taxi price; colombo to ella private driver; ella to colombo taxi; how to get from colombo to ella | Transactional | High | 428 (28%) | 85 |
| `/taxi/ella-to-yala` | ella to yala taxi | ella to yala taxi price; ella to yala private driver; yala to ella taxi; how to get from ella to yala | Transactional | High | 376 (26%) | 55 |
| `/taxi/airport-to-mirissa` | colombo airport to mirissa taxi | cmb airport to mirissa; colombo airport to mirissa taxi price; airport transfer mirissa | Transactional | High | 352 (24%) | 85 |
| `/taxi/kandy-to-sigiriya` | kandy to sigiriya taxi | kandy to sigiriya taxi price; kandy to sigiriya private driver; sigiriya to kandy taxi; how to get from kandy to sigiriya | Transactional | High | 416 (29%) | 52 |
| `/taxi/galle-to-tangalle` | galle to tangalle taxi | galle to tangalle taxi price; galle to tangalle private driver; tangalle to galle taxi; how to get from galle to tangalle | Transactional | Med | 357 (26%) | 50 |
| `/taxi/airport-to-kandy` | colombo airport to kandy taxi | cmb airport to kandy; colombo airport to kandy taxi price; airport transfer kandy | Transactional | High | 358 (24%) | 85 |
| `/taxi/airport-to-ella` | colombo airport to ella taxi | cmb airport to ella; colombo airport to ella taxi price; airport transfer ella | Transactional | High | 366 (25%) | 22 |
| `/taxi/mirissa-to-weligama` | mirissa to weligama taxi | mirissa to weligama taxi price; mirissa to weligama private driver; weligama to mirissa taxi; how to get from mirissa to weligama | Transactional | Low | 309 (23%) | 4 |
| `/taxi/nuwara-eliya-to-ella` | nuwara eliya to ella taxi | nuwara eliya to ella taxi price; nuwara eliya to ella private driver; ella to nuwara eliya taxi; how to get from nuwara eliya to ella | Transactional | High | 387 (27%) | 4 |
| `/taxi/negombo-to-sigiriya` | negombo to sigiriya taxi | negombo to sigiriya taxi price; negombo to sigiriya private driver; sigiriya to negombo taxi; how to get from negombo to sigiriya | Transactional | High | 364 (26%) | 5 |
| `/taxi/bentota-to-galle` | bentota to galle taxi | bentota to galle taxi price; bentota to galle private driver; galle to bentota taxi; how to get from bentota to galle | Transactional | Med | 359 (26%) | 4 |
| `/taxi/unawatuna-to-mirissa` | unawatuna to mirissa taxi | unawatuna to mirissa taxi price; unawatuna to mirissa private driver; mirissa to unawatuna taxi; how to get from unawatuna to mirissa | Transactional | Low | 274 (21%) | 6 |
| `/taxi/udawalawe-to-yala` | udawalawe to yala taxi | udawalawe to yala taxi price; udawalawe to yala private driver; yala to udawalawe taxi; how to get from udawalawe to yala | Transactional | Med | 310 (23%) | 6 |
| `/taxi/trincomalee-to-sigiriya` | trincomalee to sigiriya taxi | trincomalee to sigiriya taxi price; trincomalee to sigiriya private driver; sigiriya to trincomalee taxi; how to get from trincomalee to sigiriya | Transactional | Med | 292 (22%) | 5 |
| `/taxi/hikkaduwa-to-bentota` | hikkaduwa to bentota taxi | hikkaduwa to bentota taxi price; hikkaduwa to bentota private driver; bentota to hikkaduwa taxi; how to get from hikkaduwa to bentota | Transactional | Low | 271 (21%) | 3 |
| `/taxi/airport-to-colombo` | colombo airport to colombo taxi | cmb airport to colombo; colombo airport to colombo taxi price; airport transfer colombo | Transactional | High | 253 (19%) | 9 |
| `/taxi/airport-to-negombo` | colombo airport to negombo taxi | cmb airport to negombo; colombo airport to negombo taxi price; airport transfer negombo | Transactional | Low | 251 (19%) | 9 |
| `/taxi/airport-to-bentota` | colombo airport to bentota taxi | cmb airport to bentota; colombo airport to bentota taxi price; airport transfer bentota | Transactional | High | 205 (16%) | 5 |
| `/taxi/airport-to-hikkaduwa` | colombo airport to hikkaduwa taxi | cmb airport to hikkaduwa; colombo airport to hikkaduwa taxi price; airport transfer hikkaduwa | Transactional | High | 205 (16%) | 5 |
| `/taxi/airport-to-galle` | colombo airport to galle taxi | cmb airport to galle; colombo airport to galle taxi price; airport transfer galle | Transactional | High | 206 (16%) | 10 |
| `/taxi/airport-to-unawatuna` | colombo airport to unawatuna taxi | cmb airport to unawatuna; colombo airport to unawatuna taxi price; airport transfer unawatuna | Transactional | High | 205 (16%) | 5 |
| `/taxi/airport-to-weligama` | colombo airport to weligama taxi | cmb airport to weligama; colombo airport to weligama taxi price; airport transfer weligama | Transactional | High | 190 (15%) | 6 |
| `/taxi/airport-to-tangalle` | colombo airport to tangalle taxi | cmb airport to tangalle; colombo airport to tangalle taxi price; airport transfer tangalle | Transactional | High | 218 (17%) | 5 |
| `/taxi/airport-to-yala` | colombo airport to yala taxi | cmb airport to yala; colombo airport to yala taxi price; airport transfer yala | Transactional | High | 219 (17%) | 9 |
| `/taxi/airport-to-sigiriya` | colombo airport to sigiriya taxi | cmb airport to sigiriya; colombo airport to sigiriya taxi price; airport transfer sigiriya | Transactional | High | 204 (16%) | 8 |
| `/taxi/colombo-to-galle` | colombo to galle taxi | colombo to galle taxi price; colombo to galle private driver; galle to colombo taxi; how to get from colombo to galle | Transactional | High | 200 (16%) | 7 |
| `/taxi/colombo-to-mirissa` | colombo to mirissa taxi | colombo to mirissa taxi price; colombo to mirissa private driver; mirissa to colombo taxi; how to get from colombo to mirissa | Transactional | High | 199 (16%) | 4 |
| `/taxi/mirissa-to-yala` | mirissa to yala taxi | mirissa to yala taxi price; mirissa to yala private driver; yala to mirissa taxi; how to get from mirissa to yala | Transactional | High | 225 (18%) | 8 |
| `/taxi/galle-to-yala` | galle to yala taxi | galle to yala taxi price; galle to yala private driver; yala to galle taxi; how to get from galle to yala | Transactional | High | 211 (17%) | 5 |
| `/taxi/ella-to-mirissa` | ella to mirissa taxi | ella to mirissa taxi price; ella to mirissa private driver; mirissa to ella taxi; how to get from ella to mirissa | Transactional | High | 212 (17%) | 5 |
| `/taxi/kandy-to-ella` | kandy to ella taxi | kandy to ella taxi price; kandy to ella private driver; ella to kandy taxi; how to get from kandy to ella | Transactional | High | 270 (21%) | 6 |

## 7. Keyword map: location pages (33)

| URL | Primary query | Secondary queries | Intent | Value | Unique words (share) | Pages linking in |
|---|---|---|---|---|---|---|
| `/taxi/colombo` | colombo taxi | taxi in colombo; colombo to colombo airport taxi; colombo private driver; how to get to colombo | Transactional + info | Med | 375 (39%) | 85 |
| `/taxi/negombo` | negombo taxi | taxi in negombo; negombo to colombo airport taxi; negombo private driver; how to get to negombo | Transactional + info | Med | 297 (35%) | 4 |
| `/taxi/airport` | colombo airport taxi | bandaranaike airport taxi; cmb airport taxi; katunayake airport taxi; colombo airport pickup | Transactional + info | Med | 519 (47%) | 85 |
| `/taxi/ella` | ella taxi | taxi in ella; ella to colombo airport taxi; ella private driver; how to get to ella | Transactional + info | Med | 362 (38%) | 85 |
| `/taxi/kandy` | kandy taxi | taxi in kandy; kandy to colombo airport taxi; kandy private driver; how to get to kandy | Transactional + info | Med | 345 (38%) | 85 |
| `/taxi/nuwara-eliya` | nuwara eliya taxi | taxi in nuwara eliya; nuwara eliya to colombo airport taxi; nuwara eliya private driver; how to get to nuwara eliya | Transactional + info | Med | 282 (34%) | 2 |
| `/taxi/sigiriya` | sigiriya taxi | taxi in sigiriya; sigiriya to colombo airport taxi; sigiriya private driver; how to get to sigiriya | Transactional + info | Med | 320 (36%) | 85 |
| `/taxi/dambulla` | dambulla taxi | taxi in dambulla; dambulla to colombo airport taxi; dambulla private driver; how to get to dambulla | Transactional + info | Low | 259 (29%) | 2 |
| `/taxi/anuradhapura` | anuradhapura taxi | taxi in anuradhapura; anuradhapura to colombo airport taxi; anuradhapura private driver; how to get to anuradhapura | Transactional + info | Low | 260 (29%) | 1 |
| `/taxi/polonnaruwa` | polonnaruwa taxi | taxi in polonnaruwa; polonnaruwa to colombo airport taxi; polonnaruwa private driver; how to get to polonnaruwa | Transactional + info | Low | 260 (29%) | 2 |
| `/taxi/trincomalee` | trincomalee taxi | taxi in trincomalee; trincomalee to colombo airport taxi; trincomalee private driver; how to get to trincomalee | Transactional + info | Med | 292 (35%) | 2 |
| `/taxi/arugam-bay` | arugam bay taxi | taxi in arugam bay; arugam bay to colombo airport taxi; arugam bay private driver; how to get to arugam bay | Transactional + info | Med | 248 (28%) | 1 |
| `/taxi/pasikudah` | pasikudah taxi | taxi in pasikudah; pasikudah to colombo airport taxi; pasikudah private driver; how to get to pasikudah | Transactional + info | Low | 246 (28%) | 1 |
| `/taxi/batticaloa` | batticaloa taxi | taxi in batticaloa; batticaloa to colombo airport taxi; batticaloa private driver; how to get to batticaloa | Transactional + info | Low | 257 (29%) | 1 |
| `/taxi/mirissa` | mirissa taxi | taxi in mirissa; mirissa to colombo airport taxi; mirissa private driver; how to get to mirissa | Transactional + info | Med | 343 (38%) | 85 |
| `/taxi/weligama` | weligama taxi | taxi in weligama; weligama to colombo airport taxi; weligama private driver; how to get to weligama | Transactional + info | Med | 284 (34%) | 4 |
| `/taxi/galle` | galle taxi | taxi in galle; galle to colombo airport taxi; galle private driver; how to get to galle | Transactional + info | Med | 357 (39%) | 85 |
| `/taxi/unawatuna` | unawatuna taxi | taxi in unawatuna; unawatuna to colombo airport taxi; unawatuna private driver; how to get to unawatuna | Transactional + info | Med | 294 (35%) | 3 |
| `/taxi/hikkaduwa` | hikkaduwa taxi | taxi in hikkaduwa; hikkaduwa to colombo airport taxi; hikkaduwa private driver; how to get to hikkaduwa | Transactional + info | Med | 297 (35%) | 3 |
| `/taxi/bentota` | bentota taxi | taxi in bentota; bentota to colombo airport taxi; bentota private driver; how to get to bentota | Transactional + info | Med | 296 (35%) | 4 |
| `/taxi/kalutara` | kalutara taxi | taxi in kalutara; kalutara to colombo airport taxi; kalutara private driver; how to get to kalutara | Transactional + info | Low | 234 (27%) | 1 |
| `/taxi/tangalle` | tangalle taxi | taxi in tangalle; tangalle to colombo airport taxi; tangalle private driver; how to get to tangalle | Transactional + info | Med | 281 (34%) | 3 |
| `/taxi/hambantota` | hambantota taxi | taxi in hambantota; hambantota to colombo airport taxi; hambantota private driver; how to get to hambantota | Transactional + info | Low | 269 (30%) | 1 |
| `/taxi/tissamaharama` | tissamaharama taxi | taxi in tissamaharama; tissamaharama to colombo airport taxi; tissamaharama private driver; how to get to tissamaharama | Transactional + info | Med | 260 (29%) | 2 |
| `/taxi/yala` | yala taxi | taxi in yala; yala to colombo airport taxi; yala private driver; how to get to yala | Transactional + info | Med | 344 (38%) | 85 |
| `/taxi/udawalawe` | udawalawe taxi | taxi in udawalawe; udawalawe to colombo airport taxi; udawalawe private driver; how to get to udawalawe | Transactional + info | Low | 283 (34%) | 2 |
| `/taxi/wilpattu` | wilpattu taxi | taxi in wilpattu; wilpattu to colombo airport taxi; wilpattu private driver; how to get to wilpattu | Transactional + info | Low | 247 (28%) | 1 |
| `/taxi/kitulgala` | kitulgala taxi | taxi in kitulgala; kitulgala to colombo airport taxi; kitulgala private driver; how to get to kitulgala | Transactional + info | Low | 248 (28%) | 1 |
| `/taxi/haputale` | haputale taxi | taxi in haputale; haputale to colombo airport taxi; haputale private driver; how to get to haputale | Transactional + info | Low | 274 (30%) | 1 |
| `/taxi/bandarawela` | bandarawela taxi | taxi in bandarawela; bandarawela to colombo airport taxi; bandarawela private driver; how to get to bandarawela | Transactional + info | Low | 234 (27%) | 1 |
| `/taxi/badulla` | badulla taxi | taxi in badulla; badulla to colombo airport taxi; badulla private driver; how to get to badulla | Transactional + info | Low | 249 (28%) | 1 |
| `/taxi/ella-rock` | ella rock taxi | taxi in ella rock; ella rock to colombo airport taxi; ella rock private driver; how to get to ella rock | Transactional + info | Low (merge) | 284 (31%) | 2 |
| `/taxi/little-adams-peak` | little adams peak taxi | taxi in little adams peak; little adams peak to colombo airport taxi; little adams peak private driver; how to get to little adams peak | Transactional + info | Low (merge) | 284 (31%) | 2 |

---

## 8. Gaps: high-value queries with no page

**Rule for every new URL:** only build it with real, route-specific content (distance, time, roads, stops, prices, pickup details). Otherwise it adds to the indexing problem in §2.

**Decision on direction:** one page covers **both directions** for normal city pairs (title "Kandy to Ella Taxi (and Ella to Kandy)"), so we don't double the thin pages. **Trips *to* the airport get their own pages**, because the content is truly different: pickup time versus flight time, check-in rules, traffic on the E03, and early-morning departures.

| Priority | New page | Why | Value |
|---|---|---|---|
| 1 | `/taxi/kandy-to-airport`, `/taxi/ella-to-airport`, `/taxi/mirissa-to-airport`, `/taxi/galle-to-airport`, `/taxi/sigiriya-to-airport`, `/taxi/unawatuna-to-airport`, `/taxi/weligama-to-airport`, `/taxi/yala-to-airport` | Every arriving tourist also leaves. Competitors have dedicated departure pages. Different intent ("what time should I leave for my flight") | High |
| 2 | `/taxi/colombo-to-kandy`, `/taxi/negombo-to-kandy` | Main circuit, no page today | High |
| 3 | `/taxi/kandy-to-nuwara-eliya`, `/taxi/ella-to-arugam-bay`, `/taxi/ella-to-udawalawe` | Popular legs; Ella → Arugam Bay and Ella → Udawalawe also appear in autocomplete (shared-taxi research) | Med–High |
| 4 | `/taxi/airport-to-arugam-bay`, `/taxi/airport-to-trincomalee`, `/taxi/airport-to-nuwara-eliya`, `/taxi/airport-to-dambulla` | East coast is busy May–September; tea country year-round | Med |
| 5 | Mattala airport (HRI) transfers | You are based in Tissa, ~30 min from Mattala; almost no competitors. **TODO(owner): do you serve HRI?** | Low volume, easy win |
| 6 | Ahangama / Hiriketiya | Busy surf towns not in `locations.ts`; autocomplete shows "shared taxi ella to hiriketiya". **TODO(owner): do you serve them?** | Med |
| 7 | Sample itineraries (5 / 7 / 10 / 14 days with driver) — as sections or child pages of `/private-driver-sri-lanka` | Highest order value. Competitors sell these as packages | High |
| 8 | Fare calculator page (`/sri-lanka-taxi-fare-calculator`) | You already have the calculator on the homepage. A standalone page is a natural link target and matches "sri lanka taxi price" queries | Med |
| 9 | Blog: "Kandy to Ella: train or taxi?", "7-day Sri Lanka itinerary with a driver (with prices)", "How to get around Sri Lanka: train vs bus vs private driver" | Informational queries that feed the money pages | Med |

---

## 9. Prioritized backlog

Score = (booking value × chance of ranking) ÷ effort. Effort: S < ½ day, M ≈ 1–2 days, L > 2 days.

| # | Task | Phase | Effort | Why first |
|---|---|---|---|---|
| 1 | **Fix structured data:** stop the homepage `WebPage`/`BreadcrumbList` shipping on every page; one shared schema builder for `PageSEO.tsx` and `prerender.mjs`; link route `Service` to `#localbusiness` with origin, destination and `Offer` prices | 1 | M | Removes conflicting signals on all 85 pages |
| 2 | **Remove repeated blocks from `/taxi/*`:** drop `AboutSection` and the generic paragraph from route pages; replace the shared "Why choose" list; keep one short services strip | 3 | S | Fastest way to raise unique text from ~20% to 50%+ |
| 3 | **Titles, H1s, descriptions:** "Colombo Airport to Kandy Taxi — from $51, Fixed Price \| LKTaxi"; location H1 "{X} Taxi & Private Transfers"; descriptions ≤ 155 chars with price + WhatsApp | 1 | S | Better click-through on pages that already get impressions |
| 4 | **Rebuild `/airport-transfer`** with a price table to the top 15 destinations, the arrival process, delay policy, luggage per vehicle and FAQs; absorb the transactional parts of the airport blog | 2 | M | Highest-value query on the site |
| 5 | **Rebuild `/private-driver-sri-lanka`** with per-day rates, what's included, and 5 / 7 / 10 / 14-day sample itineraries | 2 | M | Largest order value. **Needs owner prices** |
| 6 | **Add route-specific facts to the 13 `airport-to-*` pages** (the weakest, 15–25% unique): terminal pickup, expressway used, stops, a per-vehicle price table in USD and LKR | 3 | M | |
| 7 | **Internal links:** footer with top routes and destinations; nearest-routes fallback on location pages; each blog post links to its money page | 1 | S | 22 location pages have only 1–2 links pointing in |
| 8 | **Code-split the bundle** (lazy-load each page, map, charts, motion, snowfall) | 1 | M | Mobile speed |
| 9 | **Merges and 301s:** `ella-rock` and `little-adams-peak` → `/taxi/ella`; `taxi-lanka-srilankan-taxi` → `taxi-sri-lanka-guide`; `/blog/:slug` as a real 301 | 1 | S | Fewer weak URLs |
| 10 | **Departure (to-airport) pages**, gap list priority 1 | 3 | M | |
| 11 | Rebuild `/yala-safari` and `/sri-lanka-tour-packages` | 2 | M | |
| 12 | Remaining non-airport route pages, then location pages | 3 | L | |
| 13 | Gap pages 2–8, blog clusters | 3–4 | L | Only after 1–12, so new pages join a site Google already trusts |
| 14 | Google Business Profile, review link, citations, llms.txt from data, GA4 per-page-type events | 5–7 | M | Mostly account steps; I'll prepare the text |

**Suggested Phase 1 scope:** tasks 1, 2, 3, 7, 8, 9. All are code-only and don't need owner data.

---

## 10. Needs owner input

1. **GSC export** (see §1). This is the most valuable input.
2. **Exchange rate.** Is `USD_TO_LKR = 300` still right? Do you want USD shown first?
3. **Are tolls, parking and airport entry included** in route prices? Competitors say so explicitly.
4. **Private driver day rates** per vehicle, km limit per day, and how the driver's food and lodging are paid.
5. **Travel times to recheck,** starting with Airport → Kandy (3.5–4 h on our page vs ~2h 20m from a competitor).
6. **Do you serve Mattala airport (HRI), Ahangama and Hiriketiya?**
7. **Google review link:** the Place ID, or the "Ask for reviews" link from Google Business Profile.
8. **Trust facts you can prove:** SLTDA registration, insurance, years driving, number of vehicles, a named owner or driver for the blog author.
9. **Approval for the merges and 301s** in §3 and task 9.

---

## Appendix: method

- Measurement script: built pages read from `dist/`. Main text = content inside `<main>`, scripts removed. Unique text = share of 8-word phrases that appear on fewer than 3 pages. "Pages linking in" counts prerendered pages with an `href` to the URL, including header and footer.
- Competitor prices: web search on 2026-12-18. Listed prices change; they are for comparison only.
