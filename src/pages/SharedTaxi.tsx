import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, TrainFront, Users } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SharedTaxiForm from "@/components/shared-taxi/SharedTaxiForm";
import { Button } from "@/components/ui/button";
import { generateWhatsAppURL } from "@/data/pricing";
import {
  DEFAULT_SHARED_TRIP,
  MIN_SEATS,
  SHARED_PRICES_CONFIRMED,
  SHARED_TAXI_ENQUIRY,
  SHARED_TAXI_IMAGE,
  SHOW_SHARED_PRICES,
  formatSharedPrice,
  sharedHubs,
  sharedPlaces,
  sharedRoutes,
  sharedTaxiFaqs,
  type SharedTrip,
} from "@/data/sharedTaxi";

const steps = [
  {
    title: "Choose your trip",
    text: `Pick your route, travel date and number of seats. The minimum is ${MIN_SEATS} seats.`,
  },
  {
    title: "Send it on WhatsApp",
    text: "We fill in your trip. Add your preferred time and luggage, then press send.",
  },
  {
    title: "Get your confirmation",
    text: "Our team replies with the fare per person, pickup place and pickup time. Your ride is booked only when we both agree.",
  },
];

const textLinkClass =
  "font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4";

const comparison = [
  { label: "You pay for", shared: "Your seats only", private: "The whole vehicle" },
  { label: "Who rides with you", shared: "Other travelers", private: "Only your group" },
  { label: "Minimum booking", shared: `${MIN_SEATS} seats`, private: "1 vehicle" },
  { label: "Where it goes", shared: "The routes on this page", private: "Anywhere in Sri Lanka" },
];

