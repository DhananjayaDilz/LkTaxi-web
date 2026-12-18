import { Link } from "react-router-dom";
import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { cruiseHubData, cruisePackages } from "@/data/cruisePackages";
import { generateWhatsAppURL } from "@/data/pricing";

const CruiseHub = () => {
  const hubWhatsAppUrl = generateWhatsAppURL(cruiseHubData.whatsappPrefill);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow pt-20 md:pt-24">
        {/* Hero */}
        <section className="bg-secondary text-secondary-foreground py-12 md:py-20 border-b border-border/20">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-secondary-foreground/70 mb-6"
            >
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-secondary-foreground font-medium">
                Hambantota Shore Excursions
              </span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-4">
              <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Free Hambantota Cruise Port Pickup &amp; Drop-Off</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
              {cruiseHubData.h1}
            </h1>

            <p className="text-base sm:text-lg text-secondary-foreground/80 max-w-3xl leading-relaxed mb-8">
              {cruiseHubData.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
              >
                <a
                  href={hubWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="CruiseHub_HeroCTA"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Ask Price &amp; Customize on WhatsApp</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl border-primary/50 bg-transparent text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-semibold"
              >
                <a href="#cruise-packages">
                  <span>Compare Top 3 Packages</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Key Cruise Promises */}
        <section className="py-12 bg-muted/40 border-b border-border/60">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cruiseHubData.whyCruisePoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-card border border-border p-5 shadow-sm"
                >
                  <ShieldCheck
                    className="w-6 h-6 text-primary mb-3"
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-bold text-foreground mb-1.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top 3 Packages */}
        <section id="cruise-packages" className="py-14 md:py-20 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Top 3 Shore Excursions from Hambantota Port
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Every tour includes free port gate pickup, meals, and an air-conditioned vehicle.
                Select a package below to see full details, or message us on WhatsApp to customize
                stops, meals, or jeep choices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {cruisePackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-shadow flex flex-col"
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

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
                      <span className="rounded-full bg-primary/15 text-foreground px-3 py-1 font-semibold">
                        {pkg.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2">
                      <Link
                        to={`/hambantota-shore-excursions/${pkg.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {pkg.name}
                      </Link>
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span>{pkg.duration}</span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {pkg.heroSummary}
                    </p>

                    <div className="rounded-xl bg-muted/50 p-3.5 mb-5">
                      <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                        <span>Included Meals &amp; Perks</span>
                      </p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {pkg.highlights.slice(0, 4).map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex flex-col gap-2.5">
                      <Button
                        asChild
                        className="w-full rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
                      >
                        <a
                          href={generateWhatsAppURL(pkg.whatsappPrefill)}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-track-source={`CruiseHub_Card_${pkg.slug}`}
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>Book this Event</span>
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full rounded-xl font-semibold"
                      >
                        <Link to={`/hambantota-shore-excursions/${pkg.slug}`}>
                          <span>Read Full Itinerary &amp; Details</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How Cruise Port Pickup Works */}
        <section className="py-12 md:py-16 bg-muted/30 border-y border-border/60">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8">
              How Hambantota Cruise Port Pickup Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-card border border-border p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm mb-3">
                  1
                </span>
                <h3 className="font-bold text-foreground mb-2">
                  Message Us Your Ship Details
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Send your ship name, docking date, all-aboard time, and preferred stops on
                  WhatsApp. We confirm your tailored quote right away.
                </p>
              </div>
              <div className="rounded-2xl bg-card border border-border p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm mb-3">
                  2
                </span>
                <h3 className="font-bold text-foreground mb-2">
                  Shuttle to the Main Port Gate
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  After docking, take the complimentary port shuttle to the main gate. Your LKTaxi
                  driver waits right there with a name board at zero extra pickup charge.
                </p>
              </div>
              <div className="rounded-2xl bg-card border border-border p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm mb-3">
                  3
                </span>
                <h3 className="font-bold text-foreground mb-2">
                  Explore &amp; Return Before Sailing
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Enjoy your safari or city tour with meals included, and relax as your driver brings
                  you back to the port gate safely ahead of all-aboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Hambantota Cruise Excursion FAQs
            </h2>
            <div className="space-y-4">
              {cruiseHubData.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                >
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Custom CTA */}
            <div className="mt-12 rounded-3xl bg-primary/10 border border-primary/30 p-6 sm:p-10 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Custom Cruise Itineraries</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Want to Mix Places or Plan for a Large Cruise Group?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto mb-6">
                Tell us your passenger count, preferred vehicle or safari jeeps, and the places you
                would like to visit. Our Tissamaharama team replies quickly on WhatsApp.
              </p>
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-8 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
              >
                <a
                  href={hubWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="CruiseHub_BottomCTA"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Chat with LKTaxi on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CruiseHub;

