/* eslint-disable no-console */
/**
 * Build step (runs after `react-scripts build`): renders every public route in
 * src/seo/pages.js to static HTML so search engines and AI crawlers can read the
 * site without JavaScript. The browser then hydrates that markup (src/index.js).
 *
 * Writes into build/:
 *   index.html, <route>.html  each page with its title, description, canonical,
 *                             Open Graph tags, JSON-LD and critical CSS
 *   404.html                  served by Netlify with a real 404 status
 *   sitemap.xml               every public route
 *   _redirects                clean URLs -> .html files; no catch-all SPA fallback
 */
const fs = require('fs');
const path = require('path');

// Load the React source with CRA's own Babel preset in its "test" mode (CommonJS for
// Node). That mode emits React's development JSX runtime, so React runs in "test" too.
// This only affects this build script; the browser bundle is untouched.
process.env.BABEL_ENV = 'test';
process.env.NODE_ENV = 'test';
require('@babel/register')({
  presets: [[require.resolve('babel-preset-react-app'), { runtime: 'automatic' }]],
  extensions: ['.js', '.jsx'],
  ignore: [/node_modules/],
  cache: false,
});

const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom');
const createCache = require('@emotion/cache').default;
const { CacheProvider } = require('@emotion/react');
const createEmotionServer = require('@emotion/server/create-instance').default;

const ROOT = path.resolve(__dirname, '..');
const BUILD = path.join(ROOT, 'build');
const App = require(path.join(ROOT, 'src/App.js')).default;
const { PAGES, NOT_FOUND, jsonLdFor, canonicalUrl } = require(path.join(ROOT, 'src/seo/pages.js'));
const { SITE_URL } = require(path.join(ROOT, 'src/data/business.js'));

const template = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON inside <script> must not be able to close the tag
const safeJson = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

function renderRoute(url) {
  const cache = createCache({ key: 'css' });
  cache.compat = true; // collect styles in the cache instead of inlining them next to elements
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);
  const html = renderToString(
    React.createElement(
      CacheProvider,
      { value: cache },
      React.createElement(StaticRouter, { location: url }, React.createElement(App))
    )
  );
  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));
  return { html, styles };
}

function setTag(doc, pattern, replacement, label) {
  if (!pattern.test(doc)) throw new Error(`prerender: template is missing ${label}`);
  return doc.replace(pattern, replacement);
}

function buildPage(route, page, { html, styles }) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  let doc = template;
  doc = setTag(doc, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
  doc = setTag(doc, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}"/>`, 'meta description');
  doc = setTag(doc, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}"/>`, 'og:title');
  doc = setTag(doc, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}"/>`, 'og:description');

  const head = [];
  if (page.noindex) {
    head.push('<meta name="robots" content="noindex"/>');
  } else {
    const url = canonicalUrl(route);
    head.push(`<link rel="canonical" href="${url}"/>`, `<meta property="og:url" content="${url}"/>`);
  }
  for (const data of jsonLdFor(route)) {
    head.push(`<script type="application/ld+json">${safeJson(data)}</script>`);
  }
  // Without JavaScript, scroll animations never run: show their content anyway
  head.push(
    '<noscript><style>[style*="opacity:0"]{opacity:1!important;filter:none!important;transform:none!important}</style></noscript>'
  );
  head.push(styles);
  doc = doc.replace('</head>', `${head.join('')}</head>`);

  doc = doc.replace(/<noscript>You need to enable JavaScript to run this app\.<\/noscript>/, '');
  doc = setTag(doc, /<div id="root"><\/div>/, `<div id="root">${html}</div>`, 'root div');
  return doc;
}

const outFile = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

function write(rel, contents) {
  const file = path.join(BUILD, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

// ---- pages
const routes = Object.keys(PAGES);
for (const route of routes) {
  write(outFile(route), buildPage(route, PAGES[route], renderRoute(route)));
  console.log(`  prerendered ${route}`);
}
write('404.html', buildPage('/404', NOT_FOUND, renderRoute('/404-not-found')));
console.log('  prerendered 404.html');

// ---- sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (r) =>
      `  <url><loc>${canonicalUrl(r)}</loc><lastmod>${today}</lastmod><priority>${PAGES[r].priority || '0.5'}</priority></url>`
  ),
  '</urlset>',
  '',
].join('\n');
write('sitemap.xml', sitemap);
console.log(`  wrote sitemap.xml (${routes.length} URLs)`);

// ---- _redirects: keep the hand-written rules, then map clean URLs to their .html files.
// There is deliberately no "/* /index.html 200" fallback, so unknown URLs get 404.html.
const manual = fs.readFileSync(path.join(ROOT, 'public/_redirects'), 'utf8').trimEnd();
const rewrites = routes
  .filter((r) => r !== '/')
  // No trailing-slash 301s: Netlify already treats /page and /page/ as the same
  // path when matching rules, so extra slash redirects could loop.
  .map((r) => `${r}  /${outFile(r)}  200`);
write('_redirects', `${manual}\n\n# Generated by scripts/prerender.js: clean URLs -> pre-rendered pages\n${rewrites.join('\n')}\n`);
console.log(`  wrote _redirects (${rewrites.length} generated rules)`);

if (!SITE_URL.startsWith('https://')) throw new Error('SITE_URL must be https');
