# Shared Taxi SEO: research, decisions and measurement

**Date:** 2026-12-16
**Page:** `https://www.lktaxi.com/shared-taxi-sri-lanka` (new; returned 404 on the live site on this date, not deployed yet)
**Primary phrase:** shared taxi Sri Lanka

## 1. How the service works today

| Question | What we know | Source |
|---|---|---|
| Model | Enquiry first. The traveler sends a request and the team confirms on WhatsApp | Booking form |
| Pricing | Per person, one way | Owner |
| Minimum | 2 seats per booking, no single seats | Owner |
| Routes | 22 pairs, listed as running in both directions | Owner's route list |
| Fares | **Not confirmed.** Values in `src/data/sharedTaxi.ts` are samples and do not appear in the live build | Owner asked for placeholders |
| Departure days and times, what happens if nobody joins, luggage limits, payment, cancellation | **Unknown** | See section 7 |

Shared taxis, private cars (`/taxi/*`, `/airport-transfer`) and safari jeeps (`/yala-safari`) are separate services and are worded that way on the page.

## 2. Evidence and its limits

| Source | Status | Notes |
|---|---|---|
| Google autocomplete | **Used** | English, markets LK, GB and IN, 2026-12-16, via `suggestqueries.google.com`. Requests came from one location, so market differences may be understated |
| Competitor pages | **Used** | Read on 2026-12-16, listed below |
| General web search tool (US) | **Used** | Only to find competitors. It is not a Google ranking |
| Google results, People also ask, related searches | Unavailable | Google showed a robot check. Not bypassed |
| Google Keyword Planner | Unavailable | Needs an Ads login. **All volumes are unverified** |
| Google Search Console | Unavailable | No query export in the project. Leading overseas markets are unknown, so UK and India are an assumption |
| Google Trends | Unavailable | Returned error 429 |
| Bing autocomplete | Unavailable | Returned an empty response |
| Bing Webmaster Tools | Unavailable | Needs a login |

Autocomplete shows that people search for a phrase. It does **not** show how many.

### What autocomplete showed

Results for the shared phrases were the same in all three markets.

- **Suggested:** shared taxi sri lanka; share taxi sri lanka; shared taxi in sri lanka; taxi share sri lanka; shared transfer sri lanka; shared shuttle sri lanka; shared van sri lanka; shared transport sri lanka
- **Ella:** shared taxi ella to yala / arugam bay / mirissa / hiriketiya / udawalawe / colombo / tangalle; shared van ella to udawalawe; ella to mirissa shared shuttle service
- **Kandy:** shared taxi kandy to ella; shared taxi kandy to sigiriya; shared taxi kandy
- **Arugam Bay:** shared taxi arugam bay; shared taxi arugam bay to ella / colombo / hiriketiya / trincomalee; shared taxi colombo to arugam bay
- **Others:** shared taxi mirissa; mirissa to colombo; sigiriya; sigiriya to colombo; weligama; nuwara eliya
- **Not suggested:** every airport + shared phrase tested, plus the supplied "price", "cost per person", "WhatsApp", "solo traveller", "book a" and "vs private taxi" phrases
- **Airport searches are for private taxis:** "colombo airport to mirissa taxi price", "colombo airport to kandy taxi price"

### Competitor pages

