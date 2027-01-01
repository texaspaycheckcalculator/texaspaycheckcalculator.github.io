import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import process from 'node:process';
import { startStaticServer } from './static-server.mjs';

const PORT = Number(process.env.A11Y_PORT ?? 4392);
const base = `http://127.0.0.1:${PORT}`;

const PAGES = [
  '/',
  '/bonus-tax-calculator/',
  '/guides/',
  '/guides/what-is-fica-on-my-paycheck/',
  '/guides/how-to-read-pay-stub/',
  '/calculators/',
  '/search/',
  '/privacy-policy/',
  '/connecticut-paycheck-calculator/',
  '/kentucky-paycheck-calculator/',
  '/south-carolina-paycheck-calculator/',
  '/delaware-paycheck-calculator/',
  '/wyoming-paycheck-calculator/',
  '/relocation-calculator/',
  '/bonus-gross-up-calculator/',
  '/after-taxes/',
  '/after-taxes/60000/',
  '/after-taxes/150000/',
  '/after-taxes/hourly-35/',
  '/privacy-policy/',
  '/embed/',
  '/offline.html',
  '/es/',
  '/es/calculadora-de-cheque-california/',
  '/es/calculadora-de-cheque-carolina-del-sur/',
  '/es/calculadora-de-cheque-wyoming/',
  '/es/calculadora-de-bonos/',
  '/es/calculadora-de-horas-extra/',
  '/es/calculadora-de-mudanza/',
  '/es/calculadora-de-bono-bruto/',
  '/es/despues-de-impuestos/',
  '/es/despues-de-impuestos/hora-25/',
  '/es/despues-de-impuestos/hora-35/',
  '/es/guias/que-es-fica-en-mi-cheque-de-pago/',
  '/es/privacidad/',
  '/es/offline.html',
];

const launchOptions = { headless: true };
if (process.env.CHROME_PATH) {
  launchOptions.executablePath = process.env.CHROME_PATH;
} else {
  const localChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  if (existsSync(localChrome)) launchOptions.executablePath = localChrome;
  else launchOptions.channel = 'chrome';
}

const server = await startStaticServer({ port: PORT });
const browser = await chromium.launch(launchOptions);
const failures = [];
const summary = [];

try {
  for (const path of PAGES) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded' });
    // Dismiss consent banner if visible so it does not cover content during the scan.
    if (await page.locator('#consent-banner:not([hidden])').count()) {
      await page.locator('[data-consent-choice="denied"]').click();
    }
    await page.waitForTimeout(150);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    summary.push({ path, violations: results.violations.length, blocking: blocking.length });
    for (const violation of blocking) {
      failures.push(
        `${path}: ${violation.id} (${violation.impact}) — ${violation.help} [${violation.nodes.length} node(s)]`,
      );
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

for (const item of summary) {
  console.log(`${item.blocking === 0 ? 'PASS' : 'FAIL'} ${item.path} — ${item.violations} total, ${item.blocking} serious/critical`);
}

if (failures.length) {
  console.error(`\nAccessibility audit failed with ${failures.length} serious/critical issue(s):`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
console.log(`Accessibility audit passed for ${PAGES.length} pages.`);
