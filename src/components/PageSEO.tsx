import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.lktaxi.com";

/**
 * Keeps title, meta tags, canonical and JSON-LD in step with client-side navigation.
 *
 * The SEO and schema modules pull in every blog post, route and destination text,
 * so they are loaded on demand instead of sitting in the main bundle. On the first
 * render of a prerendered page the head is already correct and nothing is loaded.
 */
export default function PageSEO() {
  const { pathname } = useLocation();
  const firstRun = useRef(true);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const prerendered = document.querySelector('link[rel="canonical"]')?.getAttribute("href") === SITE_URL + path
      && document.querySelector("[data-page-schema]") !== null;
    if (firstRun.current && prerendered) {
      firstRun.current = false;
      return;
    }
    firstRun.current = false;

    let cancelled = false;
    Promise.all([import("@/lib/page-seo"), import("@/lib/schema")]).then(([{ getPageSEO }, { buildPageSchema, serializeSchema }]) => {
      if (cancelled) return;
      const seo = getPageSEO(pathname);
      document.title = seo.title;
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.canonical);

      const values = { description: seo.description, robots: seo.noindex ? "noindex, follow" : "index, follow", "og:title": seo.title, "og:description": seo.description, "og:url": seo.canonical, "og:image": seo.image, "og:type": seo.type, "twitter:title": seo.title, "twitter:description": seo.description, "twitter:image": seo.image };
      for (const [key, value] of Object.entries(values)) {
        const attr = key.startsWith("og:") ? "property" : "name";
        let element = document.querySelector(`meta[${attr}="${key}"]`);
        if (!element) { element = document.createElement("meta"); element.setAttribute(attr, key); document.head.appendChild(element); }
        element.setAttribute("content", value);
      }

      document.querySelectorAll("[data-page-schema]").forEach(el => el.remove());
      const schema = buildPageSchema(pathname);
      if (schema) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.pageSchema = "";
        script.textContent = serializeSchema(schema);
        document.head.appendChild(script);
      }
    });
    return () => { cancelled = true; };
  }, [pathname]);

  return null;
}
