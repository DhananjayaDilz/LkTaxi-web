import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, PlaneLanding } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { generateWhatsAppURL } from "@/data/pricing";
import { trackAirportPickupWhatsAppClick } from "@/lib/analytics";

const AIRPORT_PICKUP_WHATSAPP_MESSAGE = `Hello LK Taxi, I would like to book a private Colombo Airport pickup.

Arrival date:
Arrival time:
Flight number:
Destination:
Number of passengers:
Number of bags:`;

const AIRPORT_PICKUP_WHATSAPP_URL = generateWhatsAppURL(AIRPORT_PICKUP_WHATSAPP_MESSAGE);

const trustPoints = [
  "Private, air-conditioned vehicles",
  "Professional English-speaking drivers",
  "Flight arrival monitoring",
  "Airport meet-and-greet service",
  "Fixed and transparent pricing",
  "Islandwide transfers and private tours",
  "Suitable for couples, families and groups",
  "24-hour travel assistance during private tours",
] as const;

const AirportPickupSection = () => {
  return (
    <section
      id="airport-pickup"
      aria-labelledby="airport-pickup-heading"
      className="section-padding scroll-mt-20 bg-gradient-to-b from-muted/50 to-background border-b border-border/60"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Content column: appears first on mobile for immediate heading & WhatsApp CTA visibility */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-secondary mb-4">
              <PlaneLanding className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>Bandaranaike Airport (CMB) • Private Taxi</span>
            </div>

            <h2
              id="airport-pickup-heading"
              className="section-title mb-4 text-left leading-tight"
            >
              Private{" "}
              <span className="underline decoration-primary decoration-4 underline-offset-[6px]">
                Colombo Airport Pickup
              </span>{" "}
              &amp; Sri Lanka Tours
            </h2>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
              Arriving at Bandaranaike International Airport? Start your Sri Lanka journey with a
              safe, comfortable and reliable private transfer from LK Taxi. Meet your professional
              English-speaking driver at the airport and continue your holiday with the same trusted
              vehicle and driver through our personalised private tour service.
            </p>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
              Book a direct Colombo Airport to hotel transfer, a dependable Bandaranaike Airport
              taxi for a family airport transfer in Sri Lanka, or continue into a flexible Sri Lanka
              private tour with driver. Explore our{" "}
              <Link
                to="/airport-transfer"
                className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors"
              >
                Sri Lanka airport transfer
              </Link>{" "}
              options,{" "}
              <Link
                to="/private-driver-sri-lanka"
                className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors"
              >
                English-speaking driver Sri Lanka
              </Link>{" "}
              service, and{" "}
              <Link
                to="/sri-lanka-tour-packages"
                className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors"
              >
                Sri Lanka private tour packages
              </Link>
              .
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] active:bg-[#14532D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-colors"
              >
                <a
                  href={AIRPORT_PICKUP_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="homepage_airport_pickup_section"
                  onClick={() => trackAirportPickupWhatsAppClick()}
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book Airport Pickup on WhatsApp</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl border-2 border-secondary bg-background text-secondary hover:bg-secondary hover:text-secondary-foreground active:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-semibold text-sm sm:text-base transition-colors"
              >
                <Link to="/airport-transfer">
                  <span>View Airport Transfer Service</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {/* Trust points grid */}
            <ul
              aria-label="LK Taxi Colombo Airport pickup benefits"
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-5 border-t border-border/70"
            >
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2
                    className="w-4 h-4 text-primary fill-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="mx-auto w-full max-w-[520px] rounded-2xl overflow-hidden shadow-xl border border-border/80 bg-secondary">
              <picture className="block w-full">
                <source
                  srcSet="/lk-taxi-sri-lanka-private-tour-airport-pickup-december-offer-520w.webp 520w, /lk-taxi-sri-lanka-private-tour-airport-pickup-december-offer-780w.webp 780w, /lk-taxi-sri-lanka-private-tour-airport-pickup-december-offer.webp 1024w"
                  sizes="(min-width: 560px) 520px, calc(100vw - 2rem)"
                  type="image/webp"
                />
                <img
                  src="/lk-taxi-sri-lanka-private-tour-airport-pickup-december-offer.png"
                  alt="Family welcomed by LK Taxi for a private pickup at Bandaranaike International Airport in Sri Lanka"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto aspect-square object-contain"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirportPickupSection;
