/**
 * Content for /airport-transfer. Prices come from the fare calculator rates
 * (src/lib/route-fares.ts). Pickup facts repeat what the airport taxi guide
 * (/blogs/airport-taxi-colombo) already states; keep the two in step.
 */
import { popularRoutes, getRouteSlug } from "./routes";
import { shortLocationName } from "./route-names";
import { routeContent } from "./route-content";
import { getFareTable, parseDistanceKm, toUSD } from "@/lib/fare-estimate";
import { MINIMUM_FARE_DISTANCE_KM, formatFareRange } from "@/lib/route-fares";

/** Every published route from the airport, nearest first, with per-vehicle prices. */
export const airportFares = popularRoutes
  .filter((r) => r.from === "airport" && routeContent[getRouteSlug(r)])
  .map((r) => {
    const slug = getRouteSlug(r);
    const content = routeContent[slug];
    const km = parseDistanceKm(content.distance);
    const fares = getFareTable(km);
    const price = (type: string) => fares.find((f) => f.type === type)!.lkr;
    return {
      slug,
      destination: shortLocationName(r.to),
      km,
      distance: content.distance,
      duration: content.duration,
      minimumFare: km < MINIMUM_FARE_DISTANCE_KM,
      car: price("Wagonr"),
      sedan: price("Sedan"),
      van: price("KDH"),
    };
  })
  .sort((a, b) => a.km - b.km);

/** Cheapest priced airport transfer (short trips on minimum fare excluded). */
export const cheapestAirportFare = Math.min(...airportFares.filter((f) => !f.minimumFare).map((f) => f.car));
export const cheapestAirportFareUSD = toUSD(cheapestAirportFare);

export const pickupSteps = [
  {
    title: "Send your flight details",
    text: "Before you fly, send your flight number, arrival date, number of passengers and luggage on WhatsApp or through the booking form. We confirm your vehicle and fixed price.",
  },
  {
    title: "We track your flight",
    text: "We follow your flight in real time. If it is delayed or lands in the middle of the night, your driver adjusts the pickup time at no extra waiting charge.",
  },
  {
    title: "Meet your driver in the arrivals hall",
    text: "Your driver waits inside the Bandaranaike International Airport (CMB) arrivals hall, opposite the baggage exit under the 'Welcome to Sri Lanka' sign, holding a nameboard with your name. You get the driver's WhatsApp number before you board.",
  },
  {
    title: "Pay your driver",
    text: "Standard airport pickups and drops need no advance payment; you pay the confirmed price to your driver. Expressway tolls and airport parking are included.",
  },
];

export const airportFaqs = [
  {
    q: "How much is a taxi from Colombo Airport?",
    a: `It depends on where you're going and the vehicle. Colombo city costs ${formatFareRange("airport-to-colombo")}, Kandy ${formatFareRange("airport-to-kandy")}, Galle ${formatFareRange("airport-to-galle")} and Mirissa ${formatFareRange("airport-to-mirissa")}. The lower price is a Suzuki Wagon R and the higher a KDH high-roof van. Short trips such as Negombo are charged a minimum fare.`,
  },
  {
    q: "Where will my driver meet me?",
    a: "Inside the arrivals hall, opposite the baggage exit under the 'Welcome to Sri Lanka' sign, holding a nameboard with your name. You get the driver's WhatsApp number before your flight.",
  },
  {
    q: "What if my flight is delayed or lands at night?",
    a: "We work 24/7 and track your flight. Your driver adjusts the pickup time to your real landing time at no extra waiting charge.",
  },
  {
    q: "Are tolls and parking included?",
    a: "Yes. Expressway tolls and airport parking are included in the price. There are no hidden fees.",
  },
  {
    q: "Do I need to pay in advance?",
    a: "No advance payment is needed for standard airport pickups and drops. You pay your driver. For multi-day tours a 25% advance may be requested.",
  },
  {
    q: "How early should I leave for my departure flight?",
    a: "Airlines advise arriving at CMB at least 3 hours before an international flight. From Colombo, leave 3.5 to 4 hours before departure, and allow more in rush hour. From further away, add the drive time shown in the price table.",
  },
  {
    q: "Can I book a transfer to the airport too?",
    a: "Yes. Every route in the table also runs in the other direction, to the airport, at the same price. Send your hotel and flight time on WhatsApp.",
  },
];
