import type { ComponentType } from "react";

/** Every routed page. The server renders them directly; the browser loads each on demand. */
export interface PageComponents {
  Index: ComponentType;
  NotFound: ComponentType;
  Blogs: ComponentType;
  BlogDetail: ComponentType;
  TaxiPageRouter: ComponentType;
  AirportTransfer: ComponentType;
  YalaSafari: ComponentType;
  PrivateDriver: ComponentType;
  TourPackages: ComponentType;
  RoutesPage: ComponentType;
  CruiseHub: ComponentType;
  CruisePackagePage: ComponentType;
  QuickBook: ComponentType;
}

export type PageName = keyof PageComponents;

/**
 * Which page renders at `pathname`. Mirrors the <Routes> table in App.tsx; unknown paths are the 404 page.
 * Used by the browser to preload the page chunk before hydrating, and by scripts/prerender.mjs to emit
 * <link rel="modulepreload"> for that chunk (it is `src/pages/<PageName>.tsx` in the Vite manifest).
 */
export function pageNameFor(pathname: string): PageName {
  const path = pathname.replace(/\/+$/, "") || "/";
  const exact: Record<string, PageName> = {
    "/": "Index",
    "/routes": "RoutesPage",
    "/blogs": "Blogs",
    "/airport-transfer": "AirportTransfer",
    "/yala-safari": "YalaSafari",
    "/private-driver-sri-lanka": "PrivateDriver",
    "/sri-lanka-tour-packages": "TourPackages",
    "/quick-book": "QuickBook",
    "/hambantota-shore-excursions": "CruiseHub",
  };
  return exact[path]
    ?? (/^\/taxi\/[^/]+$/.test(path) ? "TaxiPageRouter"
      : /^\/blogs?\/[^/]+$/.test(path) ? "BlogDetail"
      : /^\/hambantota-shore-excursions\/[^/]+$/.test(path) ? "CruisePackagePage"
      : "NotFound");
}
