import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { preloadPage } from "./pages/lazy-pages";
import "./index.css";

const container = document.getElementById("root")!;

// Pages are prerendered to static HTML at build time (scripts/prerender.mjs).
// Hydrate that existing HTML instead of wiping it and re-rendering from scratch —
// re-rendering repaints the hero <h1> (the LCP element) only after the JS bundle
// has downloaded and executed, which was pushing LCP to 10s+ on mobile.
//
// Each page is a separate chunk. Fetch this page's chunk first so hydration
// renders it immediately and matches the static HTML.
//
// Hydration also waits until the browser has painted a frame. Otherwise, when the JS is already
// cached/preloaded, the browser runs the scripts + hydration (a long task) *before* its first paint,
// so the prerendered page only appears once all the JS has executed — exactly what FCP/LCP measure.
// The page is fully visible and its links work before hydration.
// (Background tabs never get animation frames, so don't wait there.)
const afterNextPaint = () =>
  new Promise<void>((resolve) => {
    if (document.visibilityState === "hidden") return resolve();
    requestAnimationFrame(() => setTimeout(resolve, 0));
  });

if (container.hasChildNodes()) {
  Promise.all([preloadPage(window.location.pathname).catch(() => undefined), afterNextPaint()])
    .then(() => hydrateRoot(container, <App />));
} else {
  createRoot(container).render(<App />);
}
