import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import { TOUR_RATE_INCLUSIONS, generateWhatsAppURL } from "@/data/pricing";
import { driverVehicles, lowestDayRate, privateDriverFaqs, sampleItineraries } from "@/data/private-driver";
import { formatLKR } from "@/lib/fare-estimate";

const quoteMessage = (itinerary?: string) =>
  generateWhatsAppURL(`Hello LKTaxi, I'd like a private driver in Sri Lanka${itinerary ? ` for the ${itinerary} itinerary` : ""}.\nDates:\nTravellers:\nPickup:`);

const PrivateDriver = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection
          title="Private Driver in Sri Lanka"
          subtitle={`Car with an English-speaking driver from ${formatLKR(lowestDayRate)} a day. Driver's meals and stay, fuel, tolls and parking included. No km limit.`}
        />

        <section className="container py-16 max-w-4xl mx-auto">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2>Car and driver hire: day rates</h2>
            <p>
              The easiest way to see Sri Lanka is with your own car and driver. You set the pace, stop where you like, and
              your driver handles the roads between Sigiriya, Kandy, Ella, Yala and the beaches. You pay one price per day
              for the whole vehicle, however many people travel.
            </p>
          </div>

          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Private driver day rates by vehicle</caption>
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="p-3 font-medium">Vehicle</th>
                  <th className="p-3 font-medium">Passengers</th>
                  <th className="p-3 font-medium hidden sm:table-cell">Luggage</th>
                  <th className="p-3 font-medium">Price per day</th>
                </tr>
              </thead>
              <tbody>
                {driverVehicles.map((v) => (
                  <tr key={v.name} className="border-b border-border">
                    <td className="p-3"><strong>{v.name}</strong><br /><span className="text-sm text-muted-foreground">{v.detail}<span className="sm:hidden"> · {v.luggage}</span></span></td>
                    <td className="p-3">{v.passengers}</td>
                    <td className="p-3 hidden sm:table-cell">{v.luggage}</td>
                    <td className="p-3 font-semibold text-primary whitespace-nowrap">{formatLKR(v.perDay)}<br /><span className="text-sm font-normal text-muted-foreground">about US${v.usdPerDay}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {TOUR_RATE_INCLUSIONS} US dollar prices are approximate; you pay the LKR price.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-3">Included in the day rate</h3>
              <ul className="space-y-2 text-sm">
                {["English-speaking driver", "Driver's meals and accommodation", "Fuel", "Expressway tolls and parking", "Air-conditioned vehicle", "No daily km limit"].map((item) => (
                  <li key={item} className="flex gap-2"><Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-3">You pay separately</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Your hotels</li>
                <li>Your own meals</li>
                <li>Entrance tickets to sites and national parks</li>
                <li>Safari jeeps (we can <Link to="/yala-safari" className="text-primary hover:underline">book your Yala safari</Link>)</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-muted/30 border-y border-border">
          <div className="container py-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">Sample itineraries with a driver</h2>
            <p className="text-muted-foreground mb-8">
              Use these as a starting point; your driver follows your plan. The estimate is the number of days times the day
              rate. Hotels and tickets are extra.
            </p>
            <div className="space-y-6">
              {sampleItineraries.map((it) => (
                <article key={it.id} id={it.id} className="rounded-2xl border border-border bg-card p-6 scroll-mt-24">
                  <h3 className="text-2xl font-bold mb-1">{it.name}</h3>
                  <p className="text-muted-foreground mb-4">{it.summary}</p>
                  <ol className="space-y-2 mb-5">
                    {it.plan.map((day, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="font-semibold text-primary shrink-0 w-14">Day {i + 1}</span>
                        <span>
                          {day.title}
                          {day.link && (
                            <> · <Link to={day.link.to} className="text-primary hover:underline">{day.link.label}</Link></>
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="text-sm">
                      <strong>{it.days} days:</strong>{" "}
                      {driverVehicles.map((v, i) => (
                        <span key={v.name}>{i > 0 && " · "}{v.name} {formatLKR(v.perDay * it.days)}</span>
                      ))}
                    </p>
                    <a
                      href={quoteMessage(it.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source={`PrivateDriver_${it.id.replace("itinerary-", "")}`}
                      className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                      Ask about this trip
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-16 max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <h2>How booking works</h2>
          <ol>
            <li>Send your dates, number of travellers, pickup point and the places you want to see on WhatsApp.</li>
            <li>We confirm the vehicle, total price and your driver. Long tours may need a 25% advance.</li>
            <li>Your driver meets you at the airport or your hotel and drives you for the whole trip.</li>
          </ol>
          <p>
            Only need one transfer? See our <Link to="/routes">taxi routes and fares</Link> or{" "}
            <Link to="/airport-transfer">Colombo Airport transfers</Link>.
          </p>
          <p>
            <a href={quoteMessage()} target="_blank" rel="noopener noreferrer" data-track-source="PrivateDriver_Bottom">
              Get a private driver quote on WhatsApp
            </a>
          </p>
        </section>

        <ReviewsSection />
        <FAQSection customFaqs={privateDriverFaqs} locationName="private driver" includeGeneral={false} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PrivateDriver;
