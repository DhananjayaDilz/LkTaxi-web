import { TOUR_RATE_INCLUSIONS, tourPricing } from "./pricing";
import { USD_TO_LKR } from "@/lib/fare-estimate";

/**
 * Content for /private-driver-sri-lanka.
 * Day rates and inclusions are owner-confirmed (2026-12-18); see tourPricing.
 * Drive times match src/data/route-content.ts; passengers and luggage match src/data/vehicleGallery.ts.
 */

export const driverVehicles = [
  { name: "Wagon R", detail: "Suzuki Wagon R", passengers: "1-3", luggage: "2 standard suitcases" },
  { name: "Sedan", detail: "Toyota Prius / Axio", passengers: "1-4", luggage: "3 large suitcases" },
  { name: "KDH Flat Roof", detail: "Toyota KDH van", passengers: "5-9", luggage: "6-8 suitcases" },
  { name: "KDH High Roof", detail: "Toyota KDH high-roof van", passengers: "7-12", luggage: "8-12 large suitcases" },
].map((v) => ({ ...v, perDay: tourPricing[v.name], usdPerDay: Math.round(tourPricing[v.name] / USD_TO_LKR) }));

export const lowestDayRate = Math.min(...driverVehicles.map((v) => v.perDay));
export const highestDayRate = Math.max(...driverVehicles.map((v) => v.perDay));

export interface ItineraryDay {
  title: string;
  /** Route or destination page for this leg, when one exists. */
  link?: { to: string; label: string };
}

export interface SampleItinerary {
  id: string;
  days: number;
  name: string;
  summary: string;
  plan: ItineraryDay[];
}

export const sampleItineraries: SampleItinerary[] = [
  {
    id: "itinerary-5-days",
    days: 5,
    name: "5 days: Cultural Triangle & Kandy",
    summary: "Ancient cities and Sri Lanka's cultural capital, starting and ending at Colombo Airport.",
    plan: [
      { title: "Colombo Airport to Sigiriya (about 3.5-4 hours)", link: { to: "/taxi/airport-to-sigiriya", label: "Airport to Sigiriya" } },
      { title: "Climb Sigiriya Rock, then the Dambulla cave temple", link: { to: "/taxi/sigiriya", label: "Sigiriya" } },
      { title: "Sigiriya to Kandy (about 2-2.5 hours)", link: { to: "/taxi/kandy-to-sigiriya", label: "Kandy and Sigiriya" } },
      { title: "Kandy: Temple of the Tooth, Kandy Lake, Peradeniya gardens", link: { to: "/taxi/kandy", label: "Kandy" } },
      { title: "Kandy to Colombo Airport for your flight", link: { to: "/taxi/airport-to-kandy", label: "Airport and Kandy" } },
    ],
  },
  {
    id: "itinerary-7-days",
    days: 7,
    name: "7 days: Classic Sri Lanka loop",
    summary: "Rock fortress, temples, tea country, Ella and a Yala safari in one week.",
    plan: [
      { title: "Colombo Airport to Sigiriya", link: { to: "/taxi/airport-to-sigiriya", label: "Airport to Sigiriya" } },
      { title: "Sigiriya Rock and Dambulla cave temple", link: { to: "/taxi/sigiriya", label: "Sigiriya" } },
      { title: "Sigiriya to Kandy", link: { to: "/taxi/kandy-to-sigiriya", label: "Kandy and Sigiriya" } },
      { title: "Kandy to Nuwara Eliya through the tea estates", link: { to: "/taxi/nuwara-eliya", label: "Nuwara Eliya" } },
      { title: "Nuwara Eliya to Ella (about 1.5-2 hours)", link: { to: "/taxi/nuwara-eliya-to-ella", label: "Nuwara Eliya to Ella" } },
      { title: "Ella to Yala (about 3-3.5 hours) and an afternoon safari", link: { to: "/taxi/ella-to-yala", label: "Ella to Yala" } },
      { title: "Yala to Colombo Airport (about 4-4.5 hours)", link: { to: "/taxi/airport-to-yala", label: "Airport and Yala" } },
    ],
  },
  {
    id: "itinerary-10-days",
    days: 10,
    name: "10 days: Culture, hills, safari and beach",
    summary: "The 7-day loop plus the south coast: Mirissa, Galle Fort and Unawatuna.",
    plan: [
      { title: "Colombo Airport to Sigiriya", link: { to: "/taxi/airport-to-sigiriya", label: "Airport to Sigiriya" } },
      { title: "Sigiriya Rock and Dambulla cave temple", link: { to: "/taxi/sigiriya", label: "Sigiriya" } },
      { title: "Sigiriya to Kandy", link: { to: "/taxi/kandy-to-sigiriya", label: "Kandy and Sigiriya" } },
      { title: "Kandy to Nuwara Eliya", link: { to: "/taxi/nuwara-eliya", label: "Nuwara Eliya" } },
      { title: "Nuwara Eliya to Ella", link: { to: "/taxi/nuwara-eliya-to-ella", label: "Nuwara Eliya to Ella" } },
      { title: "Ella: Nine Arch Bridge and Little Adam's Peak", link: { to: "/taxi/ella", label: "Ella" } },
      { title: "Ella to Yala and an afternoon safari", link: { to: "/yala-safari", label: "Yala safari" } },
      { title: "Yala to Mirissa (about 2.5-3 hours)", link: { to: "/taxi/mirissa-to-yala", label: "Mirissa and Yala" } },
      { title: "Mirissa to Galle Fort and Unawatuna", link: { to: "/taxi/unawatuna-to-mirissa", label: "Unawatuna and Mirissa" } },
      { title: "Galle to Colombo Airport (about 2-2.5 hours)", link: { to: "/taxi/airport-to-galle", label: "Airport and Galle" } },
    ],
  },
  {
    id: "itinerary-14-days",
    days: 14,
    name: "14 days: The whole island at an easy pace",
    summary: "Adds the ancient capitals of Anuradhapura and Polonnaruwa and more time at the beach.",
    plan: [
      { title: "Colombo Airport to Negombo: rest after your flight", link: { to: "/taxi/airport-to-negombo", label: "Airport to Negombo" } },
      { title: "Negombo to Anuradhapura, the first ancient capital", link: { to: "/taxi/anuradhapura", label: "Anuradhapura" } },
      { title: "Anuradhapura to Sigiriya", link: { to: "/taxi/sigiriya", label: "Sigiriya" } },
      { title: "Day trip to Polonnaruwa", link: { to: "/taxi/polonnaruwa", label: "Polonnaruwa" } },
      { title: "Sigiriya Rock and Dambulla cave temple", link: { to: "/taxi/dambulla", label: "Dambulla" } },
      { title: "Sigiriya to Kandy", link: { to: "/taxi/kandy-to-sigiriya", label: "Kandy and Sigiriya" } },
      { title: "Kandy: temples, lake and botanical gardens", link: { to: "/taxi/kandy", label: "Kandy" } },
      { title: "Kandy to Nuwara Eliya", link: { to: "/taxi/nuwara-eliya", label: "Nuwara Eliya" } },
      { title: "Nuwara Eliya to Ella", link: { to: "/taxi/nuwara-eliya-to-ella", label: "Nuwara Eliya to Ella" } },
      { title: "Ella: hike Ella Rock or Little Adam's Peak", link: { to: "/taxi/ella", label: "Ella" } },
      { title: "Ella to Yala and an afternoon safari", link: { to: "/taxi/ella-to-yala", label: "Ella to Yala" } },
      { title: "Yala to Mirissa", link: { to: "/taxi/mirissa-to-yala", label: "Mirissa and Yala" } },
      { title: "Galle Fort and Unawatuna", link: { to: "/taxi/galle", label: "Galle" } },
      { title: "Galle to Colombo Airport", link: { to: "/taxi/airport-to-galle", label: "Airport and Galle" } },
    ],
  },
];

