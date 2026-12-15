// Vercel Routing Middleware.
//
// Retired SearchAction markup advertised `/?q={search_term_string}`, which Google
// still recrawls as a duplicate homepage. The site has no search, so send any
// `/?q=` URL permanently to its clean equivalent.
//
// This can't be a vercel.json redirect: those forward the original query string,
// so `/?q=x` -> `/` would loop.
export const config = { matcher: "/" };

export default function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);
  if (!url.searchParams.has("q")) return undefined; // serve the page as normal

  url.searchParams.delete("q");
  return Response.redirect(url, 301);
}
