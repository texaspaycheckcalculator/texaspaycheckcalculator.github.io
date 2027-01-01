# Texas Paycheck Calculator

Free, independent **2027 paycheck calculators** for 18 state and city tax systems, 8 pay planning tools and 8 plain-English paycheck guides — plus a full **Spanish edition** at `/es/` with 18 localized state/city calculators, 8 Spanish tools, 8 Spanish guides, Spanish trust pages and a Spanish embeddable widget. The site is fully static, privacy-first (all math runs in the browser) and built for GitHub Pages.

- **Live site:** https://texaspaycheckcalculator.github.io/
- **Repository:** https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io
- **Corrections / contact:** [GitHub Issues](https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io/issues)

> Estimates only - not tax, legal, payroll or financial advice. Not affiliated with ADP or any government agency.

## What is included

### State and city paycheck calculators

| URL | Primary keyword | Calculator |
| --- | --- | --- |
| `/` | texas paycheck calculator | Texas - federal tax + FICA only (no state income tax) |
| `/florida-paycheck-calculator/` | florida paycheck calculator | Florida - federal only |
| `/nyc-paycheck-calculator/` | nyc paycheck calculator | New York State + NYC resident tax + NY PFL + disability |
| `/illinois-paycheck-calculator/` | illinois paycheck calculator | 4.95% flat tax + IL-W-4 allowances |
| `/ohio-paycheck-calculator/` | ohio paycheck calculator | State withholding + city tax + school district tax |
| `/michigan-paycheck-calculator/` | michigan paycheck calculator | 4.25% flat tax + personal exemption + city tax |
| `/colorado-paycheck-calculator/` | colorado paycheck calculator | 2027 graduated brackets + FAMLI employee premium |
| `/oregon-paycheck-calculator/` | oregon paycheck calculator | Oregon brackets + federal subtraction + Paid Leave + transit tax + optional Portland-area taxes |
| `/california-paycheck-calculator/` | california paycheck calculator | 1%-13.3% brackets + 1% surtax over $1M + 1.4% SDI (no cap) |
| `/new-jersey-paycheck-calculator/` | new jersey paycheck calculator | 1.4%-10.75% brackets + TDI, FLI, UI and WF/SWF worker deductions |
| `/georgia-paycheck-calculator/` | georgia paycheck calculator | 4.99% flat rate after $15,000 / $30,000 standard deduction |
| `/arizona-paycheck-calculator/` | arizona paycheck calculator | 2.5% flat rate after federal-matching standard deduction |
| `/pennsylvania-paycheck-calculator/` | pennsylvania paycheck calculator | 3.07% flat rate + editable local earned income tax |
| `/north-carolina-paycheck-calculator/` | north carolina paycheck calculator | 3.49% flat rate for 2027 after $12,750 / $25,500 deduction |
| `/virginia-paycheck-calculator/` | virginia paycheck calculator | 2%-5.75% brackets + $9,200 / $18,400 standard deduction |
| `/washington-paycheck-calculator/` | washington paycheck calculator | No income tax + PFML 0.8484% + WA Cares 0.58% |
| `/massachusetts-paycheck-calculator/` | massachusetts paycheck calculator | 5% flat tax + 4% surtax + 0.46% PFML |
| `/maryland-paycheck-calculator/` | maryland paycheck calculator | 2%-6.5% brackets + county tax input + new 0.45% FAMLI |
| `/adp-salary-paycheck-calculator/` | adp salary paycheck calculator | Independent salary calculator; 18 state/city calculators + federal-only mode |

### Tools

| URL | Tool |
| --- | --- |
| `/bonus-tax-calculator/` | Bonus tax / take-home with 22% federal supplemental rate and state taxes |
| `/compare-paycheck-offers/` | Compare two salary + state offers by annual take-home |
| `/target-take-home-pay-calculator/` | Work backward from desired net pay to required gross salary |
| `/hourly-to-salary-calculator/` | Hourly rate + overtime to weekly, biweekly, monthly, annual and net pay |
| `/pay-raise-calculator/` | Raise as a percent or dollar amount with take-home impact |
| `/1099-tax-calculator/` | Self-employment tax, income tax and quarterly set-aside |
| `/employer-payroll-tax-calculator/` | Employer FICA, FUTA and state unemployment cost |
| `/401k-calculator/` | 401(k) deferral, tax savings and take-home impact |

