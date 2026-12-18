// Browser only: each page is its own chunk, so a blog post doesn't download the
// booking flow, cruise packages or every route's text.
import { lazy, type ComponentType } from "react";
import { pageNameFor, type PageComponents } from "./page-components";

type Loader = () => Promise<{ default: ComponentType }>;
type PreloadablePage = ComponentType & { preload: () => Promise<unknown> };

function lazyPage(loader: Loader): PreloadablePage {
  let Loaded: ComponentType | null = null;
  const load = () => loader().then((module) => { Loaded = module.default; return module; });
  const Lazy = lazy(load);
  // Once preloaded, render the page directly. Hydrating prerendered HTML then
  // matches on the first pass instead of suspending.
  const Page = ((props: object) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />)) as PreloadablePage;
  Page.preload = load;
  return Page;
}

const pages = {
  Index: lazyPage(() => import("./Index")),
  NotFound: lazyPage(() => import("./NotFound")),
  Blogs: lazyPage(() => import("./Blogs")),
  BlogDetail: lazyPage(() => import("./BlogDetail")),
  TaxiPageRouter: lazyPage(() => import("./TaxiPageRouter")),
  AirportTransfer: lazyPage(() => import("./AirportTransfer")),
  YalaSafari: lazyPage(() => import("./YalaSafari")),
  PrivateDriver: lazyPage(() => import("./PrivateDriver")),
  TourPackages: lazyPage(() => import("./TourPackages")),
  RoutesPage: lazyPage(() => import("./RoutesPage")),
  CruiseHub: lazyPage(() => import("./CruiseHub")),
  CruisePackagePage: lazyPage(() => import("./CruisePackagePage")),
  QuickBook: lazyPage(() => import("./QuickBook")),
} satisfies PageComponents;

export const lazyPages: PageComponents = pages;

/** Load the chunk of the page that renders at `pathname`. */
export function preloadPage(pathname: string): Promise<unknown> {
  return pages[pageNameFor(pathname)].preload();
}
