import { describe, expect, it } from "vitest";
import middleware, { config } from "../../middleware";

const run = (path: string) => middleware(new Request(`https://www.lktaxi.com${path}`));

describe("legacy search URL redirect", () => {
  it("only runs on the homepage", () => {
    expect(config.matcher).toBe("/");
  });

  it.each([
    ["/?q={search_term_string}", "/"],
    ["/?q=%7Bsearch_term_string%7D", "/"],
    ["/?q=", "/"],
    ["/?utm_source=google&q=test", "/?utm_source=google"],
  ])("permanently redirects %s to %s", (from, to) => {
    const response = run(from);
    expect(response?.status).toBe(301);
    const location = response!.headers.get("location")!;
    expect(location).toBe(`https://www.lktaxi.com${to}`);
    expect(middleware(new Request(location))).toBeUndefined(); // no loop
  });

  it.each(["/", "/?safariTab=half", "/?gclid=abc"])("leaves %s alone", (path) => {
    expect(run(path)).toBeUndefined();
  });
});
