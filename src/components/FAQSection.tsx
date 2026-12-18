import { Link } from "react-router-dom";
import { WHATSAPP_NUMBER } from "@/data/pricing";
import { formatFareRange } from "@/lib/route-fares";

const defaultFaqs = [
  {
    q: "Is LKTaxi available 24/7?",
    a: "Yes, LKTaxi operates 24 hours a day, 7 days a week to ensure travelers can get reliable transportation at any time in Sri Lanka. Whether it is airport pickup, late night travel, or early morning tours, our drivers are available to serve you safely and comfortably.",
  },
  {
    q: "How much does a taxi cost from Colombo Airport?",
    // Prices come from the fare calculator rates, so this answer always matches it.
    a: `A private taxi from Colombo Airport (CMB) costs about ${formatFareRange("airport-to-colombo")} to Colombo city (45-60 minutes), ${formatFareRange("airport-to-kandy")} to Kandy (3.5-4 hours) and ${formatFareRange("airport-to-galle")} to Galle (2-2.5 hours), depending on the vehicle. Tolls and parking are included. Short trips such as Negombo have a minimum fare, confirmed on WhatsApp. Pre-booked taxis include meet-and-greet service at arrivals.`,
  },
  {
    q: "Do I need to pay an advance for a taxi booking?",
    a: "For normal taxi rides no advance payment is required. However for long tours or special bookings we may request a small 25% advance to confirm the reservation.",
  },
  {
    q: "Are your drivers English speaking?",
    a: "Yes, our drivers are professional and experienced in working with international travelers. Most drivers speak English and are friendly, helpful, and knowledgeable about Sri Lanka's destinations.",
  },
  {
    q: "How do I book a taxi with LKTaxi?",
    a: `You can request a taxi with LKTaxi via WhatsApp (+${WHATSAPP_NUMBER}) or through the booking form on our website. Share your pickup, destination, passengers and luggage. Our team will confirm availability, your final quote and booking details.`,
  },
  {
    q: "What vehicles does LKTaxi offer?",
    a: "LKTaxi offers a range of vehicles including comfortable sedans for couples, spacious SUVs for families, and large vans for groups. For Yala safaris, we provide 4x4 Bolero and Hilux jeeps. All vehicles are air-conditioned and well-maintained.",
  },
  {
    q: "How much does a Yala safari cost?",
    a: "A half-day private Yala safari costs approximately Rs. 15,000-16,000 for the jeep, plus park entrance fees. A full-day safari costs Rs. 30,000-32,000. Shared safaris start from $60 per person including entrance tickets, water, and breakfast.",
  },
];

interface FAQSectionProps {
  customFaqs?: { q: string; a: string }[];
  locationName?: string;
  /**
   * Append the general booking questions. Route and destination pages turn this
   * off: the same seven answers on every page made them near-duplicates.
   */
  includeGeneral?: boolean;
}

const FAQSection = ({ customFaqs, locationName, includeGeneral = true }: FAQSectionProps) => {
  const hasCustom = !!customFaqs && customFaqs.length > 0;
  const showGeneral = includeGeneral || !hasCustom;
  const faqs = hasCustom
    ? [...customFaqs, ...(showGeneral ? defaultFaqs : [])]
    : defaultFaqs;

  // Generate FAQPage JSON-LD schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };

  return (
    <section id="faq" className="section-padding bg-background scroll-mt-24">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Frequently Asked <span className="text-primary">Questions</span></h2>
          <p className="section-subtitle">
            {locationName
              ? `Common questions about ${locationName} taxi services and travel in Sri Lanka.`
              : "Everything you need to know about taxi services and travel in Sri Lanka."}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="border border-border rounded-lg px-6 bg-card">
              <summary className="cursor-pointer py-4 text-left font-semibold text-foreground hover:text-primary">
                {f.q}
              </summary>
              <p className="text-muted-foreground pb-4">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        {!showGeneral && (
          <p className="mt-6 text-sm text-center text-muted-foreground">
            Questions about payment, drivers or booking?{" "}
            <Link to="/#faq" className="text-primary font-semibold hover:underline">See our general FAQ</Link>.
          </p>
        )}
      </div>

      {/* FAQPage structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
};

export default FAQSection;
