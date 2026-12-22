/* eslint-disable no-console */
/**
 * Fails the build if a pre-rendered page breaks the SEO rules:
 * one H1, unique title and description, correct canonical, valid JSON-LD
 * (Organization on home, LocalBusiness on outlets, never ratings or reviews),
 * real content in the raw HTML, sitemap/robots in place, and none of the
 * franchise figures the owner ruled out.
 */
const fs = require('fs');
const path = require('path');

process.env.BABEL_ENV = 'test';
require('@babel/register')({
  presets: [[require.resolve('babel-preset-react-app'), { runtime: 'automatic' }]],
  extensions: ['.js', '.jsx'],
  ignore: [/node_modules/],
  cache: false,
});

const ROOT = path.resolve(__dirname, '..');
const BUILD = path.join(ROOT, 'build');
const { PAGES, canonicalUrl } = require(path.join(ROOT, 'src/seo/pages.js'));

const BANNED = [/payback/i, /profit margin/i, /months to roi/i, /\bROI\b/, /gross sales/i, /marketing contribution/i, /time to open/i, /incl(?:uding|\.)? 18% GST/i];

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const read = (rel) => fs.readFileSync(path.join(BUILD, rel), 'utf8');
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');

const seenTitles = new Map();
const seenDescriptions = new Map();

function checkPage(route, rel, { noindex = false } = {}) {
  const html = read(rel);
  const h1s = html.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
  if (h1s.length !== 1) fail(route, `expected one <h1>, found ${h1s.length}`);

  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) fail(route, 'missing <title>');
  if (!description) fail(route, 'missing meta description');
  if (title && seenTitles.has(title)) fail(route, `title duplicates ${seenTitles.get(title)}`);
  if (description && seenDescriptions.has(description)) fail(route, `description duplicates ${seenDescriptions.get(description)}`);
  seenTitles.set(title, route);
  seenDescriptions.set(description, route);

  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (noindex) {
    if (canonical) fail(route, '404 page must not have a canonical');
    if (!/<meta name="robots" content="noindex"/.test(html)) fail(route, '404 page must be noindex');
  } else if (canonical !== canonicalUrl(route)) {
    fail(route, `canonical is ${canonical}, expected ${canonicalUrl(route)}`);
  }

  const root = (html.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/) || [])[1] || '';
  const words = text(root).split(/\s+/).filter(Boolean).length;
  if (words < 60) fail(route, `only ${words} words of text in the raw HTML`);
  if (/You need to enable JavaScript/.test(html)) fail(route, 'still shows the "enable JavaScript" message');
  if ((root.match(/<a [^>]*href="\/[^"]*"/g) || []).length < 5) fail(route, 'fewer than 5 internal <a href> links');

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = [];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      types.push(data['@type']);
      if (/"(aggregateRating|review|reviewRating|ratingValue)"/i.test(block)) fail(route, 'JSON-LD contains rating or review markup');
    } catch (e) {
      fail(route, `invalid JSON-LD: ${e.message}`);
    }
  }
  const page = PAGES[route];
  if (page && page.organization && !types.includes('Organization')) fail(route, 'missing Organization JSON-LD');
  if (page && page.outlet && !types.includes('DryCleaningOrLaundry')) fail(route, 'missing LocalBusiness JSON-LD');

  for (const pattern of BANNED) {
    if (pattern.test(text(html)) || pattern.test((html.match(/<head>[\s\S]*<\/head>/) || [''])[0])) {
      fail(route, `contains banned franchise wording ${pattern}`);
    }
  }
  const ogImage = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
  if (!ogImage || !/^https:\/\//.test(ogImage)) fail(route, `og:image must be a full https URL, got ${ogImage}`);
  const plain = text(html).replace(/&amp;/g, '&');
  for (const banned of [/franchisee-owned/i, /Who runs this outlet/i, /Recession-proof/i, /predictable revenue/i, /24\/7/, /Cant Road/, /Infront/i, /Jwal/, /same-day express|express,? same day|Need it tonight/i, /packing cover/i, /sherwani pants/i, /within 5 km|Rs 399|₹399 minimum/i]) {
    if (banned.test(plain)) fail(route, `contains ruled-out wording ${banned}`);
  }
  if (route === '/franchise') {
    const body = text(html).replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    if (/guarantee/i.test(body)) fail(route, 'contains a guarantee claim');
    if (/Poonam Singh|Mukesh|In their own words/.test(body)) fail(route, 'testimonials must stay hidden');
    for (const must of ['Rs 17.7 lakh', 'W&B Prime', 'W&B Signature Enterprise', 'Contact us for current pricing']) {
      if (!body.includes(must)) fail(route, `missing "${must}"`);
    }
  }
  return { words, h1: text(h1s[0] || '').replace(/\s+/g, ' ').trim() };
}

const report = [];
for (const route of Object.keys(PAGES)) {
  const rel = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  if (!fs.existsSync(path.join(BUILD, rel))) {
    fail(route, `missing ${rel}`);
    continue;
  }
  report.push({ route, ...checkPage(route, rel) });
}
report.push({ route: '404', ...checkPage('404', '404.html', { noindex: true }) });

const sitemap = read('sitemap.xml');
for (const route of Object.keys(PAGES)) {
  if (!sitemap.includes(`<loc>${canonicalUrl(route)}</loc>`)) fail('sitemap.xml', `missing ${route}`);
}
const robots = read('robots.txt');
if (!/^Sitemap: https:\/\/whitesandbrights\.com\/sitemap\.xml$/m.test(robots)) fail('robots.txt', 'missing Sitemap line');
if (/^\/\*\s+\/index\.html\s+200/m.test(read('_redirects'))) fail('_redirects', 'still has the SPA catch-all');
if (/^\S+\/\s+\S+\s+30[12]/m.test(read('_redirects'))) fail('_redirects', 'has a trailing-slash redirect (can loop on Netlify)');

for (const r of report) console.log(`  ${r.route.padEnd(32)} ${String(r.words).padStart(5)} words  H1: ${r.h1}`);
if (errors.length) {
  console.error(`\nSEO check failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`\nSEO check passed: ${report.length} pages.`);