| Page | Answers | Misses |
|---|---|---|
| [Ceylon Hop: all routes](https://ceylonhop.com/trip/) | 50 routes, private and shared price side by side. Shared seats shown on only a few: Ella to Yala $22.99, Sigiriya to Kandy $19.99, Airport to Sigiriya $27.49, Mirissa to Airport $29.99 | Little explanation of sharing on this page |
| [Ceylon Hop: Ella to Yala](https://ceylonhop.com/trip/ella-to-yala/) (route page) | Seat price, Wednesday and Saturday at 9:00, exact pickup and drop-off places, runs once 3 travelers join on other days, payment, cancellation | Luggage and surfboards; what a solo traveler should do |
| [Sri Lanka Taxi Share](https://srilankataxishare.com/) | Board where travelers find each other to split a taxi. Airport and south coast posts are common | Fare, who confirms the ride, current posts (the latest shown are from early 2023) |

Two more useful signals:

- Tripadvisor lists "[Ella to Yala Shared Shuttle Service](https://www.tripadvisor.com/AttractionProductReview-g1051532-d34108301-Ella_to_Yala_Shared_Shuttle_Service-Bandarawela_Uva_Province.html)", "[Ella to Mirissa Shared Shuttle Service](https://www.tripadvisor.com/AttractionProductReview-g616035-d26823250-Ella_to_Mirissa_Shared_Shuttle_Service-Ella_Uva_Province.html)" and "[Kandy to Ella Shared Shuttle Service](https://www.tripadvisor.com/AttractionProductReview-g304138-d34168343-Kandy_to_Ella_Shared_Shuttle_Service-Kandy_Kandy_District_Central_Province.html)". So "shared shuttle" means the same type of service.
- The taxi share board shows travelers do share airport rides to Weligama, Ahangama and Midigama, even though autocomplete shows no such phrase.

**Where we can win:** explain clearly how sharing, confirmation, traveling alone and luggage work. **Where we lose today:** a published seat price and departure times. Fixing that is worth more than any wording change.

## 3. Keyword decision

### List A: highest volume by market

No measured data was available, so this is a **validation list, volume unverified**, not a ranking. Check each one in Keyword Planner for LK, GB and IN separately:

shared taxi sri lanka · shared shuttle sri lanka · shared transfer sri lanka · shared taxi kandy to ella · shared taxi ella to yala · shared taxi ella to mirissa · shared taxi ella to arugam bay · shared taxi kandy to sigiriya · shared taxi arugam bay · taxi share sri lanka

### List B: best ten for enquiries

1. shared taxi sri lanka
2. shared taxi ella to yala
3. shared taxi kandy to ella
4. shared taxi ella to mirissa
5. shared taxi ella to arugam bay (and the reverse)
6. shared taxi kandy to sigiriya
7. shared taxi ella to udawalawe
8. shared taxi ella to hiriketiya
9. shared shuttle / shared transfer sri lanka
10. shared taxi cost per person sri lanka

**Why they differ:** List A is about possible demand. List B favors a named route that LKTaxi lists, because that visitor is closest to sending a route and date. Number 10 has no autocomplete support; it is included because the fare is the main thing a buyer needs to know.

### Keyword map

Monthly searches are **unverified** for every row. Markets are LK, GB and IN. The target is `/shared-taxi-sri-lanka` unless stated.

| Query group (close variants) | Intent | Source | Priority | Placement |
|---|---|---|---|---|
| **shared taxi sri lanka**; shared taxi in sri lanka; share taxi; share a taxi; taxi share | Find a service | Autocomplete, supplied list | Primary | Title, H1, meta, intro, routes H2 |
| shared taxi ella to yala; ella to tissamaharama | Book a route | Autocomplete (Tissamaharama: supplied list only) | High | Ella card, pickup FAQ, link from `/taxi/ella-to-yala` |
| shared taxi kandy to ella | Book a route | Autocomplete | High | Kandy card, link from `/taxi/kandy-to-ella` |
| shared taxi ella to mirissa; mirissa to ella | Book a route | Autocomplete | High | Ella card, link from `/taxi/ella-to-mirissa` |
| shared taxi ella to arugam bay; arugam bay to ella; shared taxi arugam bay | Book a route | Autocomplete | High, likely seasonal (unverified) | Ella and Yala cards |
| shared taxi kandy to sigiriya; shared taxi kandy | Book a route | Autocomplete | High | Kandy card, link from `/taxi/kandy-to-sigiriya` |
| shared taxi ella to udawalawe / hiriketiya; shared van ella to udawalawe | Book a route | Autocomplete | Medium | Ella card |
| shared shuttle / transfer / van sri lanka | Find a service | Autocomplete, Tripadvisor | Medium, test | Not added to the copy yet. Add one natural use if Search Console shows impressions |
| shared taxi cost per person; price | Compare cost | Supplied list, competitor FAQs | Medium | Intro, routes text, FAQ 1 |
| solo traveller | Check suitability | Supplied list | Medium | FAQ 2 |
| shared taxi vs private taxi | Compare | Supplied list | Medium | Comparison table |
| colombo airport shared taxi; cmb shared transfer; airport to kandy / mirissa / galle | Book a route | Supplied list, taxi share board | Medium | Airport card, links from `/airport-transfer` and airport route pages |
| ella to weligama; yala to mirissa shared taxi | Book a route | Supplied list | Low | Ella and Yala cards |
| colombo airport to mirissa **taxi price** | Private taxi | Autocomplete | Keep separate | Stays on `/taxi/airport-to-mirissa` |

### Hold until LKTaxi confirms the route

Ella to Colombo, Ella to Tangalle, Arugam Bay to Colombo, Arugam Bay to Hiriketiya, Arugam Bay to Trincomalee, Mirissa to Colombo city, Sigiriya to Colombo, Airport to Weligama, Ahangama, Ella or Arugam Bay. The page handles these with "Going somewhere else?" and does not claim them as routes. **Ella to Colombo and Arugam Bay to Colombo are the first two to consider**, as both appear in autocomplete.

### Exclude

- **ride sharing, carpooling, car sharing:** suggestions lead to Uber and legal questions, which is a different service
- **shuttle sri lanka** on its own: suggestions are about buses
- **shared safari:** belongs to the safari service
- **taxi WhatsApp group link:** people looking for a group to join

## 4. One page for each intent, and internal links

Separate shared pages for each route are **not** recommended now. Without confirmed fares, times or pickup places they would be near-copies. Earlier Search Console notes also show many pages "Discovered, not indexed". Build `/taxi/ella-to-yala`-style shared pages only once a route has its own real schedule and price.

| From | Anchor text |
|---|---|
| Menu | Shared Taxi |
| Footer | Shared Taxi Sri Lanka |
| Homepage booking tab (shown after the tab is opened) | See all shared routes and prices |
| `/routes` | shared taxi routes in Sri Lanka |
| `/airport-transfer` | shared taxi from Colombo Airport |
| `/taxi/*` where the shared route is listed (10 pages) | shared taxi between Ella and Yala (Tissamaharama), and so on |

The shared page links back to `/airport-transfer`, `/taxi/ella-to-yala`, `/taxi/airport-to-mirissa`, `/routes` and `/yala-safari`.

## 5. Page copy

The full copy lives in `src/pages/SharedTaxi.tsx` and `src/data/sharedTaxi.ts`.

- **Title (59 characters):** Shared Taxi Sri Lanka: Ella, Kandy, Yala & Airport | LKTaxi
- **Meta description (152):** Share a taxi in Sri Lanka from Ella, Kandy, Yala or Colombo Airport. Pay per person, minimum 2 seats. Send your route and date on WhatsApp for the fare.
- **H1:** Shared Taxi in Sri Lanka
- **Intro:** Share a taxi between Ella, Kandy, Yala, Colombo Airport and the south coast. The fare is per person, so you pay for your seats, not the whole car.
- **H2s:** Check your shared taxi · Popular shared taxi routes in Sri Lanka · How to book a shared taxi · Shared taxi or private taxi? · Shared taxi questions
- **FAQs (6):** cost per person · traveling alone · confirmation · nobody else joins · pickup and drop-off · bags and surfboards

**WhatsApp draft, encoded:**

```
https://wa.me/94784207818?text=Hi%20LKTaxi%2C%20I%20would%20like%20to%20check%20availability%20for%20a%20shared%20taxi.%0A%0APickup%3A%0ADestination%3A%0ADate%3A%0APreferred%20time%3A%0APassengers%3A%0ALuggage%3A
```

The booking form sends the same fields with the route, date and seats filled in.

## 6. 28-day measurement plan

Day 0 is the day the page goes live. Submit the sitemap, request indexing for this one URL, and run `npm run submit:indexnow` for Bing.

| When | Do |
|---|---|
| Day 0 | Confirm the page returns 200, then request indexing |
| Day 7 | Check it is indexed and the chosen canonical is correct |
| Day 14 | First look at queries. Do not change titles yet |
| Day 28 | Full review using the table below |

| Measure | Google | Bing (keep separate) |
|---|---|---|
| Queries, impressions, clicks, click-through rate | Search Console, page = `/shared-taxi-sri-lanka`, by country | Bing Webmaster Tools, same page |
| Wrong page appearing | Search Console, query contains "shared" or "share", by page | Same check |
| WhatsApp clicks | Analytics event `contact_click`, source `SharedTaxiPage_Form`, `SharedTaxiPage_OtherRoute` or `HeroSection_SharedTaxi`, split by traffic source | Same event, Bing organic |
| Confirmed shared enquiries | Log by hand: date, route, travel date, passengers, confirmed yes or no, reason if no | Same log |

A WhatsApp click is a sign of interest, not a booking. Search Console does not report individual visitors, so compare totals only.

At day 28:

- **Impressions but few clicks:** test a title with a real fare once one is confirmed.
- **Clicks but few WhatsApp taps:** the fare is probably missing information; publish it.
- **Enquiries but few confirmed:** review route supply, not SEO.
- **Queries for a held route:** decide whether to offer it.
- With low numbers, wait for more data before deciding.

## 7. LKTaxi must confirm

1. Real fare per person for each route, the currency, and whether both directions cost the same. Then set `SHARED_PRICES_CONFIRMED` to `true`.
2. That every listed route really runs in **both** directions.
3. Departure days and times, or that rides run on request only.
4. What happens if nobody else joins: cancel, pay more, or go anyway.
5. How many travelers are needed for a ride to go.
6. Pickup and drop-off: hotel door or a fixed meeting point. For Yala: Tissamaharama, hotels near the park, or the gate.
7. Bags per person, and surfboard rules.
8. When and how travelers pay, and the cancellation rule.
9. Children and child seats.
10. Driving times. Those without a matching private route page are estimates. Ceylon Hop's times are shorter for Ella to Mirissa (3 h) and Ella to Galle (3 h 15 min), and longer for Yala to Hiriketiya (3 h).
