# Texas Paycheck Calculator

Free, independent **2027 paycheck calculators** for Texas, Florida, NYC, Illinois, Ohio, Michigan, Colorado, Oregon and a salary-focused ADP estimate. The site is fully static, privacy-first (all math runs in the browser) and built for GitHub Pages.

- **Live site:** https://texaspaycheckcalculator.github.io/
- **Repository:** https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io
- **Corrections / contact:** [GitHub Issues](https://github.com/texaspaycheckcalculator/texaspaycheckcalculator.github.io/issues)

> Estimates only â€” not tax, legal, payroll or financial advice. Not affiliated with ADP or any government agency.

## What is included

| URL | Primary keyword | Calculator |
| --- | --- | --- |
| `/` | texas paycheck calculator | Texas â€” federal tax + FICA only (no state income tax) |
| `/florida-paycheck-calculator/` | florida paycheck calculator | Florida â€” federal only |
| `/nyc-paycheck-calculator/` | nyc paycheck calculator | New York State + NYC resident tax + NY PFL + disability |
| `/illinois-paycheck-calculator/` | illinois paycheck calculator | 4.95% flat tax + IL-W-4 allowances |
| `/ohio-paycheck-calculator/` | ohio paycheck calculator | State withholding + city tax + school district tax |
| `/michigan-paycheck-calculator/` | michigan paycheck calculator | 4.25% flat tax + personal exemption + city tax |
| `/colorado-paycheck-calculator/` | colorado paycheck calculator | 2027 graduated brackets + FAMLI employee premium |
| `/oregon-paycheck-calculator/` | oregon paycheck calculator | Oregon brackets + federal subtraction + Paid Leave + transit tax + optional Portland-area taxes |
| `/adp-salary-paycheck-calculator/` | adp salary paycheck calculator | Independent salary calculator; 8 states + federal-only mode |

Trust pages: `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/` and a custom `404.html`.

### Calculator features

- Salary and hourly modes (hourly supports overtime at 1.5Ã— and double time at 2Ã—).
- Weekly, biweekly, semimonthly and monthly pay schedules.
- Single, married filing jointly, married filing separately and head of household.
- Traditional 401(k) percentage (capped at the 2027 $25,500 limit), Section 125 health insurance, HSA/FSA and post-tax deductions.
- Federal W-4 Steps 2, 3 and 4(a)â€“(c).
- State-specific fields: NYC residency selector and PFL/disability toggles, Ohio city/school rates, Michigan city rates, Portland-area local taxes.
- Live result card with take-home per paycheck and per year, stacked pay breakdown, keep rate, total taxes, tax on the next $100 and an itemized table.
- Copy link (inputs encoded in the URL, no server storage), copy summary and print view.
- Mobile sticky take-home bar and accessible navigation/FAQ disclosures.

## Tech stack

- [Astro 7](https://astro.build/) static site generation
- [Preact](https://preactjs.com/) island for the calculator (`src/components/calculator/Calculator.tsx`)
- Pure TypeScript tax engine (`src/lib/tax/`)
- Hand-written CSS with design tokens (`src/styles/global.css`, scoped component styles)
- Vitest unit tests for the tax engine
- `sharp` script for icons and Open Graph images
- GitHub Actions â†’ GitHub Pages

No backend, database or user accounts. The only third-party script is the Google Tag Manager container (`GTM-T4V92LRX`) loaded in `BaseLayout.astro`; analytics tags such as GA4 are managed inside that container. Calculator inputs stay in the browser and are not sent to the data layer.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321/
```

Other commands:

```bash
npm run build      # static production build in dist/
npm run preview    # preview the built site
npm test           # tax engine unit tests
npm run check      # Astro + TypeScript diagnostics
npm run og         # regenerate favicon PNGs and OG images (needs sharp)
```

`scripts/serve-dist.mjs` serves `dist/` with gzip like GitHub Pages and is handy for local Lighthouse runs:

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
    CalculatorPage.astro           Hero, calculator, quick answer, guide, FAQ, sources
    Header.astro / Footer.astro / Logo.astro / TrustLayout.astro
  data/
    site.ts                        Site metadata and calculator navigation
    common.ts                      Shared source links
    pages/*.ts                     Original SEO content for each calculator page
    calculator-pages.ts            Page registry
  layouts/BaseLayout.astro         Meta, canonical, Open Graph, JSON-LD
  lib/
    tax/
      rates2027.ts                 Federal + state 2027 rates, brackets, constants
      federal.ts                   IRS Pub 15-T worksheet, FICA
      states.ts                    State/local calculations
      engine.ts                    Orchestration, breakdown, marginal tax
      types.ts                     Input/result types
    shareState.ts                  URL-safe share encoding/validation
    examples.ts                    Build-time example tables
    defaults.ts, format.ts
  pages/
    index.astro                    Home = Texas
    [slug].astro                   Other calculator pages
    about/contact/privacy/terms/disclaimer, 404.astro
    sitemap.xml.ts, robots.txt.ts
public/
  favicon.svg, icon-512.png, apple-touch-icon.png, og/*.png, .nojekyll
tests/
  tax-engine.test.ts
scripts/
  generate-assets.mjs              Icons + OG images
  static-server.mjs, serve-dist.mjs   Local dist server with gzip for Lighthouse checks
```

## Tax engine notes (2027)

Every rate is centralized in `src/lib/tax/rates2027.ts` with the review date `2026-12-31` and surfaced in page sources. Key rules:

- **Federal:** IRS Publication 15-T (2027) percentage-method annual tables for standard and Step 2-checked W-4s, annualization and W-4 Steps 3/4. Social Security 6.2% up to $192,300 (max $11,922.60), Medicare 1.45%, Additional Medicare 0.9% above $200,000, 401(k) limit $25,500.
- **New York City:** 2027 NYS rates (3.8%â€“10.9%), NY standard deductions, NYC resident tax (3.078%â€“3.876%) on the same NY taxable income, optional Yonkers surcharge (16.75% of state tax), NY PFL 0.452% (max $451.81) and disability 0.5% (max $0.60/week).
- **Illinois:** 4.95% flat after $3,025 basic allowance per exemption (one single / two MFJ in the calculator).
- **Ohio:** 1.6% / 2.99% / 3.4% withholding bands after $650 per IT-4 exemption, optional city presets/custom rate and school district rate.
- **Michigan:** 4.25% flat after a $6,100 personal exemption per exemption, optional Detroit, Grand Rapids or custom city rate.
- **Colorado:** 2027 graduated withholding brackets 3.7%â€“8.4% after the $5,500/$11,000/$8,500 allowance, employee FAMLI 0.43% up to $192,300 (post-tax).
- **Oregon:** 2027 brackets after $3,000/$6,000 withholding standard deduction and federal tax subtraction (up to $9,000, phased down), $272/$544 credit, Paid Leave Oregon 0.6% (max $1,153.80), Statewide Transit Tax 0.1%, optional Metro SHS/PFA estimates for high earners.

Each calculation is an annualized estimate. Per-paycheck values are rounded to the cent; annual values use unrounded totals. Expected simplifications and limits are documented on `/about/#methodology` and on each page.

## SEO architecture

- One static, pre-rendered URL per keyword cluster with a unique title, meta description, H1, canonical, Open Graph image and JSON-LD (`Organization`, `WebSite`, `WebApplication`, `WebPage`, `FAQPage`, `BreadcrumbList`).
- Exact primary keywords in title/H1/URL; secondary variants from the keyword clusters are handled as H2/H3/FAQ on the same page rather than thin duplicate URLs.
- Home (`/`) is the Texas calculator and also exposes quick tabs for Florida and NYC.
- `sitemap.xml` and `robots.txt` are generated at build time from the page registry.
- `llms.txt` (concise AI index) and `llms-full.txt` (full guide + FAQ text) follow the [llmstxt.org](https://llmstxt.org/) convention for AI crawlers and assistants; both are generated from the same page data so they stay in sync with the site.
- Trust content (methodology, official sources, privacy, terms, disclaimer) supports finance/YMYL E-E-A-T.
- No competitor copy, images or branding were copied; all guide text and graphics are original.

### 2027 source review

Rates were reviewed on **December 31, 2026** against IRS Publication 15-T (2027), IRS Publication 15 (2027), SSA, IRS Notice 2026-66, and the relevant state revenue/workforce agencies. Update `rates2027.ts`, page copy, examples and the review date each tax year before the first January payrolls.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: installs dependencies, runs unit tests, builds the static site and deploys `dist/` through GitHub Pages. The repository name `texaspaycheckcalculator.github.io` makes the site root URL `https://texaspaycheckcalculator.github.io/`.

If a custom domain is added later, update `SITE_URL` in the workflow and `src/data/site.ts`, add `public/CNAME`, and update canonical/sitemap URLs before the first deploy on the new domain.

## Attribution & disclaimers

- â€œADPâ€ is used only to describe an independent calculator addressing common search queries. This project is **not affiliated with, endorsed by or connected to ADP**.
- Government sources are linked for verification; the site is not a government publication.
- The contact channel is the repository's GitHub Issues page; no personal tax information should be posted there.
