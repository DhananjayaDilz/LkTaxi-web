/**
 * Single source of truth for the shared taxi service: routes, prices and booking rules.
 * The booking tab, the /shared-taxi-sri-lanka page, the SEO data and the WhatsApp
 * message all read from here.
 */

export const SHARED_TAXI_PATH = "/shared-taxi-sri-lanka";
/** Page hero, also used as the preview image when the page is shared. */
export const SHARED_TAXI_IMAGE = "/shared-taxi-sri-lanka-lk-taxi.webp";

/** Every booking needs at least this many seats. Prices are per seat (per person). */
export const MIN_SEATS = 2;
/** Larger groups are better served by a private van, so the form stops here. */
export const MAX_SEATS = 8;

/**
 * TODO before launch: every `pricePerSeat` below is a SAMPLE value.
 * Replace them with real prices, then set this to `true`.
 * While it is `false` the samples show on the local dev server only. The live
 * site asks travelers to request the fare, so made-up prices are never indexed
 * by search engines or sent in a WhatsApp message.
 */
export const SHARED_PRICES_CONFIRMED: boolean = false;
export const SHOW_SHARED_PRICES = SHARED_PRICES_CONFIRMED || import.meta.env.DEV;

export const sharedPlaces = {
  airport: "Colombo Airport (CMB)",
  kandy: "Kandy",
  sigiriya: "Sigiriya",
  dambulla: "Dambulla",
  "nuwara-eliya": "Nuwara Eliya",
  "nanu-oya": "Nanu Oya Station",
  ella: "Ella",
  udawalawe: "Udawalawe",
  yala: "Yala (Tissamaharama)",
  "arugam-bay": "Arugam Bay",
  hiriketiya: "Hiriketiya",
  mirissa: "Mirissa",
  weligama: "Weligama",
  galle: "Galle",
} as const;

export type SharedPlace = keyof typeof sharedPlaces;

export interface SharedRoute {
  from: SharedPlace;
  to: SharedPlace;
  /** Approximate driving time. */
  duration: string;
  /** US dollars, per person, one way. */
  pricePerSeat: number;
}

/** Each route runs in both directions at the same price, so list it only once. */
export const sharedRoutes: SharedRoute[] = [
  { from: "airport", to: "kandy", duration: "3.5-4 hours", pricePerSeat: 20 },
  { from: "airport", to: "sigiriya", duration: "3.5-4 hours", pricePerSeat: 25 },
  { from: "airport", to: "galle", duration: "2-2.5 hours", pricePerSeat: 25 },
  { from: "airport", to: "mirissa", duration: "3-3.5 hours", pricePerSeat: 30 },
  { from: "kandy", to: "sigiriya", duration: "2-2.5 hours", pricePerSeat: 15 },
  { from: "kandy", to: "dambulla", duration: "2-2.5 hours", pricePerSeat: 15 },
  { from: "kandy", to: "nuwara-eliya", duration: "2.5-3 hours", pricePerSeat: 15 },
  { from: "kandy", to: "ella", duration: "3.5-4.5 hours", pricePerSeat: 25 },
  { from: "nanu-oya", to: "nuwara-eliya", duration: "15-20 minutes", pricePerSeat: 5 },
  { from: "nanu-oya", to: "ella", duration: "2-2.5 hours", pricePerSeat: 15 },
  { from: "ella", to: "yala", duration: "3-3.5 hours", pricePerSeat: 15 },
  { from: "ella", to: "udawalawe", duration: "2-2.5 hours", pricePerSeat: 15 },
  { from: "ella", to: "hiriketiya", duration: "3-3.5 hours", pricePerSeat: 20 },
  { from: "ella", to: "mirissa", duration: "3.5-4 hours", pricePerSeat: 20 },
  { from: "ella", to: "weligama", duration: "3.5-4 hours", pricePerSeat: 20 },
  { from: "ella", to: "galle", duration: "4-4.5 hours", pricePerSeat: 25 },
  { from: "ella", to: "arugam-bay", duration: "3-3.5 hours", pricePerSeat: 20 },
  { from: "yala", to: "hiriketiya", duration: "1.5-2 hours", pricePerSeat: 15 },
  { from: "yala", to: "mirissa", duration: "2.5-3 hours", pricePerSeat: 15 },
  { from: "yala", to: "weligama", duration: "2.5-3 hours", pricePerSeat: 15 },
  { from: "yala", to: "galle", duration: "3-3.5 hours", pricePerSeat: 20 },
  { from: "yala", to: "arugam-bay", duration: "3.5-4 hours", pricePerSeat: 25 },
];

/**
 * Starting points used to group the route list, in display order. Ella leads
 * because most shared taxi searches start there (docs/seo/SHARED-TAXI-SEO.md).
 */
