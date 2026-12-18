import { useParams } from "react-router-dom";
import { locations, type Location } from "@/data/locations";
import { popularRoutes, getRouteSlug } from "@/data/routes";
import NotFound from "./NotFound";
import LocationPage from "./LocationPage";
import RoutePage from "./RoutePage";

/**
 * Smart router that distinguishes between location pages (e.g., /taxi/colombo)
 * and route pages (e.g., /taxi/colombo-to-ella) based on the URL slug pattern.
 * Route slugs always contain "-to-" which separates the origin and destination.
 */
const TaxiPageRouter = () => {
  const { slug } = useParams<{ slug: string }>();

  // Same rule as publicPaths, without importing the SEO module (and all blog text) here.
  const published = locations.includes(slug as Location) || popularRoutes.some(r => getRouteSlug(r) === slug);
  if (!published) return <NotFound />;

  if (!slug) {
    return <LocationPage />;
  }

  // Route pages use "from-to-destination" pattern
  if (slug.includes("-to-")) {
    return <RoutePage />;
  }

  // Otherwise it's a location page
  return <LocationPage />;
};

export default TaxiPageRouter;
