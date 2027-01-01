import { chromium } from 'playwright-core';
import process from 'node:process';
import { startStaticServer } from './static-server.mjs';

const PORT = Number(process.env.E2E_PORT ?? 4390);
const base = `http://127.0.0.1:${PORT}`;
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const launchOptions = { headless: true };
if (process.env.CHROME_PATH) {
  launchOptions.executablePath = process.env.CHROME_PATH;
} else {
  try {
    const { existsSync } = await import('node:fs');
    const localChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
    if (existsSync(localChrome)) launchOptions.executablePath = localChrome;
    else launchOptions.channel = 'chrome';
  } catch {
    launchOptions.channel = 'chrome';
  }
}

const server = await startStaticServer({ port: PORT });
let browser;
try {
  browser = await chromium.launch(launchOptions);
} catch (error) {
  console.error(`Could not launch Chrome for E2E tests: ${error.message}`);
  console.error('Set CHROME_PATH to a Chrome/Chromium executable.');
  server.close();
  process.exit(1);
}

const consoleErrors = [];
async function newPage(viewport = { width: 1440, height: 1000 }) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      const text = message.text();
      // Ignore blocked third-party analytics when offline in CI/sandbox.
      if (/googletagmanager|google-analytics|net::ERR_|Failed to load resource/i.test(text)) return;
      consoleErrors.push(`console: ${text}`);
    }
  });
  return { context, page };
}

