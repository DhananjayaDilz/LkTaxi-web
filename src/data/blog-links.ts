/**
 * Booking pages each blog post supports (see docs/seo/KEYWORD-MAP.md §5).
 * Guides earn the informational searches; these links pass readers and ranking
 * signals on to the pages that take bookings. Every path must be in publicPaths.
 */
export const blogBookingLinks: Record<string, { label: string; to: string }[]> = {
  "how-to-find-taxi-bandaranaike-airport-cmb": [
    { label: "Book a Colombo Airport pickup", to: "/airport-transfer" },
    { label: "Colombo Airport to Negombo taxi", to: "/taxi/airport-to-negombo" },
    { label: "Colombo Airport to Colombo city taxi", to: "/taxi/airport-to-colombo" },
    { label: "Colombo Airport to Kandy taxi", to: "/taxi/airport-to-kandy" },
  ],
  "colombo-to-galle-taxi-train-bus": [
    { label: "Colombo to Galle taxi", to: "/taxi/colombo-to-galle" },
    { label: "Colombo Airport to Galle taxi", to: "/taxi/airport-to-galle" },
    { label: "Colombo Airport to Unawatuna taxi", to: "/taxi/airport-to-unawatuna" },
    { label: "Colombo Airport to Mirissa taxi", to: "/taxi/airport-to-mirissa" },
  ],
  "airport-taxi-colombo": [
    { label: "Colombo Airport transfers & fixed fares", to: "/airport-transfer" },
    { label: "Colombo Airport to Kandy taxi", to: "/taxi/airport-to-kandy" },
    { label: "Colombo Airport to Galle taxi", to: "/taxi/airport-to-galle" },
    { label: "Colombo Airport to Mirissa taxi", to: "/taxi/airport-to-mirissa" },
  ],
  "colombo-airport-to-galle-kandy-ella-sigiriya-guide": [
    { label: "Colombo Airport to Galle taxi", to: "/taxi/airport-to-galle" },
    { label: "Colombo Airport to Kandy taxi", to: "/taxi/airport-to-kandy" },
    { label: "Colombo Airport to Ella taxi", to: "/taxi/airport-to-ella" },
    { label: "Colombo Airport to Sigiriya taxi", to: "/taxi/airport-to-sigiriya" },
  ],
  "airport-pickup-taxi-colombo-night-arrival": [
    { label: "Book a Colombo Airport pickup", to: "/airport-transfer" },
    { label: "Colombo Airport to Negombo taxi", to: "/taxi/airport-to-negombo" },
    { label: "Colombo Airport to Colombo city taxi", to: "/taxi/airport-to-colombo" },
  ],
  "colombo-airport-to-city-guide": [
    { label: "Colombo Airport to Colombo city taxi", to: "/taxi/airport-to-colombo" },
    { label: "Colombo Airport transfers", to: "/airport-transfer" },
    { label: "Colombo taxi & transfers", to: "/taxi/colombo" },
  ],
  "taxi-sri-lanka-guide": [
    { label: "All Sri Lanka taxi routes & fares", to: "/routes" },
    { label: "Colombo Airport transfers", to: "/airport-transfer" },
    { label: "Hire a private driver", to: "/private-driver-sri-lanka" },
  ],
  "yala-national-park-safari-guide": [
    { label: "Book a private Yala safari", to: "/yala-safari" },
    { label: "Ella to Yala taxi", to: "/taxi/ella-to-yala" },
    { label: "Mirissa to Yala taxi", to: "/taxi/mirissa-to-yala" },
    { label: "Colombo Airport to Yala taxi", to: "/taxi/airport-to-yala" },
  ],
  "yala-national-park-reopening-2026": [
    { label: "Book a private Yala safari", to: "/yala-safari" },
    { label: "Yala taxi & transfers", to: "/taxi/yala" },
    { label: "Ella to Yala taxi", to: "/taxi/ella-to-yala" },
  ],
  "sigiriya-rock-fortress-travel-guide": [
    { label: "Sigiriya taxi & transfers", to: "/taxi/sigiriya" },
    { label: "Kandy to Sigiriya taxi", to: "/taxi/kandy-to-sigiriya" },
    { label: "Colombo Airport to Sigiriya taxi", to: "/taxi/airport-to-sigiriya" },
    { label: "Negombo to Sigiriya taxi", to: "/taxi/negombo-to-sigiriya" },
  ],
  "best-places-to-visit-sri-lanka": [
    { label: "Hire a private driver for your trip", to: "/private-driver-sri-lanka" },
    { label: "Sri Lanka tour packages", to: "/sri-lanka-tour-packages" },
    { label: "All taxi routes & fares", to: "/routes" },
  ],
};
