// scripts/prerender-seo.mjs
// Post-build static HTML SEO prerenderer + sitemap/robots generator for Maja World Wide

import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SEO_CONFIG_ENTRY = path.join(ROOT_DIR, 'src', 'lib', 'seoConfig.ts');

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJson(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

async function loadSeoConfigModule() {
  const built = await esbuild.build({
    entryPoints: [SEO_CONFIG_ENTRY],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });

  const code = built.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

function stripExistingSeoTags(templateHtml) {
  return templateHtml
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\b(?=[^>]*\bname=["'](?:description|twitter:[^"']+)["'])[^>]*\/?>\s*/gi, '')
    .replace(/<meta\b(?=[^>]*\bproperty=["']og:[^"']+["'])[^>]*\/?>\s*/gi, '')
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\/?>\s*/gi, '')
    .replace(/<script\b(?=[^>]*\bid=["']maja-seo-jsonld["'])[^>]*>[\s\S]*?<\/script>\s*/gi, '');
}

function renderRouteHtml(cleanTemplate, entry, siteName) {
  const isHome = entry.routePath === '/';

  const headBlock = [
    `    <title>${escapeHtml(entry.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(entry.description)}" />`,
    `    <link rel="canonical" href="${escapeAttr(entry.canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeAttr(entry.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(entry.description)}" />`,
    `    <meta property="og:url" content="${escapeAttr(entry.canonicalUrl)}" />`,
    `    <meta property="og:type" content="${escapeAttr(entry.ogType)}" />`,
    `    <meta property="og:site_name" content="${escapeAttr(siteName)}" />`,
    `    <meta property="og:image" content="${escapeAttr(entry.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(entry.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(entry.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(entry.ogImage)}" />`,
    `    <script id="maja-seo-jsonld" type="application/ld+json">${safeJson(entry.jsonLd)}</script>`,
  ].join('\n');

  let html = cleanTemplate.replace('</head>', `${headBlock}\n  </head>`);

  if (!isHome && entry.h1) {
    const cleanParagraphs = (entry.paragraphs || []).filter(Boolean);
    const semanticBody = [
      '<main>',
      `<h1>${escapeHtml(entry.h1)}</h1>`,
      ...cleanParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`),
      '</main>',
    ].join('');
    html = html.replace('<div id="root"></div>', `<div id="root">${semanticBody}</div>`);
  }

  return html;
}

function writeHtmlForRoute(routePath, html) {
  const outFile =
    routePath === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, ...routePath.replace(/^\/+|\/+$/g, '').split('/'), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

function generateSitemapXml(routes) {
  const today = new Date().toISOString().split('T')[0];
  const canonicalEntries = routes.filter((r) => r.includeInSitemap);

  const urlsXml = canonicalEntries
    .map(
      (r) => `  <url>
    <loc>${escapeXml(r.canonicalUrl)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.sitemapChangefreq}</changefreq>
    <priority>${r.sitemapPriority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

async function main() {
  const distIndexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`dist/index.html not found at ${distIndexPath}. Run "vite build" first.`);
  }

  const { getAllPrerenderRoutes, MAJA_SITE_URL, MAJA_SITE_NAME } = await loadSeoConfigModule();
  const routes = getAllPrerenderRoutes('en');

  const rawTemplate = fs.readFileSync(distIndexPath, 'utf8');
  const cleanTemplate = stripExistingSeoTags(rawTemplate);

  for (const entry of routes) {
    const html = renderRouteHtml(cleanTemplate, entry, MAJA_SITE_NAME);
    writeHtmlForRoute(entry.routePath, html);
  }

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const sitemapXml = generateSitemapXml(routes);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const publicRobotsPath = path.join(PUBLIC_DIR, 'robots.txt');
  const distRobotsPath = path.join(DIST_DIR, 'robots.txt');
  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${MAJA_SITE_URL}/sitemap.xml
`;
  if (!fs.existsSync(publicRobotsPath)) {
    fs.writeFileSync(publicRobotsPath, robotsContent, 'utf8');
  }
  fs.copyFileSync(publicRobotsPath, distRobotsPath);

  const canonicalCount = routes.filter((r) => r.includeInSitemap).length;
  console.log(
    `[prerender-seo] Maja World Wide: generated ${routes.length} prerendered index.html routes + sitemap.xml (${canonicalCount} canonical URLs) + robots.txt.`
  );
}

main().catch((err) => {
  console.error('[prerender-seo] Fatal error:', err);
  process.exit(1);
});