const SharedTaxi = () => {
  const [trip, setTrip] = useState<SharedTrip>(DEFAULT_SHARED_TRIP);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const goToForm = () => {
    // Move focus too, so keyboard and screen reader users follow the scroll.
    formRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({ block: "start" });
  };

  const chooseRoute = (selected: SharedTrip) => {
    setTrip(selected);
    goToForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        {/* Intro and booking. The photo sits behind the text on small screens and
            behind the whole section, including the form, on large screens. */}
        <section className="relative isolate">
          <div className="container mx-auto grid max-w-6xl px-0 lg:min-h-[42rem] lg:grid-cols-2 lg:gap-12 lg:px-4 lg:py-12">
            <div className="relative flex min-h-[32rem] flex-col justify-end px-4 pb-14 pt-6 text-secondary-foreground lg:static lg:p-0">
              <div className="absolute inset-0 -z-10 overflow-hidden">
                <img
                  src={SHARED_TAXI_IMAGE}
                  alt="Group selfie with LKTaxi shared taxi travelers in Sri Lanka"
                  width={1874}
                  height={839}
                  loading="eager"
                  {...{ fetchpriority: "high" }}
                  className="h-full w-full object-cover object-[28%_top] lg:object-left-top"
                />
                {/* Darkens only behind the text, so the faces stay clear */}
                <div className="absolute inset-0 bg-[linear-gradient(to_top,hsl(var(--secondary)/0.88)_0%,hsl(var(--secondary)/0.78)_40%,hsl(var(--secondary)/0)_68%,hsl(var(--secondary)/0)_85%,hsl(var(--secondary)/0.65)_100%)]" />
              </div>

              <nav aria-label="Breadcrumb" className="mb-auto flex items-center gap-2 text-sm">
                <Link to="/" className="transition-colors hover:text-primary">Home</Link>
                <span aria-hidden="true">/</span>
                <span>Shared Taxi</span>
              </nav>
              <h1 className="mb-3 mt-48 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                Shared Taxi in <span className="text-primary">Sri Lanka</span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-secondary-foreground/90 sm:text-lg">
                Share a taxi between Ella, Kandy, Yala, Colombo Airport and the south coast. The
                fare is per person, so you pay for your seats, not the whole car.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                <Users className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                Fare per person. Minimum {MIN_SEATS} seats per booking.
              </p>
            </div>

            <div
              ref={formRef}
              tabIndex={-1}
              role="region"
              aria-labelledby="shared-booking-heading"
              className="relative mx-4 -mt-8 scroll-mt-20 self-center rounded-2xl bg-card p-4 text-card-foreground shadow-2xl focus:outline-none sm:p-6 md:scroll-mt-24 lg:m-0"
            >
              <h2 id="shared-booking-heading" className="mb-2 text-xl font-bold">
                Check your shared taxi
              </h2>
              <SharedTaxiForm trip={trip} onTripChange={setTrip} trackSource="SharedTaxiPage_Form" />
            </div>
          </div>
        </section>

        {/* Routes */}
        <section aria-labelledby="shared-routes-heading" className="py-12 md:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 id="shared-routes-heading" className="mb-3 text-2xl font-bold text-foreground sm:text-3xl">
              Popular shared taxi routes in Sri Lanka
            </h2>
            <p className="mb-8 max-w-2xl text-sm text-muted-foreground sm:text-base">
              You can request each route in both directions. Tap one to add it to the form, then
              choose your date. The fare is per person, one way. We confirm availability and your
              fare on WhatsApp.
              {SHOW_SHARED_PRICES && !SHARED_PRICES_CONFIRMED && " Prices shown are samples."}
            </p>

            <div className="gap-6 lg:columns-2">
              {sharedHubs.map((hub) => (
                <div
                  key={hub.place}
                  className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="flex items-center gap-4 border-b border-border bg-muted/40 p-4">
                    {hub.image ? (
                      <img
                        src={hub.image}
                        alt=""
                        width={56}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <TrainFront className="h-6 w-6" aria-hidden="true" />
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-foreground">
                      Shared taxi: {sharedPlaces[hub.place]}
                    </h3>
                  </div>
                  <ul className="divide-y divide-border">
                    {sharedRoutes
                      .filter((route) => route.from === hub.place)
                      .map((route) => (
                        <li key={route.to}>
                          <button
                            type="button"
                            onClick={() => chooseRoute({ from: route.from, to: route.to })}
                            className="group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold text-foreground">
                                {sharedPlaces[route.from]} to {sharedPlaces[route.to]}
                              </span>
                              <span className="block text-sm text-muted-foreground">
                                About {route.duration}
                              </span>
                            </span>
                            <span className="shrink-0 text-right">
                              {SHOW_SHARED_PRICES ? (
                                <>
                                  <span className="block font-bold text-foreground">
                                    {formatSharedPrice(route.pricePerSeat)}
                                  </span>
                                  <span className="block text-xs text-muted-foreground">per person</span>
                                </>
                              ) : (
                                <span className="block text-sm font-semibold text-foreground">Ask fare</span>
                              )}
                            </span>
                            <ChevronRight
                              className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-muted/60 p-5 lg:mt-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-6">
              <div>
                <h3 className="mb-1 text-lg font-bold text-foreground">Going somewhere else?</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Send your pickup, destination, date, preferred time, passengers and luggage. We
                  will tell you if a shared taxi is possible. For a Yala trip, your safari jeep is a{" "}
                  <Link to="/yala-safari" className={textLinkClass}>separate safari booking</Link>.
                </p>
              </div>
              <Button
                asChild
                className="mt-4 h-12 w-full shrink-0 rounded-xl bg-[#15803D] px-6 font-semibold text-white hover:bg-[#166534] sm:mt-0 sm:w-auto"
              >
                <a
                  href={generateWhatsAppURL(SHARED_TAXI_ENQUIRY)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="SharedTaxiPage_OtherRoute"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  Check availability on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border bg-muted/40 py-12 md:py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
              How to book a shared taxi
            </h2>
            <ol className="grid gap-6 md:grid-cols-3 md:gap-10">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Shared or private */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">
              Shared taxi or private taxi?
            </h2>
            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-secondary text-secondary-foreground">
                  <tr>
                    <td className="p-3 sm:p-4" />
                    <th scope="col" className="p-3 text-primary sm:p-4">Shared taxi</th>
                    <th scope="col" className="p-3 sm:p-4">Private taxi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="p-3 font-medium text-muted-foreground sm:p-4">{row.label}</th>
                      <td className="p-3 font-semibold text-foreground sm:p-4">{row.shared}</td>
                      <td className="p-3 text-foreground sm:p-4">{row.private}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Want the car to yourself? See our{" "}
              <Link to="/airport-transfer" className={textLinkClass}>private Colombo Airport transfers</Link>, the{" "}
              <Link to="/taxi/ella-to-yala" className={textLinkClass}>private taxi from Ella to Yala</Link>, the{" "}
              <Link to="/taxi/airport-to-mirissa" className={textLinkClass}>private taxi from Colombo Airport to Mirissa</Link>{" "}
              or <Link to="/routes" className={textLinkClass}>all private taxi routes</Link>.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-border bg-muted/40 py-12 md:py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">
              Shared taxi questions
            </h2>
            <dl className="divide-y divide-border">
              {sharedTaxiFaqs.map((faq) => (
                <div key={faq.q} className="py-5">
                  <dt className="mb-1.5 font-bold text-foreground">{faq.q}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground sm:text-base">{faq.a}</dd>
                </div>
              ))}
            </dl>
            <Button onClick={goToForm} className="mt-6 h-12 w-full rounded-xl px-8 font-semibold sm:w-auto">
              Choose your route and date
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SharedTaxi;