### Guides and trust pages

- Guides hub: `/guides/` and 8 guides (`hourly-to-salary-chart`, `what-is-fica-on-my-paycheck`, `what-is-oasdi-on-my-paycheck`, `what-is-fit-on-my-paycheck`, `how-many-paychecks-in-a-year`, `how-much-tax-is-taken-out-of-my-paycheck`, `what-does-ytd-mean-on-a-paycheck`, `texas-vs-florida-vs-nyc-paycheck-comparison`).
- Trust pages: `/about/` (methodology), `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`.
- Embeddable widget: `/embed/` (noindex, no analytics, iframe-friendly).
- Custom `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`.

### Spanish edition (`/es/`)

- Spanish home `/es/` = **Calculadora de cheque de pago de Texas**, with quick Texas / Florida / NYC tabs and a fully translated calculator UI (labels, state-specific fields, breakdown, result card, warnings, share summary and PNG result card).
- 17 more Spanish state/city calculators at `/es/calculadora-de-cheque-{estado}/` (e.g. `/es/calculadora-de-cheque-california/`, `/es/calculadora-de-cheque-nueva-jersey/`, `/es/calculadora-de-cheque-maryland/`), built from `src/data/es/` with all dollar figures computed by the same 2027 tax engine.
- Spanish tools hub `/es/herramientas/` and all 8 tools fully localized in UI + page content: bonos, comparar ofertas, pago neto deseado, salario por hora, aumento de sueldo, impuestos 1099, costo de empleador y 401(k) (`src/components/tools/ToolIslandEs.tsx`, `src/data/es/tools.ts`).
- Spanish guides hub `/es/guias/` and all 8 guides translated/adapted: tabla de salario por hora, qué es FICA, qué es OASDI, qué es FIT, qué significa YTD, cuánto impuesto se quita, cuántos cheques de pago hay en un año y Texas vs. Florida vs. NYC.
- Spanish trust pages: `/es/metodologia/`, `/es/privacidad/`, `/es/contacto/`, `/es/terminos/` and `/es/aviso-legal/`.
- Spanish embeddable widget at `/es/embed/` (`EmbedWidgetEs.tsx`, noindex, no analytics, iframe-friendly).
- Language switcher (`ES` / `EN`) in the header and mobile menu, `lang="es-US"`, `es_US` Open Graph locale and `hreflang` pairs (`en-US`, `es-US`, `x-default`) generated in `BaseLayout.astro` from the route map in `src/lib/i18n.ts` — including all 8 tools and all 8 guides.
- Spanish nav, footer, consent banner, privacy policy and cookie-settings button are localized. Spanish pages are listed in `sitemap.xml` (82 indexable URLs total) and in a dedicated section of `llms.txt`.

### Calculator features

- Salary and hourly modes (hourly supports overtime at 1.5x and double time at 2x).
- Weekly, biweekly, semimonthly and monthly pay schedules.
- Single, married filing jointly, married filing separately and head of household.
- Traditional 401(k) percentage (capped at the 2027 $25,500 limit), Section 125 health insurance, HSA/FSA and post-tax deductions.
- Federal W-4 Steps 2, 3 and 4(a)-(c).
- State-specific fields: NYC residency/PFL/disability, Ohio city and school rates, Michigan city rates, Oregon local taxes, Pennsylvania local EIT and Maryland county rate.
- Live result card with take-home per paycheck and per year, stacked pay breakdown, keep rate, total taxes, tax on the next $100 and an itemized table.
- Copy link (inputs encoded in the URL, no server storage), copy summary, print view and client-side PNG result download.
- Mobile sticky take-home bar and accessible navigation/FAQ disclosures.

## Privacy, consent and analytics

