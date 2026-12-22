/**
 * Structured data for every public page, built from the same data as the page.
 *
 * Used by scripts/prerender.mjs (static HTML) and components/PageSEO.tsx (client
 * navigation), so the two can no longer drift apart. Each page gets one @graph
 * describing itself: the business, the website, this WebPage and its breadcrumb,
 * plus the page's own service, trip or article.
 *
 * Pages that render <FAQSection> emit their FAQPage inline from that component,
 * so FAQ markup here is only for blog and cruise pages, which don't use it.
 */
import { blogsData } from "../data/blogs";
import { BUSINESS_ID, airportServiceNode, businessNode, taxiServiceNode } from "../data/business-schema";
import { cruiseHubData } from "../data/cruisePackages";
import { formatLocationName } from "../data/locations";
import { getRouteNames } from "../data/route-names";
import { popularRoutes, getRouteSlug } from "../data/routes";
import { routeContent } from "../data/route-content";
import { driverVehicles } from "../data/private-driver";
import { getFareTable, parseDistanceKm } from "./fare-estimate";
import { MINIMUM_FARE_DISTANCE_KM, getRouteFareRange } from "./route-fares";
import { airportFares } from "../data/airport-transfer";
import { SITE_URL, getPageSEO } from "./page-seo";

type Node = Record<string, unknown>;

const WEBSITE_ID = `${SITE_URL}/#website`;
const provider = { "@id": BUSINESS_ID };

/** The fields other pages need to identify the business, without the full catalogue. */
const businessSummary: Node = (() => {
  const b = businessNode as unknown as Node;
  const keep = ["@type", "@id", "name", "alternateName", "url", "logo", "telephone", "email", "priceRange", "address", "geo", "hasMap", "openingHoursSpecification", "sameAs"];
  const summary: Node = Object.fromEntries(keep.filter(k => k in b).map(k => [k, b[k]]));
  summary.image = (b.image as Node[])[0];
  return summary;
})();

const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "LKTaxi",
  alternateName: "LK Taxi Sri Lanka",
  url: `${SITE_URL}/`,
  publisher: provider,
  inLanguage: "en",
};

const faqPage = (id: string, faqs: { q: string; a: string }[]): Node => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const stripBrand = (title: string) => title.replace(/\s*[|–-]\s*(From US\$\d+\s*\|\s*)?LKTaxi$/, "").replace(/\s*\|\s*Private Transfer$/, "").trim();

const SERVICE_PAGES: Record<string, string> = {
  "/airport-transfer": "Colombo Airport Transfers",
  "/yala-safari": "Yala Safari",
  "/private-driver-sri-lanka": "Private Driver Hire",
  "/sri-lanka-tour-packages": "Sri Lanka Tour Packages",
  "/quick-book": "Quick Booking",
};

function breadcrumbTrail(path: string, seo: ReturnType<typeof getPageSEO>): { name: string; url: string }[] {
  const home = { name: "Home", url: `${SITE_URL}/` };
  const here = (name: string) => ({ name, url: seo.canonical });
  if (path === "/routes") return [home, here("Taxi Routes & Destinations")];
  if (path.startsWith("/taxi/")) return [home, { name: "Taxi Routes", url: `${SITE_URL}/routes` }, here(stripBrand(seo.title))];
  if (path === "/blogs") return [home, here("Travel Blog")];
  if (path.startsWith("/blogs/")) return [home, { name: "Travel Blog", url: `${SITE_URL}/blogs` }, here(seo.blog?.title ?? stripBrand(seo.title))];
  if (path === cruiseHubData.path) return [home, here("Hambantota Shore Excursions")];
  if (path.startsWith(`${cruiseHubData.path}/`)) {
    return [home, { name: "Hambantota Shore Excursions", url: `${SITE_URL}${cruiseHubData.path}` }, here(seo.cruise?.shortName ?? stripBrand(seo.title))];
  }
  return [home, here(SERVICE_PAGES[path] ?? stripBrand(seo.title))];
}

function routeServiceNode(slug: string, seo: ReturnType<typeof getPageSEO>): Node | undefined {
  const route = popularRoutes.find(r => getRouteSlug(r) === slug);
  if (!route) return undefined;
  const { origin, dest } = getRouteNames(route);
  const content = routeContent[slug];
  const km = content ? parseDistanceKm(content.distance) : 0;
  // No price for short trips: they are charged a minimum fare that is not published yet.
  const fares = km >= MINIMUM_FARE_DISTANCE_KM ? getFareTable(km) : [];
  const node: Node = {
    "@type": "TaxiService",
    "@id": `${seo.canonical}#service`,
    name: `${origin} to ${dest} Taxi`,
    serviceType: "Private transfer",
    description: seo.description,
    url: seo.canonical,
    provider,
    areaServed: [
      { "@type": "Place", name: formatLocationName(route.from) },
      { "@type": "Place", name: formatLocationName(route.to) },
    ],
  };
  if (fares.length > 0) {
    // Mirrors the "Estimated Taxi Fares" table on the page, one price per vehicle.
    node.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "LKR",
      lowPrice: Math.min(...fares.map(f => f.lkr)),
      highPrice: Math.max(...fares.map(f => f.lkr)),
      offerCount: fares.length,
    };
  }
  return node;
}

