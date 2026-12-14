import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertCircle,
  Anchor,
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  SlidersHorizontal,
  Utensils,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import PackageTimeline from "@/components/cruise/PackageTimeline";
import { Button } from "@/components/ui/button";
import {
  cruiseHubData,
  cruisePackages,
  getCruisePackageBySlug,
} from "@/data/cruisePackages";
import { generateWhatsAppURL } from "@/data/pricing";
import NotFound from "./NotFound";

const CruisePackagePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getCruisePackageBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!pkg) {
    return <NotFound />;
  }

  const whatsappUrl = generateWhatsAppURL(pkg.whatsappPrefill);
  const otherPackages = cruisePackages.filter((p) => p.slug !== pkg.slug);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow pt-20 md:pt-24">
        {/* Hero Banner */}
        <section className="bg-secondary text-secondary-foreground py-10 md:py-16 border-b border-border/20">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-secondary-foreground/70 mb-5 overflow-x-auto whitespace-nowrap pb-1"
            >
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                to={cruiseHubData.path}
                className="hover:text-primary transition-colors"
              >
                Hambantota Shore Excursions
              </Link>
              <span>/</span>
              <span className="text-secondary-foreground font-medium truncate">
                {pkg.shortName}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-4">
                  <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Free Cruise Port Pickup • {pkg.badge}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
                  {pkg.name}
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-secondary-foreground/80 leading-relaxed mb-5">
                  {pkg.heroSummary}
                </p>

                <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-secondary-foreground/90 mb-7">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary-foreground/10 px-3 py-1.5">
                    <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    {pkg.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary-foreground/10 px-3 py-1.5">
                    <Car className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    {pkg.transport}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
                  >
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source={`CruisePkg_${pkg.slug}_HeroCTA`}
                    >
                      <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      <span>Ask Price &amp; Book on WhatsApp</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl border-primary/50 bg-transparent text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-semibold"
                  >
                    <Link to={cruiseHubData.path}>
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>All Cruise Tours</span>
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-xl border border-secondary-foreground/15 bg-muted">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    width={800}
                    height={500}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16 space-y-12">
          {/* Package Overview & Highlights */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {pkg.aboutTitle}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              {pkg.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="rounded-2xl bg-card border border-border p-5 sm:p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">
                Package Highlights
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-foreground">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* What's Included & Meals */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-card border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span>What Is Included</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {pkg.included.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span>Meals &amp; Refreshments</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {pkg.mealsIncluded.map((meal) => (
                  <li key={meal} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{meal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Vehicles & Multiple Jeep Choices */}
          <section className="rounded-2xl bg-muted/40 border border-border p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 flex items-center gap-2">
              <Car className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <span>{pkg.vehicleAndJeepTitle}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
              {pkg.vehicleAndJeepDetails}
            </p>
            <div className="rounded-xl bg-primary/10 border border-primary/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <SlidersHorizontal
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-foreground leading-relaxed">
                  {pkg.customizableNote}
                </p>
              </div>
              <Button
                asChild
                className="shrink-0 w-full sm:w-auto rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source={`CruisePkg_${pkg.slug}_CustomizeCTA`}
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Customize on WhatsApp</span>
                </a>
              </Button>
            </div>
          </section>

          {/* Mobile-Friendly Vertical Timeline */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
              Typical Shore Excursion Flow
            </h2>
            <PackageTimeline steps={pkg.timeline} />
          </section>

          {/* Know Before You Book */}
          <section className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              <span>What You Need to Know Before Booking</span>
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Helpful practical details for cruise passengers docking at Hambantota International
              Port.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pkg.knowBeforeBooking.map((note) => (
                <div
                  key={note.title}
                  className="rounded-xl bg-background border border-border p-4"
                >
                  <h3 className="text-sm sm:text-base font-bold text-foreground mb-1">
                    {note.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {pkg.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-card p-5"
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
          </section>

          {/* Final WhatsApp Conversion Block */}
          <section className="rounded-3xl bg-secondary text-secondary-foreground p-6 sm:p-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
              Free Cruise Port Pickup • Custom Quote via Chat
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Ready to Plan Your {pkg.shortName}?
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground/80 max-w-xl mx-auto mb-6">
              Send us your ship name, arrival date, and group size on WhatsApp. We will confirm
              availability, vehicle or jeep options, meal preferences, and your private fare.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-8 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] font-semibold"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source={`CruisePkg_${pkg.slug}_BottomCTA`}
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Book or Customize on WhatsApp</span>
                </a>
              </Button>
              {pkg.slug === "yala-safari" && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl border-primary/50 bg-transparent text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-semibold"
                >
                  <Link to="/yala-safari">
                    <span>More About LKTaxi Yala Safaris</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </section>

          {/* Other Cruise Packages */}
          <section className="pt-4 border-t border-border">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">
              Other Hambantota Cruise Shore Excursions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {otherPackages.map((other) => (
                <Link
                  key={other.id}
                  to={`/hambantota-shore-excursions/${other.slug}`}
                  className="group rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">
                      Free Port Pickup • {other.duration}
                    </p>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                      {other.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {other.heroSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    <span>View package details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CruisePackagePage;

