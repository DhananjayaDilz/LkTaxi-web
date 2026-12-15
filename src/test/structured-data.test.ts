import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// index.html is the template for every prerendered page, so a bad item here is
// repeated site-wide. Google treats Vehicle and its subtypes as Products, and
// rejects any Product without offers, review or aggregateRating.
const PRODUCT_TYPES = new Set([
  "Product", "ProductGroup", "ProductModel", "IndividualProduct", "SomeProducts",
  "Vehicle", "Car", "BusOrCoach", "Motorcycle", "MotorizedBicycle",
]);

const findInvalidProducts = (node: unknown): string[] => {
  if (Array.isArray(node)) return node.flatMap(findInvalidProducts);
  if (!node || typeof node !== "object") return [];

  const item = node as Record<string, unknown>;
  const isProduct = [item["@type"]].flat().some((type) => PRODUCT_TYPES.has(type as string));
  const isValid = item.offers || item.review || item.aggregateRating;
  return [
    ...(isProduct && !isValid ? [String(item.name)] : []),
    ...Object.values(item).flatMap(findInvalidProducts),
  ];
};

describe("index.html structured data", () => {
  it("has no Product or Vehicle that Google would reject", () => {
    const html = new DOMParser().parseFromString(readFileSync("index.html", "utf8"), "text/html");
    const schemas = [...html.querySelectorAll('script[type="application/ld+json"]')];

    expect(schemas.length).toBeGreaterThan(0);
    expect(schemas.flatMap((s) => findInvalidProducts(JSON.parse(s.textContent!)))).toEqual([]);
  });
});
