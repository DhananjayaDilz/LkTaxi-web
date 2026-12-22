import { blogsData } from "../data/blogs";
import { cruiseHubData, cruisePackages } from "../data/cruisePackages";
import { locations, formatLocationName } from "../data/locations";
import { popularRoutes, getRouteSlug } from "../data/routes";
import { routeContent } from "../data/route-content";
import { getRouteNames } from "../data/route-names";
import { formatLKR, getFareTable, parseDistanceKm, USD_TO_LKR } from "./fare-estimate";
import { lowestDayRate } from "../data/private-driver";
import { MINIMUM_FARE_DISTANCE_KM, formatStartingFare } from "./route-fares";
import { cheapestAirportFareUSD } from "../data/airport-transfer";

/** Google shows roughly 155-160 characters of a description; keep the first option that fits. */
const MAX_DESCRIPTION = 158;
const firstThatFits = (...options: string[]) => options.find(o => o.length <= MAX_DESCRIPTION) ?? options[options.length - 1];

/** Cheapest vehicle on the route page's fare table, if the route has a known distance. */
export function getRouteStartingFare(slug: string) {
  const content = routeContent[slug];
  if (!content) return undefined;
  const km = parseDistanceKm(content.distance);
  // Short trips are charged a minimum fare, so a per-km price would understate them.
  if (km < MINIMUM_FARE_DISTANCE_KM) return undefined;
  const [cheapest] = getFareTable(km);
  return cheapest ? { lkr: cheapest.lkr, usd: cheapest.usd, distance: content.distance, duration: content.duration } : undefined;
}

export const SITE_URL = "https://www.lktaxi.com";
export const publicPaths = [
  "/",
  "/routes",
  "/blogs",
  "/airport-transfer",
  "/yala-safari",
  "/private-driver-sri-lanka",
  "/sri-lanka-tour-packages",
  cruiseHubData.path,
  ...cruisePackages.map(p => `${cruiseHubData.path}/${p.slug}`),
  ...locations.map(l => `/taxi/${l}`),
  ...popularRoutes.map(r => `/taxi/${getRouteSlug(r)}`),
  ...blogsData.map(b => `/blogs/${b.slug}`)
];

