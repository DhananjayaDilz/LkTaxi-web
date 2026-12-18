import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { publicPaths, getPageSEO } from "@/lib/page-seo";
import { buildPageSchema } from "@/lib/schema";
import { locations } from "@/data/locations";
import { destinationClusters } from "@/data/regions";
import { blogBookingLinks } from "@/data/blog-links";
import { tourPricing } from "@/data/pricing";
import { getRouteFareRange } from "@/lib/route-fares";
import { airportFares } from "@/data/airport-transfer";

// Google treats Vehicle and its subtypes as Products, and rejects any Product
// without offers, review or aggregateRating.
const PRODUCT_TYPES = new Set([
  "Product", "ProductGroup", "ProductModel", "IndividualProduct", "SomeProducts",
  "Vehicle", "Car", "BusOrCoach", "Motorcycle", "MotorizedBicycle",
]);

type Node = Record<string, unknown>;

const walk = (node: unknown, visit: (n: Node) => void) => {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, visit));
  if (!node || typeof node !== "object") return;
  visit(node as Node);
  Object.values(node as Node).forEach((v) => walk(v, visit));
};
const types = (n: Node) => [n["@type"]].flat() as string[];

describe("page structured data", () => {
  it("index.html ships no site-wide JSON-LD (each page builds its own)", () => {
    expect(readFileSync("index.html", "utf8")).not.toContain("application/ld+json");
  });

  for (const path of publicPaths) {
    it(`${path} describes itself`, () => {
      const schema = buildPageSchema(path)!;
      const graph = schema["@graph"] as Node[];
      const { canonical } = getPageSEO(path);

      const pages = graph.filter((n) => types(n).some((t) => t === "WebPage" || t === "CollectionPage"));
      expect(pages).toHaveLength(1);
      expect(pages[0].url).toBe(canonical);

      const crumbs = graph.filter((n) => types(n).includes("BreadcrumbList"));
      if (path === "/") {
        expect(crumbs).toHaveLength(0);
      } else {
        expect(crumbs).toHaveLength(1);
        const items = crumbs[0].itemListElement as Node[];
        expect(items[items.length - 1].item).toBe(canonical);
      }

      const ids = graph.map((n) => n["@id"]).filter(Boolean);
      expect(new Set(ids).size).toBe(ids.length);

      const problems: string[] = [];
      walk(schema, (n) => {
        if ("aggregateRating" in n || "review" in n) problems.push(`rating/review without verified data: ${n.name}`);
        if (types(n).some((t) => PRODUCT_TYPES.has(t)) && !(n.offers || n.review || n.aggregateRating)) problems.push(`invalid product: ${n.name}`);
      });
      expect(problems).toEqual([]);

      if (/^\/taxi\/[a-z-]+-to-[a-z-]+$/.test(path)) {
        const service = graph.find((n) => types(n).includes("TaxiService"))!;
        expect(service.provider).toEqual({ "@id": "https://www.lktaxi.com/#localbusiness" });
        expect((service.areaServed as Node[]).length).toBe(2);
      }
    });
  }

  it("the 404 page carries no structured data", () => {
    expect(buildPageSchema("/missing-page")).toBeNull();
  });
});

describe("page metadata", () => {
  it("descriptions fit in Google's snippet", () => {
    const tooLong = publicPaths.map((p) => [p, getPageSEO(p).description.length] as const).filter(([, n]) => n > 160);
    expect(tooLong).toEqual([]);
  });

  it("route prices in titles and descriptions keep their currency", () => {
    const seo = getPageSEO("/taxi/airport-to-kandy");
    expect(seo.title).toMatch(/^Colombo Airport to Kandy Taxi – From US\$\d+ \| LKTaxi$/);
    expect(seo.description).toMatch(/LKR [\d,]+ \(about US\$\d+\)/);
    const shortHop = getPageSEO("/taxi/mirissa-to-weligama");
    expect(shortHop.title).not.toContain("US$");
  });

  it("private driver page prices come from the owner's day rates", () => {
    const seo = getPageSEO("/private-driver-sri-lanka");
    expect(seo.title).toMatch(/From US\$\d+\/Day/);
    expect(seo.description).toContain("LKR 20,000");
    const graph = buildPageSchema("/private-driver-sri-lanka")!["@graph"] as Node[];
    const service = graph.find((n) => n["@id"] === `${seo.canonical}#service`)!;
    const prices = (service.offers as Node[]).map((o) => (o.priceSpecification as Node).price);
    expect(prices).toEqual(Object.values(tourPricing));
  });

  it("llms-full.txt airport prices match the fare calculator", () => {
    const text = readFileSync("public/llms-full.txt", "utf8");
    for (const slug of ["airport-to-colombo", "airport-to-kandy"]) {
      const { low, high } = getRouteFareRange(slug);
      expect(text).toContain(`~LKR ${low.toLocaleString("en-US")} - ${high.toLocaleString("en-US")}`);
    }
  });

  it("airport page lists every airport route at calculator prices", () => {
    const airportRoutes = publicPaths.filter((p) => p.startsWith("/taxi/airport-to-")).map((p) => p.slice("/taxi/".length));
    expect(airportFares.map((f) => f.slug).sort()).toEqual(airportRoutes.sort());
    for (const f of airportFares.filter((x) => !x.minimumFare)) expect(f.car).toBe(getRouteFareRange(f.slug).low);
    expect(getPageSEO("/airport-transfer").title).toMatch(/From US\$\d+ \| LKTaxi$/);
  });

  it("route and destination titles stay short enough to show in full", () => {
    const tooLong = publicPaths
      .filter((p) => p.startsWith("/taxi/"))
      .map((p) => [p, getPageSEO(p).title] as const)
      .filter(([, t]) => t.length > 65);
    expect(tooLong).toEqual([]);
  });
});

describe("internal links", () => {
  it("every destination belongs to exactly one region", () => {
    const listed = destinationClusters.flatMap((c) => c.items.map((i) => i.slug));
    expect([...listed].sort()).toEqual([...locations].sort());
  });

  it("blog booking links point at published pages", () => {
    const targets = Object.values(blogBookingLinks).flat().map((l) => l.to);
    expect(targets.filter((t) => !publicPaths.includes(t))).toEqual([]);
    const blogs = publicPaths.filter((p) => p.startsWith("/blogs/")).map((p) => p.slice("/blogs/".length));
    expect(Object.keys(blogBookingLinks).filter((slug) => !blogs.includes(slug))).toEqual([]);
  });
});
