import { format } from "date-fns";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ClientDate } from "@/components/ClientDate";
import { formatLongDate } from "@/lib/date-format";

describe("formatLongDate", () => {
  it('matches date-fns format(date, "PPP") for every day across several years', () => {
    for (let t = new Date(2024, 0, 1).getTime(); t < new Date(2028, 0, 1).getTime(); t += 864e5) {
      const date = new Date(t);
      expect(formatLongDate(date)).toBe(format(date, "PPP"));
    }
  });

  it("uses the right ordinal suffixes, including the 11th–13th exceptions", () => {
    expect(formatLongDate(new Date(2026, 11, 1))).toBe("December 1st, 2026");
    expect(formatLongDate(new Date(2026, 11, 2))).toBe("December 2nd, 2026");
    expect(formatLongDate(new Date(2026, 11, 3))).toBe("December 3rd, 2026");
    expect(formatLongDate(new Date(2026, 11, 11))).toBe("December 11th, 2026");
    expect(formatLongDate(new Date(2026, 11, 12))).toBe("December 12th, 2026");
    expect(formatLongDate(new Date(2026, 11, 13))).toBe("December 13th, 2026");
    expect(formatLongDate(new Date(2026, 11, 22))).toBe("December 22nd, 2026");
    expect(formatLongDate(new Date(2026, 11, 31))).toBe("December 31st, 2026");
  });
});

describe("ClientDate", () => {
  it("renders the placeholder (not the build-time date) when prerendered, so hydration can't mismatch", () => {
    const html = renderToString(<ClientDate date={new Date(2026, 11, 18)} placeholder="Select date" />);
    expect(html).toBe("Select date");
  });
});
