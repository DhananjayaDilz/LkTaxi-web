import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import SharedTaxiForm from "@/components/shared-taxi/SharedTaxiForm";
import {
  buildSharedTaxiMessage,
  changeSharedPickup,
  findSharedRoute,
  getSharedDestinations,
  sharedHubs,
  sharedRoutes,
  type SharedTrip,
} from "@/data/sharedTaxi";
import { getPageSEO, publicPaths } from "@/lib/page-seo";

describe("shared taxi routes", () => {
  it("lists each route once and shows every route under a hub", () => {
    const keys = sharedRoutes.map(({ from, to }) => [from, to].sort().join("|"));
    expect(new Set(keys).size).toBe(sharedRoutes.length);
    const hubs = sharedHubs.map((hub) => hub.place);
    expect(sharedRoutes.filter((route) => !hubs.includes(route.from))).toEqual([]);
  });

  it("works in both directions", () => {
    expect(findSharedRoute({ from: "kandy", to: "airport" })).toBe(
      findSharedRoute({ from: "airport", to: "kandy" }),
    );
    expect(getSharedDestinations("arugam-bay")).toEqual(["ella", "yala"]);
    expect(findSharedRoute({ from: "airport", to: "arugam-bay" })).toBeUndefined();
    expect(getSharedDestinations("")).toEqual([]);
  });

  it("keeps, clears or fills the destination when the pickup changes", () => {
    expect(changeSharedPickup({ from: "airport", to: "galle" }, "ella").to).toBe("galle");
    expect(changeSharedPickup({ from: "airport", to: "kandy" }, "yala").to).toBe("");
    expect(changeSharedPickup({ from: "airport", to: "kandy" }, "udawalawe").to).toBe("ella");
  });
});

describe("shared taxi WhatsApp message", () => {
  const booking = {
    from: "kandy" as const,
    to: "airport" as const,
    pricePerSeat: 20,
    date: "Sun, 20 December 2026",
    seats: 3,
  };

  it("never sends a sample price", () => {
    const message = buildSharedTaxiMessage(booking, false);
    expect(message).not.toContain("US$");
    expect(message).toContain("From: Kandy");
    expect(message).toContain("To: Colombo Airport (CMB)");
    expect(message).toContain("Passengers (seats): 3");
    expect(message).toContain("Preferred time:");
    expect(message).toContain("Luggage:");
  });

  it("sends the total once prices are confirmed", () => {
    expect(buildSharedTaxiMessage(booking, true)).toContain("US$ 20 x 3 seats = US$ 60");
  });
});

describe("SharedTaxiForm", () => {
  afterEach(() => vi.restoreAllMocks());

  const Harness = ({ initial }: { initial: SharedTrip }) => {
    const [trip, setTrip] = useState(initial);
    return <SharedTaxiForm trip={trip} onTripChange={setTrip} trackSource="test" />;
  };

  it("starts at two seats and cannot go lower", () => {
    render(<Harness initial={{ from: "airport", to: "kandy" }} />);
    const remove = screen.getByRole("button", { name: "Remove one seat" });
    expect(screen.getByText("2 seats")).toBeInTheDocument();
    expect(remove).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Add one seat" }));
    expect(screen.getByText("3 seats")).toBeInTheDocument();
    expect(remove).toBeEnabled();
  });

  it("keeps a route that is picked outside the form", () => {
    const Page = () => {
      const [trip, setTrip] = useState<SharedTrip>({ from: "airport", to: "" });
      return (
        <>
          <button onClick={() => setTrip({ from: "ella", to: "arugam-bay" })}>Pick route</button>
          <SharedTaxiForm trip={trip} onTripChange={setTrip} trackSource="test" />
        </>
      );
    };
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Pick route" }));
    expect(screen.getByLabelText("From")).toHaveTextContent("Ella");
    expect(screen.getByLabelText("To")).toHaveTextContent("Arugam Bay");
  });

  it("asks for missing details instead of opening WhatsApp", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Harness initial={{ from: "airport", to: "" }} />);
    fireEvent.click(screen.getByRole("button", { name: "Check availability on WhatsApp" }));
    expect(screen.getByText("Choose where you are going.")).toBeInTheDocument();
    expect(screen.getByText("Choose your travel date.")).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
  });
});

describe("shared taxi page SEO", () => {
  it("is indexable and has its own title", () => {
    expect(publicPaths).toContain("/shared-taxi-sri-lanka");
    const seo = getPageSEO("/shared-taxi-sri-lanka");
    expect(seo.noindex).toBe(false);
    expect(seo.title).toContain("Shared Taxi");
  });
});