export const privateDriverFaqs = [
  {
    q: "How much does a private driver cost in Sri Lanka?",
    a: `With LKTaxi a car and driver costs LKR ${lowestDayRate.toLocaleString("en-US")} a day for a Wagon R, LKR 25,000 for a sedan, LKR 30,000 for a KDH flat-roof van and LKR ${highestDayRate.toLocaleString("en-US")} for a KDH high-roof van. The price is for the whole vehicle, not per person.`,
  },
  {
    q: "What is included in the day rate?",
    a: `${TOUR_RATE_INCLUSIONS} Entrance tickets to sites and parks, your own meals and your hotels are not included.`,
  },
  {
    q: "Do I pay for the driver's food and accommodation?",
    a: "No. The driver's meals and accommodation are included in the day rate, so you don't need to book or pay for them.",
  },
  {
    q: "Is there a daily kilometre limit?",
    a: "No. There is no daily km limit and no extra charge per kilometre.",
  },
  {
    q: "Can I change the plan during the trip?",
    a: "Yes. You can add stops for photos, tea factories or viewpoints, or change your route. Tell your driver, and for bigger changes, message us on WhatsApp.",
  },
  {
    q: "Do I need to pay in advance?",
    a: "For long tours we may ask for a 25% advance to confirm the booking. Short transfers need no advance payment.",
  },
  {
    q: "Which vehicle should I choose?",
    a: "A Wagon R suits 1-3 travellers with light luggage, and a sedan 1-4 with standard suitcases. Families and groups of 5-9 take a KDH flat-roof van, and groups of 7-12 a KDH high-roof van.",
  },
  {
    q: "Do the drivers speak English?",
    a: "Yes. Our drivers work with international travellers every day and speak English.",
  },
];