export const sharedHubs: { place: SharedPlace; image?: string }[] = [
  { place: "ella", image: "/places-ella-nine-arch.webp" },
  { place: "airport", image: "/colombo-airport-cmb-arrivals-terminal.webp" },
  { place: "kandy", image: "/places-kandy-temple.webp" },
  { place: "nanu-oya" },
  { place: "yala", image: "/mahindra-bolero-safari-jeep-yala.webp" },
];

/** What the traveler has picked so far. */
export interface SharedTrip {
  from: SharedPlace | "";
  to: SharedPlace | "";
}

/** Most travelers start at the airport, so save them one tap. */
export const DEFAULT_SHARED_TRIP: SharedTrip = { from: "airport", to: "" };

/** Find a route in either direction. */
export function findSharedRoute({ from, to }: SharedTrip): SharedRoute | undefined {
  return sharedRoutes.find(
    (route) =>
      (route.from === from && route.to === to) || (route.from === to && route.to === from),
  );
}

/** Every place reachable from `from`, in display order. */
export function getSharedDestinations(from: SharedPlace | ""): SharedPlace[] {
  return (Object.keys(sharedPlaces) as SharedPlace[]).filter((to) => findSharedRoute({ from, to }));
}

/** Change the pickup, keeping the destination only while that route still exists. */
export function changeSharedPickup(trip: SharedTrip, from: SharedPlace): SharedTrip {
  if (findSharedRoute({ from, to: trip.to })) return { from, to: trip.to };
  const destinations = getSharedDestinations(from);
  return { from, to: destinations.length === 1 ? destinations[0] : "" };
}

export const formatSeats = (seats: number) => `${seats} ${seats === 1 ? "seat" : "seats"}`;

export const formatSharedPrice = (amount: number) => `US$ ${amount.toLocaleString("en-US")}`;

export interface SharedBooking {
  from: SharedPlace;
  to: SharedPlace;
  pricePerSeat: number;
  /** Already formatted for display, e.g. "Sun, 20 December 2026". */
  date: string;
  seats: number;
  pickupDetails?: string;
}

export function buildSharedTaxiMessage(
  { from, to, pricePerSeat, date, seats, pickupDetails }: SharedBooking,
  pricesConfirmed = SHARED_PRICES_CONFIRMED,
): string {
  const details = pickupDetails?.trim();
  const price = `💵 Price: ${formatSharedPrice(pricePerSeat)} x ${formatSeats(seats)} = ${formatSharedPrice(pricePerSeat * seats)}`;
  return [
    "🚐 *Shared Taxi Request - LKTaxi*",
    "",
    `📍 From: ${sharedPlaces[from]}`,
    `📍 To: ${sharedPlaces[to]}`,
    `📅 Date: ${date}`,
    `💺 Passengers (seats): ${seats}`,
    ...(details ? [`🏨 Hotel / flight: ${details}`] : []),
    "🕐 Preferred time:",
    "🧳 Luggage:",
    ...(pricesConfirmed ? [price] : []),
    "",
    pricesConfirmed
      ? "Is this available? Please confirm my seats and pickup time."
      : "Is this available? Please send me the fare per person and pickup time.",
  ].join("\n");
}

/** Plain enquiry for travelers who skip the form or need a route that is not listed. */
export const SHARED_TAXI_ENQUIRY = [
  "Hi LKTaxi, I would like to check availability for a shared taxi.",
  "",
  "Pickup:",
  "Destination:",
  "Date:",
  "Preferred time:",
  "Passengers:",
  "Luggage:",
].join("\n");

export const sharedTaxiFaqs: { q: string; a: string }[] = [
  {
    q: "How much does a shared taxi cost per person in Sri Lanka?",
    a: "The fare is per person, one way, and depends on your route. Send us your pickup, destination, date, preferred time, number of passengers and luggage on WhatsApp, and we will reply with the fare for your trip.",
  },
  {
    q: "Can I book a shared taxi if I travel alone?",
    a: `No, you cannot book a single seat. Each booking needs a minimum of ${MIN_SEATS} seats for your travel date. If you travel alone, you can book ${MIN_SEATS} seats or choose a private taxi.`,
  },
  {
    q: "How is my shared taxi confirmed?",
    a: "Your WhatsApp message is a request, not a booking. Your ride is confirmed only when our team replies to agree the fare, seats, pickup place and pickup time with you.",
  },
  {
    q: "What happens if nobody else joins the ride?",
    a: "Ask us this when you send your request. We will explain your options for that route and date before you agree to anything.",
  },
  {
    q: "Where will I be picked up and dropped off?",
    a: "Send your hotel name or flight number and we will agree the pickup and drop-off places on WhatsApp. For Yala, tell us if you need a Tissamaharama hotel, a hotel near the park or a safari meeting point.",
  },
  {
    q: "Can I bring large bags or a surfboard?",
    a: "Tell us how many bags you have, and mention surfboards or other large items, so we can check there is space before we confirm your ride.",
  },
];
