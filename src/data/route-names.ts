import { formatLocationName } from "./locations";
import type { Route } from "./routes";

/** Short names for titles and schema: "Colombo Airport" rather than the full display name. */
export const shortLocationName = (slug: string) => (slug === "airport" ? "Colombo Airport" : formatLocationName(slug));

export const getRouteNames = (route: Route) => ({
  origin: shortLocationName(route.from),
  dest: shortLocationName(route.to),
});
