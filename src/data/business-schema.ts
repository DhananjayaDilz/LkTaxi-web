/**
 * Business facts for structured data. Moved out of index.html so every page can
 * reference the business without also shipping homepage-only nodes.
 *
 * TODO(owner): the airport and safari price ranges in hasOfferCatalog match the
 * homepage FAQ but not the per-km fare tables on route pages. Confirm which is right.
 */
export const BUSINESS_ID = "https://www.lktaxi.com/#localbusiness";

export const businessNode = {
  "@type": "LocalBusiness",
  "@id": "https://www.lktaxi.com/#localbusiness",
  "name": "LKTaxi",
  "alternateName": "LK Taxi Sri Lanka",
  "url": "https://www.lktaxi.com",
  "logo": {
    "@type": "ImageObject",
    "@id": "https://www.lktaxi.com/#logo",
    "url": "https://www.lktaxi.com/lktaxi-sri-lanka-taxi-booking-logo.webp",
    "contentUrl": "https://www.lktaxi.com/lktaxi-sri-lanka-taxi-booking-logo.webp",
    "caption": "LKTaxi - Sri Lanka Taxi Booking Logo",
    "inLanguage": "en"
  },
  "image": [
    {
      "@type": "ImageObject",
      "url": "https://www.lktaxi.com/sri-lanka-private-taxi-and-tours-hero.webp",
      "width": 1200,
      "height": 630,
      "caption": "LKTaxi private taxi and tours in Sri Lanka"
    },
    {
      "@type": "ImageObject",
      "url": "https://www.lktaxi.com/lktaxi-reliable-airport-transfer-sri-lanka.webp",
      "caption": "Reliable airport transfer service in Sri Lanka"
    },
    {
      "@type": "ImageObject",
      "url": "https://www.lktaxi.com/lktaxi-comfortable-taxi-service-sri-lanka.webp",
      "caption": "Comfortable taxi service across Sri Lanka"
    },
    {
      "@type": "ImageObject",
      "url": "https://www.lktaxi.com/lktaxi-sri-lanka-private-driver-tour-guide.webp",
      "caption": "English-speaking private driver and tour guide"
    }
  ],
  "description": "Sri Lanka's trusted private taxi and safari booking service for foreign tourists. 24/7 airport transfers from Bandaranaike International Airport (CMB), private tours, Yala National Park safari jeep bookings, and island-wide chauffeur-driven travel with English-speaking drivers.",
  "telephone": "+94784207818",
  "email": "info@lktaxi.com",
  "foundingDate": "2024",
  "priceRange": "$$",
  "currenciesAccepted": "LKR, USD",
  "paymentAccepted": "Cash, Bank Transfer",
  "address": {
    "@type": "PostalAddress",
    "@id": "https://www.lktaxi.com/#address",
    "streetAddress": "379 Jayasirimawatha",
    "addressLocality": "Tissamaharama",
    "addressRegion": "Southern Province",
    "postalCode": "82600",
    "addressCountry": {
      "@type": "Country",
      "name": "Sri Lanka",
      "sameAs": "https://en.wikipedia.org/wiki/Sri_Lanka"
    }
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 6.277566,
    "longitude": 81.286032
  },
  "hasMap": "https://www.google.com/maps?cid=14061754606776102827",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+94784207818",
      "contactType": "reservations",
      "areaServed": {
        "@type": "Country",
        "name": "Sri Lanka"
      },
      "availableLanguage": [
        "English",
        "Sinhala"
      ],
      "hoursAvailable": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    },
    {
      "@type": "ContactPoint",
      "telephone": "+94784207818",
      "contactType": "customer service",
      "availableLanguage": [
        "English",
        "Sinhala"
      ]
    }
  ],
  "areaServed": [
    {
      "@type": "Country",
      "name": "Sri Lanka",
      "sameAs": "https://en.wikipedia.org/wiki/Sri_Lanka"
    },
    {
      "@type": "City",
      "name": "Colombo",
      "sameAs": "https://en.wikipedia.org/wiki/Colombo"
    },
    {
      "@type": "City",
      "name": "Kandy",
      "sameAs": "https://en.wikipedia.org/wiki/Kandy"
    },
    {
      "@type": "City",
      "name": "Galle",
      "sameAs": "https://en.wikipedia.org/wiki/Galle"
    },
    {
      "@type": "Place",
      "name": "Bandaranaike International Airport",
      "sameAs": "https://en.wikipedia.org/wiki/Bandaranaike_International_Airport"
    },
    {
      "@type": "Place",
      "name": "Yala National Park",
      "sameAs": "https://en.wikipedia.org/wiki/Yala_National_Park"
    }
  ],
  "knowsLanguage": [
    "en",
    "si"
  ],
  "knowsAbout": [
    "Sri Lanka taxi services",
    "Airport transfers in Sri Lanka",
    "Yala National Park safari",
    "Sri Lanka tourism",
    "Private driver hire Sri Lanka"
  ],
  "slogan": "Safe, Affordable Taxis & Yala Safari Jeeps in Sri Lanka",
  "founder": [
    {
      "@type": "Person",
      "@id": "https://www.lktaxi.com/#founder",
      "name": "T.A Uddeepana",
      "jobTitle": "Founder & Managing Director",
      "image": "https://www.lktaxi.com/lktaxi-founder-sri-lanka-tour-expert.webp",
      "description": "Founder of LKTaxi, leading the company with a strong vision of providing reliable and professional taxi services across Sri Lanka.",
      "worksFor": {
        "@id": "https://www.lktaxi.com/#localbusiness"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.lktaxi.com/#cofounder",
      "name": "Dhanajaya Wijerathna",
      "jobTitle": "Co-Founder & Operations Manager",
      "image": "https://www.lktaxi.com/lktaxi-manager-sri-lanka-taxi-operations.webp",
      "description": "Manages daily operations at LKTaxi, ensuring every ride is organized smoothly and efficiently.",
      "worksFor": {
        "@id": "https://www.lktaxi.com/#localbusiness"
      }
    }
  ],
  "sameAs": [
    "https://maps.app.goo.gl/KE7DeDT9PN9muG446",
    "https://www.google.com/maps?cid=14061754606776102827",
    "https://www.tripadvisor.com/UserReviewEdit-g1102395-d34281680-Lktaxi-Tissamaharama_Southern_Province.html",
    "https://www.facebook.com/profile.php?id=61584388631334",
    "https://www.instagram.com/lktaxi_/",
    "https://www.youtube.com/@Lktaxi-com"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "@id": "https://www.lktaxi.com/#services",
    "name": "LKTaxi Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Airport Transfer Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TaxiService",
              "name": "Colombo Airport to Negombo Taxi",
              "description": "Private taxi transfer from Bandaranaike International Airport (CMB) to Negombo. 15-20 minutes drive with meet-and-greet at arrivals hall.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "areaServed": {
                "@type": "City",
                "name": "Negombo"
              },
              "serviceType": "Airport Transfer"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 3500,
              "maxPrice": 5000
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TaxiService",
              "name": "Colombo Airport to Colombo City Taxi",
              "description": "Private airport taxi from CMB Airport to Colombo city center via E03 Katunayake Expressway. 45-60 minutes drive.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "areaServed": {
                "@type": "City",
                "name": "Colombo"
              },
              "serviceType": "Airport Transfer"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 8000,
              "maxPrice": 12000
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TaxiService",
              "name": "Colombo Airport to Kandy Taxi",
              "description": "Private taxi transfer from Bandaranaike International Airport to Kandy, the hill capital. 3.5-4 hours scenic drive.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "areaServed": {
                "@type": "City",
                "name": "Kandy"
              },
              "serviceType": "Airport Transfer"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 25000,
              "maxPrice": 35000
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TaxiService",
              "name": "Colombo Airport to Galle Taxi",
              "description": "Private taxi from CMB Airport to historic Galle Fort via Southern Expressway. 2.5 hours drive.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "areaServed": {
                "@type": "City",
                "name": "Galle"
              },
              "serviceType": "Airport Transfer"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 22000,
              "maxPrice": 28000
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TaxiService",
              "name": "Colombo Airport to Ella Taxi",
              "description": "Private taxi from Bandaranaike Airport to Ella hill country. 5-6 hours scenic drive through tea plantations.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "areaServed": {
                "@type": "City",
                "name": "Ella"
              },
              "serviceType": "Airport Transfer"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 38000,
              "maxPrice": 48000
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Safari & Tour Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TouristTrip",
              "name": "Yala National Park Half-Day Safari",
              "description": "Private 4x4 jeep safari in Yala National Park with expert local trackers. Morning or afternoon departures from Tissamaharama.",
              "touristType": "Wildlife enthusiast",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "itinerary": {
                "@type": "Place",
                "name": "Yala National Park",
                "sameAs": "https://en.wikipedia.org/wiki/Yala_National_Park"
              }
            },
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 15000,
              "maxPrice": 16000,
              "unitText": "per jeep"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "TouristTrip",
              "name": "Yala National Park Full-Day Safari",
              "description": "Full-day private 4x4 jeep safari in Yala National Park. Complete wildlife experience with extended game drives and leopard tracking.",
              "touristType": "Wildlife enthusiast",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              }
            },
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "priceCurrency": "LKR",
              "minPrice": 30000,
              "maxPrice": 32000,
              "unitText": "per jeep"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sri Lanka Private Day Tours",
              "description": "Customizable private day tours across Sri Lanka with experienced English-speaking driver-guides. Visit Sigiriya, Kandy, Galle, Ella, and more.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Tour"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hire a Private Driver in Sri Lanka",
              "description": "Rent a car with an experienced English-speaking chauffeur for flexible day-by-day travel across Sri Lanka. Sedans and vans available.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Driver"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sri Lanka Multi-Day Tour Packages",
              "description": "Customizable 3-14 day tour itineraries covering Sri Lanka's Cultural Triangle, Hill Country, and Southern Coast with comfortable vehicles.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Multi-Day Tour"
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Vehicle Options",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mini Car Taxi Hire - Suzuki Wagon R (up to 3 passengers)",
              "description": "Compact and economical air-conditioned car for short city rides and airport transfers for solo travelers or couples.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Taxi"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sedan Taxi Hire - Toyota Prius (up to 4 passengers)",
              "description": "Comfortable hybrid sedan ideal for couples and business travellers with spacious trunk for luggage.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Taxi"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mini Van Taxi Hire - Honda Freed (up to 6 passengers)",
              "description": "Spacious air-conditioned mini van for small families and group travel with sliding doors and flexible luggage space.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Taxi"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Flat Roof Van Hire - Toyota KDH (up to 9 passengers)",
              "description": "Air-conditioned van with dual-zone cooling, reclining seats, and deep cargo space for family luggage or surfboards.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Van Hire"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "High Roof Van Hire - Toyota KDH (up to 12 passengers)",
              "description": "Extra spacious high-roof van for larger groups, extended families, and multi-week island tours.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Private Van Hire"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Yala 4x4 Safari Jeep Hire - Mahindra Bolero & Toyota Hilux (up to 6 passengers)",
              "description": "Private 4x4 safari jeeps with elevated seating suited for Yala National Park wildlife tours.",
              "provider": {
                "@id": "https://www.lktaxi.com/#localbusiness"
              },
              "serviceType": "Safari Jeep Hire"
            }
          }
        ]
      }
    ]
  },
  "potentialAction": [
    {
      "@type": "ReserveAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.lktaxi.com/#booking-form",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ],
        "inLanguage": "en"
      },
      "result": {
        "@type": "Reservation",
        "name": "Taxi Booking"
      }
    },
    {
      "@type": "CommunicateAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://wa.me/94784207818",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      },
      "name": "WhatsApp Booking"
    }
  ]
} as const;

