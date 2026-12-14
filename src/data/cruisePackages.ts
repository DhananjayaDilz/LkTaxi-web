export interface CruiseTimelineStep {
  title: string;
  detail: string;
}

export interface CruiseFAQ {
  q: string;
  a: string;
}

export interface CruisePackage {
  id: string;
  slug: "yala-safari" | "udawalawe-elephant-safari" | "hambantota-city-tour";
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  badge: string;
  duration: string;
  transport: string;
  freePortPickup: boolean;
  /** Optional future price label (keep undefined to direct guests to WhatsApp). */
  priceLabel?: string;
  image: string;
  imageAlt: string;
  heroSummary: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  highlights: string[];
  mealsIncluded: string[];
  vehicleAndJeepTitle: string;
  vehicleAndJeepDetails: string;
  timeline: CruiseTimelineStep[];
  included: string[];
  customizableNote: string;
  knowBeforeBooking: { title: string; detail: string }[];
  faqs: CruiseFAQ[];
  itineraryPlaces: string[];
  whatsappPrefill: string;
}

export const cruiseHubData = {
  path: "/hambantota-shore-excursions",
  seoTitle: "Hambantota Shore Excursions | Cruise Port Tours | LKTaxi",
  metaDescription:
    "Arriving by cruise at Hambantota Port? Book private Yala, Udawalawe, or city tours with free port pickup, meals included & WhatsApp customization.",
  h1: "Hambantota Cruise Shore Excursions",
  subtitle:
    "Private, air-conditioned tours starting right outside Hambantota International Port. Enjoy free port pickup, meals included, and flexible planning around your ship's all-aboard time.",
  image: "/yala-lephord.webp",
  imageAlt:
    "Wild leopard in Yala National Park near Hambantota cruise port in southern Sri Lanka",
  whyCruisePoints: [
    {
      title: "Free Port Gate Pickup",
      detail:
        "Take the complimentary port shuttle to the main gate where your LKTaxi driver waits with a clear name board.",
    },
    {
      title: "Timed Around All-Aboard",
      detail:
        "We plan every departure and return around your ship's sailing schedule with a safe buffer before all-aboard.",
    },
    {
      title: "Meals & Comfort Included",
      detail:
        "Relax in private air-conditioned vehicles with breakfast, lunch, and refreshments arranged for your group.",
    },
    {
      title: "100% Customizable via WhatsApp",
      detail:
        "Chat directly on WhatsApp to adjust stops, dietary needs, group size, and your preferred safari jeep.",
    },
  ],
  itineraryPlaces: [
    "Hambantota International Port",
    "Yala National Park",
    "Udawalawe National Park",
    "Hambantota City",
  ],
  faqs: [
    {
      q: "Where do LKTaxi drivers meet cruise passengers at Hambantota Port?",
      a: "Port rules require cruise guests to take the complimentary port shuttle from the ship to the main exit gate. Your LKTaxi driver waits right outside the main gate holding a sign with your name, and we share their WhatsApp contact before you dock.",
    },
    {
      q: "Is pickup from Hambantota cruise port really free?",
      a: "Yes. Every Hambantota shore excursion package includes free pickup from the port gate and free drop-off back at the port after your tour.",
    },
    {
      q: "Why are prices not listed on the website?",
      a: "Every cruise group has a different party size, vehicle or jeep preference, and schedule. Messaging us on WhatsApp lets us confirm availability for your ship date and give you an exact, tailored quote in minutes.",
    },
    {
      q: "Can we customize our stops or return early for all-aboard?",
      a: "Yes. All three packages are private to your group and fully customizable. Share your ship name, docking time, and all-aboard time on WhatsApp so we tailor the day safely around your schedule.",
    },
  ] as CruiseFAQ[],
  whatsappPrefill:
    "Hello LKTaxi, I am arriving at Hambantota Port by cruise ship and would like to plan a shore excursion.\n\nShip name:\nArrival date:\nDocking / All-aboard time:\nNumber of guests:\nPreferred package:",
};

