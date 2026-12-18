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
