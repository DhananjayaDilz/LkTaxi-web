import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { ChristmasSnowfall, ChristmasHeaderLights } from "@/components/ChristmasEffects";

describe("ChristmasEffects", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // jsdom does not implement 2d canvas context by default; mock minimal 2d API
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => ({
      createRadialGradient: () => ({ addColorStop: vi.fn() }),
      fillRect: vi.fn(),
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      fillStyle: "",
      globalAlpha: 1,
    }) as unknown as CanvasRenderingContext2D);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("defers snowfall canvas mount until after idle/delay and marks it pointer-events-none", () => {
    const { container } = render(<ChristmasSnowfall />);
    // Before idle timer runs, nothing is rendered so LCP/hydration are untouched
    expect(container.querySelector("canvas")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(800);
    });

    const canvas = container.querySelector("canvas");
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("pointer-events-none");
  });

  it("disables snowfall when prefers-reduced-motion: reduce is active", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as typeof window.matchMedia;

    const { container } = render(<ChristmasSnowfall />);
    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(container.querySelector("canvas")).toBeNull();
    window.matchMedia = originalMatchMedia;
  });

  it("disables snowfall when navigator.connection.saveData is enabled", () => {
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: { saveData: true },
    });

    const { container } = render(<ChristmasSnowfall />);
    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(container.querySelector("canvas")).toBeNull();
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: undefined,
    });
  });

  it("renders header fairy lights as non-interactive decorative markup", () => {
    const { container } = render(<ChristmasHeaderLights />);
    const root = container.firstElementChild;
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveClass("pointer-events-none");
  });
});