- No backend, database or user accounts. Calculator inputs stay in the browser.
- Google Tag Manager container `GTM-T4V92LRX` is the only third-party script; direct GA4 tags are not loaded (GA4 runs inside GTM to avoid double counting).
- **Google Consent Mode v2** defaults `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization` to `denied` before GTM loads. A cookie banner lets visitors accept analytics or reject non-essential storage; the choice is stored in `localStorage` under `tpc_consent_v1` and can be changed from **Cookie settings** in the footer or privacy policy.
- Interaction events pushed to the data layer contain only generic labels (calculator state, tool name, action name) - never salary or deduction amounts.
- The `/embed/` widget loads no GTM or analytics scripts.
- The Google tag `<noscript>` iframe was removed so tracking does not bypass consent when JavaScript is disabled.

## Tech stack

- [Astro 7](https://astro.build/) static site generation
- [Preact](https://preactjs.com/) islands for the calculators, tools and embed widget
- Pure TypeScript tax engine (`src/lib/tax/`)
- Hand-written CSS with design tokens (`src/styles/global.css`, scoped component styles)
- Vitest unit tests for the tax engine and tools
- `sharp` script for icons and Open Graph images
- Playwright (`playwright-core`) browser smoke tests
- GitHub Actions: deploy, static validation, E2E smoke tests and weekly tax source monitor

## Local development

```bash
npm install
npm run dev        # http://localhost:4321/
```

Other commands:

```bash
npm run build        # static production build in dist/
npm run preview      # preview the built site
npm test             # tax engine + tools unit tests
npm run check        # Astro + TypeScript diagnostics (astro check)
npm run og           # regenerate favicon PNGs and OG images (needs sharp)
npm run validate     # static validation of dist/ (run after build)
npm run test:e2e     # Playwright smoke tests against dist/
npm run check:sources # fetch official sources and compare hashes
```

For local E2E tests, the script uses `CHROME_PATH` if set, otherwise Windows Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`, otherwise the `chrome` channel. `scripts/serve-dist.mjs` serves `dist/` with gzip like GitHub Pages for local Lighthouse runs:

```bash
npm run build
node scripts/serve-dist.mjs 4321
```

## Project structure

```text
src/
  components/
    calculator/Calculator.tsx      Preact calculator island
    calculator/calculator.css      Island styles and responsive rules
    tools/ToolIsland.tsx           8 tool UIs in one Preact island (English)
    tools/ToolIslandEs.tsx         Spanish tool island
    tools/tools.css                Tool styles
    embed/EmbedWidget.tsx          Embeddable widget island (English)
    embed/EmbedWidgetEs.tsx        Embeddable widget island (Spanish)
    CalculatorPage.astro           Calculator page shell, calculator island, guide, FAQ, schema
    EditorialPage.astro            Tool and guide page shell
    ConsentBanner.astro            Consent Mode v2 cookie banner + footer settings hook
    Header.astro / Footer.astro / Logo.astro / TrustLayout.astro
  data/
    site.ts                        Site metadata, calculator nav, tool/guide nav
    tools.ts                       8 tool landing pages + FAQs + content
    guides.ts                      8 paycheck guides + FAQs + content
    statePageBuilder.ts            Builds state calculator pages from configs
    pages/*.ts                     Calculator page data for all 18 state/city pages
    calculator-pages.ts            Page registry
    es/
      statePageBuilderEs.ts        Spanish state page builder (shared 2027 engine)
      states-1.ts / -2.ts / -3.ts  18 Spanish state calculator configs
      guides.ts                    8 Spanish guides
      tools.ts                     8 Spanish tool pages
      index.ts                     Spanish page registry
  layouts/BaseLayout.astro         Meta, canonical, OG, hreflang, Consent Mode, GTM, JSON-LD
  layouts/EmbedLayout.astro        Minimal layout for /embed/
  lib/
    tax/
      rates2027.ts                 Federal + state 2027 rates, brackets, constants
      federal.ts                   IRS Pub 15-T worksheet, FICA
      states.ts                    State/local calculations and payroll deductions
      engine.ts                    Orchestration, breakdown, marginal tax
      types.ts                     Input/result types
    i18n.ts                        Locale type, EN→ES route/hreflang map, ES state nav, tax labels and EN/ES UI dictionaries
    tools.ts                       Pure calculations for the 8 tools
    track.ts                       Generic dataLayer event helper
    imageCard.ts                   Canvas PNG result card generator
    shareState.ts                  URL-safe share encoding/validation
    examples.ts                    Build-time example and state comparison tables
    llms.ts                        llms.txt / llms-full.txt generator
  pages/
    index.astro                    Home = Texas
    [slug].astro                   Calculator + tool dynamic route
    guides/                        Guide hub + guide pages
    es/                            Spanish home, [slug] state calculators + tools, guias/ hub + guides, herramientas/ hub, embed/, metodologia, privacidad, contacto
    embed/index.astro              Embed widget page + embed code
    about/contact/privacy/terms/disclaimer, 404.astro
    sitemap.xml.ts, robots.txt.ts, llms*.txt.ts
public/
  favicon.svg, icon-512.png, apple-touch-icon.png, og/*.png, .nojekyll
tests/
  tax-engine.test.ts
  tools.test.ts
scripts/
  generate-assets.mjs              Icons + OG images
  validate-dist.mjs                Static validation (links, schema, consent, sitemap)
  e2e-smoke.mjs                    Playwright browser smoke tests
  check-tax-sources.mjs            Source monitor + report generator
  tax-sources.json                 Monitored official URLs + hashes
  static-server.mjs, serve-dist.mjs
.github/workflows/
  deploy.yml                       Tests, build, validate, E2E, Pages deploy
  tax-monitor.yml                  Weekly source monitor -> GitHub issue for manual review
```

## Tax engine notes (2027)

Every rate is centralized in `src/lib/tax/rates2027.ts` with the review date `2027-01-01` and surfaced in page sources. Key rules:

- **Federal:** IRS Publication 15-T (2027) percentage-method annual tables for standard and Step 2-checked W-4s, annualization and W-4 Steps 3/4. Social Security 6.2% up to $192,300 (max $11,922.60), Medicare 1.45%, Additional Medicare 0.9% above $200,000, 401(k) limit $25,500.
- **New York City:** 2027 NYS rates (3.8%-10.9%), NY standard deductions, NYC resident tax (3.078%-3.876%) on the same NY taxable income, optional Yonkers surcharge (16.75% of state tax), NY PFL 0.452% (max $451.81) and disability 0.5% (max $0.60/week).
- **Illinois:** 4.95% flat after $3,025 basic allowance per exemption (one single / two MFJ in the calculator).
- **Ohio:** 1.6% / 2.99% / 3.4% withholding bands after $650 per IT-4 exemption, optional city presets/custom rate and school district rate.
- **Michigan:** 4.25% flat after a $6,100 personal exemption per exemption, optional Detroit, Grand Rapids or custom city rate.
- **Colorado:** 2027 graduated withholding brackets 3.7%-8.4% after the $5,500/$11,000/$8,500 allowance, employee FAMLI 0.43% up to $192,300 (post-tax).
- **Oregon:** 2027 brackets after $3,000/$6,000 withholding standard deduction and federal tax subtraction (up to $9,000, phased down), $272/$544 credit, Paid Leave Oregon 0.6% (max $1,153.80), Statewide Transit Tax 0.1%, optional Metro SHS/PFA estimates for high earners.
- **California:** 1%-12.3% brackets plus 1% Mental Health Services surtax over $1,000,000 (13.3% top), $5,900/$11,800 standard deduction, $158/$316 exemption credit, SDI 1.4% on all wages with no cap. Head of household uses the joint schedule as an estimate.
- **New Jersey:** 1.4%-10.75% brackets after $1,000/$2,000/$1,500 standard deduction; worker TDI 0.24% and FLI 0.24% on wages up to $177,100; UI 0.3825% and WF/SWF 0.0425% on wages up to $46,400.
- **Georgia:** 4.99% flat rate after $15,000 single / $30,000 joint standard deduction.
- **Arizona:** 2.5% flat rate after standard deduction matching federal 2027 ($16,600 single, $24,925 HOH, $33,200 joint).
- **Pennsylvania:** 3.07% flat on gross wages (no standard deduction; generally no 401(k) deduction for PA tax), plus editable local earned income tax.
- **North Carolina:** 3.49% flat rate for 2027 after $12,750 single / $19,125 HOH / $25,500 joint standard deduction.
- **Virginia:** 2% / 3% / 5% / 5.75% brackets after $9,200/$18,400 standard deduction and $930/$1,860 personal exemption.
- **Washington:** no wage income tax; 0.8484% employee PFML share up to $192,300 and 0.58% WA Cares with no cap.
- **Massachusetts:** 5% flat after $4,400/$6,800/$8,800 personal exemption, 4% surtax above the 2027 draft threshold of $1,143,700, and 0.46% employee PFML up to $192,300.
- **Maryland:** 2%-6.5% brackets after $3,500/$7,000 standard deduction and $3,200 personal exemption per taxpayer, editable county tax (default 3.0%, range 2.25%-3.3%) and 0.45% employee FAMLI up to $192,300 starting January 1, 2027.

Each calculation is an annualized estimate. Per-paycheck values are rounded to the cent; annual values use unrounded totals. Expected simplifications and limits are documented on `/about/#methodology` and on each page.

## Source monitor (manual review only)

`.github/workflows/tax-monitor.yml` runs every Monday and on demand:

1. Fetches the official sources listed in `scripts/tax-sources.json`.
2. Normalizes HTML text (or hashes PDF bytes) and compares SHA-256 hashes with the committed baseline.
3. Writes `tax-source-report.md` / `.json`, appends the report to the workflow summary and uploads it as an artifact.
4. If any hash changed (or a new source lacks a baseline), opens or updates a GitHub issue labeled `tax-source-change`.

The workflow **never edits rates or publishes changes automatically**. A human reviews the official source, then updates `rates2027.ts`, page copy, tests and the review date. To refresh the baseline after a reviewed update, run `node scripts/check-tax-sources.mjs --update-baseline`.

## SEO architecture

- One static, pre-rendered URL per keyword cluster with a unique title, meta description, H1, canonical, Open Graph image and JSON-LD (`Organization`, `WebSite`, `WebApplication` or `Article`, `WebPage`, `FAQPage`, `BreadcrumbList`).
- Exact primary keywords in title/H1/URL; secondary variants are handled as H2/H3/FAQ on the same page rather than thin duplicate URLs.
- Home (`/`) is the Texas calculator and also exposes quick tabs for Florida and NYC.
- `sitemap.xml` and `robots.txt` are generated at build time from the page registry.
- `llms.txt` (concise AI index) and `llms-full.txt` (full guide + FAQ text) follow the [llmstxt.org](https://llmstxt.org/) convention for AI crawlers and assistants; both are generated from the same page data.
- Trust content (methodology, official sources, privacy, terms, disclaimer) supports finance/YMYL E-E-A-T.
- No competitor copy, images or branding were copied; all guide text and graphics are original.

### Validation gates

`npm run validate` checks built HTML for:

- required files, full sitemap coverage and every expected English + Spanish route,
- title, meta description, canonical, exactly one H1 and parseable JSON-LD on every page,
- `hreflang` pairs between English and Spanish equivalents (`en-US`, `es-US`, `x-default`) and `lang="es-US"` on every Spanish page,
- internal links/assets (including guide, tool and state cross-links) and local OG images,
- GTM presence, Consent Mode default appearing before GTM loads, and no direct GA4 `gtag/js` script.

`npm run test:e2e` drives Chrome through the English and Spanish editions (state switching, localized calculator/tool labels, consent banner, language switcher, Spanish guides and trust pages, Spanish tools and embed), all 8 English tools, guide hub and guides, embed widget, new state calculators and mobile overflow/navigation.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: installs dependencies, runs unit tests, builds the static site, validates `dist/`, installs Chrome and runs the Playwright smoke suite, then deploys `dist/` through GitHub Pages. The repository name `texaspaycheckcalculator.github.io` makes the site root URL `https://texaspaycheckcalculator.github.io/`.

If a custom domain is added later, update `SITE_URL` in the workflow and `src/data/site.ts`, add `public/CNAME`, and update canonical/sitemap URLs before the first deploy on the new domain.

## Attribution and disclaimers

- "ADP" is used only to describe an independent calculator addressing common search queries. This project is **not affiliated with, endorsed by or connected to ADP**.
- Government sources are linked for verification; the site is not a government publication.
- The contact channel is the repository's GitHub Issues page; no personal tax information should be posted there.
