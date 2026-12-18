import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";
import { eagerPages } from "./pages/eager-pages";
export { getPageSEO, publicPaths } from "./lib/page-seo";
export { buildPageSchema, serializeSchema } from "./lib/schema";
export { pageNameFor } from "./pages/page-components";
export function render(path: string) {
  return renderToString(<StaticRouter location={path}><AppContent pages={eagerPages} /></StaticRouter>);
}
