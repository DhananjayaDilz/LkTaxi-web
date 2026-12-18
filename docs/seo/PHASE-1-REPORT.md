# Phase 1 Report — Technical Foundation

**Date:** 2026-12-18
**Branch:** `ach/feat-advance-seo` (not pushed, not deployed)
**Scope:** backlog tasks 1, 2, 3, 7, 8 and 9 from `docs/seo/KEYWORD-MAP.md` §9. Code only; nothing here needed owner data.

---

## 1. Results

Measured on the prerendered pages with the same method as Phase 0 (see KEYWORD-MAP.md appendix).

| Page group | Pages | Avg words | Unique text | Fewest pages linking in |
|---|---|---|---|---|
| Location pages | 33 → **31** | 889 → 616 | 33% → **49%** | 1 → **4** |
| Route pages (non-airport) | 18 | 1,340 → 723 | 22% → **43%** | 3 → **5** |
| Route pages `airport-to-*` | 13 | 1,332 → 709 | 18% → **37%** | 5 → 4 |
| Homepage | 1 | 1,975 | 40% → 51% | — |
| Blog posts | 10 → **9** | ~1,000 | 96% | 1 → 1 (see §5) |

The unique text on each page is unchanged. The repeated text around it is gone, so Google sees each page's own content as most of the page.

| JavaScript | Before | After |
|---|---|---|
| Main bundle (loads on every page) | 909 KB (267 KB gzip) | **181 KB (60 KB gzip)** |
| Total JS, blog post | ~1,000 KB | **355 KB** |
| Total JS, route page | ~1,000 KB | **545 KB** |
| Total JS, homepage | ~1,000 KB | **586 KB** |

---

## 2. What changed

### Structured data (task 1)
- **New `src/lib/schema.ts`** builds each page's JSON-LD. `scripts/prerender.mjs` and `src/components/PageSEO.tsx` both use it, which removes ~200 lines of duplicated schema code.
- **`index.html` no longer ships the homepage graph on every page.** Each page now has one `@graph`: the business, the website, **its own** `WebPage` (url = canonical), its breadcrumb, and its own service, trip, list or article.
- **Route pages:** `TaxiService` linked to `#localbusiness`, with origin and destination `Place`s and an `AggregateOffer` (LKR low/high) that mirrors the fare table on the page.
- `/routes` and `/blogs` are `CollectionPage` + `ItemList`. Service pages each have their own `Service`. The full business catalogue now appears on the homepage only; other pages carry a short business summary.
- Removed `"contactOption": "TollFree"`, because a mobile number isn't toll-free. Added the Facebook, Instagram and YouTube profiles to `sameAs`.
- Business facts now live in `src/data/business-schema.ts`.

Sample from `/taxi/airport-to-kandy`:

```json
{ "@type": "TaxiService", "@id": "https://www.lktaxi.com/taxi/airport-to-kandy#service",
  "name": "Colombo Airport to Kandy Taxi", "provider": { "@id": "https://www.lktaxi.com/#localbusiness" },
  "areaServed": [ { "@type": "Place", "name": "Colombo Airport (CMB)" }, { "@type": "Place", "name": "Kandy" } ],
  "offers": { "@type": "AggregateOffer", "priceCurrency": "LKR", "lowPrice": 13200, "highPrice": 25300, "offerCount": 5 } }
```

### Duplicate text removed (task 2)
- Route pages: removed `ServicesSection`, the About block and the "trusted taxi Sri Lanka service" paragraph. Kept the reviews.
- Location pages: removed the identical "Why choose our taxi in {name}?" list.
- Route and location pages now show **only their own FAQs**, plus a link to the general FAQ on the homepage (`/#faq`). The 7 general answers had been ~550 repeated words on every page.

### Titles, H1s, descriptions (task 3)
- The airport is now called **"Colombo Airport (CMB)"** in headings and lists; the official Bandaranaike name stays in body text.
- Route H1 is "Colombo Airport to Kandy Taxi". Route title: "Colombo Airport to Kandy Taxi – From US$44 | LKTaxi". Prices come from `fare-estimate.ts`, and short hops under US$10 get no price in the title.
- Route description: distance, time and starting price, ≤ 158 characters.
- Location H1 is "{Place} Taxi & Private Transfers". Descriptions name that place's real onward routes.
- Four blog posts got a short `metaDescription`; their excerpts on the blog cards are unchanged.

### Internal links (task 7)
- **New `src/data/regions.ts`** (shared with the destinations list on `/routes`). Location pages now show nearby routes and a "Nearby Destinations" row, so no location page has fewer than 4 links pointing to it.
- Route pages list up to 6 related routes: the reverse trip first, then routes sharing an end point, then routes near the destination.
- Each blog post ends with a "Plan this trip" box linking to its booking pages (`src/data/blog-links.ts`).
- The footer counts of routes and destinations are now computed instead of hard-coded.

