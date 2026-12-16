import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ContactTracking from "./components/ContactTracking";
import PageSEO from "./components/PageSEO";
import { ChristmasSnowfall } from "./components/ChristmasEffects";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Blogs from "./pages/Blogs.tsx";
import BlogDetail from "./pages/BlogDetail.tsx";
import TaxiPageRouter from "./pages/TaxiPageRouter.tsx";
import AirportTransfer from "./pages/AirportTransfer.tsx";
import YalaSafari from "./pages/YalaSafari.tsx";
import PrivateDriver from "./pages/PrivateDriver.tsx";
import TourPackages from "./pages/TourPackages.tsx";
import RoutesPage from "./pages/RoutesPage.tsx";
import CruiseHub from "./pages/CruiseHub.tsx";
import CruisePackagePage from "./pages/CruisePackagePage.tsx";
import SharedTaxi from "./pages/SharedTaxi.tsx";
import QuickBook from "./pages/QuickBook.tsx";

const queryClient = new QueryClient();

const BlogSlugRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/blogs/${slug ?? ""}`} replace />;
};

export const AppContent = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <>
        <ChristmasSnowfall />
        <PageSEO />
        <ContactTracking />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/taxi/:slug" element={<TaxiPageRouter />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />
          <Route path="/blog/:slug" element={<BlogSlugRedirect />} />
          <Route path="/airport-transfer" element={<AirportTransfer />} />
          <Route path="/yala-safari" element={<YalaSafari />} />
          <Route path="/private-driver-sri-lanka" element={<PrivateDriver />} />
          <Route path="/sri-lanka-tour-packages" element={<TourPackages />} />
          <Route path="/shared-taxi-sri-lanka" element={<SharedTaxi />} />
          <Route path="/quick-book" element={<QuickBook />} />
          <Route path="/hambantota-shore-excursions" element={<CruiseHub />} />
          <Route path="/hambantota-shore-excursions/:slug" element={<CruisePackagePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </>
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => <BrowserRouter><AppContent /></BrowserRouter>;
export default App;