export const cruisePackages: CruisePackage[] = [
  {
    id: "yala-cruise",
    slug: "yala-safari",
    name: "Yala National Park Wildlife Safari",
    shortName: "Yala Wildlife Safari",
    seoTitle: "Yala Safari from Hambantota Port | Cruise Excursion",
    metaDescription:
      "Yala safari from Hambantota port with free cruise pickup. Spot leopards, elephants & bears with breakfast, lunch, snacks & jeep options via WhatsApp.",
    badge: "Most Popular Cruise Safari",
    duration: "Approx. 8 hours (port to port)",
    transport: "Private A/C car or van + 4x4 safari jeep",
    freePortPickup: true,
    image: "/yala-lephord.webp",
    imageAlt:
      "Sri Lankan leopard in Yala National Park visited on a Hambantota cruise shore excursion",
    heroSummary:
      "Explore Sri Lanka's famous wildlife reserve straight from your ship. Spot leopards, wild elephants, and sloth bears with free port pickup, breakfast, lunch, snacks, fresh fruits, and flexible 4x4 jeep choices arranged on WhatsApp.",
    aboutTitle: "Wildlife & Experience in Yala National Park",
    aboutParagraphs: [
      "Yala National Park is Sri Lanka's premier wildlife sanctuary and is world-renowned for having one of the highest densities of leopards on earth. Alongside leopards, the park is home to wild Asian elephants, elusive sloth bears, mugger crocodiles, water buffalo, spotted deer, wild boar, and over 200 species of birds including peacocks and painted storks.",
      "Because LKTaxi is based in Tissamaharama—the main gateway town right beside Yala and roughly an hour from Hambantota Port—your transfer and safari connect smoothly without wasted time. Your day begins in a comfortable air-conditioned vehicle before switching to a dedicated 4x4 safari jeep inside the reserve.",
    ],
    highlights: [
      "Chance to spot leopards, wild elephants, sloth bears, crocodiles & colourful birdlife",
      "Free pickup & drop-off at Hambantota cruise port gate",
      "Breakfast, lunch, safari snacks, fresh seasonal fruits & bottled water included",
      "Multiple 4x4 jeep choices (standard, comfort, private or multi-jeep) discussed via WhatsApp",
      "Private tour tailored to your cruise ship's docking and all-aboard times",
    ],
    mealsIncluded: [
      "Fresh breakfast before entering the park",
      "Hot local or international-friendly lunch after the safari",
      "Light snacks during your game drive",
      "Fresh seasonal Sri Lankan fruits",
      "Chilled bottled water throughout the day",
    ],
    vehicleAndJeepTitle: "Comfortable Transfers & Multiple Jeep Choices",
    vehicleAndJeepDetails:
      "Travel from Hambantota Port in a private, air-conditioned sedan or KDH van suited to your group size. At Yala, we offer multiple 4x4 safari jeep options—from reliable open-top Mahindra Bolero jeeps to comfort-focused Toyota Hilux jeeps with cushioned elevated seating, as well as multiple private jeeps for larger cruise groups. Tell us your preference on WhatsApp and we will match the right jeep for your party.",
    timeline: [
      {
        title: "Free Pickup at Hambantota Port Gate",
        detail:
          "Take the port shuttle to the main exit gate, where your driver greets you with a name board for the ~1 to 1.5-hour A/C drive toward Yala.",
      },
      {
        title: "Breakfast Stop Near Yala",
        detail:
          "Enjoy a freshly prepared breakfast in Tissamaharama and stretch your legs before transferring into your safari jeep.",
      },
      {
        title: "Guided 4x4 Wildlife Safari in Yala",
        detail:
          "Spend around 3 hours tracking leopards, elephants, sloth bears, crocodiles, and birdlife with an experienced local safari driver.",
      },
      {
        title: "Snacks & Fresh Fruits in the Park",
        detail:
          "Pause at a scenic spot during the game drive for packaged snacks, fresh tropical fruits, and chilled water.",
      },
      {
        title: "Lunch After Your Safari",
        detail:
          "Return from the park tracks for a relaxing lunch before boarding your air-conditioned vehicle.",
      },
      {
        title: "Return to Hambantota Cruise Port",
        detail:
          "Arrive back at the main port gate comfortably ahead of your ship's all-aboard deadline.",
      },
    ],
    included: [
      "Free pickup & drop-off at Hambantota cruise port",
      "Private air-conditioned car or van with English-speaking driver",
      "4x4 safari jeep with experienced local driver/tracker (choice arranged on WhatsApp)",
      "Breakfast, lunch, safari snacks & fresh seasonal fruits",
      "Bottled drinking water",
    ],
    customizableNote:
      "Every Yala cruise excursion is private and customizable. Message us on WhatsApp to adjust your safari duration, select your preferred jeep type, note vegetarian/vegan/halal meals, or add a brief photo stop at Tissa Lake.",
    knowBeforeBooking: [
      {
        title: "Port Shuttle & Meeting Point",
        detail:
          "Passengers cannot walk through the industrial port on foot. Take the free cruise shuttle to the main gate, where your LKTaxi driver waits with your name.",
      },
      {
        title: "Ship Schedule & Return Buffer",
        detail:
          "Share your ship name, docking time, and all-aboard time when messaging us so we plan your return well before departure.",
      },
      {
        title: "Park Entry Tickets",
        detail:
          "Let us know on WhatsApp whether you prefer national park entry fees bundled into your all-in quote or settled directly at the park ticket counter.",
      },
      {
        title: "What to Bring",
        detail:
          "Carry your ship ID card, a photo or copy of your passport (park offices may request ID), sunscreen, a hat, sunglasses, and any personal medication.",
      },
      {
        title: "Wild Animals & Safari Terrain",
        detail:
          "Because animals roam freely in the wild, specific sightings cannot be guaranteed. Park tracks are unpaved and bumpy—please let us know if anyone in your group has back issues or is pregnant.",
      },
      {
        title: "Seasonal Park Maintenance",
        detail:
          "Yala Block 1 usually closes briefly for dry-season maintenance in September–October (outside the main cruise ship season). Nearby blocks or Udawalawe remain available year-round.",
      },
    ],
    faqs: [
      {
        q: "How far is Yala National Park from Hambantota cruise port?",
        a: "The drive from Hambantota Port to the Yala gateway takes roughly 1 to 1.5 hours each way in an air-conditioned vehicle, making it comfortable within a standard 9–10 hour port call.",
      },
      {
        q: "Can we choose what type of safari jeep we use?",
        a: "Yes. We offer multiple 4x4 safari jeep options including standard Mahindra Bolero jeeps and comfort Toyota Hilux jeeps, as well as multiple jeeps for larger groups. Just tell us your preference on WhatsApp.",
      },
      {
        q: "Are breakfast, lunch, snacks, and fruits included?",
        a: "Yes. This Yala cruise package includes breakfast, lunch, snacks, fresh seasonal fruits, and bottled water, with dietary requests handled on WhatsApp.",
      },
      {
        q: "Will we make it back before our cruise ship departs?",
        a: "Yes. We build your pickup and safari schedule backwards from your ship's all-aboard time so you return to the Hambantota port gate with plenty of margin.",
      },
    ],
    itineraryPlaces: [
      "Hambantota International Port",
      "Tissamaharama",
      "Yala National Park",
    ],
    whatsappPrefill:
      "Hello LKTaxi, I would like details and pricing for the Yala National Park Wildlife Safari from Hambantota Cruise Port.\n\nShip name:\nArrival date:\nDocking / All-aboard time:\nNumber of guests:\nJeep / meal preferences:",
  },
  {
    id: "udawalawe-cruise",
    slug: "udawalawe-elephant-safari",
    name: "Udawalawe National Park Elephant Safari",
    shortName: "Udawalawe Elephant Safari",
    seoTitle: "Udawalawe Safari from Hambantota Port | Cruise Tour",
    metaDescription:
      "Udawalawe safari from Hambantota port with free cruise pickup. See wild elephant herds & the Elephant Transit Home with breakfast, lunch, snacks & fruit.",
    badge: "Best for Wild Elephants",
    duration: "Approx. 7.5 – 8 hours (port to port)",
    transport: "Private A/C car or van + 4x4 safari jeep",
    freePortPickup: true,
    image: "/safari-jeep-jala.webp",
    imageAlt:
      "4x4 safari jeep ready for an Udawalawe National Park elephant safari from Hambantota Port",
    heroSummary:
      "See large herds of wild Asian elephants up close on open grasslands just inland from Hambantota Port. Includes free cruise port pickup, breakfast, lunch, snacks, fresh fruits, and optional Elephant Transit Home stop.",
    aboutTitle: "About Udawalawe National Park & the Elephant Transit Home",
    aboutParagraphs: [
      "Established in 1972 and spanning roughly 30,800 hectares around the scenic Udawalawe Reservoir, Udawalawe National Park is famous for its open, savanna-like landscapes and is widely considered one of the best places in Asia to watch wild Asian elephants. An estimated 700+ elephants live in the park, often seen grazing in family herds alongside water buffalo, mugger crocodiles, jackals, spotted deer, and eagles.",
      "Compared to denser forest parks, Udawalawe offers smoother driving tracks, wide visibility for photography, and fewer safari vehicles. Just beside the park sits the Udawalawe Elephant Transit Home (established in 1995 by Sri Lanka's Department of Wildlife Conservation), a rehabilitation sanctuary caring for orphaned calves until they return to the wild—where visitors can observe milk-feeding sessions from a raised platform.",
    ],
    highlights: [
      "One of Sri Lanka's top locations for spotting herds of wild Asian elephants",
      "Option to visit the Udawalawe Elephant Transit Home feeding session",
      "Free pickup & drop-off at Hambantota cruise port gate",
      "Breakfast, lunch, snacks, fresh fruits & bottled water included",
      "Smoother, open-landscape safari tracks—great for families and photography",
    ],
    mealsIncluded: [
      "Breakfast before your safari",
      "Lunch after your game drive",
      "Snacks during the safari",
      "Fresh seasonal fruits",
      "Bottled drinking water",
    ],
    vehicleAndJeepTitle: "Private A/C Vehicle & Flexible 4x4 Jeep Options",
    vehicleAndJeepDetails:
      "Your driver picks you up directly at the Hambantota port gate in a clean, air-conditioned car or KDH van. At Udawalawe, you switch into a private 4x4 safari jeep with open-air viewing—with multiple jeep options and multi-jeep arrangements available when booking on WhatsApp.",
    timeline: [
      {
        title: "Free Pickup at Hambantota Port Gate",
        detail:
          "Board the port shuttle to the main exit gate where your LKTaxi driver waits with your name sign for the scenic ~1.5-hour A/C drive north.",
      },
      {
        title: "Breakfast Stop",
        detail:
          "Enjoy a relaxed breakfast near Udawalawe before transferring into your 4x4 safari jeep.",
      },
      {
        title: "Udawalawe 4x4 Elephant Safari",
        detail:
          "Spend ~3 hours exploring open grasslands and reservoir shores, spotting elephant herds, crocodiles, water buffalo, and birds.",
      },
      {
        title: "Snacks & Fresh Fruit Break",
        detail:
          "Refresh with light snacks, tropical fruit, and cold water during your park drive.",
      },
      {
        title: "Elephant Transit Home Visit (Schedule Permitting)",
        detail:
          "If your ship timing aligns with a feeding session, watch orphaned baby elephants receive milk from the public viewing deck.",
      },
      {
        title: "Lunch & Return to Hambantota Port",
        detail:
          "Enjoy lunch locally before a smooth drive back to the port gate ahead of all-aboard.",
      },
    ],
    included: [
      "Free pickup & drop-off at Hambantota cruise port",
      "Private A/C car or van with English-speaking driver",
      "4x4 safari jeep & safari driver (options arranged via WhatsApp)",
      "Breakfast, lunch, snacks & fresh fruits",
      "Bottled drinking water",
    ],
    customizableNote:
      "Want to include or skip the Elephant Transit Home, adjust safari hours, pick a specific jeep style, or share dietary requests? Tell us on WhatsApp and we will customize the itinerary around your ship's hours.",
    knowBeforeBooking: [
      {
        title: "Port Shuttle & Driver Meeting Point",
        detail:
          "Take the complimentary port shuttle to the outer main gate. Your driver waits right outside with a name board.",
      },
      {
        title: "Elephant Transit Home Feeding Hours",
        detail:
          "Public milk-feeding sessions run at fixed daily times (10:30 AM, 2:30 PM, and 6:00 PM). Touching or hand-feeding the calves is strictly prohibited to protect their return to the wild.",
      },
      {
        title: "Park & Transit Home Entry Fees",
        detail:
          "Discuss on WhatsApp whether you would like park and Elephant Transit Home tickets bundled into one quote or paid separately at the gate.",
      },
      {
        title: "What to Bring",
        detail:
          "Bring your ship card, a copy/photo of your passport, hat, sunscreen, sunglasses, and comfortable clothing.",
      },
      {
        title: "Safari Comfort Note",
        detail:
          "Udawalawe tracks are generally gentler than Yala, though still unpaved inside the park. Let us know on WhatsApp if anyone needs extra comfort or shorter driving time.",
      },
    ],
    faqs: [
      {
        q: "Should cruise passengers choose Udawalawe or Yala from Hambantota?",
        a: "Choose Yala if your priority is searching for leopards alongside elephants and bears. Choose Udawalawe if seeing large wild elephant herds in open scenery with fewer vehicles and gentler tracks is your top goal.",
      },
      {
        q: "Can we visit the Elephant Transit Home during a cruise stop?",
        a: "Yes, when your ship's docking window matches the morning (10:30 AM) or afternoon (2:30 PM) feeding session. Share your ship times on WhatsApp and we will plan the timing.",
      },
      {
        q: "How long is the drive from Hambantota Port to Udawalawe?",
        a: "Approximately 1.5 hours each way in a private air-conditioned vehicle, leaving plenty of time for a ~3-hour safari, meals, and a safe return before sailing.",
      },
      {
        q: "Is cruise port pickup free for Udawalawe tours?",
        a: "Yes, pickup and drop-off at the Hambantota cruise port gate are completely free.",
      },
    ],
    itineraryPlaces: [
      "Hambantota International Port",
      "Udawalawe National Park",
      "Udawalawe Elephant Transit Home",
    ],
    whatsappPrefill:
      "Hello LKTaxi, I would like details and pricing for the Udawalawe National Park Elephant Safari from Hambantota Cruise Port.\n\nShip name:\nArrival date:\nDocking / All-aboard time:\nNumber of guests:\nInclude Elephant Transit Home (Yes/No):",
  },
  {
    id: "city-tour-cruise",
    slug: "hambantota-city-tour",
    name: "Hambantota City Tour for Cruise Passengers",
    shortName: "Hambantota City Tour",
    seoTitle: "Hambantota City Tour from Cruise Port | Private Car",
    metaDescription:
      "Private Hambantota city tour with free cruise pickup. Visit Birds Park, Ridiyagama, Botanic Gardens & Martello Tower with breakfast and lunch included.",
    badge: "Comfort Pace • A/C Vehicle All Day",
    duration: "Approx. 6 – 7 hours (port to port)",
    transport: "Private A/C car, mini van, or KDH van all day",
    freePortPickup: true,
    image: "/yala-taxi.webp",
    imageAlt:
      "Air-conditioned private tour vehicle for a Hambantota city tour near the cruise port",
    heroSummary:
      "Discover Hambantota's wildlife parks, dry-zone botanical gardens, coastal salt pans, and colonial heritage in full air-conditioned comfort—with free port pickup, breakfast, and lunch included.",
    aboutTitle: "Top Places Covered on Your Hambantota City Tour",
    aboutParagraphs: [
      "Not every cruise passenger wants a bumpy 4x4 safari track. A private Hambantota city tour keeps all driving close to the port in a smooth, air-conditioned car or van—making it ideal for seniors, families with young children, or travellers looking for a relaxed pace with short drive times between stops.",
      "Within 20 to 45 minutes of the port, you can experience Sri Lanka's only drive-through safari park, South Asia's largest bird park, vast dry-zone botanical gardens, historic British-era coastal fortifications, and mirror-like coastal salt flats.",
    ],
    highlights: [
      "Hambantota Birds Park — 35-acre park with 3,000+ birds across ~180 species and walk-through aviaries",
      "Ridiyagama Safari Park — Sri Lanka's drive-through safari park with lions, tigers, zebras, giraffes & elephants",
      "Mirijjawila Dry Zone Botanic Gardens — 300 acres of shaded paths, cactus houses, and herbal collections",
      "Martello Tower & Lighthouse — early-1800s circular coastal defence tower above the fishing harbour",
      "Hambantota Salt Pans & Coastline — striking coastal evaporation ponds and ocean viewpoints",
      "Free port pickup & drop-off plus breakfast and lunch included",
    ],
    mealsIncluded: [
      "Breakfast at a clean local restaurant",
      "Full lunch during the day",
      "Bottled drinking water",
    ],
    vehicleAndJeepTitle: "Private Air-Conditioned Fleet Options",
    vehicleAndJeepDetails:
      "Stay cool all day in a modern air-conditioned vehicle matched to your group size—sedans for couples, Honda Freed mini vans for small families, or spacious Toyota KDH vans for cruise groups travelling together. No bumpy off-road tracks required.",
    timeline: [
      {
        title: "Free Pickup at Hambantota Port Gate",
        detail:
          "Meet your English-speaking LKTaxi driver right outside the main cruise gate after taking the port shuttle.",
      },
      {
        title: "Breakfast Stop",
        detail:
          "Start the morning with breakfast before heading to your first local attractions nearby.",
      },
      {
        title: "Ridiyagama Safari Park & Mirijjawila Gardens",
        detail:
          "Experience Sri Lanka's drive-through wildlife enclosures and stroll through the shaded Mirijjawila Dry Zone Botanic Gardens.",
      },
      {
        title: "Lunch in Hambantota",
        detail:
          "Pause for a relaxed Sri Lankan or international-friendly lunch before your afternoon coastal sights.",
      },
      {
        title: "Hambantota Birds Park, Martello Tower & Salt Pans",
        detail:
          "Walk through vibrant bird aviaries, visit the historic Martello Tower overlooking the Indian Ocean, and photograph the coastal salt pans.",
      },
      {
        title: "Free Drop-Off at the Port Gate",
        detail:
          "Because every attraction is close to the port, you return smoothly with plenty of time before all-aboard.",
      },
    ],
    included: [
      "Free pickup & drop-off at Hambantota cruise port",
      "Private A/C car or van with English-speaking driver-guide",
      "Breakfast & lunch included",
      "Bottled drinking water",
    ],
    customizableNote:
      "Pick only the stops that interest you most! Want more time at the Birds Park, skip a stop, add local shopping, or return to the ship early? Customize every detail directly on WhatsApp.",
    knowBeforeBooking: [
      {
        title: "Free Port Gate Pickup",
        detail:
          "Take the complimentary port shuttle to the main exit gate where your driver meets you holding a name sign.",
      },
      {
        title: "Attraction Entry Tickets",
        detail:
          "Confirm on WhatsApp whether you would like entry tickets for Ridiyagama, Birds Park, or Mirijjawila included in your quote or paid directly at each entrance.",
      },
      {
        title: "Warm Coastal Weather",
        detail:
          "Hambantota has a sunny dry-zone climate. Bring a hat, sunglasses, sunscreen, and comfortable walking shoes.",
      },
      {
        title: "Temple Dress Code (If Adding Optional Temples)",
        detail:
          "If you ask to add a nearby Buddhist temple on WhatsApp, remember to cover shoulders and knees and wear slip-on shoes.",
      },
    ],
    faqs: [
      {
        q: "Is the Hambantota city tour suitable for seniors or young children?",
        a: "Yes. Drive times between stops are short (15–40 minutes), you travel in a private air-conditioned vehicle all day, and there are no bumpy off-road safari tracks.",
      },
      {
        q: "Are breakfast and lunch included in the Hambantota city tour?",
        a: "Yes. Both breakfast and lunch are included, and we can accommodate vegetarian, vegan, or allergy requests when you message us on WhatsApp.",
      },
      {
        q: "Can we customize which places we visit in Hambantota?",
        a: "Yes. You can choose any combination of Ridiyagama Safari Park, Mirijjawila Botanic Gardens, Hambantota Birds Park, Martello Tower, and the salt pans on WhatsApp.",
      },
      {
        q: "How early will we get back to the cruise ship?",
        a: "Because all sights are close to Hambantota Port, the tour runs around 6–7 hours and can easily be shortened or extended around your ship's all-aboard time.",
      },
    ],
    itineraryPlaces: [
      "Hambantota International Port",
      "Ridiyagama Safari Park",
      "Mirijjawila Dry Zone Botanic Gardens",
      "Hambantota Birds Park",
      "Martello Tower Hambantota",
    ],
    whatsappPrefill:
      "Hello LKTaxi, I would like details and pricing for the Hambantota City Tour from Hambantota Cruise Port.\n\nShip name:\nArrival date:\nDocking / All-aboard time:\nNumber of guests:\nPlaces we want to visit:",
  },
];

export function getCruisePackageBySlug(slug?: string): CruisePackage | undefined {
  return cruisePackages.find((pkg) => pkg.slug === slug);
}

