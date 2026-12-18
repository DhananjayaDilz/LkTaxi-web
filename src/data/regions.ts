import type { Location } from "./locations";
import { popularRoutes, type Route } from "./routes";

export interface RegionCluster {
  region: string;
  items: { slug: Location; name: string }[];
}

/**
 * Destinations grouped by travel region. Used for the destination directory and
 * to link each destination page to its neighbours and to routes nearby.
 * Every slug in `locations` must appear here exactly once (see structured-data test).
 */
export const destinationClusters: RegionCluster[] = [
  {
    region: "Airport & West Coast",
    items: [
      { slug: "airport", name: "Colombo Airport (CMB)" },
      { slug: "colombo", name: "Colombo" },
      { slug: "negombo", name: "Negombo" },
      { slug: "kalutara", name: "Kalutara" },
    ],
  },
  {
    region: "Central Highlands",
    items: [
      { slug: "kandy", name: "Kandy" },
      { slug: "nuwara-eliya", name: "Nuwara Eliya" },
      { slug: "ella", name: "Ella" },
      { slug: "bandarawela", name: "Bandarawela" },
      { slug: "haputale", name: "Haputale" },
      { slug: "badulla", name: "Badulla" },
      { slug: "kitulgala", name: "Kitulgala" },
    ],
  },
  {
    region: "Cultural Triangle & North-West",
    items: [
      { slug: "sigiriya", name: "Sigiriya" },
      { slug: "dambulla", name: "Dambulla" },
      { slug: "anuradhapura", name: "Anuradhapura" },
      { slug: "polonnaruwa", name: "Polonnaruwa" },
      { slug: "wilpattu", name: "Wilpattu" },
    ],
  },
  {
    region: "South-West Coast",
    items: [
      { slug: "bentota", name: "Bentota" },
      { slug: "hikkaduwa", name: "Hikkaduwa" },
      { slug: "galle", name: "Galle Fort" },
      { slug: "unawatuna", name: "Unawatuna" },
      { slug: "weligama", name: "Weligama" },
      { slug: "mirissa", name: "Mirissa" },
    ],
  },
  {
    region: "Deep South & Safaris",
    items: [
      { slug: "tangalle", name: "Tangalle" },
      { slug: "hambantota", name: "Hambantota" },
      { slug: "tissamaharama", name: "Tissamaharama" },
      { slug: "yala", name: "Yala Safari" },
      { slug: "udawalawe", name: "Udawalawe" },
    ],
  },
  {
    region: "East Coast",
    items: [
      { slug: "trincomalee", name: "Trincomalee" },
      { slug: "arugam-bay", name: "Arugam Bay" },
      { slug: "pasikudah", name: "Pasikudah" },
      { slug: "batticaloa", name: "Batticaloa" },
    ],
  },
];

export const getRegion = (slug: Location): RegionCluster | undefined =>
  destinationClusters.find((c) => c.items.some((i) => i.slug === slug));

/** Other destinations in the same region. */
export const getNearbyLocations = (slug: Location) =>
  getRegion(slug)?.items.filter((i) => i.slug !== slug) ?? [];

/**
 * Routes that start or end at this destination first, then routes touching its
 * neighbours. Falls back to airport routes so every page links somewhere useful.
 */
export const getNearbyRoutes = (slug: Location, limit = 6): Route[] => {
  const neighbours = new Set(getNearbyLocations(slug).map((i) => i.slug));
  const direct = popularRoutes.filter((r) => r.from === slug || r.to === slug);
  const regional = popularRoutes.filter(
    (r) => !direct.includes(r) && (neighbours.has(r.from) || neighbours.has(r.to)),
  );
  const airport = popularRoutes.filter((r) => r.from === "airport" && !direct.includes(r) && !regional.includes(r));
  return [...direct, ...regional, ...airport].slice(0, limit);
};
