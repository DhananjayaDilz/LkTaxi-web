import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render, publicPaths, getPageSEO, buildPageSchema, serializeSchema, pageNameFor } from '../dist-ssr/entry-server.js';

// --- Start the app only after the first paint -------------------------------------------------
// A <script type="module"> in the page runs before DOMContentLoaded, and Chrome generally
// doesn't paint the (fully prerendered) page until it has run, so first paint waited for the
// whole entry bundle to download + execute. Instead: modulepreload it (download starts at
// once, same priority) and execute it from a tiny inline loader after the first frame.
const rawTemplate = await readFile('dist/index.html', 'utf8');
const entryScript = rawTemplate.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
if (!entryScript) throw new Error('prerender: Vite entry <script type="module"> not found in dist/index.html');
const entryLoader =
  `<link rel="modulepreload" crossorigin href="${entryScript[1]}">` +
  `<script>(function(){function go(){var s=document.createElement('script');s.type='module';s.crossOrigin='';` +
  `s.src='${entryScript[1]}';document.head.appendChild(s)}` +
  // Background tabs get no animation frames: start immediately there.
  `if(document.visibilityState==='hidden'){go()}else{requestAnimationFrame(function(){setTimeout(go,0)})}})()</script>`;
const template = rawTemplate.replace(entryScript[0], () => entryLoader);

// --- Per-page <link rel="modulepreload"> -------------------------------------------------
// Without these the browser only discovers a page's chunk after the entry chunk has
// downloaded and executed (a request waterfall that delays hydration).
const manifestPath = 'dist/.vite/manifest.json';
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const entryKey = Object.keys(manifest).find(key => manifest[key].isEntry);
const alreadyInTemplate = new Set([entryKey, ...(manifest[entryKey].imports ?? [])]);

function collectChunks(key, found = new Set()) {
  if (found.has(key) || alreadyInTemplate.has(key) || !manifest[key]) return found;
  found.add(key);
  for (const dep of manifest[key].imports ?? []) collectChunks(dep, found);
  return found;
}

// A page's chunk is keyed by its source path, unless Rollup merged shared modules into it,
// in which case the key is "_<Name>-<hash>.js" and only the chunk name identifies it.
function pageChunkKey(name) {
  const bySource = `src/pages/${name}.tsx`;
  if (manifest[bySource]) return bySource;
  const byName = Object.keys(manifest).filter(key => manifest[key].isDynamicEntry && manifest[key].name === name);
  if (byName.length !== 1) throw new Error(`prerender: can't find the chunk for page "${name}" in the Vite manifest`);
  return byName[0];
}

function pagePreloadTags(path) {
  const tags = [];
  for (const key of collectChunks(pageChunkKey(pageNameFor(path)))) {
    tags.push(`<link rel="modulepreload" crossorigin href="/${manifest[key].file}">`);
    for (const css of manifest[key].css ?? []) tags.push(`<link rel="stylesheet" crossorigin href="/${css}">`);
  }
  return tags.join('');
}

// --- LCP hero image preload -----------------------------------------------------------------
// A <picture data-lcp-preload> in the rendered page becomes <link rel="preload" as="image">
// in <head> (first <source> per media query only, so a browser never fetches two formats).
function lcpPreloadTags(appHtml) {
  const picture = appHtml.match(/<picture[^>]*data-lcp-preload[^>]*>([\s\S]*?)<\/picture>/);
  if (!picture) return '';
  const seenMedia = new Set();
  const tags = [];
  for (const [source] of picture[1].matchAll(/<source[^>]*>/g)) {
    const attr = name => source.match(new RegExp(`${name}="([^"]*)"`))?.[1];
    const media = attr('media') ?? '';
    const href = attr('srcSet') ?? attr('srcset');
    if (!href || seenMedia.has(media)) continue;
    seenMedia.add(media);
    const type = attr('type');
    tags.push(`<link rel="preload" as="image" href="${href}"${type ? ` type="${type}"` : ''}${media ? ` media="${media}"` : ''} fetchpriority="high">`);
  }
  return tags.join('');
}
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const today = new Date().toISOString().split('T')[0];

for (const path of [...publicPaths, '/404']) {
  const seo = getPageSEO(path);
  let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(seo.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${seo.canonical}" />`);

  const values = { description: seo.description, robots: seo.noindex ? 'noindex, follow' : 'index, follow', 'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.canonical, 'og:image': seo.image, 'og:type': seo.type, 'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': seo.image };
  for (const [key, value] of Object.entries(values)) {
    html = html.replace(new RegExp(`<meta (?:name|property)="${key}"[^>]*>`), `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`);
  }

  const schema = buildPageSchema(path);
  if (schema) html = html.replace('</head>', () => `<script type="application/ld+json" data-page-schema>${serializeSchema(schema)}</script></head>`);
  const appHtml = render(path);
  html = html.replace('</title>', () => `</title>${lcpPreloadTags(appHtml)}`);
  html = html.replace('</head>', () => `${pagePreloadTags(path)}</head>`);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Preserve historical lastmod dates from existing sitemap if available
const existingLastmods = new Map();
try {
  const existingXml = await readFile('public/sitemap.xml', 'utf8');
  const locRegex = /<url>[\s\S]*?<loc>(.*?)<\/loc>[\s\S]*?<lastmod>(.*?)<\/lastmod>[\s\S]*?<\/url>/g;
  let match;
  while ((match = locRegex.exec(existingXml)) !== null) {
    existingLastmods.set(match[1].trim(), match[2].trim());
  }
} catch {
  // If reading fails, fallback to today
}

// Generate sitemap with lastmod and priority
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths.map(path => {
  const seo = getPageSEO(path);
  const lastmod = seo.blog?.date || existingLastmods.get(seo.canonical) || today;
  const priority = path === '/' ? '1.0' : path.startsWith('/blogs/') ? '0.7' : '0.8';
  const changefreq = path === '/' ? 'weekly' : 'monthly';
  return `  <url>
    <loc>${seo.canonical}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('\n')}
</urlset>
`;
await writeFile('dist/sitemap.xml', sitemap);
// The Vite manifest was only needed for the modulepreload tags above; don't deploy it.
await rm('dist/.vite', { recursive: true, force: true });
await writeFile('public/sitemap.xml', sitemap);
console.log(`Prerendered ${publicPaths.length} public pages, updated public/sitemap.xml and dist/sitemap.xml, and emitted a 404 page.`);
