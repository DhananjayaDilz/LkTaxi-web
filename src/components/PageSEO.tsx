import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSEO } from "@/lib/page-seo";

export default function PageSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getPageSEO(pathname);
    document.title = seo.title;

    // Update canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    canonical?.setAttribute("href", seo.canonical);

    // Update meta tags
    const values = { description: seo.description, robots: seo.noindex ? "noindex, follow" : "index, follow", "og:title": seo.title, "og:description": seo.description, "og:url": seo.canonical, "og:image": seo.image, "og:type": seo.type, "twitter:title": seo.title, "twitter:description": seo.description, "twitter:image": seo.image };
    for (const [key, value] of Object.entries(values)) {
      const attr = key.startsWith("og:") ? "property" : "name";
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) { element = document.createElement("meta"); element.setAttribute(attr, key); document.head.appendChild(element); }
      element.setAttribute("content", value);
    }

    // Clean up old page-specific structured data
    document.querySelectorAll('[data-page-schema]').forEach(el => el.remove());

    // Add BlogPosting and optional FAQPage schema for blog pages
    if (seo.blog) {
      const schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.dataset.pageSchema = "";
      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: seo.blog.title,
        description: seo.description,
        image: seo.image,
        datePublished: seo.blog.date,
        dateModified: seo.blog.dateModified,
        author: { "@type": "Organization", name: seo.blog.author },
        publisher: { "@id": "https://www.lktaxi.com/#organization" },
        about: { "@id": "https://www.lktaxi.com/#taxiservice" },
        mainEntityOfPage: seo.canonical,
      });
      document.head.appendChild(schema);

      if (seo.blog.faqs && seo.blog.faqs.length > 0) {
        const faqSchema = document.createElement("script");
        faqSchema.type = "application/ld+json";
        faqSchema.dataset.pageSchema = "";
        faqSchema.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.blog.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        });
        document.head.appendChild(faqSchema);
      }
    }

    // Add TouristTrip and FAQPage schema for Hambantota cruise shore-excursion pages
    if (seo.cruise) {
      const tripSchema = document.createElement("script");
      tripSchema.type = "application/ld+json";
      tripSchema.dataset.pageSchema = "";
      tripSchema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: seo.cruise.name,
        description: seo.description,
        touristType: "Cruise Ship Passenger",
        provider: { "@id": "https://www.lktaxi.com/#localbusiness" },
        itinerary: {
          "@type": "ItemList",
          itemListElement: seo.cruise.itineraryPlaces.map((place, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: { "@type": "Place", name: place },
          })),
        },
      });
      document.head.appendChild(tripSchema);

      if (seo.cruise.faqs.length > 0) {
        const faqSchema = document.createElement("script");
        faqSchema.type = "application/ld+json";
        faqSchema.dataset.pageSchema = "";
        faqSchema.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.cruise.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        });
        document.head.appendChild(faqSchema);
      }
    }

    // Add Service and FAQPage schema for the shared taxi page
    if (seo.sharedTaxi) {
      const schemas = [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: seo.sharedTaxi.name,
          serviceType: "Shared taxi",
          description: seo.description,
          provider: { "@id": "https://www.lktaxi.com/#localbusiness" },
          areaServed: { "@type": "Country", name: "Sri Lanka" },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.sharedTaxi.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
      ];
      for (const data of schemas) {
        const element = document.createElement("script");
        element.type = "application/ld+json";
        element.dataset.pageSchema = "";
        element.textContent = JSON.stringify(data);
        document.head.appendChild(element);
      }
    }

    // Add BreadcrumbList schema for non-homepage pages
    if (pathname !== "/") {
      const breadcrumbs: { name: string; url: string }[] = [{ name: "Home", url: "https://www.lktaxi.com/" }];
      if (pathname === "/routes") {
        breadcrumbs.push({ name: "Taxi Routes & Destinations", url: seo.canonical });
      } else if (pathname.startsWith("/taxi/")) {
        breadcrumbs.push({ name: "Taxi Routes", url: "https://www.lktaxi.com/routes" });
        breadcrumbs.push({ name: seo.title.replace(" | LKTaxi", ""), url: seo.canonical });
      } else if (pathname === "/blogs") {
        breadcrumbs.push({ name: "Travel Blog", url: seo.canonical });
      } else if (pathname.startsWith("/blogs/")) {
        breadcrumbs.push({ name: "Travel Blog", url: "https://www.lktaxi.com/blogs" });
        breadcrumbs.push({ name: seo.blog?.title || seo.title.replace(" | LKTaxi", ""), url: seo.canonical });
      } else if (pathname === "/hambantota-shore-excursions") {
        breadcrumbs.push({ name: "Hambantota Shore Excursions", url: seo.canonical });
      } else if (pathname.startsWith("/hambantota-shore-excursions/")) {
        breadcrumbs.push({ name: "Hambantota Shore Excursions", url: "https://www.lktaxi.com/hambantota-shore-excursions" });
        breadcrumbs.push({ name: seo.cruise?.shortName || seo.title.replace(" | LKTaxi", ""), url: seo.canonical });
      } else {
        breadcrumbs.push({ name: seo.title.replace(" | LKTaxi", ""), url: seo.canonical });
      }
      const schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.dataset.pageSchema = "";
      schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: b.url })) });
      document.head.appendChild(schema);
    }
  }, [pathname]);
  return null;
}