export const taxiServiceNode = {
  "@type": "TaxiService",
  "@id": "https://www.lktaxi.com/#taxiservice",
  "name": "LKTaxi - Sri Lanka Private Taxi Service",
  "alternateName": "LK Taxi",
  "provider": {
    "@id": "https://www.lktaxi.com/#localbusiness"
  },
  "url": "https://www.lktaxi.com",
  "telephone": "+94784207818",
  "description": "24/7 private taxi service in Sri Lanka. Airport transfers from Bandaranaike International Airport (CMB), island-wide transfers with English-speaking drivers, Yala safari jeep bookings, and multi-day tour packages for foreign tourists.",
  "serviceType": [
    "Airport Transfer",
    "Yala Safari Booking",
    "Private Tours",
    "Hotel Transfers",
    "Day Tours",
    "Multi-Day Tours",
    "Private Driver Hire",
    "Wildlife Safari"
  ],
  "areaServed": {
    "@type": "Country",
    "name": "Sri Lanka"
  },
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceUrl": "https://www.lktaxi.com",
    "servicePhone": "+94784207818",
    "availableLanguage": [
      "English",
      "Sinhala"
    ]
  }
} as const;

export const airportServiceNode = {
  "@type": "Service",
  "@id": "https://www.lktaxi.com/#colombo-airport-pickup-service",
  "name": "Colombo Airport Pickup & Sri Lanka Private Tours",
  "serviceType": "Private airport transfer and taxi service",
  "description": "Private Colombo Airport pickup from Bandaranaike International Airport with air-conditioned vehicles, English-speaking drivers, flight arrival monitoring, meet-and-greet service, and islandwide private tours across Sri Lanka.",
  "url": "https://www.lktaxi.com/airport-transfer",
  "provider": {
    "@id": "https://www.lktaxi.com/#localbusiness"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Sri Lanka"
  },
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceUrl": "https://www.lktaxi.com/airport-transfer",
    "servicePhone": "+94784207818",
    "availableLanguage": [
      "English",
      "Sinhala"
    ]
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Colombo Airport Pickup and Private Tours",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Colombo Airport Pickup at Bandaranaike International Airport"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Sri Lanka Private Tours with English-Speaking Driver"
        }
      }
    ]
  }
} as const;
