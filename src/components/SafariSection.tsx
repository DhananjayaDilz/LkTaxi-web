import { ArrowUpRight, Check, ShieldCheck, Star } from "lucide-react";
import safariBg from "@/assets/yala-national-park-safari-jeep-tour-bg.webp";

const PARTNER_URL = "https://yalaparksafari.com/";

const highlights = [
  "Full day, half day & shared safaris",
  "Private 4x4 jeeps with expert trackers",
  "Best chance to spot leopards & elephants",
];

const SafariSection = () => {
  return (
    <section id="safari" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <img loading="lazy" decoding="async" src={safariBg} width={1280} height={533} alt="" aria-hidden="true" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsla(216,16%,9%,0.94), hsla(216,16%,9%,0.86))" }} />
      </div>

      <div className="relative container mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-4">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" /> Our Safari Partner
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
            Yala <span className="text-primary">Safari</span> Booking
          </h2>
          <p className="text-secondary-foreground/70 max-w-2xl mx-auto">
            LKTaxi gets you to Yala — our sister company <strong className="text-secondary-foreground">Yala Park Safari</strong> takes you inside the park for an unforgettable wildlife adventure.
          </p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-white/10 grid md:grid-cols-2">
          {/* Photo */}
          <a
            href={PARTNER_URL}
            target="_blank"
            rel="noopener"
            className="group relative block min-h-[260px] md:min-h-full overflow-hidden"
            aria-label="Visit Yala Park Safari to book your safari"
          >
            <img
              src="/yala-park-safari-half-day-private-safari.webp"
              srcSet="/yala-park-safari-half-day-private-safari-600.webp 600w, /yala-park-safari-half-day-private-safari.webp 960w"
              sizes="(min-width: 768px) 512px, 100vw"
              width={960}
              height={655}
              loading="lazy"
              decoding="async"
              alt="Happy guests at the Yala National Park entrance after a half day private safari with Yala Park Safari"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white">
              <span className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </span>
              <span className="text-sm font-medium drop-shadow">Loved by travellers from around the world</span>
            </div>
          </a>

          {/* Content */}
          <div className="p-6 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/yala-park-safari-logo-160.webp"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                alt="Yala Park Safari logo"
                className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white p-1 shadow-md ring-1 ring-border"
              />
              <div>
                <p className="text-xl md:text-2xl font-bold text-foreground leading-tight">Yala Park Safari</p>
                <p className="text-sm text-muted-foreground">A friend company of LKTaxi</p>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm md:text-base">{h}</span>
                </li>
              ))}
            </ul>

            <a
              href={PARTNER_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Book Your Safari
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Opens yalaparksafari.com in a new tab
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafariSection;