function pageNodes(path: string, seo: ReturnType<typeof getPageSEO>): Node[] {
  if (path === "/") return [taxiServiceNode as unknown as Node];
  if (path === "/airport-transfer") {
    // Replace the generic catalogue with the destinations and prices in the page's table.
    return [{
      ...(airportServiceNode as unknown as Node),
      description: seo.description,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Colombo Airport transfers",
        itemListElement: airportFares.map(f => ({
          "@type": "Offer",
          url: `${SITE_URL}/taxi/${f.slug}`,
          itemOffered: { "@type": "TaxiService", name: `Colombo Airport to ${f.destination} Taxi`, provider },
          ...(f.minimumFare
            ? { description: "Short trip: minimum fare, confirmed on WhatsApp." }
            : { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "LKR", minPrice: f.car, maxPrice: getRouteFareRange(f.slug).high } }),
        })),
      },
    }];
  }
  if (path === "/yala-safari") {
    return [{
      "@type": "Service",
      "@id": `${seo.canonical}#service`,
      name: "Yala National Park Jeep Safari",
      serviceType: "Wildlife safari",
      description: seo.description,
      url: seo.canonical,
      // Safaris are run by our friend company; LKTaxi provides the transfers to Yala.
      provider: { "@type": "Organization", name: "Yala Park Safari", url: "https://yalaparksafari.com/" },
      areaServed: { "@type": "Place", name: "Yala National Park", sameAs: "https://en.wikipedia.org/wiki/Yala_National_Park" },
    }];
  }
  if (path === "/private-driver-sri-lanka") {
    return [{
      "@type": "Service",
      "@id": `${seo.canonical}#service`,
      name: "Private Driver Hire in Sri Lanka",
      serviceType: "Chauffeur service",
      description: seo.description,
      url: seo.canonical,
      provider,
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      // One offer per vehicle, matching the day-rate table on the page.
      offers: driverVehicles.map(v => ({
        "@type": "Offer",
        name: `${v.name} with driver`,
        priceSpecification: { "@type": "UnitPriceSpecification", price: v.perDay, priceCurrency: "LKR", unitText: "day" },
      })),
    }];
  }
  if (path === "/sri-lanka-tour-packages") {
    return [{ "@type": "TouristTrip", "@id": `${seo.canonical}#trip`, name: "Sri Lanka Private Tour Packages", description: seo.description, provider }];
  }
  if (path === "/routes") {
    return [{
      "@type": "ItemList",
      "@id": `${seo.canonical}#list`,
      name: "Sri Lanka private taxi routes",
      itemListElement: popularRoutes.map((r, i) => {
        const { origin, dest } = getRouteNames(r);
        return { "@type": "ListItem", position: i + 1, name: `${origin} to ${dest} Taxi`, url: `${SITE_URL}/taxi/${getRouteSlug(r)}` };
      }),
    }];
  }
  if (path === "/blogs") {
    return [{
      "@type": "ItemList",
      "@id": `${seo.canonical}#list`,
      name: "Sri Lanka travel guides",
      itemListElement: blogsData.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.title, url: `${SITE_URL}/blogs/${b.slug}` })),
    }];
  }
  if (path.startsWith("/taxi/")) {
    const slug = path.slice("/taxi/".length);
    if (slug.includes("-to-")) return [routeServiceNode(slug, seo)].filter(Boolean) as Node[];
    return [{
      "@type": "TaxiService",
      "@id": `${seo.canonical}#service`,
      name: stripBrand(seo.title),
      serviceType: "Private taxi and transfers",
      description: seo.description,
      url: seo.canonical,
      provider,
      areaServed: { "@type": "Place", name: formatLocationName(slug) },
    }];
  }
  if (seo.blog) {
    const b = seo.blog;
    const nodes: Node[] = [{
      "@type": "BlogPosting",
      "@id": `${seo.canonical}#article`,
      headline: b.title,
      description: b.excerpt,
      image: seo.image,
      datePublished: b.date,
      dateModified: b.dateModified,
      author: { "@type": "Organization", name: b.author, url: `${SITE_URL}/` },
      publisher: provider,
      about: provider,
      mainEntityOfPage: { "@id": `${seo.canonical}#webpage` },
      inLanguage: "en",
    }];
    if (b.faqs && b.faqs.length > 0) nodes.push(faqPage(`${seo.canonical}#faq`, b.faqs));
    return nodes;
  }
  if (seo.cruise) {
    const c = seo.cruise;
    const nodes: Node[] = [{
      "@type": "TouristTrip",
      "@id": `${seo.canonical}#trip`,
      name: c.name,
      description: seo.description,
      touristType: "Cruise Ship Passenger",
      provider,
      itinerary: {
        "@type": "ItemList",
        itemListElement: c.itineraryPlaces.map((place, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Place", name: place } })),
      },
    }];
    if (c.faqs.length > 0) nodes.push(faqPage(`${seo.canonical}#faq`, c.faqs));
    return nodes;
  }
  return [];
}

/** JSON-LD for a path, or null for pages that should carry none (404). */
export function buildPageSchema(pathname: string): Node | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const seo = getPageSEO(path);
  if (seo.noindex) return null;

  const isHome = path === "/";
  const collection = path === "/routes" || path === "/blogs" || path === cruiseHubData.path;
  const webPage: Node = {
    "@type": collection ? "CollectionPage" : "WebPage",
    "@id": `${seo.canonical}#webpage`,
    url: seo.canonical,
    name: seo.title,
    description: seo.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: provider,
    primaryImageOfPage: { "@type": "ImageObject", url: seo.image },
    inLanguage: "en",
  };
  const graph: Node[] = [isHome ? (businessNode as unknown as Node) : businessSummary, website, webPage];

  if (!isHome) {
    webPage.breadcrumb = { "@id": `${seo.canonical}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${seo.canonical}#breadcrumb`,
      itemListElement: breadcrumbTrail(path, seo).map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: b.url })),
    });
  }
  graph.push(...pageNodes(path, seo));
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Serialised for a <script type="application/ld+json"> element. */
export const serializeSchema = (schema: Node) => JSON.stringify(schema).replace(/</g, "\\u003c");