export function getPageSEO(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const slug = path.split("/").pop();
  const blog = path.startsWith("/blogs/") ? blogsData.find(b => b.slug === slug) : undefined;
  const isCruiseHub = path === cruiseHubData.path;
  const cruisePkg = path.startsWith(`${cruiseHubData.path}/`)
    ? cruisePackages.find(p => p.slug === slug)
    : undefined;
  const route = popularRoutes.find(r => path === `/taxi/${getRouteSlug(r)}`);
  const location = locations.find(l => path === `/taxi/${l}`);
  const noindex = !publicPaths.includes(path);
  let title = "Sri Lanka Private Taxi & Airport Transfers | LKTaxi";
  let description = "Book a private taxi in Sri Lanka with LKTaxi. Colombo airport transfers, hotel transfers, private tours and Yala safaris. Request your quote on WhatsApp.";
  if (path === "/routes") {
    title = "Sri Lanka Taxi Routes, Fares & Driving Times | LKTaxi";
    description = `Compare ${popularRoutes.length} private taxi routes and ${locations.length} destination guides in Sri Lanka, with distances, driving times and estimated fares. 24/7 WhatsApp booking.`;
  } else if (path === "/blogs") {
    title = "Sri Lanka Travel Guides & Safari Tips | LKTaxi";
    description = "Plan your Sri Lanka trip with LKTaxi's destination guides, Yala safari information and private transfer booking advice.";
  } else if (path === "/airport-transfer") {
    title = `Colombo Airport Taxi & Transfers – From US$${cheapestAirportFareUSD} | LKTaxi`;
    description = firstThatFits(
      `Pre-booked taxi from Colombo Airport (CMB): driver waits in arrivals with your name, flight tracked, tolls and parking included. Kandy from ${formatStartingFare("airport-to-kandy")}.`,
      `Colombo Airport (CMB) taxi: driver meets you in arrivals, flight tracked, tolls and parking included. Kandy from ${formatStartingFare("airport-to-kandy")}.`,
    );
  } else if (path === "/yala-safari") {
    title = "Yala Safari Booking | Jeep Safaris with Yala Park Safari";
    description = "Book a full day, half day or shared Yala National Park jeep safari with our friend company Yala Park Safari, plus a private LKTaxi transfer to Yala.";
  } else if (path === "/private-driver-sri-lanka") {
    const usd = Math.round(lowestDayRate / USD_TO_LKR);
    title = `Private Driver Sri Lanka – From US$${usd}/Day, All-Inclusive | LKTaxi`;
    description = `Car with an English-speaking driver in Sri Lanka from ${formatLKR(lowestDayRate)} (about US$${usd}) a day. Driver's food, stay, fuel and tolls included. No km limit.`;
  } else if (path === "/sri-lanka-tour-packages") {
    title = "Sri Lanka Tour Packages | Private Round Tours & Itineraries";
    description = "Discover the best of Sri Lanka with our carefully curated private tour itineraries. South Coast, Cultural Triangle, and more.";
  } else if (isCruiseHub) {
    title = cruiseHubData.seoTitle;
    description = cruiseHubData.metaDescription;
  } else if (cruisePkg) {
    title = cruisePkg.seoTitle;
    description = cruisePkg.metaDescription;
  } else if (blog) {
    title = blog.seoTitle || `${blog.title} | LKTaxi`;
    description = blog.metaDescription || blog.excerpt;
  } else if (route) {
    const { origin, dest } = getRouteNames(route);
    const fare = getRouteStartingFare(getRouteSlug(route));
    // A headline price only helps on real transfers; a US$3 hop would read as bait.
    title = fare && fare.usd >= 10
      ? `${origin} to ${dest} Taxi – From US$${fare.usd} | LKTaxi`
      : `${origin} to ${dest} Taxi | Private Transfer | LKTaxi`;
    description = fare
      ? firstThatFits(
          `Private taxi from ${origin} to ${dest}: ${fare.distance}, about ${fare.duration}. Cars and vans from ${formatLKR(fare.lkr)} (about US$${fare.usd}). Book on WhatsApp 24/7.`,
          `${origin} to ${dest} taxi: ${fare.distance}, about ${fare.duration}. Cars and vans from ${formatLKR(fare.lkr)} (~US$${fare.usd}). Book on WhatsApp 24/7.`,
          `${origin} to ${dest} taxi: ${fare.distance}, ~${fare.duration}, from ${formatLKR(fare.lkr)}. Book on WhatsApp 24/7.`,
        )
      : `Private taxi from ${origin} to ${dest} with an English-speaking driver. Confirm your car or van and price on WhatsApp, 24/7.`;
  } else if (location) {
    const placeName = location === "airport" ? "Colombo Airport" : formatLocationName(location);
    // Name real onward destinations so each description differs, not just the place name.
    const onward = popularRoutes
      .filter(r => r.from === location || r.to === location)
      .map(r => getRouteNames(r)[r.from === location ? "dest" : "origin"])
      .filter((n, i, all) => all.indexOf(n) === i)
      .slice(0, 3);
    title = `${placeName} Taxi & Private Transfers | LKTaxi`;
    description = onward.length > 0
      ? firstThatFits(
          `Private taxi in ${placeName} and transfers to ${onward.join(", ")} and across Sri Lanka. Cars and vans with English-speaking drivers. Book on WhatsApp 24/7.`,
          `${placeName} taxi: transfers to ${onward.join(", ")} and across Sri Lanka. Cars and vans, English-speaking drivers, WhatsApp 24/7.`,
        )
      : `${placeName} taxi: private transfers to Colombo Airport, the south coast and hill country. Cars and vans, English-speaking drivers, WhatsApp 24/7.`;
  } else if (noindex) {
    title = "Page Not Found | LKTaxi";
    description = "This page could not be found. Browse LKTaxi's Sri Lanka taxi services and travel guides.";
  }
  const resolvedImage = blog?.coverImage || cruisePkg?.image || (isCruiseHub ? cruiseHubData.image : "/sri-lanka-private-taxi-and-tours-hero.webp");
  return {
    title,
    description,
    canonical: SITE_URL + path,
    noindex,
    image: new URL(resolvedImage, SITE_URL).href,
    type: blog ? "article" : "website",
    cruise: isCruiseHub
      ? {
          isHub: true,
          name: cruiseHubData.h1,
          shortName: "Hambantota Shore Excursions",
          itineraryPlaces: cruiseHubData.itineraryPlaces,
          faqs: cruiseHubData.faqs,
        }
      : cruisePkg
      ? {
          isHub: false,
          name: cruisePkg.name,
          shortName: cruisePkg.shortName,
          itineraryPlaces: cruisePkg.itineraryPlaces,
          faqs: cruisePkg.faqs,
        }
      : undefined,
    blog: blog
      ? {
          title: blog.title,
          excerpt: blog.metaDescription || blog.excerpt,
          date: blog.date,
          dateModified: blog.dateModified || blog.date,
          author: blog.author,
          faqs: blog.faqs,
        }
      : undefined,
  };
}
