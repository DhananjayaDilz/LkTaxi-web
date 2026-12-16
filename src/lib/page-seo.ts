import { blogsData } from "../data/blogs";
import { cruiseHubData, cruisePackages } from "../data/cruisePackages";
import { locations, formatLocationName } from "../data/locations";
import { SHARED_TAXI_IMAGE, SHARED_TAXI_PATH, sharedTaxiFaqs } from "../data/sharedTaxi";
import { popularRoutes, getRouteSlug } from "../data/routes";

export const SITE_URL = "https://www.lktaxi.com";
export const publicPaths = [
  "/",
  "/routes",
  "/blogs",
  "/airport-transfer",
  "/yala-safari",
  "/private-driver-sri-lanka",
  "/sri-lanka-tour-packages",
  SHARED_TAXI_PATH,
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
    title = "Sri Lanka Taxi Routes & 33 Destination Directory | LKTaxi";
    description = "Browse all popular private taxi routes, driving times, and 33 destination guides in Sri Lanka. Fixed rates and 24/7 WhatsApp booking.";
  } else if (path === "/blogs") {
    title = "Sri Lanka Travel Guides & Safari Tips | LKTaxi";
    description = "Plan your Sri Lanka trip with LKTaxi's destination guides, Yala safari information and private transfer booking advice.";
  } else if (path === "/airport-transfer") {
    title = "Colombo Airport Transfers | Fixed-Price Taxi from BIA";
    description = "Pre-book your reliable private transfer from Colombo Airport to anywhere in Sri Lanka. Fixed prices, no hidden fees.";
  } else if (path === "/yala-safari") {
    title = "Yala Safari Booking from Tissamaharama | Private Jeep Tours";
    description = "Book your private Yala National Park safari jeep tour. Experienced trackers, comfortable 4x4 jeeps, and leopard spotting.";
  } else if (path === "/private-driver-sri-lanka") {
    title = "Hire a Private Driver in Sri Lanka | Car with Driver Tours";
    description = "Rent a car with a private English-speaking chauffeur to explore Sri Lanka at your own pace. Sedans and vans available.";
  } else if (path === "/sri-lanka-tour-packages") {
    title = "Sri Lanka Tour Packages | Private Round Tours & Itineraries";
    description = "Discover the best of Sri Lanka with our carefully curated private tour itineraries. South Coast, Cultural Triangle, and more.";
  } else if (path === SHARED_TAXI_PATH) {
    title = "Shared Taxi Sri Lanka: Ella, Kandy, Yala & Airport | LKTaxi";
    description = "Share a taxi in Sri Lanka from Ella, Kandy, Yala or Colombo Airport. Pay per person, minimum 2 seats. Send your route and date on WhatsApp for the fare.";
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
    const origin = route.from === "airport" ? "Colombo Airport" : formatLocationName(route.from);
    const dest = formatLocationName(route.to);
    title = `${origin} to ${dest} Taxi Sri Lanka | Private Transfer | LKTaxi`;
    description = `Book a private taxi from ${origin} to ${dest} with LKTaxi. Reliable taxi Sri Lanka transfers, professional Srilankan taxi drivers, fixed rates & 24/7 WhatsApp booking.`;
  } else if (location) {
    title = `${location === "airport" ? "Colombo Airport" : formatLocationName(location)} Taxi & Private Transfers | LKTaxi`;
    description = `Arrange a private taxi to or from ${formatLocationName(location)} with LKTaxi. Choose a car or van and confirm your journey details and price on WhatsApp.`;
  } else if (noindex) {
    title = "Page Not Found | LKTaxi";
    description = "This page could not be found. Browse LKTaxi's Sri Lanka taxi services and travel guides.";
  }
  const resolvedImage = blog?.coverImage || cruisePkg?.image || (path === SHARED_TAXI_PATH ? SHARED_TAXI_IMAGE : isCruiseHub ? cruiseHubData.image : "/sri-lanka-private-taxi-and-tours-hero.webp");
  return {
    title,
    description,
    canonical: SITE_URL + path,
    noindex,
    image: new URL(resolvedImage, SITE_URL).href,
    type: blog ? "article" : "website",
    sharedTaxi: path === SHARED_TAXI_PATH
      ? { name: "Shared Taxi Sri Lanka", faqs: sharedTaxiFaqs }
      : undefined,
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
