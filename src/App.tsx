import { Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import ContactTracking from "./components/ContactTracking";
import PageSEO from "./components/PageSEO";
import { ChristmasSnowfall } from "./components/ChristmasEffects";
import type { PageComponents } from "./pages/page-components";
import { lazyPages } from "./pages/lazy-pages";

const BlogSlugRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/blogs/${slug ?? ""}`} replace />;
};

// `pages` is the server or browser page set. Both trees must keep the same
// <Suspense> boundary so hydration lines up with the prerendered markup.
export const AppContent = ({ pages: P }: { pages: PageComponents }) => (
  // React Query, tooltip and toast providers were removed: nothing used them, and
  // they added ~90 KB to every page. Add them back here if a feature needs one.
  <>
      <>
        <ChristmasSnowfall />
        <PageSEO />
        <ContactTracking />
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<P.Index />} />
          <Route path="/routes" element={<P.RoutesPage />} />
          <Route path="/taxi/:slug" element={<P.TaxiPageRouter />} />
          <Route path="/blogs" element={<P.Blogs />} />
          <Route path="/blogs/:slug" element={<P.BlogDetail />} />
          <Route path="/blog/:slug" element={<BlogSlugRedirect />} />
          <Route path="/airport-transfer" element={<P.AirportTransfer />} />
          <Route path="/yala-safari" element={<P.YalaSafari />} />
          <Route path="/private-driver-sri-lanka" element={<P.PrivateDriver />} />
          <Route path="/sri-lanka-tour-packages" element={<P.TourPackages />} />
          <Route path="/quick-book" element={<P.QuickBook />} />
          <Route path="/hambantota-shore-excursions" element={<P.CruiseHub />} />
          <Route path="/hambantota-shore-excursions/:slug" element={<P.CruisePackagePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<P.NotFound />} />
        </Routes>
        </Suspense>
      </>
      <Analytics />
  </>
);

const App = () => <BrowserRouter><AppContent pages={lazyPages} /></BrowserRouter>;
export default App;