### Page speed (task 8)
- Each page is its own chunk (`src/pages/lazy-pages.tsx`). The build still renders every page in full (`src/pages/eager-pages.ts`). The browser fetches the current page's chunk before hydrating, so the prerendered HTML is reused as is. I checked 8 page types for hydration errors and found none.
- `PageSEO` loads the SEO and schema code only on client-side navigation. On a first visit the prerendered head is already correct, so all blog and route text stays out of the main bundle.
- Removed four global providers that nothing used: React Query, tooltip, and two toast systems (~90 KB).
- Removed two unused files, `src/lib/seo-utils.ts` and `src/data/seoKeywords.ts`.

### Merges and redirects (task 9)
| Old URL | New URL | Content |
|---|---|---|
| `/taxi/ella-rock` | `/taxi/ella` | Became the "Hiking Ella Rock" section (`#ella-rock`), FAQs included |
| `/taxi/little-adams-peak` | `/taxi/ella` | Became the "Little Adam's Peak" section (`#little-adams-peak`) |
| `/blogs/taxi-lanka-srilankan-taxi` | `/blogs/taxi-sri-lanka-guide` | Its 3 unique FAQ answers moved into the guide (`dateModified` 2026-12-18) |
| `/blog/:slug` | `/blogs/:slug` | Was a client-side redirect; now a real 301 |

All four are permanent redirects in `vercel.json`, and internal links were updated. The sitemap now lists 82 URLs (was 85).

---

## 3. Tests

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass |
| `npm test` | **102 passed**. New checks for every public page: one WebPage matching the canonical, one breadcrumb, unique `@id`s, no rating or review without data, no invalid Product. Also: descriptions ≤ 160, `/taxi/*` titles ≤ 65, price shows its currency, every destination is in a region, blog links point at live pages |
| `npm run build` | Pass, 82 pages |
| `npm run test:seo` (Edge) | Pass. New checks: ≤ 1 FAQPage per page, WebPage url = canonical, breadcrumb count, 404 has no schema, the 4 redirects exist and are permanent |
| ESLint on changed files | Clean |
| Hydration and console check, 8 page types | No React errors. Only the external fonts, analytics and Vercel scripts that the local test blocks |

On Windows, run the SEO check with `PLAYWRIGHT_CHANNEL=msedge npm run test:seo`. The bundled Chromium isn't installed.

---

## 4. Needs owner input

New since Phase 0 (all ten are numbered here; the Phase 0 list is in KEYWORD-MAP.md §10):

1. **Two different price lists.** The general FAQ (on the homepage and service pages) and the homepage schema say **Airport → Kandy LKR 25,000–35,000**. The fare table on `/taxi/airport-to-kandy` says **LKR 13,200–25,300**. The Ella page says "Colombo to Ella from LKR 22,000", but the fare table gives LKR 26,400. Which list is right? Route pages no longer show the general FAQ, but the homepage still does. TODO notes are in `src/data/business-schema.ts`.
2. **Are tolls included?** The route-page fare note says "highway tolls and parking are extra". The taxi guide and `llms.txt` say tolls and airport parking are included.
3. **Minimum fare.** Is there one? A 7 km trip currently shows LKR 840.
4. **Blog author.** Can posts be credited to a named person (the founder is already in the schema) instead of "LKTaxi Travel Team"?
5. Everything in KEYWORD-MAP.md §10 is still open, most importantly the **Search Console export**.

---

## 5. Known limits and next steps

- Route and location pages are now 37–49% unique. To pass 60% they need **more route-specific text**, not more cuts. That is Phase 3: route facts, pickup details, the reverse direction and photos.
- Route pages still load the hero booking widget (~114 KB) and the route data. Next step: load the booking form when it scrolls into view or on tap.
- Blog posts still have only one link from other pages, through the blog index. The new "Plan this trip" box links out, not in. Phase 2 money pages should link back to their supporting guides.
- `/airport-transfer`, `/private-driver-sri-lanka`, `/yala-safari` and `/sri-lanka-tour-packages` are still thin (33% unique). That is Phase 2 and needs owner prices.

---

## 6. After deploying

1. Spot-check these live URLs:
   - `/taxi/airport-to-kandy`: the title has the price, and the page source has one `ld+json` with `"url":"https://www.lktaxi.com/taxi/airport-to-kandy"`.
   - `/taxi/ella-rock` redirects to `/taxi/ella` with a **301**.
   - `/blog/airport-taxi-colombo` redirects to `/blogs/airport-taxi-colombo` with a **301**.
   - `/taxi/ella#ella-rock` scrolls to the hiking section.
2. Test 3 URLs in [Google's Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/): homepage, one route, one blog post.
3. In GSC, resubmit `https://www.lktaxi.com/sitemap.xml`. Inspect and request indexing for `/airport-transfer`, `/taxi/airport-to-kandy`, `/taxi/airport-to-galle`, `/taxi/kandy-to-ella` and `/taxi/ella`.
4. Run `npm run submit:indexnow` (Bing, Yandex and others).
5. Watch over 2–4 weeks:
   - GSC **Pages** report: is "Discovered – currently not indexed" going down?
   - **Performance**: are click-through rates on `/taxi/*` going up after the new titles?
   - PageSpeed Insights, mobile: LCP and INP on `/` and one route page.
