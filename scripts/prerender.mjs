import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render, publicPaths, getPageSEO, buildPageSchema, serializeSchema } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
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
  html = html.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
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
await writeFile('public/sitemap.xml', sitemap);
console.log(`Prerendered ${publicPaths.length} public pages, updated public/sitemap.xml and dist/sitemap.xml, and emitted a 404 page.`);
