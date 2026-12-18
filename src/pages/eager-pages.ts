// Server render (prerender) only: every page imported directly so the static HTML is complete.
import type { PageComponents } from "./page-components";
import Index from "./Index";
import NotFound from "./NotFound";
import Blogs from "./Blogs";
import BlogDetail from "./BlogDetail";
import TaxiPageRouter from "./TaxiPageRouter";
import AirportTransfer from "./AirportTransfer";
import YalaSafari from "./YalaSafari";
import PrivateDriver from "./PrivateDriver";
import TourPackages from "./TourPackages";
import RoutesPage from "./RoutesPage";
import CruiseHub from "./CruiseHub";
import CruisePackagePage from "./CruisePackagePage";
import QuickBook from "./QuickBook";

export const eagerPages: PageComponents = {
  Index, NotFound, Blogs, BlogDetail, TaxiPageRouter, AirportTransfer, YalaSafari,
  PrivateDriver, TourPackages, RoutesPage, CruiseHub, CruisePackagePage, QuickBook,
};
