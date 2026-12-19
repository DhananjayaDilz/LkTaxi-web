import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AirportPickupSection from "@/components/AirportPickupSection";
import CruiseSection from "@/components/cruise/CruiseSection";
import BabySeatSection from "@/components/BabySeatSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PrivateTaxiSection from "@/components/PrivateTaxiSection";
import RoutesTeaser from "@/components/RoutesTeaser";
import VehiclesSection from "@/components/VehiclesSection";
import SafariSection from "@/components/SafariSection";
import FAQSection from "@/components/FAQSection";
// import LeadershipSection from "@/components/LeadershipSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InstallAppBanner from "@/components/InstallAppBanner";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // remove '#'
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return (
    <>
      <WhatsAppButton />
      <InstallAppBanner />
      <Header />
      <main>
        <HeroSection />
        <AirportPickupSection />
        <BabySeatSection />
        <CruiseSection />
        <AboutSection />
        <ServicesSection />
        <PrivateTaxiSection />
        <RoutesTeaser />
        <VehiclesSection />
        <SafariSection />
        <FAQSection />
        {/* <LeadershipSection /> */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
