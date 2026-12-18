import TransferGuide from "@/components/TransferGuide";
import { useParams, Navigate, Link } from "react-router-dom";
import { Location, locations, formatLocationName } from "../data/locations";
import { locationContent } from "../data/location-content";
import { getRouteSlug } from "../data/routes";
import { getNearbyLocations, getNearbyRoutes } from "../data/regions";
import { routeContent } from "../data/route-content";
import HeroSection from "../components/HeroSection";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";

const LocationPage = () => {
  const { slug: location } = useParams<{ slug: string }>();

  if (!location || !locations.includes(location as Location)) {
    return <Navigate to="/404" replace />;
  }

  const loc = location as Location;
  const name = formatLocationName(loc);
  const content = locationContent[loc];

  const displayedRoutes = getNearbyRoutes(loc, 6);
  const hasDirectRoutes = displayedRoutes.some(r => r.from === loc || r.to === loc);
  const nearbyLocations = getNearbyLocations(loc);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection 
          title={`${name} Taxi & Private Transfers`}
          subtitle={content?.intro || `Arrange private transfers to and from ${name}. Reliable drivers and clean vehicles.`}
        />
        <TransferGuide location={loc} />

        {/* Unique destination content */}
        <section className="container py-16">
          <h2 className="text-3xl font-bold mb-6 text-center">About {name} Taxi Service</h2>
          <div className="prose prose-lg max-w-4xl mx-auto dark:prose-invert">
            <p>{content?.intro || `Looking for a reliable taxi in ${name}? LKTaxi offers the best private transport solutions for tourists and locals alike. Our ${name} taxi service provides 24/7 support with experienced drivers who know the area perfectly.`}</p>

            {content?.highlights && (
              <>
                <h3 className="text-2xl font-semibold mt-8 mb-4">Key Information</h3>
                <ul className="list-disc pl-6 space-y-2">
                  {content.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {content?.travelTip && (
              <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg mt-6">
                <p className="font-semibold text-foreground mb-1">💡 Travel Tip</p>
                <p className="text-muted-foreground">{content.travelTip}</p>
              </div>
            )}

            {content?.sections?.map((section) => (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <h3 className="text-2xl font-semibold mt-8 mb-4">{section.heading}</h3>
                {section.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                {section.facts && (
                  <ul className="list-disc pl-6 space-y-2">
                    {section.facts.map((fact, i) => <li key={i}>{fact}</li>)}
                  </ul>
                )}
              </div>
            ))}

            {content?.nearbyAttractions && (
              <>
                <h3 className="text-2xl font-semibold mt-8 mb-4">Nearby Attractions</h3>
                <ul className="list-disc pl-6 space-y-2">
                  {content.nearbyAttractions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </>
            )}

            {(loc === "airport" || loc === "colombo") && (
              <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="m-0 text-sm">
                  Planning an arrival or departure? Read our{" "}
                  <Link to="/blogs/airport-taxi-colombo" className="text-primary font-semibold hover:underline">
                    Airport Taxi Colombo guide: CMB arrivals pickup, E03 expressway &amp; fixed fares
                  </Link>.
                </p>
              </div>
            )}

            {loc === "hambantota" && (
              <div className="mt-8 p-5 rounded-xl bg-primary/10 border border-primary/25 not-prose">
                <p className="font-bold text-foreground mb-1">
                  Arriving at Hambantota Port by Cruise Ship?
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  Explore our private cruise shore excursions with free pickup at the Hambantota port gate, meals included, and flexible WhatsApp customization.
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <Link to="/hambantota-shore-excursions" className="text-primary hover:underline">
                    All Hambantota Shore Excursions &rarr;
                  </Link>
                  <Link to="/hambantota-shore-excursions/yala-safari" className="text-primary hover:underline">
                    Yala Wildlife Safari
                  </Link>
                  <Link to="/hambantota-shore-excursions/udawalawe-elephant-safari" className="text-primary hover:underline">
                    Udawalawe Elephant Safari
                  </Link>
                  <Link to="/hambantota-shore-excursions/hambantota-city-tour" className="text-primary hover:underline">
                    Hambantota City Tour
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bidirectional Transfer Routes connected to this location */}
        <section className="container py-12 max-w-4xl border-t border-border">
          <h2 className="text-2xl font-bold mb-3 text-center md:text-left">
            {hasDirectRoutes
              ? `Popular Taxi Routes Connecting ${name}`
              : `Taxi Routes Near ${name}`}
          </h2>
          <p className="text-sm text-muted-foreground mb-6 text-center md:text-left">
            Pre-book your private transfer with fixed rates, air-conditioned sedans or vans, and English-speaking drivers.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {displayedRoutes.map((r) => {
              const rSlug = getRouteSlug(r);
              const rData = routeContent[rSlug];
              return (
                <Link
                  key={rSlug}
                  to={`/taxi/${rSlug}`}
                  className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base mb-1">
                      {formatLocationName(r.from)} to {formatLocationName(r.to)}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {rData ? `${rData.distance} • ~${rData.duration}` : "Door-to-door private transfer"}
                    </p>
                  </div>
                  <span className="text-primary text-xs font-medium mt-3 inline-flex items-center">
                    View Route &amp; Fares &rarr;
                  </span>
                </Link>
              );
            })}
          </div>
          {nearbyLocations.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl font-bold mb-3 text-center md:text-left">Nearby Destinations</h2>
              <ul className="flex flex-wrap gap-2">
                {nearbyLocations.map((n) => (
                  <li key={n.slug}>
                    <Link
                      to={`/taxi/${n.slug}`}
                      className="inline-block px-3 py-1.5 rounded-full border border-border bg-card text-sm hover:border-primary hover:text-primary transition-colors"
                    >
                      {n.name} taxi
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Location-specific FAQ or generic FAQ */}
        {content?.faqs && content.faqs.length > 0 ? (
          <FAQSection customFaqs={content.faqs} locationName={name} includeGeneral={false} />
        ) : (
          <FAQSection />
        )}
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default LocationPage;
