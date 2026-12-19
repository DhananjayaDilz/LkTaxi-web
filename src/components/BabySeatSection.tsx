import { Baby, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { generateWhatsAppURL } from "@/data/pricing";

const BABY_SEAT_WHATSAPP_URL = generateWhatsAppURL(
  "Hello LKTaxi, I would like to book a taxi with a baby seat.\n\nPickup:\nDestination:\nDate:\nBaby's age:"
);

const points = [
  "Infant and child car seats on request",
  "Fitted before your driver arrives",
  "Airport pickups, transfers and tours",
];

const BabySeatSection = () => (
  <section
    id="baby-seat-taxi"
    aria-labelledby="baby-seat-heading"
    className="section-padding scroll-mt-20 bg-background"
  >
    <div className="container mx-auto max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-secondary mb-4">
            <Baby className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Family Friendly Taxi</span>
          </div>
          <h2 id="baby-seat-heading" className="section-title mb-4 text-left leading-tight">
            Taxi with <span className="text-primary">Baby Seat</span> in Sri Lanka
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
            Travelling with a baby or toddler? Book a family taxi with a baby car seat for your
            Colombo Airport pickup or any trip across Sri Lanka. Just tell us your baby's age when
            booking, so your little one travels safely and you can relax.
          </p>
          <ul className="space-y-2.5 mb-6">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
         
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <img
            src="/baby-seat-lktaxi.webp"
            alt="Child car seat fitted in an LKTaxi family van in Sri Lanka"
            width={960}
            height={1280}
            loading="lazy"
            decoding="async"
            className="w-full h-full aspect-[3/4] object-cover rounded-2xl shadow-md border border-border"
          />
          <img
            src="/safe-baby-seat-lktaxi-travel.webp"
            alt="Infant baby car seat available with LKTaxi airport transfers and tours"
            width={960}
            height={1280}
            loading="lazy"
            decoding="async"
            className="w-full h-full aspect-[3/4] object-cover rounded-2xl shadow-md border border-border"
          />
        </div>
      </div>
    </div>
  </section>
);

export default BabySeatSection;

