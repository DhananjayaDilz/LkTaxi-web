/**
 * Price ranges for routes, from the same per-km rates as the fare calculator
 * (src/services/fareService.ts). Use these in any text that quotes a route price,
 * so copy can never drift from what the calculator charges.
 */
import { routeContent } from "@/data/route-content";
import { formatLKR, getFareTable, parseDistanceKm } from "./fare-estimate";
import type { VehicleType } from "@/types/booking";

/** Trips this short are charged the minimum fare, which is confirmed on WhatsApp. */
export const MINIMUM_FARE_DISTANCE_KM = 30;

export function getRouteFareRange(slug: string) {
  const content = routeContent[slug];
  if (!content) throw new Error(`No route content for ${slug}`);
  const km = parseDistanceKm(content.distance);
  const fares = getFareTable(km).map((f) => f.lkr);
  return {
    km,
    low: Math.min(...fares),
    high: Math.max(...fares),
    duration: content.duration,
    minimumFareApplies: km < MINIMUM_FARE_DISTANCE_KM,
  };
}

/** "LKR 13,200–25,300" */
export const formatFareRange = (slug: string) => {
  const { low, high } = getRouteFareRange(slug);
  return `${formatLKR(low)}–${high.toLocaleString("en-US")}`;
};

/** One vehicle's fare on a route, in LKR. */
export function getRouteVehicleFare(slug: string, vehicle: VehicleType): number {
  const fare = getFareTable(getRouteFareRange(slug).km).find((f) => f.type === vehicle);
  if (!fare) throw new Error(`No ${vehicle} fare for ${slug}`);
  return fare.lkr;
}

/** "LKR 13,200" */
export const formatStartingFare = (slug: string) => formatLKR(getRouteFareRange(slug).low);

export const routeDuration = (slug: string) => getRouteFareRange(slug).duration;
