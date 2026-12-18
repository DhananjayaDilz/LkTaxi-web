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
if (container.hasChildNodes()) {
  preloadPage(window.location.pathname)
    .catch(() => undefined)
    .then(() => hydrateRoot(container, <App />));
} else {
  createRoot(container).render(<App />);
}
