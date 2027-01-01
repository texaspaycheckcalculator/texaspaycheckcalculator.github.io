import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const DIST = path.resolve(process.argv[2] ?? 'dist');
const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

function distFileForUrl(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') return path.join(DIST, 'index.html');
  if (clean.endsWith('/')) return path.join(DIST, clean, 'index.html');
  const asFile = path.join(DIST, clean);
  return asFile;
}

const REQUIRED = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'favicon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'manifest.webmanifest',
  'sw.js',
  'offline.html',
  'es/offline.html',
  'og/default.png',
  'embed/index.html',
];

for (const relative of REQUIRED) {
  if (!(await exists(path.join(DIST, relative)))) fail(`Missing required file: ${relative}`);
}

const sitemapPath = path.join(DIST, 'sitemap.xml');
let sitemapPaths = new Set();
if (await exists(sitemapPath)) {
  const xml = await readFile(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length === 0) fail('sitemap.xml has no <loc> entries');
  for (const loc of locs) {
    let url;
    try {
      url = new URL(loc);
    } catch {
      fail(`sitemap.xml has invalid URL: ${loc}`);
      continue;
    }
    const urlPath = url.pathname;
    sitemapPaths.add(urlPath);
    if (!(await exists(distFileForUrl(urlPath)))) fail(`sitemap.xml URL has no built page: ${urlPath}`);
  }
}

const htmlFiles = (await walk(DIST)).filter((file) => file.endsWith('.html'));
if (htmlFiles.length < 25) fail(`Only ${htmlFiles.length} HTML pages built; expected the full site`);

const allFiles = new Set((await walk(DIST)).map((file) => path.relative(DIST, file).replaceAll('\\', '/')));
const assetCache = new Map();
async function internalTargetExists(urlPath) {
  if (assetCache.has(urlPath)) return assetCache.get(urlPath);
  const file = distFileForUrl(urlPath);
  let ok = await exists(file);
  if (!ok && !urlPath.endsWith('/') && !path.extname(urlPath)) {
    ok = await exists(`${file}/index.html`);
  }
  assetCache.set(urlPath, ok);
  return ok;
}

