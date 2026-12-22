import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import SafariSection from "@/components/SafariSection";
import FAQSection from "@/components/FAQSection";

const YalaSafari = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection 
          title="Yala Safari Booking with Yala Park Safari"
          subtitle="Jeep safaris in Yala National Park with our friend company Yala Park Safari, and a private LKTaxi ride to get you there."
        />
        <SafariSection />
        <section className="container py-16 prose prose-lg dark:prose-invert max-w-4xl mx-auto">
          <h2>Yala National Park Safari Tours</h2>
          <p>
            Yala National Park is famous for its high density of leopards, as well as elephants, sloth bears and diverse birdlife. We've teamed up with our friend company{" "}
            <a href="https://yalaparksafari.com/" target="_blank" rel="noopener" className="text-primary font-semibold hover:underline">Yala Park Safari</a>{" "}
            so you can book the safari and the journey to Yala from people who work together.
          </p>
          <h3>How LKTaxi and Yala Park Safari work together</h3>
          <ul>
            <li><strong>Yala Park Safari runs your safari:</strong> full day, half day and shared jeep safaris in private 4x4 jeeps with experienced trackers. Book and check prices on <a href="https://yalaparksafari.com/" target="_blank" rel="noopener">yalaparksafari.com</a>.</li>
            <li><strong>LKTaxi gets you to Yala:</strong> private transfers to Tissamaharama and Yala from <Link to="/taxi/airport-to-yala">Colombo Airport</Link>, <Link to="/taxi/ella-to-yala">Ella</Link>, <Link to="/taxi/mirissa-to-yala">Mirissa</Link>, <Link to="/taxi/galle-to-yala">Galle</Link> and <Link to="/taxi/udawalawe-to-yala">Udawalawe</Link>, and on to your next stop after the safari.</li>
          </ul>
          <h3>Choosing a safari time</h3>
          <ul>
            <li><strong>Morning safari:</strong> the early start is a popular choice for leopard sightings and active wildlife.</li>
            <li><strong>Afternoon safari:</strong> good for elephants and sunset photography.</li>
            <li><strong>Full day safari:</strong> the most time in the park and the best chance to see all the major species.</li>
          </ul>
          <p>Yala Park Safari will confirm exact times, what's included and park entrance fees when you book.</p>
          <p>
            Planning your trip around the safari? See all our <Link to="/taxi/yala" className="text-primary font-semibold hover:underline">Yala taxi transfers</Link>.
          </p>
          <p className="mt-6">
            Arriving by cruise ship at Hambantota Harbour? See our dedicated{" "}
            <Link to="/hambantota-shore-excursions/yala-safari" className="text-primary font-semibold hover:underline">
              Yala Safari from Hambantota Port shore excursion
            </Link>{" "}
            with free port gate pickup, breakfast, lunch, snacks, and fresh fruits.
          </p>
        </section>
        <FAQSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default YalaSafari;
