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
      ['connecticut-paycheck-calculator', '$1,840.02'],
      ['utah-paycheck-calculator', '$1,838.00'],
      ['iowa-paycheck-calculator', '$1,872.58'],
      ['kentucky-paycheck-calculator', '$1,864.59'],
      ['louisiana-paycheck-calculator', '$1,885.21'],
      ['nevada-paycheck-calculator', '$1,940.69'],
      ['tennessee-paycheck-calculator', '$1,940.69'],
      ['indiana-paycheck-calculator', '$1,874.88'],
      ['oklahoma-paycheck-calculator', '$1,857.83'],
      ['south-carolina-paycheck-calculator', '$1,856.02'],
      ['alabama-paycheck-calculator', '$1,844.06'],
      ['kansas-paycheck-calculator', '$1,842.68'],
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
    await page.locator('.calc-state-select select').selectOption('IN');
    await page.waitForTimeout(150);
    check(
      (await page.locator('.calc-net-amount').innerText()).trim() === '$1,874.88',
      'Home state selector did not switch to Indiana',
    );
    check((await page.locator('.calc-local-grid').count()) >= 1, 'IN county rate field missing after state switch');
    await page.locator('.calc-local-grid input[type="number"]').first().fill('2.02');
    await page.waitForTimeout(150);
    check(
      (await page.locator('.calc-net-amount').innerText()).trim() !== '$1,874.88',
      'IN county rate did not change take-home pay',
    );
    await page.locator('.calc-state-select select').selectOption('KY');
    await page.waitForTimeout(150);
    check((await page.locator('.calc-local-grid').count()) >= 1, 'KY local occupational tax field missing after state switch');
    await page.locator('.calc-state-select select').selectOption('AL');
    await page.waitForTimeout(150);
    check((await page.locator('.calc-local-grid').count()) >= 1, 'AL local occupational tax field missing after state switch');
    await context.close();
  }

  /* 1c. Spanish edition: home, state calculators, guides, trust pages, hreflang and language switch */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/es/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.calc-net-amount');
    check((await page.locator('html').getAttribute('lang')) === 'es-US', 'Spanish home must use lang="es-US"');
    check((await page.locator('h1').innerText()).includes('Calculadora de cheque de pago de Texas'), 'Spanish home h1 mismatch');
    check((await page.locator('.calc-net-amount').innerText()).trim() === '$1,940.69', 'Spanish home default net mismatch');
    check((await page.locator('.calc-action').first().innerText()).trim().toLowerCase() === 'copiar enlace', 'Spanish calculator buttons not translated');
    check((await page.locator('.quick-label').innerText()).toLowerCase().includes('respuesta corta'), 'Spanish quick answer label missing');
    check((await page.locator('link[hreflang="en-US"]').getAttribute('href')) === 'https://texaspaycheckcalculator.github.io/', 'Spanish home missing en-US hreflang');
    check((await page.locator('.nav-lang').getAttribute('href')) === '/', 'Spanish language switcher should link to English home');

    // Spanish consent banner text
    await page.waitForSelector('#consent-banner:not([hidden])');
    check((await page.locator('#consent-title').innerText()).includes('Cookies de analítica'), 'Spanish consent banner title mismatch');
    await page.locator('[data-consent-choice="denied"]').click();

    // Switching state in the Spanish calculator
    await page.locator('.calc-state-select select').selectOption('PA');
    await page.waitForTimeout(150);
    check((await page.locator('.calc-net-amount').innerText()).trim() === '$1,846.77', 'Spanish calculator PA switch failed');
    check((await page.locator('.calc-local-grid').innerText()).toLowerCase().includes('impuesto local'), 'Spanish PA local field label missing');

    const esStates = [
      ['calculadora-de-cheque-california', '$1,847.88'],
      ['calculadora-de-cheque-nyc', '$1,756.69'],
      ['calculadora-de-cheque-nueva-jersey', '$1,854.06'],
      ['calculadora-de-cheque-georgia', '$1,854.33'],
      ['calculadora-de-cheque-arizona', '$1,898.96'],
      ['calculadora-de-cheque-pensilvania', '$1,846.77'],
      ['calculadora-de-cheque-carolina-del-norte', '$1,877.27'],
      ['calculadora-de-cheque-virginia', '$1,840.31'],
      ['calculadora-de-cheque-washington', '$1,907.73'],
      ['calculadora-de-cheque-massachusetts', '$1,823.15'],
      ['calculadora-de-cheque-maryland', '$1,773.45'],
      ['calculadora-de-cheque-connecticut', '$1,840.02'],
      ['calculadora-de-cheque-utah', '$1,838.00'],
      ['calculadora-de-cheque-iowa', '$1,872.58'],
      ['calculadora-de-cheque-kentucky', '$1,864.59'],
      ['calculadora-de-cheque-luisiana', '$1,885.21'],
      ['calculadora-de-cheque-nevada', '$1,940.69'],
      ['calculadora-de-cheque-tennessee', '$1,940.69'],
      ['calculadora-de-cheque-indiana', '$1,874.88'],
      ['calculadora-de-cheque-oklahoma', '$1,857.83'],
      ['calculadora-de-cheque-carolina-del-sur', '$1,856.02'],
      ['calculadora-de-cheque-alabama', '$1,844.06'],
      ['calculadora-de-cheque-kansas', '$1,842.68'],
    ];
    for (const [slug, expectedNet] of esStates) {
      await page.goto(`${base}/es/${slug}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.calc-net-amount');
      const net = (await page.locator('.calc-net-amount').innerText()).trim();
      check(net === expectedNet, `/es/${slug}/: expected ${expectedNet}, got ${net}`);
    }

    await page.goto(`${base}/es/guias/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('.hub-card').count()) === 15, 'Spanish guides hub should list 15 guides');
    await page.goto(`${base}/es/guias/que-es-fica-en-mi-cheque-de-pago/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('FICA'), 'Spanish FICA guide h1 mismatch');
    check((await page.locator('.faq-item').count()) >= 4, 'Spanish FICA guide missing FAQs');
    check((await page.locator('.related-card').count()) === 3, 'Spanish FICA guide missing related cards');
    const ficaHtml = await page.content();
    check(ficaHtml.includes('/es/guias/que-es-oasdi-en-mi-cheque-de-pago/'), 'Spanish guide cross-link missing');
    await page.goto(`${base}/es/guias/texas-vs-florida-vs-nyc-comparacion/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('Texas vs. Florida vs. NYC'), 'Spanish comparison guide h1 mismatch');
    await page.goto(`${base}/es/guias/que-significa-ytd-en-mi-cheque-de-pago/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('YTD'), 'Spanish YTD guide h1 mismatch');

    // Spanish tools hub + all 8 tools render localized UI with expected defaults
    await page.goto(`${base}/es/herramientas/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('.hub-card').count()) === 13, 'Spanish tools hub should list 13 tools');
    await page.goto(`${base}/es/calculadora-de-bonos/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.tool-big');
    check((await page.locator('.tool-big').innerText()).trim() === '$7,035.00', 'Spanish bonus tool default mismatch');
    check((await page.locator('.tool-panel-title').innerText()).toLowerCase().includes('datos del bono'), 'Spanish bonus tool label missing');
    await page.locator('.tool-panel input[type="number"]').first().fill('20000');
    await page.waitForTimeout(150);
    check((await page.locator('.tool-big').innerText()).trim() !== '$7,035.00', 'Spanish bonus tool did not recalculate');
    check((await page.locator('.nav-lang').getAttribute('href')) === '/bonus-tax-calculator/', 'Spanish tool language switch should point to English tool');

    const esTools = [
      ['comparar-ofertas-de-trabajo', '$2,710.79'],
      ['calculadora-de-pago-neto-deseado', '$62,000'],
      ['calculadora-de-salario-por-hora', '$52,000.00'],
      ['calculadora-de-aumento-de-sueldo', '$4,821.00'],
      ['calculadora-de-impuestos-1099', '$6,369.33'],
      ['calculadora-de-costo-de-empleador', '$81,022.50'],
      ['calculadora-de-401k', '$360.00'],
      ['calculadora-de-retencion-w4', '$190.46'],
      ['calculadora-de-horas-extra', '$61,750.00'],
      ['calculadora-de-finiquito', '$7,035.00'],
      ['calculadora-de-ahorro-hsa-fsa', '$884.25'],
      ['conversor-de-frecuencia-de-pago', '$50,458.00'],
    ];
    for (const [slug, expected] of esTools) {
      await page.goto(`${base}/es/${slug}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.tool-big');
      const value = (await page.locator('.tool-big').innerText()).trim();
      check(value === expected, `/es/${slug}/: expected ${expected}, got ${value}`);
    }

    // Spanish embed page
    const esEmbedCtx = await newPage({ width: 700, height: 600 });
    const esEmbedPage = esEmbedCtx.page;
    await esEmbedPage.goto(`${base}/es/embed/`, { waitUntil: 'domcontentloaded' });
    await esEmbedPage.waitForSelector('.embed-big');
    check((await esEmbedPage.locator('html').getAttribute('lang')) === 'es-US', 'Spanish embed lang mismatch');
    check((await esEmbedPage.locator('.embed-big').innerText()).trim() === '$1,940.69', 'Spanish embed default mismatch');
    check((await esEmbedPage.locator('.embed-result-label').innerText()).toLowerCase().includes('pago neto'), 'Spanish embed label missing');
    check((await esEmbedPage.locator('meta[name="robots"]').getAttribute('content'))?.includes('noindex'), 'Spanish embed should be noindex');
    await esEmbedCtx.context.close();

    await page.goto(`${base}/es/privacidad/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()) === 'Política de privacidad', 'Spanish privacy h1 mismatch');
    await page.goto(`${base}/es/metodologia/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()) === 'Sobre y metodología', 'Spanish methodology h1 mismatch');
    await page.goto(`${base}/es/contacto/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('Contacto'), 'Spanish contact h1 mismatch');
    await page.goto(`${base}/es/terminos/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()) === 'Términos de uso', 'Spanish terms h1 mismatch');
    await page.goto(`${base}/es/aviso-legal/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()) === 'Aviso legal', 'Spanish disclaimer h1 mismatch');
    await page.goto(`${base}/es/`, { waitUntil: 'domcontentloaded' });
    const esFooter = await page.locator('.site-footer').innerHTML();
    check(esFooter.includes('href="/es/terminos/"') && esFooter.includes('href="/es/aviso-legal/"'), 'Spanish footer missing localized legal links');
    check(!esFooter.includes('(inglés)'), 'Spanish footer should not show English-only labels');

    // Language switch from English home back to Spanish
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('.nav-lang').getAttribute('href')) === '/es/', 'English language switcher should link to Spanish home');
    await page.locator('.nav-lang').click();
    await page.waitForURL('**/es/');
    check((await page.locator('html').getAttribute('lang')) === 'es-US', 'Language switch did not load Spanish page');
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
    const extraTools = [
      ['w4-withholding-calculator', '$190.46'],
      ['overtime-pay-calculator', '$61,750.00'],
      ['severance-pay-calculator', '$7,035.00'],
      ['hsa-fsa-tax-savings-calculator', '$884.25'],
      ['pay-frequency-converter', '$50,458.00'],
    ];
    const allTools = [
      ...toolTests.map(([path, expected, replaceWith]) => [path.replace(/^\/|\/$/g, ''), expected, replaceWith]),
      ...extraTools,
    ];
    for (const [path, expected, inputNeedle] of allTools) {
      const { context, page } = await newPage();
      await page.goto(`${base}/${path}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.tool-big');
      await page.waitForTimeout(200);
      const value = (await page.locator('.tool-big').innerText()).trim();
      check(value === expected, `/${path}/: expected ${expected}, got ${value}`);
      if (inputNeedle) {
        const input = page.locator('.tool-panel input[type="number"]').first();
        await input.fill(inputNeedle.replace('%', ''));
        await page.waitForTimeout(200);
        check((await page.locator('.tool-big').innerText()).trim() !== expected, `/${path}/: input change did not update output`);
      }
      await context.close();
    }
  }

  /* 3. Guides hub and article links resolve */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/guides/`, { waitUntil: 'domcontentloaded' });
    const cards = await page.locator('.guide-card').count();
    check(cards === 15, `Guides hub expected 15 cards, got ${cards}`);
    const hrefs = await page.locator('.guide-card').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    for (const href of hrefs) {
      const response = await page.request.get(`${base}${href}`);
      check(response.ok(), `Guide link failed: ${href} (${response.status()})`);
    }

    await page.goto(`${base}/guides/w2-vs-1099-taxes/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('W-2 vs 1099'), 'W-2 vs 1099 guide h1 mismatch');
    check((await page.locator('.faq-item').count()) === 4, 'W-2 vs 1099 guide missing FAQs');

    await page.goto(`${base}/es/guias/w2-vs-1099-impuestos/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('h1').innerText()).includes('W-2 vs 1099'), 'Spanish W-2 vs 1099 guide h1 mismatch');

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

  /* 7. New SEO/UX features: feedback widget, site search, directory hubs, policies */
  {
    const { context, page } = await newPage();
    await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.feedback-widget');
    await page.locator('[data-feedback="yes"]').click();
    const feedbackEvents = await page.evaluate(() =>
      (window.dataLayer || []).filter((entry) => entry && entry.event === 'page_feedback'),
    );
    check(
      feedbackEvents.length === 1 && feedbackEvents[0].feedback === 'yes' && feedbackEvents[0].page_locale === 'en',
      'Feedback widget did not push page_feedback event',
    );
    check(await page.locator('[data-feedback-done]').isVisible(), 'Feedback thank-you message not shown');

    await page.goto(`${base}/search/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#site-search-input');
    await page.waitForTimeout(300);
    await page.locator('#site-search-input').fill('FICA');
    await page.waitForTimeout(200);
    check((await page.locator('.search-card').count()) >= 1, 'English site search returned no FICA results');
    check(
      (await page.locator('.search-card').first().getAttribute('href')) === '/guides/what-is-fica-on-my-paycheck/',
      'English site search top FICA result mismatch',
    );
    await page.locator('#site-search-input').fill('California');
    await page.waitForTimeout(200);
    check(
      (await page.locator('.search-card').first().getAttribute('href')) === '/california-paycheck-calculator/',
      'English site search California result mismatch',
    );

    await page.goto(`${base}/es/buscar/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#site-search-input');
    await page.waitForTimeout(300);
    await page.locator('#site-search-input').fill('FICA');
    await page.waitForTimeout(200);
    check(
      (await page.locator('.search-card').first().getAttribute('href')) === '/es/guias/que-es-fica-en-mi-cheque-de-pago/',
      'Spanish site search FICA result mismatch',
    );
    await page.locator('#site-search-input').fill('California');
    await page.waitForTimeout(200);
    check(
      (await page.locator('.search-card').first().getAttribute('href')) === '/es/calculadora-de-cheque-california/',
      'Spanish site search California result mismatch',
    );

    await page.goto(`${base}/calculators/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('.idx-card').count()) >= 39, 'English calculator directory should list calculators, tools and guides');
    await page.goto(`${base}/es/calculadoras/`, { waitUntil: 'domcontentloaded' });
    check((await page.locator('.idx-card').count()) >= 39, 'Spanish calculator directory should list calculators, tools and guides');

    for (const [path, expected] of [
      ['/updates/', 'Site updates'],
      ['/editorial-policy/', 'Editorial'],
      ['/es/actualizaciones/', 'Actualizaciones'],
      ['/es/politica-editorial/', 'Política editorial'],
    ]) {
      await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded' });
      check((await page.locator('h1').innerText()).includes(expected), `${path} h1 mismatch`);
    }

    const indexResponse = await page.request.get(`${base}/search-index.json`);
    check(indexResponse.ok(), 'search-index.json is not reachable');
    const searchIndex = await indexResponse.json();
    check(Array.isArray(searchIndex) && searchIndex.length >= 60, 'search-index.json has too few entries');
    check(
      searchIndex.some((item) => item.l === 'es' && item.p === '/es/calculadora-de-cheque-maryland/'),
      'search-index.json missing Spanish Maryland calculator',
    );
    check(
      searchIndex.some((item) => item.l === 'en' && item.p === '/connecticut-paycheck-calculator/') &&
        searchIndex.some((item) => item.l === 'es' && item.p === '/es/calculadora-de-cheque-kansas/'),
      'search-index.json missing new state calculators',
    );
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
    for (const path of ['/', '/connecticut-paycheck-calculator/', '/south-carolina-paycheck-calculator/', '/alabama-paycheck-calculator/', '/bonus-tax-calculator/', '/guides/', '/guides/texas-vs-florida-vs-nyc-paycheck-comparison/', '/guides/w2-vs-1099-taxes/', '/privacy-policy/', '/calculators/', '/search/', '/updates/', '/editorial-policy/', '/es/', '/es/guias/', '/es/guias/tabla-de-salario-por-hora/', '/es/guias/texas-vs-florida-vs-nyc-comparacion/', '/es/guias/hsa-vs-fsa-2027/', '/es/herramientas/', '/es/calculadora-de-bonos/', '/es/calculadora-de-pago-neto-deseado/', '/es/calculadora-de-cheque-maryland/', '/es/calculadora-de-cheque-indiana/', '/es/calculadora-de-cheque-carolina-del-sur/', '/es/privacidad/', '/es/embed/', '/es/calculadoras/', '/es/buscar/', '/es/actualizaciones/', '/es/politica-editorial/']) {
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
console.log('E2E smoke passed: English + Spanish calculators, guides, tools, consent banner, embed and mobile layout.');