let pageCount = 0;
for (const file of htmlFiles) {
  const relative = path.relative(DIST, file).replaceAll('\\', '/');
  const html = await readFile(file, 'utf8');
  const isEmbed = relative.startsWith('embed/') || relative.startsWith('es/embed/');
  const is404 = relative === '404.html';
  const isOffline = relative === 'offline.html' || relative === 'es/offline.html';
  if (isOffline) continue;

  if (!/<title>[^<]{5,}<\/title>/.test(html)) fail(`${relative}: missing or empty <title>`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) fail(`${relative}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(html) && !is404) fail(`${relative}: missing canonical link`);

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(`${relative}: expected exactly one <h1>, found ${h1Count}`);

  if (!isEmbed) {
    if (!html.includes('GTM-T4V92LRX')) fail(`${relative}: GTM container missing`);
    const consentIndex = html.indexOf("'consent', 'default'");
    const gtmIndex = html.indexOf('gtm.js?id=GTM-T4V92LRX');
    if (consentIndex === -1) fail(`${relative}: Consent Mode default missing`);
    if (gtmIndex === -1) fail(`${relative}: GTM loader missing`);
    if (consentIndex > gtmIndex && gtmIndex !== -1) {
      fail(`${relative}: Consent Mode default must appear before GTM loads`);
    }
    if (/googletagmanager\.com\/gtag\/js\?id=G-/.test(html)) {
      fail(`${relative}: direct GA4 gtag script found (would double count with GTM)`);
    }
  }

  // JSON-LD must parse
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(match[1]);
      if (!parsed?.['@context']) fail(`${relative}: JSON-LD missing @context`);
    } catch (error) {
      fail(`${relative}: invalid JSON-LD (${error.message})`);
    }
  }

  // Internal links and assets
  const refs = new Set();
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    refs.add(match[1].replace(/&amp;/g, '&'));
  }
  for (const ref of refs) {
    if (ref.startsWith('//')) continue;
    if (!(await internalTargetExists(ref))) fail(`${relative}: broken internal link or asset ${ref}`);
  }

  // og:image should exist in dist
  const ogMatch = html.match(/<meta property="og:image" content="https:\/\/[^/]+\/([^"]+)"/);
  if (ogMatch) {
    const rel = ogMatch[1].replace(/&amp;/g, '&');
    if (!allFiles.has(rel)) fail(`${relative}: og:image not found in dist: ${rel}`);
  }

  if (!isEmbed && !is404) {
    pageCount += 1;
    const relUrl = relative === 'index.html' ? '/' : `/${relative.replace(/index\.html$/, '')}`;
    if (!sitemapPaths.has(relUrl)) fail(`${relative}: indexable page missing from sitemap.xml (${relUrl})`);
  }
}

// Ensure expected calculator/tool/guide routes exist
const EXPECTED_ROUTES = [
  'index.html',
  'florida-paycheck-calculator/index.html',
  'nyc-paycheck-calculator/index.html',
  'illinois-paycheck-calculator/index.html',
  'ohio-paycheck-calculator/index.html',
  'michigan-paycheck-calculator/index.html',
  'colorado-paycheck-calculator/index.html',
  'oregon-paycheck-calculator/index.html',
  'california-paycheck-calculator/index.html',
  'new-jersey-paycheck-calculator/index.html',
  'georgia-paycheck-calculator/index.html',
  'arizona-paycheck-calculator/index.html',
  'pennsylvania-paycheck-calculator/index.html',
  'north-carolina-paycheck-calculator/index.html',
  'virginia-paycheck-calculator/index.html',
  'washington-paycheck-calculator/index.html',
  'massachusetts-paycheck-calculator/index.html',
  'maryland-paycheck-calculator/index.html',
  'connecticut-paycheck-calculator/index.html',
  'utah-paycheck-calculator/index.html',
  'iowa-paycheck-calculator/index.html',
  'kentucky-paycheck-calculator/index.html',
  'louisiana-paycheck-calculator/index.html',
  'nevada-paycheck-calculator/index.html',
  'tennessee-paycheck-calculator/index.html',
  'indiana-paycheck-calculator/index.html',
  'oklahoma-paycheck-calculator/index.html',
  'south-carolina-paycheck-calculator/index.html',
  'alabama-paycheck-calculator/index.html',
  'kansas-paycheck-calculator/index.html',
  'es/index.html',
  'es/calculadora-de-cheque-connecticut/index.html',
  'es/calculadora-de-cheque-utah/index.html',
  'es/calculadora-de-cheque-iowa/index.html',
  'es/calculadora-de-cheque-kentucky/index.html',
  'es/calculadora-de-cheque-luisiana/index.html',
  'es/calculadora-de-cheque-nevada/index.html',
  'es/calculadora-de-cheque-tennessee/index.html',
  'es/calculadora-de-cheque-indiana/index.html',
  'es/calculadora-de-cheque-oklahoma/index.html',
  'es/calculadora-de-cheque-carolina-del-sur/index.html',
  'es/calculadora-de-cheque-alabama/index.html',
  'es/calculadora-de-cheque-kansas/index.html',
  'es/calculadora-de-cheque-california/index.html',
  'es/calculadora-de-cheque-nyc/index.html',
  'es/calculadora-de-cheque-maryland/index.html',
  'es/guias/index.html',
  'es/guias/que-es-fica-en-mi-cheque-de-pago/index.html',
  'es/guias/que-significa-ytd-en-mi-cheque-de-pago/index.html',
  'es/guias/texas-vs-florida-vs-nyc-comparacion/index.html',
  'es/herramientas/index.html',
  'es/calculadora-de-bonos/index.html',
  'es/calculadora-de-impuestos-1099/index.html',
  'es/calculadora-de-401k/index.html',
  'w4-withholding-calculator/index.html',
  'overtime-pay-calculator/index.html',
  'severance-pay-calculator/index.html',
  'hsa-fsa-tax-savings-calculator/index.html',
  'pay-frequency-converter/index.html',
  'es/calculadora-de-retencion-w4/index.html',
  'es/calculadora-de-horas-extra/index.html',
  'es/calculadora-de-finiquito/index.html',
  'es/calculadora-de-ahorro-hsa-fsa/index.html',
  'es/conversor-de-frecuencia-de-pago/index.html',
  'es/embed/index.html',
  'es/privacidad/index.html',
  'es/metodologia/index.html',
  'es/contacto/index.html',
  'es/terminos/index.html',
  'es/aviso-legal/index.html',
  'calculators/index.html',
  'es/calculadoras/index.html',
  'search/index.html',
  'es/buscar/index.html',
  'updates/index.html',
  'editorial-policy/index.html',
  'es/actualizaciones/index.html',
  'es/politica-editorial/index.html',
  'guides/w2-vs-1099-taxes/index.html',
  'guides/severance-pay-tax/index.html',
  'guides/how-to-read-pay-stub/index.html',
  'guides/401k-contribution-limits-2027/index.html',
  'guides/overtime-pay-rules-2027/index.html',
  'guides/hsa-vs-fsa-2027/index.html',
  'guides/tax-refund-under-withholding/index.html',
  'es/guias/w2-vs-1099-impuestos/index.html',
  'es/guias/impuestos-sobre-finiquito/index.html',
  'es/guias/como-leer-un-recibo-de-pago/index.html',
  'es/guias/limites-401k-2027/index.html',
  'es/guias/reglas-horas-extra-2027/index.html',
  'es/guias/hsa-vs-fsa-2027/index.html',
  'es/guias/reembolso-o-deuda-de-impuestos/index.html',
  'adp-salary-paycheck-calculator/index.html',
  'bonus-tax-calculator/index.html',
  'compare-paycheck-offers/index.html',
  'target-take-home-pay-calculator/index.html',
  'hourly-to-salary-calculator/index.html',
  'pay-raise-calculator/index.html',
  '1099-tax-calculator/index.html',
  'employer-payroll-tax-calculator/index.html',
  '401k-calculator/index.html',
  'arkansas-paycheck-calculator/index.html',
  'delaware-paycheck-calculator/index.html',
  'washington-dc-paycheck-calculator/index.html',
  'hawaii-paycheck-calculator/index.html',
  'idaho-paycheck-calculator/index.html',
  'maine-paycheck-calculator/index.html',
  'minnesota-paycheck-calculator/index.html',
  'mississippi-paycheck-calculator/index.html',
  'missouri-paycheck-calculator/index.html',
  'montana-paycheck-calculator/index.html',
  'nebraska-paycheck-calculator/index.html',
  'new-mexico-paycheck-calculator/index.html',
  'north-dakota-paycheck-calculator/index.html',
  'rhode-island-paycheck-calculator/index.html',
  'vermont-paycheck-calculator/index.html',
  'west-virginia-paycheck-calculator/index.html',
  'wisconsin-paycheck-calculator/index.html',
  'alaska-paycheck-calculator/index.html',
  'new-hampshire-paycheck-calculator/index.html',
  'south-dakota-paycheck-calculator/index.html',
  'wyoming-paycheck-calculator/index.html',
  'es/calculadora-de-cheque-wyoming/index.html',
  'relocation-calculator/index.html',
  'roth-vs-traditional-401k-calculator/index.html',
  'employer-401k-match-calculator/index.html',
  'w2-vs-1099-offer-calculator/index.html',
  'multi-state-remote-tax-calculator/index.html',
  'withholding-checkup-calculator/index.html',
  'rsu-tax-calculator/index.html',
  'bonus-gross-up-calculator/index.html',
  'es/calculadora-de-mudanza/index.html',
  'after-taxes/index.html',
  'after-taxes/40000/index.html',
  'after-taxes/50000/index.html',
  'after-taxes/60000/index.html',
  'after-taxes/75000/index.html',
  'after-taxes/80000/index.html',
  'after-taxes/100000/index.html',
  'after-taxes/120000/index.html',
  'after-taxes/150000/index.html',
  'after-taxes/hourly-15/index.html',
  'after-taxes/hourly-20/index.html',
  'after-taxes/hourly-25/index.html',
  'after-taxes/hourly-30/index.html',
  'after-taxes/hourly-35/index.html',
  'es/despues-de-impuestos/index.html',
  'es/despues-de-impuestos/40000/index.html',
  'es/despues-de-impuestos/50000/index.html',
  'es/despues-de-impuestos/80000/index.html',
  'es/despues-de-impuestos/hora-15/index.html',
  'es/despues-de-impuestos/hora-25/index.html',
  'es/despues-de-impuestos/hora-35/index.html',
  'guides/index.html',
  'guides/what-is-fica-on-my-paycheck/index.html',
  'guides/texas-vs-florida-vs-nyc-paycheck-comparison/index.html',
];
for (const route of EXPECTED_ROUTES) {
  if (!allFiles.has(route)) fail(`Expected route not built: ${route}`);
}

// Sitemap count sanity
if (sitemapPaths.size < 220) warnings.push(`Sitemap has ${sitemapPaths.size} URLs - update validate-dist if intentional`);

// Salary hub and detail pages must publish ItemList + FAQPage structured data and saved-comparison privacy copy.
const salarySchemaChecks = [
  ['after-taxes/60000/index.html', 'ItemList', 51],
  ['after-taxes/index.html', 'ItemList', 13],
  ['es/despues-de-impuestos/hora-30/index.html', 'ItemList', 51],
  ['es/despues-de-impuestos/index.html', 'ItemList', 13],
];
for (const [file, expectedType, expectedCount] of salarySchemaChecks) {
  const html = await readFile(path.join(DIST, file), 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const list = blocks.find((block) => block?.['@type'] === expectedType);
  if (!list) fail(`${file}: missing ${expectedType} structured data`);
  else {
    if (list.numberOfItems !== expectedCount) fail(`${file}: ${expectedType} numberOfItems expected ${expectedCount}, got ${list.numberOfItems}`);
    if ((list.itemListElement ?? []).length !== expectedCount) fail(`${file}: ${expectedType} itemListElement expected ${expectedCount}`);
  }
  if (!blocks.some((block) => block?.['@type'] === 'FAQPage')) fail(`${file}: missing FAQPage structured data`);
}
for (const file of ['privacy-policy/index.html', 'es/privacidad/index.html']) {
  const html = await readFile(path.join(DIST, file), 'utf8');
  if (!html.includes('tpc_saved_comparisons_v1') || !html.includes('/sw.js')) {
    fail(`${file}: privacy policy missing saved comparisons or service worker disclosure`);
  }
}

// hreflang pairs: English home and Spanish home must point at each other, and Spanish pages must declare es-US
const hreflangChecks = [
  ['index.html', 'en-US', '/'],
  ['index.html', 'es-US', '/es/'],
  ['es/index.html', 'en-US', '/'],
  ['es/index.html', 'es-US', '/es/'],
  ['florida-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-florida/'],
  ['es/calculadora-de-cheque-california/index.html', 'en-US', '/california-paycheck-calculator/'],
  ['guides/what-is-fica-on-my-paycheck/index.html', 'es-US', '/es/guias/que-es-fica-en-mi-cheque-de-pago/'],
  ['es/guias/que-es-fica-en-mi-cheque-de-pago/index.html', 'en-US', '/guides/what-is-fica-on-my-paycheck/'],
  ['privacy-policy/index.html', 'es-US', '/es/privacidad/'],
  ['es/privacidad/index.html', 'en-US', '/privacy-policy/'],
  ['bonus-tax-calculator/index.html', 'es-US', '/es/calculadora-de-bonos/'],
  ['es/calculadora-de-bonos/index.html', 'en-US', '/bonus-tax-calculator/'],
  ['guides/how-much-tax-is-taken-out-of-my-paycheck/index.html', 'es-US', '/es/guias/cuanto-impuesto-se-quita-de-mi-cheque-de-pago/'],
  ['es/guias/texas-vs-florida-vs-nyc-comparacion/index.html', 'en-US', '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/'],
  ['terms/index.html', 'es-US', '/es/terminos/'],
  ['es/terminos/index.html', 'en-US', '/terms/'],
  ['disclaimer/index.html', 'es-US', '/es/aviso-legal/'],
  ['es/aviso-legal/index.html', 'en-US', '/disclaimer/'],
  ['calculators/index.html', 'es-US', '/es/calculadoras/'],
  ['es/calculadoras/index.html', 'en-US', '/calculators/'],
  ['search/index.html', 'es-US', '/es/buscar/'],
  ['es/buscar/index.html', 'en-US', '/search/'],
  ['updates/index.html', 'es-US', '/es/actualizaciones/'],
  ['es/actualizaciones/index.html', 'en-US', '/updates/'],
  ['editorial-policy/index.html', 'es-US', '/es/politica-editorial/'],
  ['es/politica-editorial/index.html', 'en-US', '/editorial-policy/'],
  ['guides/w2-vs-1099-taxes/index.html', 'es-US', '/es/guias/w2-vs-1099-impuestos/'],
  ['es/guias/w2-vs-1099-impuestos/index.html', 'en-US', '/guides/w2-vs-1099-taxes/'],
  ['guides/hsa-vs-fsa-2027/index.html', 'es-US', '/es/guias/hsa-vs-fsa-2027/'],
  ['guides/tax-refund-under-withholding/index.html', 'es-US', '/es/guias/reembolso-o-deuda-de-impuestos/'],
  ['connecticut-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-connecticut/'],
  ['es/calculadora-de-cheque-connecticut/index.html', 'en-US', '/connecticut-paycheck-calculator/'],
  ['utah-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-utah/'],
  ['iowa-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-iowa/'],
  ['kentucky-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-kentucky/'],
  ['louisiana-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-luisiana/'],
  ['nevada-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-nevada/'],
  ['tennessee-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-tennessee/'],
  ['indiana-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-indiana/'],
  ['oklahoma-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-oklahoma/'],
  ['south-carolina-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-carolina-del-sur/'],
  ['alabama-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-alabama/'],
  ['kansas-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-kansas/'],
  ['es/calculadora-de-cheque-kansas/index.html', 'en-US', '/kansas-paycheck-calculator/'],
  ['arkansas-paycheck-calculator/index.html', 'es-US', '/es/calculadora-de-cheque-arkansas/'],
  ['es/calculadora-de-cheque-wyoming/index.html', 'en-US', '/wyoming-paycheck-calculator/'],
  ['relocation-calculator/index.html', 'es-US', '/es/calculadora-de-mudanza/'],
  ['es/calculadora-de-mudanza/index.html', 'en-US', '/relocation-calculator/'],
  ['bonus-gross-up-calculator/index.html', 'es-US', '/es/calculadora-de-bono-bruto/'],
  ['rsu-tax-calculator/index.html', 'es-US', '/es/calculadora-de-impuestos-rsu/'],
  ['after-taxes/60000/index.html', 'es-US', '/es/despues-de-impuestos/60000/'],
  ['es/despues-de-impuestos/hora-20/index.html', 'en-US', '/after-taxes/hourly-20/'],
  ['after-taxes/index.html', 'es-US', '/es/despues-de-impuestos/'],
  ['es/despues-de-impuestos/index.html', 'en-US', '/after-taxes/'],
  ['after-taxes/40000/index.html', 'es-US', '/es/despues-de-impuestos/40000/'],
  ['after-taxes/80000/index.html', 'es-US', '/es/despues-de-impuestos/80000/'],
  ['after-taxes/120000/index.html', 'es-US', '/es/despues-de-impuestos/120000/'],
  ['after-taxes/150000/index.html', 'es-US', '/es/despues-de-impuestos/150000/'],
  ['after-taxes/hourly-15/index.html', 'es-US', '/es/despues-de-impuestos/hora-15/'],
  ['after-taxes/hourly-30/index.html', 'es-US', '/es/despues-de-impuestos/hora-30/'],
  ['after-taxes/hourly-35/index.html', 'es-US', '/es/despues-de-impuestos/hora-35/'],
  ['es/despues-de-impuestos/hora-35/index.html', 'en-US', '/after-taxes/hourly-35/'],
];
for (const [file, hreflang, expectedPath] of hreflangChecks) {
  const full = path.join(DIST, file);
  if (!(await exists(full))) continue;
  const html = await readFile(full, 'utf8');
  const pattern = new RegExp(`<link rel="alternate" hreflang="${hreflang}" href="https://[^/]+${expectedPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`);
  if (!pattern.test(html)) fail(`${file}: missing hreflang="${hreflang}" alternate to ${expectedPath}`);
}

// Every Spanish page must declare lang="es-US"
for (const file of htmlFiles) {
  const relative = path.relative(DIST, file).replaceAll('\\', '/');
  if (relative.startsWith('es/')) {
    const html = await readFile(file, 'utf8');
    if (!/<html lang="es-US"/.test(html)) fail(`${relative}: Spanish page must use <html lang="es-US">`);
  }
}

for (const warning of warnings) console.warn(`WARN ${warning}`);
if (errors.length) {
  console.error(`\nStatic validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}
console.log(`Static validation passed: ${pageCount} indexable pages, ${sitemapPaths.size} sitemap URLs, ${htmlFiles.length} HTML files.`);
