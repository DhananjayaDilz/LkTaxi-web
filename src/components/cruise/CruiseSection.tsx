import { Link } from "react-router-dom";
import { Anchor, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { cruiseHubData, cruisePackages } from "@/data/cruisePackages";
import { generateWhatsAppURL } from "@/data/pricing";

const CruiseSection = () => {
  const hubWhatsAppUrl = generateWhatsAppURL(cruiseHubData.whatsappPrefill);

  return (
    <section
      id="hambantota-cruise"
      aria-labelledby="hambantota-cruise-heading"
      className="section-padding bg-secondary text-secondary-foreground border-y border-border/30"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-4">
              <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Hambantota Cruise Port • Free Port Pickup</span>
            </div>
            <h2
              id="hambantota-cruise-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-secondary-foreground leading-tight mb-3"
            >
              Arriving by Cruise at{" "}
              <span className="text-primary">Hambantota Harbour?</span>
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground/80 leading-relaxed">
              Explore Sri Lanka straight from your ship in a private, comfortable A/C vehicle.
              Every shore excursion includes free pickup at the port gate, meals, and flexible
              planning around your ship&apos;s all-aboard time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              asChild
              size="lg"
              className="min-h-[46px] rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
            >
              <a
                href={hubWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track-source="homepage_cruise_whatsapp"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[46px] rounded-xl border-primary/50 bg-transparent text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-semibold"
            >
              <Link to={cruiseHubData.path}>
                <span>All Cruise Packages</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cruisePackages.map((pkg) => (
            <article
              key={pkg.id}
              className="rounded-2xl overflow-hidden bg-background text-foreground border border-border shadow-md flex flex-col"
            >
              <Link
                to={`/hambantota-shore-excursions/${pkg.slug}`}
                className="block aspect-[16/10] overflow-hidden bg-muted"
              >
                <img
                  src={pkg.image.replace(/\.webp$/, "-640w.webp")}
                  alt={pkg.imageAlt}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 text-foreground px-2.5 py-0.5 font-semibold">
                    Free Port Pickup
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    {pkg.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">
                  <Link
                    to={`/hambantota-shore-excursions/${pkg.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {pkg.name}
                  </Link>
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {pkg.heroSummary}
                </p>

                <ul className="space-y-1.5 text-xs text-foreground mb-5">
                  {pkg.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-border">
                  <Button
                    asChild
                    size="sm"
                    className="flex-1 rounded-lg bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
                  >
                    <a
                      href={generateWhatsAppURL(pkg.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source={`homepage_cruise_card_${pkg.slug}`}
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>WhatsApp Quote</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="flex-1 rounded-lg font-semibold"
                  >
                    <Link to={`/hambantota-shore-excursions/${pkg.slug}`}>
                      <span>View Package</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CruiseSection;

