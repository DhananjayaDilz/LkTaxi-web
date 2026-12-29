import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import { generateWhatsAppURL } from "@/data/pricing";
import { airportFaqs, airportFares, cheapestAirportFare, pickupSteps } from "@/data/airport-transfer";
import { formatLKR } from "@/lib/fare-estimate";

const quoteUrl = generateWhatsAppURL("Hello Lktaxi, I need a Colombo Airport transfer.\nFlight number:\nArrival date and time:\nDestination:\nPassengers and luggage:");

const AirportTransfer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection
          title="Colombo Airport Transfers"
          subtitle={`Private taxi from Bandaranaike International Airport (CMB) from ${formatLKR(cheapestAirportFare)}. Your driver waits in arrivals with your name. Flight tracked, tolls and parking included.`}
        />

        <section className="container py-16 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Colombo Airport taxi prices</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            Fixed prices for the whole vehicle, not per person, with expressway tolls and airport parking included. The same
            prices apply in the other direction, to the airport.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Taxi prices from Colombo Airport by destination and vehicle</caption>
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="p-3 font-medium">From the airport to</th>
                  <th className="p-3 font-medium hidden sm:table-cell">Distance</th>
                  <th className="p-3 font-medium">Drive time</th>
                  <th className="p-3 font-medium">Car (1-3)</th>
                  <th className="p-3 font-medium hidden md:table-cell">Sedan (1-4)</th>
                  <th className="p-3 font-medium hidden sm:table-cell">Van (5-9)</th>
                </tr>
              </thead>
              <tbody>
                {airportFares.map((f) => (
                  <tr key={f.slug} className="border-b border-border">
                    <td className="p-3">
                      <Link to={`/taxi/${f.slug}`} className="font-semibold text-primary hover:underline">{f.destination}</Link>
                    </td>
                    <td className="p-3 hidden sm:table-cell">{f.distance}</td>
                    <td className="p-3">{f.duration}</td>
                    {f.minimumFare ? (
                      <td className="p-3 text-muted-foreground" colSpan={3}>Minimum fare, confirmed on WhatsApp</td>
                    ) : (
                      <>
                        <td className="p-3 whitespace-nowrap font-semibold">{formatLKR(f.car)}</td>
                        <td className="p-3 whitespace-nowrap hidden md:table-cell">{formatLKR(f.sedan)}</td>
                        <td className="p-3 whitespace-nowrap hidden sm:table-cell">{formatLKR(f.van)}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Car: Suzuki Wagon R. Sedan: Toyota Prius or Axio. Van: Toyota KDH. For 7-12 passengers, ask for a KDH high-roof
            van. Going somewhere else? Use the fare calculator above or{" "}
            <Link to="/routes" className="text-primary hover:underline">see all routes</Link>.
          </p>
        </section>

        <section className="bg-muted/30 border-y border-border">
          <div className="container py-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">How your airport pickup works</h2>
            <div className="grid md:grid-cols-[1fr_320px] gap-10 items-start">
              <ol className="space-y-6">
                {pickupSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                      <p className="text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <figure className="rounded-2xl overflow-hidden border border-border shadow-lg">
                <img
                  src="/Airport-pickup.webp"
                  alt="Lktaxi driver meeting a traveller in the Colombo Airport (CMB) arrivals hall"
                  className="w-full h-auto"
                  loading="lazy"
                  width="1280"
                  height="960"
                />
                <figcaption className="bg-card p-3 text-sm text-muted-foreground text-center">Meet and greet in the CMB arrivals hall</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="container py-16 max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <h2>Going to the airport</h2>
          <p>
            Airlines advise arriving at Bandaranaike International Airport at least 3 hours before an international flight.
            From a Colombo hotel, leave 3.5 to 4 hours before departure, and more in rush hour. From Kandy, Galle or the south
            coast, add the drive time from the table. Send your hotel and flight time on WhatsApp and we&apos;ll suggest a
            pickup time.
          </p>
          <h2>Arriving in Sri Lanka: guides</h2>
          <ul>
            <li><Link to="/blogs/airport-taxi-colombo">Airport taxi Colombo: arrivals, the E03 expressway and the meeting point</Link></li>
            <li><Link to="/blogs/airport-pickup-taxi-colombo-night-arrival">Landing at Colombo Airport at night</Link></li>
            <li><Link to="/blogs/colombo-airport-to-city-guide">Colombo Airport to the city: all the options</Link></li>
            <li><Link to="/blogs/colombo-airport-to-galle-kandy-ella-sigiriya-guide">Drive times from the airport to Galle, Kandy, Ella and Sigiriya</Link></li>
            <li><Link to="/blogs/colombo-airport-taxi-scams-arrival-tips">Colombo Airport arrival tips: avoiding taxi scams and hidden tolls</Link></li>
            <li><Link to="/blogs/how-to-find-taxi-bandaranaike-airport-cmb">How to find your taxi at Bandaranaike Airport (CMB)</Link></li>
          </ul>
          <p>
            Staying longer? A <Link to="/private-driver-sri-lanka">private driver for your whole trip</Link> can pick you up at
            the airport.
          </p>
          <p>
            <a href={quoteUrl} target="_blank" rel="noopener noreferrer" data-track-source="AirportTransfer_Bottom">
              Book your airport transfer on WhatsApp
            </a>
          </p>
        </section>

        <ReviewsSection />
        <FAQSection customFaqs={airportFaqs} locationName="Colombo Airport transfer" includeGeneral={false} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default AirportTransfer;