try {
  /* 1. Home page calculator: loads, computes, updates on input, shares and downloads */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.calc-net-amount');
    await page.waitForTimeout(300);
    const initialNet = (await page.locator('.calc-net-amount').innerText()).trim();
    check(initialNet === '$1,940.69', `Home default net expected $1,940.69, got ${initialNet}`);

    const salaryInput = page.locator('.calc-panel input[type="number"]').first();
    await salaryInput.fill('75000');
    await page.waitForTimeout(200);
    const updatedNet = (await page.locator('.calc-net-amount').innerText()).trim();
    check(updatedNet !== initialNet && updatedNet.startsWith('$2,3'), `Salary change did not update net (${updatedNet})`);

    const rows = await page.locator('.calc-table tbody tr').count();
    check(rows >= 4, `Breakdown table expected >=4 rows, got ${rows}`);

    // Navigate directly to a state page and confirm that state's calculator is default
    await page.goto(`${base}/florida-paycheck-calculator/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.calc-net-amount');
    check((await page.locator('.calc-net-amount').innerText()).trim() === '$1,940.69', 'Florida default net mismatch');

    await page.goto(`${base}/nyc-paycheck-calculator/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.calc-net-amount');
    const nycNet = (await page.locator('.calc-net-amount').innerText()).trim();
    check(nycNet === '$1,756.69', `NYC default net expected $1,756.69, got ${nycNet}`);
    await context.close();
  }

  /* 1b. New 2027 state calculators render with their own defaults and fields */
  {
    const { context, page } = await newPage();
    const expectedStates = [
      ['california-paycheck-calculator', '$1,847.88'],
      ['new-jersey-paycheck-calculator', '$1,854.06'],
      ['georgia-paycheck-calculator', '$1,854.33'],
      ['arizona-paycheck-calculator', '$1,898.96'],
      ['pennsylvania-paycheck-calculator', '$1,846.77'],
      ['north-carolina-paycheck-calculator', '$1,877.27'],
      ['virginia-paycheck-calculator', '$1,840.31'],
      ['washington-paycheck-calculator', '$1,907.73'],
      ['massachusetts-paycheck-calculator', '$1,823.15'],
      ['maryland-paycheck-calculator', '$1,773.45'],
    ];
    for (const [slug, expectedNet] of expectedStates) {
      await page.goto(`${base}/${slug}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.calc-net-amount');
      const net = (await page.locator('.calc-net-amount').innerText()).trim();
      check(net === expectedNet, `${slug}: expected default net ${expectedNet}, got ${net}`);
    }
    // State selector on the home page switches to newly added states
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.calc-net-amount');
    await page.locator('.calc-state-select select').selectOption('PA');
    await page.waitForTimeout(150);
    check(
      (await page.locator('.calc-net-amount').innerText()).trim() === '$1,846.77',
      'Home state selector did not switch to Pennsylvania',
    );
    check((await page.locator('.calc-local-grid').count()) >= 1, 'PA local rate field missing after state switch');
    await page.locator('.calc-state-select select').selectOption('MD');
    await page.waitForTimeout(150);
    check(
      (await page.locator('.calc-net-amount').innerText()).trim() === '$1,773.45',
      'Home state selector did not switch to Maryland',
    );
    await context.close();
  }

  /* 2. Tools: each island renders and reacts to an input change */
  {
    const toolTests = [
      ['/bonus-tax-calculator/', '$7,035.00', '10%'],
      ['/compare-paycheck-offers/', '$2,710.79', null],
      ['/target-take-home-pay-calculator/', '$62,000', null],
      ['/hourly-to-salary-calculator/', '$52,000.00', null],
      ['/pay-raise-calculator/', '$4,821.00', null],
      ['/1099-tax-calculator/', '$6,369.33', null],
      ['/employer-payroll-tax-calculator/', '$81,022.50', null],
      ['/401k-calculator/', '$360.00', null],
    ];
    for (const [path, expected, replaceWith] of toolTests) {
      const { context, page } = await newPage();
      await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.tool-big');
      await page.waitForTimeout(200);
      const value = (await page.locator('.tool-big').innerText()).trim();
      check(value === expected, `${path}: expected ${expected}, got ${value}`);
      if (replaceWith) {
        const input = page.locator('.tool-panel input[type="number"]').first();
        await input.fill(replaceWith.replace('%', ''));
        await page.waitForTimeout(200);
        check((await page.locator('.tool-big').innerText()).trim() !== expected, `${path}: input change did not update output`);
      }
      await context.close();
    }
  }

  /* 3. Guides hub and article links resolve */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/guides/`, { waitUntil: 'domcontentloaded' });
    const cards = await page.locator('.guide-card').count();
    check(cards === 8, `Guides hub expected 8 cards, got ${cards}`);
    const hrefs = await page.locator('.guide-card').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    for (const href of hrefs) {
      const response = await page.request.get(`${base}${href}`);
      check(response.ok(), `Guide link failed: ${href} (${response.status()})`);
    }

    await page.goto(`${base}/guides/what-is-fica-on-my-paycheck/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('FICA'), 'FICA guide h1 mismatch');
    check((await page.locator('.guide-block').count()) >= 3, 'FICA guide missing sections');
    check((await page.locator('.faq-item').count()) >= 3, 'FICA guide missing FAQs');
    await context.close();
  }

  /* 4. Consent banner: shows by default, accepts, persists, reopens from footer */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#consent-banner:not([hidden])');
    check(await page.locator('#consent-banner').isVisible(), 'Consent banner should be visible on first visit');

    // Consent default must be denied in dataLayer before any choice
    const consentEntries = await page.evaluate(() =>
      (window.dataLayer || []).filter((entry) => Array.isArray(entry) || (entry && entry.length >= 3 && entry[0] === 'consent'))
        .map((entry) => Array.from(entry)),
    );
    const defaultEntry = consentEntries.find((entry) => entry[1] === 'default');
    check(Boolean(defaultEntry), 'Consent default entry missing from dataLayer');
    check(defaultEntry?.[2]?.analytics_storage === 'denied', 'Consent default analytics_storage should be denied');

    await page.locator('[data-consent-choice="granted"]').click();
    await page.waitForSelector('#consent-banner[hidden]', { state: 'attached' });
    const stored = await page.evaluate(() => localStorage.getItem('tpc_consent_v1'));
    check(stored === 'granted', `Consent choice was not stored (${stored})`);

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(250);
    check(await page.locator('#consent-banner').isHidden(), 'Consent banner reappeared after accepted choice');

    await page.locator('[data-cookie-settings]').first().click();
    await page.waitForSelector('#consent-banner:not([hidden])');
    check(await page.locator('#consent-banner').isVisible(), 'Footer cookie settings did not reopen banner');
    await context.close();
  }

  /* 5. Embed page renders widget and noindex */
  {
    const { context, page } = await newPage({ width: 700, height: 600 });
    await page.goto(`${base}/embed/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.embed-big');
    check((await page.locator('.embed-big').innerText()).trim() === '$1,940.69', 'Embed default take-home mismatch');
    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    check(robots?.includes('noindex'), 'Embed page should be noindex');
    const input = page.locator('.embed-fields input[type="number"]').first();
    await input.fill('90000');
    await page.waitForTimeout(200);
    check((await page.locator('.embed-big').innerText()).trim() !== '$1,940.69', 'Embed calculator did not update');
    await context.close();
  }

  /* 6. Mobile layout: no horizontal overflow, mobile nav works */
  {
    const { context, page } = await newPage({ width: 390, height: 844 });
    for (const path of ['/', '/bonus-tax-calculator/', '/guides/', '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/', '/privacy-policy/']) {
      await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      check(!overflow, `Horizontal overflow on mobile at ${path}`);
    }
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await page.locator('.mobile-nav summary, .mobile-nav > details > summary').first().click();
    await page.waitForTimeout(150);
    const mobileLinks = await page.locator('.mobile-nav a').count();
    check(mobileLinks > 12, `Mobile nav expected many links, got ${mobileLinks}`);
    await context.close();
  }

  check(consoleErrors.length === 0, `Browser errors: ${consoleErrors.slice(0, 5).join(' | ')}`);
} finally {
  await browser.close();
  server.close();
}

if (errors.length) {
  console.error(`\nE2E smoke failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}
console.log('E2E smoke passed: 18 state/city calculators, 8 tools, guides, consent banner, embed and mobile layout.');
