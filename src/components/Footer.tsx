import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { locations } from "@/data/locations";
import { popularRoutes } from "@/data/routes";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <img src="/lktaxi-sri-lanka-taxi-booking-logo.webp" alt="LKTaxi — Sri Lanka taxi booking and Yala safari service" width="200" height="56" className="h-10 mb-4" loading="lazy" decoding="async" />
          <p className="text-secondary-foreground/60 text-sm">
            Your trusted taxi and travel partner in Sri Lanka. Safe, reliable, and affordable private transportation for foreign tourists since 2024.
          </p>
        </div>

        {/* Popular Destinations */}
        <div>
          <h4 className="font-bold text-primary mb-4">Top Destinations</h4>
          <ul className="space-y-2">
            {[
              { label: "Colombo Taxi", to: "/taxi/colombo" },
              { label: "Ella Taxi", to: "/taxi/ella" },
              { label: "Kandy Taxi", to: "/taxi/kandy" },
              { label: "Airport Transfer (CMB)", to: "/taxi/airport" },
              { label: "Galle Taxi", to: "/taxi/galle" },
              { label: "Mirissa Taxi", to: "/taxi/mirissa" },
              { label: "Sigiriya Taxi", to: "/taxi/sigiriya" },
              { label: "Yala Safari Base", to: "/taxi/yala" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-primary mb-4">Our Services</h4>
          <ul className="space-y-2">
            {[
              { label: "Colombo Airport Transfers", to: "/airport-transfer" },
              { label: "Hambantota Cruise Tours", to: "/hambantota-shore-excursions" },
              { label: "Sri Lanka Tour Packages", to: "/sri-lanka-tour-packages" },
              { label: "Hire Private Driver", to: "/private-driver-sri-lanka" },
              { label: "Yala Safari Jeep Tours", to: "/yala-safari" },
              { label: "Sri Lanka Travel Blog", to: "/blogs" },
              { label: "Airport to Kandy Taxi", to: "/taxi/airport-to-kandy" },
              { label: "Airport to Mirissa Taxi", to: "/taxi/airport-to-mirissa" },
              { label: "Colombo to Ella Taxi", to: "/taxi/colombo-to-ella" },
            ].map((s) => (
              <li key={s.label}>
                <Link to={s.to} className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-primary mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm text-secondary-foreground/60">
            <li>379 Jayasirimawatha</li>
            <li>Tissamaharama, Sri Lanka</li>
            <li>
              <a href="tel:+94784207818" className="hover:text-primary transition-colors">+94 78 420 7818</a>
            </li>
            <li>
              <a href="mailto:info@lktaxi.com" className="hover:text-primary transition-colors">info@lktaxi.com</a>
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a href="https://www.facebook.com/profile.php?id=61584388631334" target="_blank" rel="noopener noreferrer" aria-label="LKTaxi Facebook Page" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/lktaxi_/" target="_blank" rel="noopener noreferrer" aria-label="LKTaxi Instagram Profile" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/@Lktaxi-com" target="_blank" rel="noopener noreferrer" aria-label="LKTaxi YouTube Channel" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-secondary-foreground/60 gap-3">
        <p>Looking for a specific route? <Link to="/routes" className="text-primary hover:underline font-medium">Explore all {popularRoutes.length} Sri Lanka taxi routes &amp; {locations.length} destinations &rarr;</Link></p>
        <p>© 2026 LKTaxi Sri Lanka. All rights reserved. | Private Taxi &amp; Safari Booking Service</p>
      </div>
    </div>
  </footer>
);

export default Footer;
