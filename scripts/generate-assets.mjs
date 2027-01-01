import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const ogDir = path.join(publicDir, 'og');
await mkdir(ogDir, { recursive: true });

const PAPER = '#F3EEE3';
const INK = '#14181C';
const INK2 = '#2D3437';
const MUTED = '#61625B';
const ACCENT = '#D84A24';
const ACCENT_DARK = '#A53212';
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, Helvetica, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const OG_PAGES = [
  {
    file: 'home.png',
    badge: 'TX',
    line1: 'Texas Paycheck',
    line2: 'Calculator',
    sub1: 'See your 2027 take-home pay after federal taxes,',
    sub2: 'Social Security and Medicare. No state wage tax.',
    keep: '84.1%',
    meta: 'No. 01 / Texas',
  },
  {
    file: 'florida-paycheck-calculator.png',
    badge: 'FL',
    line1: 'Florida Paycheck',
    line2: 'Calculator',
    sub1: 'No state income tax. Estimate your 2027 take-home',
    sub2: 'pay after federal tax, Social Security and Medicare.',
    keep: '84.1%',
    meta: 'No. 02 / Florida',
  },
  {
    file: 'nyc-paycheck-calculator.png',
    badge: 'NYC',
    line1: 'NYC Paycheck',
    line2: 'Calculator',
    sub1: 'Federal, New York State and NYC resident tax,',
    sub2: 'plus Paid Family Leave and disability in one view.',
    keep: '76.1%',
    meta: 'No. 03 / New York City',
  },
  {
    file: 'illinois-paycheck-calculator.png',
    badge: 'IL',
    line1: 'Illinois Paycheck',
    line2: 'Calculator',
    sub1: 'The 4.95% flat tax and 2027 IL-W-4 allowances,',
    sub2: 'worked through in plain English.',
    keep: '79.4%',
    meta: 'No. 04 / Illinois',
  },
  {
    file: 'ohio-paycheck-calculator.png',
    badge: 'OH',
    line1: 'Ohio Paycheck',
    line2: 'Calculator',
    sub1: 'State withholding, city income tax and school',
    sub2: 'district tax in one clean 2027 estimate.',
    keep: '81.7%',
    meta: 'No. 05 / Ohio',
  },
  {
    file: 'michigan-paycheck-calculator.png',
    badge: 'MI',
    line1: 'Michigan Paycheck',
    line2: 'Calculator',
    sub1: '4.25% state tax, the $6,100 exemption and',
    sub2: 'Detroit or Grand Rapids city tax if it applies.',
    keep: '80.3%',
    meta: 'No. 06 / Michigan',
  },
  {
    file: 'colorado-paycheck-calculator.png',
    badge: 'CO',
    line1: 'Colorado Paycheck',
    line2: 'Calculator',
    sub1: 'The new 2027 graduated tax schedule and the',
    sub2: '0.43% employee FAMLI premium, together.',
    keep: '80.1%',
    meta: 'No. 07 / Colorado',
  },
  {
    file: 'oregon-paycheck-calculator.png',
    badge: 'OR',
    line1: 'Oregon Paycheck',
    line2: 'Calculator',
    sub1: 'Oregon income tax, Paid Leave, transit tax and',
    sub2: 'optional Portland-area local taxes.',
    keep: '76.8%',
    meta: 'No. 08 / Oregon',
  },
  {
    file: 'adp-salary-paycheck-calculator.png',
    badge: 'ADP',
    line1: 'ADP Salary',
    line2: 'Paycheck Calculator',
    sub1: 'Independent 2027 salary-to-take-home estimate.',
    sub2: 'Eight states plus a federal-only mode. Not affiliated with ADP.',
    keep: '84.1%',
    meta: 'No. 09 / Salary desk',
  },
  {
    file: 'default.png',
    badge: '2027',
    line1: 'Free Paycheck',
    line2: 'Calculators',
    sub1: 'Texas, Florida, NYC, Illinois, Ohio, Michigan,',
    sub2: 'Colorado, Oregon and a salary-focused estimate.',
    keep: '2027',
    meta: 'The Paycheck Desk',
  },
];

function ogSvg(page) {
  const es = page.locale === 'es';
  const maxLen = Math.max(page.line1.length, page.line2.length);
  const titleSize = maxLen > 19 ? 64 : maxLen > 15 ? 72 : 80;
  const badgeWidth = page.badge.length > 2 ? 72 : 58;
  const sub2Size = page.sub2.length > 52 ? 20 : 22;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="${INK}" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect width="1200" height="630" fill="url(#grid)"/>

  <!-- Masthead -->
  <rect width="1200" height="50" fill="${INK}"/>
  <text x="56" y="31" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="2.2" fill="${PAPER}">THE PAYCHECK DESK</text>
  <text x="1144" y="31" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="1.4" fill="#C9C2B3">${es ? 'AÑO FISCAL 2027  /  FUENTES REVISADAS 1 ENE 2027' : 'TAX YEAR 2027  /  SOURCES REVIEWED DEC 31, 2026'}</text>

  <!-- Left editorial block -->
  <text x="60" y="116" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="2.4" fill="${ACCENT_DARK}">${es ? 'CALCULADORA GRATIS 2027  /  ' : 'FREE 2027 PAYCHECK CALCULATOR  /  '}${esc(page.badge)}</text>
  <text x="58" y="218" font-family="${SERIF}" font-size="${titleSize}" font-weight="700" letter-spacing="-2.8" fill="${INK}">${esc(page.line1)}</text>
  <text x="58" y="${218 + titleSize + 6}" font-family="${SERIF}" font-size="${titleSize}" font-weight="700" font-style="italic" letter-spacing="-2.8" fill="${ACCENT}">${esc(page.line2)}</text>

  <line x1="60" y1="378" x2="750" y2="378" stroke="${INK}" stroke-width="1.5"/>
  <text x="60" y="420" font-family="${SANS}" font-size="22" font-weight="500" fill="${INK2}">${esc(page.sub1)}</text>
  <text x="60" y="452" font-family="${SANS}" font-size="${sub2Size}" font-weight="500" fill="${INK2}">${esc(page.sub2)}</text>

  <!-- Bottom bar -->
  <rect x="60" y="536" width="${badgeWidth}" height="38" fill="${INK}"/>
  <text x="${60 + badgeWidth / 2}" y="562" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="700" letter-spacing="1" fill="${PAPER}">${esc(page.badge)}</text>
  <text x="${60 + badgeWidth + 18}" y="562" font-family="${MONO}" font-size="13" letter-spacing="0.9" fill="${MUTED}">${es ? 'SIN REGISTRO  ·  PRIVADO  ·  CÁLCULO EN TU NAVEGADOR' : 'NO SIGNUP  ·  PRIVATE BY DESIGN  ·  BROWSER-ONLY MATH'}</text>
  <text x="1144" y="592" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="0.8" fill="${ACCENT_DARK}">texaspaycheckcalculator.github.io</text>

  <!-- Pay stub card -->
  <g transform="rotate(-2.2 1000 310)">
    <rect x="860" y="120" width="294" height="372" fill="${ACCENT}" transform="translate(8 8)"/>
    <rect x="860" y="120" width="294" height="372" fill="${INK}" stroke="${INK}" stroke-width="1.5"/>
    <text x="884" y="154" font-family="${MONO}" font-size="11.5" letter-spacing="1.8" fill="#BFB7A7">${esc(page.meta).toUpperCase()}</text>
    <text x="1130" y="154" text-anchor="end" font-family="${MONO}" font-size="11.5" letter-spacing="1.4" fill="#F29A7C">2027</text>
    <line x1="884" y1="170" x2="1130" y2="170" stroke="${PAPER}" stroke-opacity="0.32" stroke-dasharray="4 4"/>

    <text x="884" y="198" font-family="${MONO}" font-size="10.5" letter-spacing="1.6" fill="#BFB7A7">${es ? 'PAGO NETO ESTIMADO' : 'ESTIMATED TAKE-HOME'}</text>
    <text x="882" y="262" font-family="${SANS}" font-size="62" font-weight="800" letter-spacing="-3.4" fill="#FFFDF8">${esc(page.keep)}</text>
    <text x="884" y="288" font-family="${SANS}" font-size="${(page.keepLabel || 'of gross pay kept').length > 28 ? 12.5 : 15}" fill="#BFB7A7">${esc(page.keepLabel || 'of gross pay kept')}</text>

    <rect x="884" y="312" width="246" height="12" fill="${PAPER}" fill-opacity="0.14"/>
    <rect x="884" y="312" width="160" height="12" fill="#2A9D78"/>
    <rect x="1046" y="312" width="34" height="12" fill="#E4572E"/>
    <rect x="1082" y="312" width="26" height="12" fill="#E2A63D"/>
    <rect x="1110" y="312" width="20" height="12" fill="#6B9BCC"/>

    <text x="884" y="356" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="${PAPER}">■ ${es ? 'PAGO NETO' : 'TAKE-HOME'}</text>
    <text x="1130" y="356" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">${es ? 'EST.' : 'EST.'}</text>
    <line x1="884" y1="372" x2="1130" y2="372" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="398" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="#E4572E">■ ${es ? 'FEDERAL' : 'FEDERAL'}</text>
    <text x="1130" y="398" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">${es ? 'RETENIDO' : 'WITHHELD'}</text>
    <line x1="884" y1="414" x2="1130" y2="414" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="440" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="#E2A63D">■ FICA</text>
    <text x="1130" y="440" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">6.2% + 1.45%</text>
    <line x1="884" y1="456" x2="1130" y2="456" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="478" font-family="${MONO}" font-size="10" letter-spacing="1.2" fill="#8F897C">${es ? 'REGLAS 2027' : 'UPDATED FOR 2027 RULES'}</text>
  </g>
</svg>`;
}

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="36" fill="${INK}"/>
  <path d="M112 158h288M112 256h168M112 354h102" stroke="${PAPER}" stroke-width="42" stroke-linecap="square"/>
  <circle cx="346" cy="346" r="94" fill="${ACCENT}"/>
  <path d="M299 347l30 30 52-60" fill="none" stroke="${PAPER}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

await sharp(Buffer.from(ICON_SVG)).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
await sharp(Buffer.from(ICON_SVG)).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
await sharp(Buffer.from(ICON_SVG)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
await sharp(Buffer.from(ICON_SVG)).resize(48, 48).png().toFile(path.join(publicDir, 'favicon-48.png'));

const EXTRA_OG_PAGES = [
  { file: 'bonus-tax-calculator.png', badge: 'BONUS', line1: 'Bonus Tax', line2: 'Calculator', sub1: 'See what a 2027 bonus keeps after the 22%', sub2: 'federal rate, FICA and state withholding.', keep: '70.4%', keepLabel: 'of a separate bonus kept in Texas', meta: 'Tools / Bonus' },
  { file: 'compare-paycheck-offers.png', badge: 'OFFERS', line1: 'Compare Paycheck', line2: 'Offers', sub1: 'Two jobs or two states, side by side after', sub2: 'federal, state, local and payroll taxes.', keep: '$2,711', keepLabel: 'more take-home: $70k TX vs $75k NYC', meta: 'Tools / Offers' },
  { file: 'target-take-home-pay-calculator.png', badge: 'TARGET', line1: 'Target Take-Home', line2: 'Pay Calculator', sub1: 'Enter the net pay you need each payday and', sub2: 'work backward to the gross salary required.', keep: '$62K', keepLabel: 'salary for $2,000 biweekly net in Texas', meta: 'Tools / Target' },
  { file: 'hourly-to-salary-calculator.png', badge: 'HOURLY', line1: 'Hourly to Salary', line2: 'Calculator', sub1: 'Turn an hourly rate into yearly, monthly', sub2: 'and biweekly pay — with overtime included.', keep: '$52K', keepLabel: '$25/hour at 40 hours over 52 weeks', meta: 'Tools / Hourly' },
  { file: 'pay-raise-calculator.png', badge: 'RAISE', line1: 'Pay Raise', line2: 'Calculator', sub1: 'See how much of a 2027 raise reaches your', sub2: 'bank account after federal and state taxes.', keep: '+$4,821', keepLabel: 'take-home from a 10% raise on $60k (TX)', meta: 'Tools / Raise' },
  { file: '1099-tax-calculator.png', badge: '1099', line1: '1099 Tax', line2: 'Calculator', sub1: 'Estimate self-employment tax, income tax', sub2: 'and the quarterly set-aside for 2027.', keep: '$25,477', keepLabel: 'total tax on $100,000 profit (TX)', meta: 'Tools / 1099' },
  { file: 'employer-payroll-tax-calculator.png', badge: 'EMPLOYER', line1: 'Employer Payroll', line2: 'Cost Calculator', sub1: 'Salary plus employer FICA, FUTA and state', sub2: 'unemployment tax — the true cost of a hire.', keep: '8.0%', keepLabel: 'payroll tax overhead on a $75k salary', meta: 'Tools / Employer' },
  { file: '401k-calculator.png', badge: '401(K)', line1: '401(k) Take-Home', line2: 'Pay Calculator', sub1: 'See the tax saving and the change in take-home', sub2: 'pay from a 2027 traditional 401(k) deferral.', keep: '$360', keepLabel: 'tax saved by 5% on $60,000 in Texas', meta: 'Tools / 401(k)' },
  { file: 'guides.png', badge: 'GUIDES', line1: 'Paycheck Guides', line2: '& Research Desk', sub1: 'Plain-English 2027 guides to FICA, OASDI, FIT,', sub2: 'pay schedules, hourly pay and state comparisons.', keep: '15', keepLabel: 'guides with clear worked examples', meta: 'Guides / Index' },
  { file: 'hourly-to-salary-chart.png', badge: 'GUIDE', line1: 'Hourly to Salary', line2: 'Chart (2027)', sub1: 'Convert $15 to $60 an hour into weekly,', sub2: 'biweekly, monthly and yearly pay.', keep: '$52K', keepLabel: '$25/hour full-time before taxes', meta: 'Guide / Hourly' },
  { file: 'what-is-fica-on-my-paycheck.png', badge: 'GUIDE', line1: 'What Is FICA', line2: 'on My Paycheck?', sub1: '2027 Social Security and Medicare rates,', sub2: 'wage base and worked paycheck examples.', keep: '7.65%', keepLabel: 'employee FICA rate on most wages', meta: 'Guide / FICA' },
  { file: 'what-is-oasdi-on-my-paycheck.png', badge: 'GUIDE', line1: 'What Is OASDI', line2: 'on My Paycheck?', sub1: 'The Social Security line on your pay stub,', sub2: 'the $192,300 wage base and 2027 examples.', keep: '6.2%', keepLabel: 'Social Security rate up to $192,300', meta: 'Guide / OASDI' },
  { file: 'what-is-fit-on-my-paycheck.png', badge: 'GUIDE', line1: 'What Is FIT', line2: 'on My Paycheck?', sub1: 'Federal income tax withheld: how it differs', sub2: 'from FICA and how your W-4 sets the amount.', keep: 'FIT', keepLabel: 'federal income tax withheld from pay', meta: 'Guide / FIT' },
  { file: 'how-many-paychecks-in-a-year.png', badge: 'GUIDE', line1: 'How Many Paychecks', line2: 'in a Year?', sub1: '2027 pay schedules: 53 Fridays for weekly', sub2: 'pay, 26 or 27 biweekly checks, 24 or 12.', keep: '53', keepLabel: 'Fridays in 2027 — weekly-pay checks', meta: 'Guide / Pay schedule' },
  { file: 'how-much-tax-is-taken-out-of-my-paycheck.png', badge: 'GUIDE', line1: 'How Much Tax Is', line2: 'Taken Out?', sub1: 'Effective 2027 tax rates at $40,000 to', sub2: '$100,000, with state comparisons.', keep: '15.9%', keepLabel: 'taxes on $60,000 in Texas (single)', meta: 'Guide / Taxes' },
  { file: 'what-does-ytd-mean-on-a-paycheck.png', badge: 'GUIDE', line1: 'What Does YTD', line2: 'Mean on a Pay Stub?', sub1: 'Year-to-date gross, tax and 401(k) totals —', sub2: 'why they matter and how to spot mistakes.', keep: 'YTD', keepLabel: 'year-to-date totals since January 1', meta: 'Guide / Pay stub' },
  { file: 'texas-vs-florida-vs-nyc-paycheck-comparison.png', badge: 'GUIDE', line1: 'Texas vs Florida', line2: 'vs NYC Paychecks', sub1: 'The same salary in three places - and the', sub2: 'NYC salary needed to match Texas take-home.', keep: '$4,784', keepLabel: 'less take-home in NYC on a $60k salary', meta: 'Guide / States' },
  { file: 'california-paycheck-calculator.png', badge: 'CA', line1: 'California Paycheck', line2: 'Calculator', sub1: '1%-13.3% brackets, 1.4% SDI and federal', sub2: 'withholding in one 2027 take-home estimate.', keep: '80.1%', keepLabel: 'of $60,000 kept in California (single)', meta: 'No. 10 / California' },
  { file: 'new-jersey-paycheck-calculator.png', badge: 'NJ', line1: 'New Jersey Paycheck', line2: 'Calculator', sub1: 'NJ income tax, TDI, FLI, UI and federal', sub2: 'withholding together for 2027.', keep: '80.3%', keepLabel: 'of $60,000 kept in New Jersey (single)', meta: 'No. 11 / New Jersey' },
  { file: 'georgia-paycheck-calculator.png', badge: 'GA', line1: 'Georgia Paycheck', line2: 'Calculator', sub1: 'The 4.99% flat tax and $15,000 standard', sub2: 'deduction worked through for 2027.', keep: '80.4%', keepLabel: 'of $60,000 kept in Georgia (single)', meta: 'No. 12 / Georgia' },
  { file: 'arizona-paycheck-calculator.png', badge: 'AZ', line1: 'Arizona Paycheck', line2: 'Calculator', sub1: '2.5% flat tax, federal-matching standard', sub2: 'deduction and FICA in one 2027 estimate.', keep: '82.3%', keepLabel: 'of $60,000 kept in Arizona (single)', meta: 'No. 13 / Arizona' },
  { file: 'pennsylvania-paycheck-calculator.png', badge: 'PA', line1: 'Pennsylvania Paycheck', line2: 'Calculator', sub1: '3.07% flat state tax plus local earned', sub2: 'income tax, federal tax and FICA.', keep: '80.0%', keepLabel: 'of $60,000 kept in Pennsylvania (1% EIT)', meta: 'No. 14 / Pennsylvania' },
  { file: 'north-carolina-paycheck-calculator.png', badge: 'NC', line1: 'North Carolina', line2: 'Paycheck Calculator', sub1: 'The new 3.49% flat rate and $12,750', sub2: 'standard deduction for 2027.', keep: '81.3%', keepLabel: 'of $60,000 kept in North Carolina (single)', meta: 'No. 15 / North Carolina' },
  { file: 'virginia-paycheck-calculator.png', badge: 'VA', line1: 'Virginia Paycheck', line2: 'Calculator', sub1: '2%-5.75% brackets, the $9,200 standard', sub2: 'deduction and federal tax for 2027.', keep: '79.7%', keepLabel: 'of $60,000 kept in Virginia (single)', meta: 'No. 16 / Virginia' },
  { file: 'washington-paycheck-calculator.png', badge: 'WA', line1: 'Washington Paycheck', line2: 'Calculator', sub1: 'No state income tax - just PFML, WA Cares,', sub2: 'federal tax and FICA in one estimate.', keep: '82.7%', keepLabel: 'of $60,000 kept in Washington (single)', meta: 'No. 17 / Washington' },
  { file: 'massachusetts-paycheck-calculator.png', badge: 'MA', line1: 'Massachusetts', line2: 'Paycheck Calculator', sub1: '5% flat tax, high-income surtax, 0.46%', sub2: 'PFML and federal withholding for 2027.', keep: '79.0%', keepLabel: 'of $60,000 kept in Massachusetts (single)', meta: 'No. 18 / Massachusetts' },
  { file: 'maryland-paycheck-calculator.png', badge: 'MD', line1: 'Maryland Paycheck', line2: 'Calculator', sub1: 'State brackets, county tax, the new 0.45%', sub2: 'FAMLI deduction and federal tax for 2027.', keep: '76.8%', keepLabel: 'of $60,000 kept in Maryland (3% county)', meta: 'No. 19 / Maryland' },
  { file: 'connecticut-paycheck-calculator.png', badge: 'CT', line1: 'Connecticut Paycheck', line2: 'Calculator', sub1: '2%-6.99% brackets, phase-out exemption', sub2: 'and the 0.5% Paid Leave contribution.', keep: '79.7%', keepLabel: 'of $60,000 kept in Connecticut (single)', meta: 'No. 20 / Connecticut' },
  { file: 'utah-paycheck-calculator.png', badge: 'UT', line1: 'Utah Paycheck', line2: 'Calculator', sub1: '4.45% flat income tax with a phase-out', sub2: 'withholding allowance for 2027.', keep: '79.6%', keepLabel: 'of $60,000 kept in Utah (single)', meta: 'No. 21 / Utah' },
  { file: 'iowa-paycheck-calculator.png', badge: 'IA', line1: 'Iowa Paycheck', line2: 'Calculator', sub1: '3.8% flat income tax after the 2027', sub2: 'withholding deduction of $13,400.', keep: '81.1%', keepLabel: 'of $60,000 kept in Iowa (single)', meta: 'No. 22 / Iowa' },
  { file: 'kentucky-paycheck-calculator.png', badge: 'KY', line1: 'Kentucky Paycheck', line2: 'Calculator', sub1: '3.5% flat income tax after the $3,470', sub2: 'standard deduction, plus local taxes.', keep: '80.8%', keepLabel: 'of $60,000 kept in Kentucky (no local tax)', meta: 'No. 23 / Kentucky' },
  { file: 'louisiana-paycheck-calculator.png', badge: 'LA', line1: 'Louisiana Paycheck', line2: 'Calculator', sub1: 'Flat 3% tax with 3.09% withholding', sub2: 'and the 2027 L-4 standard deduction.', keep: '81.7%', keepLabel: 'of $60,000 kept in Louisiana (single)', meta: 'No. 24 / Louisiana' },
  { file: 'nevada-paycheck-calculator.png', badge: 'NV', line1: 'Nevada Paycheck', line2: 'Calculator', sub1: 'No state income tax on wages - just', sub2: 'federal withholding, Social Security and Medicare.', keep: '84.1%', keepLabel: 'of $60,000 kept in Nevada (single)', meta: 'No. 25 / Nevada' },
  { file: 'tennessee-paycheck-calculator.png', badge: 'TN', line1: 'Tennessee Paycheck', line2: 'Calculator', sub1: 'No state income tax on wages - just', sub2: 'federal withholding, Social Security and Medicare.', keep: '84.1%', keepLabel: 'of $60,000 kept in Tennessee (single)', meta: 'No. 26 / Tennessee' },
  { file: 'indiana-paycheck-calculator.png', badge: 'IN', line1: 'Indiana Paycheck', line2: 'Calculator', sub1: '2.9% state income tax plus your', sub2: 'county income tax rate for 2027.', keep: '81.2%', keepLabel: 'of $60,000 kept in Indiana (no county tax)', meta: 'No. 27 / Indiana' },
  { file: 'oklahoma-paycheck-calculator.png', badge: 'OK', line1: 'Oklahoma Paycheck', line2: 'Calculator', sub1: '0%-4.5% brackets after the $6,350', sub2: 'standard deduction and personal exemption.', keep: '80.5%', keepLabel: 'of $60,000 kept in Oklahoma (single)', meta: 'No. 28 / Oklahoma' },
  { file: 'south-carolina-paycheck-calculator.png', badge: 'SC', line1: 'South Carolina', line2: 'Paycheck Calculator', sub1: 'The new 1.99% and 5.21% withholding', sub2: 'formula with SCIAD and $2,250 allowances.', keep: '80.4%', keepLabel: 'of $60,000 kept in South Carolina (single)', meta: 'No. 29 / South Carolina' },
  { file: 'alabama-paycheck-calculator.png', badge: 'AL', line1: 'Alabama Paycheck', line2: 'Calculator', sub1: '2%-5% brackets after the federal tax', sub2: 'deduction and sliding standard deduction.', keep: '79.9%', keepLabel: 'of $60,000 kept in Alabama (single)', meta: 'No. 30 / Alabama' },
  { file: 'kansas-paycheck-calculator.png', badge: 'KS', line1: 'Kansas Paycheck', line2: 'Calculator', sub1: '5.2% and 5.58% brackets with the $9,160', sub2: 'personal exemption and standard deduction.', keep: '79.8%', keepLabel: 'of $60,000 kept in Kansas (single)', meta: 'No. 31 / Kansas' },
  { file: 'w4-withholding-calculator.png', badge: 'W-4', line1: 'W-4 Withholding', line2: 'Calculator', sub1: 'See federal tax per paycheck from Steps 2, 3', sub2: 'and 4 using 2027 IRS Publication 15-T tables.', keep: '$190.46', keepLabel: 'federal withheld per biweekly $60k check', meta: 'Tools / W-4' },
  { file: 'overtime-pay-calculator.png', badge: 'OVERTIME', line1: 'Overtime Pay', line2: 'Calculator', sub1: 'Time and a half at 1.5x, double time at 2x,', sub2: 'and estimated take-home after 2027 taxes.', keep: '$9,750', keepLabel: 'overtime from 5 extra hours a week at $25/hr', meta: 'Tools / Overtime' },
  { file: 'severance-pay-calculator.png', badge: 'SEVERANCE', line1: 'Severance Pay', line2: 'Calculator', sub1: 'What a severance payment keeps after the 22%', sub2: 'federal supplemental withholding, FICA and state tax.', keep: '$7,035', keepLabel: 'net from a $10,000 severance in Texas', meta: 'Tools / Severance' },
  { file: 'hsa-fsa-tax-savings-calculator.png', badge: 'HSA/FSA', line1: 'HSA & FSA Tax', line2: 'Savings Calculator', sub1: 'Estimate income tax and FICA savings from', sub2: '2027 HSA or health FSA payroll contributions.', keep: '$884', keepLabel: 'saved on a $4,500 HSA contribution in Texas', meta: 'Tools / HSA-FSA' },
  { file: 'pay-frequency-converter.png', badge: 'PAY DATES', line1: 'Pay Frequency', line2: 'Converter', sub1: 'Convert one salary into weekly, biweekly,', sub2: 'semimonthly and monthly gross and net pay.', keep: '4', keepLabel: 'pay schedules compared side by side', meta: 'Tools / Frequency' },
  { file: 'w2-vs-1099-taxes.png', badge: 'GUIDE', line1: 'W-2 vs 1099', line2: 'Taxes', sub1: 'Withholding, self-employment tax, benefits', sub2: 'and how much more a 1099 rate needs to pay.', keep: '15.3%', keepLabel: 'self-employment tax on 92.35% of profit', meta: 'Guide / W-2 vs 1099' },
  { file: 'severance-pay-tax.png', badge: 'GUIDE', line1: 'Severance', line2: 'Pay Tax', sub1: 'The 22% federal supplemental rate, FICA,', sub2: 'state tax and what you keep in 2027.', keep: '$7,035', keepLabel: 'net from a $10,000 severance in Texas', meta: 'Guide / Severance' },
  { file: 'how-to-read-pay-stub.png', badge: 'GUIDE', line1: 'How to Read', line2: 'a Pay Stub', sub1: 'Gross, net, FIT, FICA, OASDI, SIT, YTD', sub2: 'and every other line explained.', keep: 'A-Z', keepLabel: 'pay stub glossary for 2027', meta: 'Guide / Pay stub' },
  { file: '401k-contribution-limits-2027.png', badge: 'GUIDE', line1: '401(k) Limits', line2: 'for 2027', sub1: 'The $25,500 employee limit, employer match,', sub2: 'vesting and take-home impact.', keep: '$25,500', keepLabel: '2027 employee deferral limit', meta: 'Guide / 401(k)' },
  { file: 'overtime-pay-rules-2027.png', badge: 'GUIDE', line1: 'Overtime Rules', line2: 'in 2027', sub1: 'FLSA time and a half, regular rate,', sub2: 'salaried exemptions and state rules.', keep: '1.5x', keepLabel: 'overtime rate after 40 hours', meta: 'Guide / Overtime' },
  { file: 'hsa-vs-fsa-2027.png', badge: 'GUIDE', line1: 'HSA vs FSA', line2: 'in 2027', sub1: '$4,500 / $9,000 HSA and $3,500 FSA,', sub2: 'tax savings, rollover and eligibility.', keep: '3x', keepLabel: 'tax advantage of payroll HSA contributions', meta: 'Guide / HSA vs FSA' },
  { file: 'tax-refund-under-withholding.png', badge: 'GUIDE', line1: 'Refund or Owe?', line2: 'Fix Your W-4', sub1: 'Why withholding misses, safe harbor rules', sub2: 'and how W-4 Steps 2, 3 and 4 fix it.', keep: 'W-4', keepLabel: 'steps to tune 2027 withholding', meta: 'Guide / W-4' },
];

const ES_OG_PAGES = [
  { file: 'es-home.png', badge: 'TX', locale: 'es', line1: 'Calculadora de', line2: 'cheque de Texas', sub1: 'Tu pago neto de 2027 después del impuesto', sub2: 'federal y FICA. Texas no tiene impuesto estatal.', keep: '84.1%', keepLabel: 'de $60,000 conservado en Texas', meta: 'Texas / 2027' },
  { file: 'es-florida-paycheck-calculator.png', badge: 'FL', locale: 'es', line1: 'Calculadora de', line2: 'cheque de Florida', sub1: 'Sin impuesto estatal sobre la renta.', sub2: 'Impuesto federal, Seguro Social y Medicare.', keep: '84.1%', keepLabel: 'de $60,000 conservado en Florida', meta: 'Florida / 2027' },
  { file: 'es-nyc-paycheck-calculator.png', badge: 'NYC', locale: 'es', line1: 'Cheque de pago', line2: 'de Nueva York', sub1: 'Impuesto estatal, de la ciudad, licencia', sub2: 'familiar pagada y discapacidad.', keep: '76.1%', keepLabel: 'de $60,000 conservado en NYC', meta: 'Nueva York / 2027' },
  { file: 'es-illinois-paycheck-calculator.png', badge: 'IL', locale: 'es', line1: 'Cheque de pago', line2: 'de Illinois', sub1: 'Tasa fija de 4.95% y asignación', sub2: 'básica del IL-W-4 para 2027.', keep: '79.4%', keepLabel: 'de $60,000 conservado en Illinois', meta: 'Illinois / 2027' },
  { file: 'es-ohio-paycheck-calculator.png', badge: 'OH', locale: 'es', line1: 'Cheque de pago', line2: 'de Ohio', sub1: 'Tramos estatales, impuesto municipal', sub2: 'y distrito escolar en 2027.', keep: '81.7%', keepLabel: 'de $60,000 conservado en Ohio', meta: 'Ohio / 2027' },
  { file: 'es-michigan-paycheck-calculator.png', badge: 'MI', locale: 'es', line1: 'Cheque de pago', line2: 'de Míchigan', sub1: '4.25% estatal, exención personal y', sub2: 'impuesto municipal de Detroit o Grand Rapids.', keep: '80.3%', keepLabel: 'de $60,000 conservado en Míchigan', meta: 'Míchigan / 2027' },
  { file: 'es-colorado-paycheck-calculator.png', badge: 'CO', locale: 'es', line1: 'Cheque de pago', line2: 'de Colorado', sub1: 'Tramos de 3.7% a 8.4% y prima', sub2: 'FAMLI del 0.43% en 2027.', keep: '80.1%', keepLabel: 'de $60,000 conservado en Colorado', meta: 'Colorado / 2027' },
  { file: 'es-oregon-paycheck-calculator.png', badge: 'OR', locale: 'es', line1: 'Cheque de pago', line2: 'de Oregón', sub1: 'Tramos estatales, Paid Leave, tránsito', sub2: 'e impuestos locales de Portland.', keep: '76.8%', keepLabel: 'de $60,000 conservado en Oregón', meta: 'Oregón / 2027' },
  { file: 'es-california-paycheck-calculator.png', badge: 'CA', locale: 'es', line1: 'Cheque de pago', line2: 'de California', sub1: 'Tramos de 1% a 13.3%, SDI del 1.4%', sub2: 'y retención federal en 2027.', keep: '80.1%', keepLabel: 'de $60,000 conservado en California', meta: 'California / 2027' },
  { file: 'es-new-jersey-paycheck-calculator.png', badge: 'NJ', locale: 'es', line1: 'Cheque de pago de', line2: 'Nueva Jersey', sub1: 'Impuesto estatal, TDI, FLI, UI y', sub2: 'fondo laboral en 2027.', keep: '80.3%', keepLabel: 'de $60,000 conservado en Nueva Jersey', meta: 'Nueva Jersey / 2027' },
  { file: 'es-georgia-paycheck-calculator.png', badge: 'GA', locale: 'es', line1: 'Cheque de pago', line2: 'de Georgia', sub1: 'Tasa fija de 4.99% y deducción', sub2: 'estándar de $15,000 en 2027.', keep: '80.4%', keepLabel: 'de $60,000 conservado en Georgia', meta: 'Georgia / 2027' },
  { file: 'es-arizona-paycheck-calculator.png', badge: 'AZ', locale: 'es', line1: 'Cheque de pago', line2: 'de Arizona', sub1: 'Tasa fija de 2.5% con deducción', sub2: 'estándar igual a la federal.', keep: '82.3%', keepLabel: 'de $60,000 conservado en Arizona', meta: 'Arizona / 2027' },
  { file: 'es-pennsylvania-paycheck-calculator.png', badge: 'PA', locale: 'es', line1: 'Cheque de pago de', line2: 'Pensilvania', sub1: '3.07% estatal más impuesto local', sub2: 'sobre ingresos y FICA.', keep: '80.0%', keepLabel: 'de $60,000 conservado en Pensilvania', meta: 'Pensilvania / 2027' },
  { file: 'es-north-carolina-paycheck-calculator.png', badge: 'NC', locale: 'es', line1: 'Cheque de pago de', line2: 'Carolina del Norte', sub1: 'Nueva tasa fija de 3.49% y', sub2: 'deducción de $12,750 en 2027.', keep: '81.3%', keepLabel: 'de $60,000 conservado en Carolina del Norte', meta: 'Carolina del Norte / 2027' },
  { file: 'es-virginia-paycheck-calculator.png', badge: 'VA', locale: 'es', line1: 'Cheque de pago', line2: 'de Virginia', sub1: 'Tramos de 2% a 5.75% y deducción', sub2: 'estándar de $9,200 en 2027.', keep: '79.7%', keepLabel: 'de $60,000 conservado en Virginia', meta: 'Virginia / 2027' },
  { file: 'es-washington-paycheck-calculator.png', badge: 'WA', locale: 'es', line1: 'Cheque de pago', line2: 'de Washington', sub1: 'Sin impuesto sobre la renta: solo', sub2: 'PFML, WA Cares, impuesto federal y FICA.', keep: '82.7%', keepLabel: 'de $60,000 conservado en Washington', meta: 'Washington / 2027' },
  { file: 'es-massachusetts-paycheck-calculator.png', badge: 'MA', locale: 'es', line1: 'Cheque de pago de', line2: 'Massachusetts', sub1: '5% estatal, recargo para ingresos', sub2: 'altos, PFML y FICA en 2027.', keep: '79.0%', keepLabel: 'de $60,000 conservado en Massachusetts', meta: 'Massachusetts / 2027' },
  { file: 'es-maryland-paycheck-calculator.png', badge: 'MD', locale: 'es', line1: 'Cheque de pago', line2: 'de Maryland', sub1: 'Tramos estatales, impuesto del condado,', sub2: 'FAMLI del 0.45% y FICA.', keep: '76.8%', keepLabel: 'de $60,000 conservado en Maryland', meta: 'Maryland / 2027' },
  { file: 'es-connecticut-paycheck-calculator.png', badge: 'CT', locale: 'es', line1: 'Cheque de pago', line2: 'de Connecticut', sub1: 'Tramos de 2% a 6.99%, exención', sub2: 'decreciente y Licencia Pagada del 0.5%.', keep: '79.7%', keepLabel: 'de $60,000 conservado en Connecticut', meta: 'Connecticut / 2027' },
  { file: 'es-utah-paycheck-calculator.png', badge: 'UT', locale: 'es', line1: 'Cheque de pago', line2: 'de Utah', sub1: 'Tasa fija de 4.45% con asignación', sub2: 'de retención decreciente en 2027.', keep: '79.6%', keepLabel: 'de $60,000 conservado en Utah', meta: 'Utah / 2027' },
  { file: 'es-iowa-paycheck-calculator.png', badge: 'IA', locale: 'es', line1: 'Cheque de pago', line2: 'de Iowa', sub1: 'Tasa fija de 3.8% después de la', sub2: 'deducción de retención de $13,400.', keep: '81.1%', keepLabel: 'de $60,000 conservado en Iowa', meta: 'Iowa / 2027' },
  { file: 'es-kentucky-paycheck-calculator.png', badge: 'KY', locale: 'es', line1: 'Cheque de pago', line2: 'de Kentucky', sub1: 'Tasa fija de 3.5% tras la deducción', sub2: 'de $3,470 y el impuesto ocupacional local.', keep: '80.8%', keepLabel: 'de $60,000 conservado en Kentucky', meta: 'Kentucky / 2027' },
  { file: 'es-louisiana-paycheck-calculator.png', badge: 'LA', locale: 'es', line1: 'Cheque de pago', line2: 'de Luisiana', sub1: 'Impuesto fijo de 3% con retención del', sub2: '3.09% y deducción estándar del L-4.', keep: '81.7%', keepLabel: 'de $60,000 conservado en Luisiana', meta: 'Luisiana / 2027' },
  { file: 'es-nevada-paycheck-calculator.png', badge: 'NV', locale: 'es', line1: 'Cheque de pago', line2: 'de Nevada', sub1: 'Sin impuesto estatal sobre la renta:', sub2: 'solo impuesto federal, Seguro Social y Medicare.', keep: '84.1%', keepLabel: 'de $60,000 conservado en Nevada', meta: 'Nevada / 2027' },
  { file: 'es-tennessee-paycheck-calculator.png', badge: 'TN', locale: 'es', line1: 'Cheque de pago', line2: 'de Tennessee', sub1: 'Sin impuesto estatal sobre la renta:', sub2: 'solo impuesto federal, Seguro Social y Medicare.', keep: '84.1%', keepLabel: 'de $60,000 conservado en Tennessee', meta: 'Tennessee / 2027' },
  { file: 'es-indiana-paycheck-calculator.png', badge: 'IN', locale: 'es', line1: 'Cheque de pago', line2: 'de Indiana', sub1: 'Impuesto estatal de 2.9% más tu tasa', sub2: 'de impuesto del condado para 2027.', keep: '81.2%', keepLabel: 'de $60,000 conservado en Indiana', meta: 'Indiana / 2027' },
  { file: 'es-oklahoma-paycheck-calculator.png', badge: 'OK', locale: 'es', line1: 'Cheque de pago', line2: 'de Oklahoma', sub1: 'Tramos de 0% a 4.5% con deducción', sub2: 'estándar de $6,350 y exención personal.', keep: '80.5%', keepLabel: 'de $60,000 conservado en Oklahoma', meta: 'Oklahoma / 2027' },
  { file: 'es-south-carolina-paycheck-calculator.png', badge: 'SC', locale: 'es', line1: 'Cheque de pago de', line2: 'Carolina del Sur', sub1: 'Nueva fórmula de retención de 1.99% y', sub2: '5.21% con SCIAD y asignaciones de $2,250.', keep: '80.4%', keepLabel: 'de $60,000 conservado en Carolina del Sur', meta: 'Carolina del Sur / 2027' },
  { file: 'es-alabama-paycheck-calculator.png', badge: 'AL', locale: 'es', line1: 'Cheque de pago', line2: 'de Alabama', sub1: 'Tramos de 2% a 5% con deducción del', sub2: 'impuesto federal y deducción estándar decreciente.', keep: '79.9%', keepLabel: 'de $60,000 conservado en Alabama', meta: 'Alabama / 2027' },
  { file: 'es-kansas-paycheck-calculator.png', badge: 'KS', locale: 'es', line1: 'Cheque de pago', line2: 'de Kansas', sub1: 'Tramos de 5.2% y 5.58% con exención', sub2: 'personal de $9,160 y deducción estándar.', keep: '79.8%', keepLabel: 'de $60,000 conservado en Kansas', meta: 'Kansas / 2027' },
  { file: 'es-bonus-tax-calculator.png', badge: 'BONO', locale: 'es', line1: 'Impuesto de', line2: 'bonos', sub1: 'Cuánto queda de un bono de 2027 después', sub2: 'del 22% federal, FICA e impuesto estatal.', keep: '$7,035', keepLabel: 'netos de un bono de $10,000 en Texas', meta: 'Herramientas / Bonos' },
  { file: 'es-compare-paycheck-offers.png', badge: 'OFERTAS', locale: 'es', line1: 'Comparar', line2: 'ofertas', sub1: 'Dos empleos o dos estados, lado a lado', sub2: 'después de impuestos federales y estatales.', keep: '$2,711', keepLabel: 'más neto: $70k Texas vs $75k NYC', meta: 'Herramientas / Ofertas' },
  { file: 'es-target-take-home-pay-calculator.png', badge: 'META', locale: 'es', line1: 'Pago neto', line2: 'deseado', sub1: 'Escribe el neto que quieres por cheque', sub2: 'y calcula el salario bruto necesario.', keep: '$62K', keepLabel: 'salario para $2,000 netos en Texas', meta: 'Herramientas / Meta' },
  { file: 'es-hourly-to-salary-calculator.png', badge: 'HORA', locale: 'es', line1: 'Salario por', line2: 'hora', sub1: 'Convierte una tarifa por hora en pago', sub2: 'anual, mensual y quincenal con horas extra.', keep: '$52K', keepLabel: '$25/hora a 40 horas por 52 semanas', meta: 'Herramientas / Hora' },
  { file: 'es-pay-raise-calculator.png', badge: 'AUMENTO', locale: 'es', line1: 'Aumento de', line2: 'sueldo', sub1: 'Mira cuánto de un aumento de 2027 llega', sub2: 'a tu cuenta después de impuestos.', keep: '+$4,821', keepLabel: 'netos de un aumento del 10% sobre $60k', meta: 'Herramientas / Aumento' },
  { file: 'es-1099-tax-calculator.png', badge: '1099', locale: 'es', line1: 'Impuestos', line2: '1099', sub1: 'Calcula el impuesto de trabajo independiente,', sub2: 'la renta y el pago trimestral de 2027.', keep: '$25,477', keepLabel: 'impuesto total sobre $100,000 en Texas', meta: 'Herramientas / 1099' },
  { file: 'es-employer-payroll-tax-calculator.png', badge: 'EMPLEADOR', locale: 'es', line1: 'Costo del', line2: 'empleador', sub1: 'Salario más Seguro Social, Medicare,', sub2: 'FUTA y desempleo estatal del empleador.', keep: '8.0%', keepLabel: 'de recargo sobre un salario de $75,000', meta: 'Herramientas / Empleador' },
  { file: 'es-401k-calculator.png', badge: '401(K)', locale: 'es', line1: 'Calculadora', line2: 'de 401(k)', sub1: 'Mira el ahorro de impuestos y el cambio en', sub2: 'tu pago neto con una aportación en 2027.', keep: '$360', keepLabel: 'ahorrados con 5% sobre $60,000 en Texas', meta: 'Herramientas / 401(k)' },
  { file: 'es-guias.png', badge: 'GUÍAS', locale: 'es', line1: 'Guías de cheque', line2: 'de pago 2027', sub1: 'Guías claras en español sobre FICA, OASDI,', sub2: 'FIT, YTD, salario por hora y estados.', keep: '15', keepLabel: 'guías con ejemplos y calculadoras', meta: 'Guías / Índice' },
  { file: 'es-tabla-de-salario-por-hora.png', badge: 'GUÍA', locale: 'es', line1: 'Tabla de salario', line2: 'por hora 2027', sub1: 'Convierte de $15 a $60 por hora en pago', sub2: 'semanal, quincenal, mensual y anual.', keep: '$52K', keepLabel: '$25 por hora a tiempo completo', meta: 'Guía / Salario por hora' },
  { file: 'es-que-es-fica-en-mi-cheque-de-pago.png', badge: 'GUÍA', locale: 'es', line1: '¿Qué es FICA', line2: 'en mi cheque?', sub1: 'Tasas de 2027 del Seguro Social y Medicare,', sub2: 'base salarial y ejemplos claros.', keep: '7.65%', keepLabel: 'tasa FICA del empleado en 2027', meta: 'Guía / FICA' },
  { file: 'es-que-es-oasdi-en-mi-cheque-de-pago.png', badge: 'GUÍA', locale: 'es', line1: '¿Qué es OASDI', line2: 'en mi cheque?', sub1: 'La línea del Seguro Social, la base de', sub2: '$192,300 y ejemplos para 2027.', keep: '6.2%', keepLabel: 'Seguro Social hasta $192,300', meta: 'Guía / OASDI' },
  { file: 'es-que-es-fit-en-mi-cheque-de-pago.png', badge: 'GUÍA', locale: 'es', line1: '¿Qué es FIT', line2: 'en mi cheque?', sub1: 'Impuesto federal retenido: en qué se', sub2: 'diferencia de FICA y cómo lo fija tu W-4.', keep: 'FIT', keepLabel: 'impuesto federal retenido del pago', meta: 'Guía / FIT' },
  { file: 'es-cuantos-cheques-de-pago-en-un-ano.png', badge: 'GUÍA', locale: 'es', line1: '¿Cuántos cheques', line2: 'de pago al año?', sub1: 'Calendario de 2027: 53 viernes con pago', sub2: 'semanal, 26 o 27 quincenales, 24 o 12.', keep: '53', keepLabel: 'viernes en 2027 con pago semanal', meta: 'Guía / Frecuencia de pago' },
  { file: 'es-cuanto-impuesto-se-quita-de-mi-cheque-de-pago.png', badge: 'GUÍA', locale: 'es', line1: '¿Cuánto impuesto', line2: 'se quita?', sub1: 'Tasas efectivas y capas de retención', sub2: 'federal, estatal y local en 2027.', keep: '15.9%', keepLabel: 'de retención sobre $60,000 en Texas', meta: 'Guía / Retención' },
  { file: 'es-que-significa-ytd-en-mi-cheque-de-pago.png', badge: 'GUÍA', locale: 'es', line1: 'YTD en tu', line2: 'cheque de pago', sub1: 'Qué significa año hasta la fecha, cuándo', sub2: 'se reinicia y cómo detectar errores.', keep: 'YTD', keepLabel: 'año hasta la fecha en tu recibo', meta: 'Guía / YTD' },
  { file: 'es-texas-vs-florida-vs-nyc-comparacion.png', badge: 'GUÍA', locale: 'es', line1: 'Texas vs. Florida', line2: 'vs. NYC', sub1: 'Comparación de pago neto 2027 y salario', sub2: 'equivalente para igualar a Texas.', keep: '$4,784', keepLabel: 'menos neto en NYC con $60,000', meta: 'Guía / Comparación' },
  { file: 'es-w4-withholding-calculator.png', badge: 'W-4', locale: 'es', line1: 'Retención W-4', line2: 'Calculadora', sub1: 'Mira el impuesto federal por cheque según', sub2: 'los pasos 2, 3 y 4 del W-4 de 2027.', keep: '$190.46', keepLabel: 'federal por cheque quincenal de $60,000', meta: 'Herramientas / W-4' },
  { file: 'es-overtime-pay-calculator.png', badge: 'EXTRA', locale: 'es', line1: 'Horas extra', line2: 'y tiempo doble', sub1: 'Calcula 1.5x y 2x, el sueldo bruto anual', sub2: 'y el pago neto estimado de 2027.', keep: '$9,750', keepLabel: 'extra por 5 horas semanales a $25/hora', meta: 'Herramientas / Horas extra' },
  { file: 'es-severance-pay-calculator.png', badge: 'FINIQUITO', locale: 'es', line1: 'Calculadora de', line2: 'finiquito', sub1: 'Cuánto queda de un finiquito después del 22%', sub2: 'federal suplementario, FICA e impuesto estatal.', keep: '$7,035', keepLabel: 'netos de un finiquito de $10,000 en Texas', meta: 'Herramientas / Finiquito' },
  { file: 'es-hsa-fsa-tax-savings-calculator.png', badge: 'HSA/FSA', locale: 'es', line1: 'Ahorro fiscal', line2: 'HSA y FSA', sub1: 'Estima el ahorro en impuesto sobre la renta', sub2: 'y FICA de tus aportaciones de 2027.', keep: '$884', keepLabel: 'ahorrados con $4,500 de HSA en Texas', meta: 'Herramientas / HSA-FSA' },
  { file: 'es-pay-frequency-converter.png', badge: 'FRECUENCIA', locale: 'es', line1: 'Frecuencia', line2: 'de pago', sub1: 'Convierte un salario en pago semanal,', sub2: 'quincenal, semi-mensual y mensual bruto y neto.', keep: '4', keepLabel: 'frecuencias comparadas lado a lado', meta: 'Herramientas / Frecuencia' },
  { file: 'es-w2-vs-1099-impuestos.png', badge: 'GUÍA', locale: 'es', line1: 'W-2 vs 1099', line2: 'Impuestos', sub1: 'Retención, impuesto de trabajo independiente,', sub2: 'beneficios y cuánto más debe pagar un 1099.', keep: '15.3%', keepLabel: 'impuesto sobre el 92.35% de la ganancia', meta: 'Guía / W-2 vs 1099' },
  { file: 'es-impuestos-sobre-finiquito.png', badge: 'GUÍA', locale: 'es', line1: 'Finiquito', line2: 'e impuestos', sub1: 'Retención federal del 22%, FICA, impuesto', sub2: 'estatal y cuánto conservas en 2027.', keep: '$7,035', keepLabel: 'netos de $10,000 de finiquito en Texas', meta: 'Guía / Finiquito' },
  { file: 'es-como-leer-un-recibo-de-pago.png', badge: 'GUÍA', locale: 'es', line1: 'Cómo leer un', line2: 'recibo de pago', sub1: 'Bruto, neto, FIT, FICA, OASDI, SIT, YTD', sub2: 'y cada línea explicada.', keep: 'A-Z', keepLabel: 'glosario del recibo de pago 2027', meta: 'Guía / Recibo' },
  { file: 'es-limites-401k-2027.png', badge: 'GUÍA', locale: 'es', line1: 'Límites 401(k)', line2: '2027', sub1: 'Límite de $25,500 del empleado, aportación', sub2: 'del empleador, vesting y pago neto.', keep: '$25,500', keepLabel: 'límite de aportación del empleado 2027', meta: 'Guía / 401(k)' },
  { file: 'es-reglas-horas-extra-2027.png', badge: 'GUÍA', locale: 'es', line1: 'Horas extra', line2: 'en 2027', sub1: 'FLSA, tiempo y medio, tarifa regular,', sub2: 'asalariados exentos y reglas estatales.', keep: '1.5x', keepLabel: 'tarifa de horas extra después de 40 horas', meta: 'Guía / Horas extra' },
  { file: 'es-hsa-vs-fsa-2027.png', badge: 'GUÍA', locale: 'es', line1: 'HSA vs FSA', line2: 'en 2027', sub1: '$4,500 / $9,000 HSA y $3,500 FSA,', sub2: 'ahorro fiscal, acumulación y elegibilidad.', keep: '3x', keepLabel: 'ventaja fiscal por nómina del HSA', meta: 'Guía / HSA vs FSA' },
  { file: 'es-reembolso-o-deuda-de-impuestos.png', badge: 'GUÍA', locale: 'es', line1: '¿Reembolso', line2: 'o deuda?', sub1: 'Por qué falla la retención, safe harbor', sub2: 'y cómo ajustar los pasos 2, 3 y 4 del W-4.', keep: 'W-4', keepLabel: 'pasos para ajustar la retención 2027', meta: 'Guía / W-4' },
];

const NEW_STATE_OG = [
  ['arkansas-paycheck-calculator', 'AR', 'Arkansas', 'Arkansas', '81.2%', '0%-3.7% brackets, $2,470 deduction', '$29 credit and federal tax for 2027.', 'Tramos de 0% a 3.7%, deducción de $2,470', 'crédito de $29 e impuesto federal 2027.'],
  ['delaware-paycheck-calculator', 'DE', 'Delaware', 'Delaware', '79.3%', '0%-6.6% brackets, 0.4% Paid Leave', 'and optional Wilmington wage tax.', 'Tramos de 0% a 6.6%, licencia del 0.4%', 'e impuesto local opcional de Wilmington.'],
  ['washington-dc-paycheck-calculator', 'DC', 'Washington, D.C.', 'Washington, D.C.', '80.1%', '4%-10.75% brackets and a', 'federal-aligned standard deduction.', 'Tramos de 4% a 10.75% y deducción', 'estándar alineada con la federal.'],
  ['hawaii-paycheck-calculator', 'HI', 'Hawaii', 'Hawái', '79.7%', 'New 2027 brackets to 13%, $8,000', 'deduction and 0.5% TDI withholding.', 'Nuevos tramos 2027 hasta 13%, deducción', 'de $8,000 y retención de TDI del 0.5%.'],
  ['idaho-paycheck-calculator', 'ID', 'Idaho', 'Idaho', '80.7%', '5.3% flat tax above a zero bracket', 'and the federal standard deduction.', 'Tasa fija de 5.3% sobre un tramo cero', 'y la deducción estándar federal.'],
  ['maine-paycheck-calculator', 'ME', 'Maine', 'Maine', '79.8%', '5.8%-9.15% brackets, $5,450', 'exemption and 0.5% PFML.', 'Tramos de 5.8% a 9.15%, exención de', '$5,450 y PFML del 0.5%.'],
  ['minnesota-paycheck-calculator', 'MN', 'Minnesota', 'Minnesota', '79.5%', '5.35%-9.85% brackets and', '0.44% Minnesota Paid Leave.', 'Tramos de 5.35% a 9.85% y', 'licencia pagada del 0.44%.'],
  ['mississippi-paycheck-calculator', 'MS', 'Mississippi', 'Misisipi', '81.5%', '3.75% flat tax above $10,000,', '$2,300 deduction and $6,000 exemption.', 'Tasa fija de 3.75% sobre $10,000,', 'deducción de $2,300 y exención de $6,000.'],
  ['missouri-paycheck-calculator', 'MO', 'Missouri', 'Misuri', '81.1%', '0%-4.7% brackets, federal tax', 'deduction and 1% KC/St. Louis option.', 'Tramos de 0% a 4.7%, deducción federal', 'y opción local del 1% en KC/St. Louis.'],
  ['montana-paycheck-calculator', 'MT', 'Montana', 'Montana', '80.7%', '4.7% and 5.4% brackets after', 'the federal standard deduction.', 'Tramos de 4.7% y 5.4% después de', 'la deducción estándar federal.'],
  ['nebraska-paycheck-calculator', 'NE', 'Nebraska', 'Nebraska', '81.3%', '2.46%-3.99% brackets, $9,100', 'deduction and $181 personal credit.', 'Tramos de 2.46% a 3.99%, deducción de', '$9,100 y crédito personal de $181.'],
  ['new-mexico-paycheck-calculator', 'NM', 'New Mexico', 'Nuevo México', '81.4%', '1.5%-5.9% brackets after the', 'federal standard deduction.', 'Tramos de 1.5% a 5.9% después de', 'la deducción estándar federal.'],
  ['north-dakota-paycheck-calculator', 'ND', 'North Dakota', 'Dakota del Norte', '84.1%', '0% up to $49,575 single, then', '1.95% and 2.5% brackets.', '0% hasta $49,575 soltero, luego', 'tramos de 1.95% y 2.5%.'],
  ['rhode-island-paycheck-calculator', 'RI', 'Rhode Island', 'Rhode Island', '80.3%', '3.75%-6.99% brackets, $5,400', 'exemption and 1.1% TDI.', 'Tramos de 3.75% a 6.99%, exención de', '$5,400 y TDI del 1.1%.'],
  ['vermont-paycheck-calculator', 'VT', 'Vermont', 'Vermont', '81.5%', '3.35%-8.75% brackets, $7,650', 'deduction and $5,400 exemption.', 'Tramos de 3.35% a 8.75%, deducción de', '$7,650 y exención de $5,400.'],
  ['west-virginia-paycheck-calculator', 'WV', 'West Virginia', 'Virginia Occidental', '81.0%', '2.11%-4.58% brackets with a', '$2,000 personal exemption.', 'Tramos de 2.11% a 4.58% con exención', 'personal de $2,000.'],
  ['wisconsin-paycheck-calculator', 'WI', 'Wisconsin', 'Wisconsin', '80.6%', '3.5%-7.65% brackets with a', 'phased-out standard deduction.', 'Tramos de 3.5% a 7.65% con deducción', 'estándar decreciente.'],
  ['alaska-paycheck-calculator', 'AK', 'Alaska', 'Alaska', '84.1%', 'No state income tax - federal', 'withholding and FICA only.', 'Sin impuesto estatal sobre la renta:', 'solo impuesto federal y FICA.'],
  ['new-hampshire-paycheck-calculator', 'NH', 'New Hampshire', 'Nuevo Hampshire', '84.1%', 'No tax on wages - federal', 'withholding and FICA only.', 'Sin impuesto sobre salarios:', 'solo impuesto federal y FICA.'],
  ['south-dakota-paycheck-calculator', 'SD', 'South Dakota', 'Dakota del Sur', '84.1%', 'No state income tax - federal', 'withholding and FICA only.', 'Sin impuesto estatal sobre la renta:', 'solo impuesto federal y FICA.'],
  ['wyoming-paycheck-calculator', 'WY', 'Wyoming', 'Wyoming', '84.1%', 'No state income tax - federal', 'withholding and FICA only.', 'Sin impuesto estatal sobre la renta:', 'solo impuesto federal y FICA.'],
];
for (const [slug, badge, name, nameEs, keep, sub1, sub2, sub1Es, sub2Es] of NEW_STATE_OG) {
  OG_PAGES.push({ file: `${slug}.png`, badge, line1: `${name} Paycheck`, line2: 'Calculator', sub1, sub2, keep, keepLabel: `of $60,000 kept in ${name} (single)`, meta: `${name} / 2027` });
  ES_OG_PAGES.push({ file: `es-${slug}.png`, badge, locale: 'es', line1: 'Cheque de pago', line2: `de ${nameEs}`, sub1: sub1Es, sub2: sub2Es, keep, keepLabel: `de $60,000 conservado en ${nameEs}`, meta: `${nameEs} / 2027` });
}

const NEW_TOOL_OG = [
  ['relocation-calculator', 'MOVE', 'Relocation Paycheck', 'Calculator', 'Compare take-home pay in two states', 'and the salary needed to match it.', 'Relocation', 'Calculadora de', 'mudanza', 'Compara el pago neto en dos estados', 'y el salario para igualarlo.'],
  ['roth-vs-traditional-401k-calculator', 'ROTH', 'Roth vs Traditional', '401(k) Calculator', 'Compare after-tax retirement value', 'using current and retirement tax rates.', 'Roth vs 401(k)', 'Calculadora', 'Roth vs 401(k) tradicional', 'Compara el valor después de impuestos', 'con tus tasas actual y de retiro.'],
  ['employer-401k-match-calculator', 'MATCH', 'Employer 401(k)', 'Match Calculator', 'See what your employer adds and', 'the match you might be missing.', 'Aportación', 'Empleador 401(k)', 'Calculadora de aportación', 'Mira cuánto agrega tu empleador', 'y lo que podrías estar perdiendo.'],
  ['w2-vs-1099-offer-calculator', 'W-2/1099', 'W-2 vs 1099', 'Offer Calculator', 'Compare salary and contractor offers', 'after income tax and self-employment tax.', 'W-2 vs 1099', 'Comparador', 'de oferta', 'Compara ofertas de salario y contratista', 'después de impuestos y SE tax.'],
  ['multi-state-remote-tax-calculator', 'STATES', 'Multi-State Remote', 'Tax Calculator', 'Split pay by workdays across two states', 'and estimate each state tax.', 'Varios estados', 'Trabajo remoto', 'Impuestos multiestatales', 'Reparte el pago por días en dos estados', 'y estima el impuesto de cada uno.'],
  ['withholding-checkup-calculator', 'CHECK', 'Withholding', 'Checkup Calculator', 'Compare federal and state withholding', 'with estimated tax to see refund or owe.', 'Revisión', 'Retención', 'Revisión de retención', 'Compara la retención federal y estatal', 'con el impuesto estimado.'],
  ['rsu-tax-calculator', 'RSU', 'RSU Tax', 'Calculator', 'Estimate net proceeds after 22%', 'supplemental withholding, FICA and state tax.', 'Impuestos RSU', 'Calculadora', 'de RSU', 'Estima el neto tras el 22%', 'suplementario, FICA e impuesto estatal.'],
  ['bonus-gross-up-calculator', 'GROSS-UP', 'Bonus Gross-Up', 'Calculator', 'Work backward from the net bonus', 'you want to the gross bonus required.', 'Bono bruto', 'Calculadora', 'de bono bruto', 'Calcula el bruto necesario para el', 'bono neto que quieres recibir.'],
];
for (const [slug, badge, l1, l2, s1, s2, esL1, esL2a, esL2b, esS1, esS2] of NEW_TOOL_OG) {
  const esFile = `es-${slug}.png`;
  OG_PAGES.push({ file: `${slug}.png`, badge, line1: l1, line2: l2, sub1: s1, sub2: s2, keep: '2027', keepLabel: 'updated rules and worked estimate', meta: 'Tools / 2027' });
  ES_OG_PAGES.push({ file: esFile, badge, locale: 'es', line1: esL1, line2: `${esL2a} ${esL2b}`.trim(), sub1: esS1, sub2: esS2, keep: '2027', keepLabel: 'reglas actualizadas y estimación', meta: 'Herramientas / 2027' });
}

const SALARY_OG = [
  ['40000', '$40,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$40,000 después de impuestos', 'Todos los estados'],
  ['50000', '$50,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$50,000 después de impuestos', 'Todos los estados'],
  ['60000', '$60,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$60,000 después de impuestos', 'Todos los estados'],
  ['75000', '$75,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$75,000 después de impuestos', 'Todos los estados'],
  ['80000', '$80,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$80,000 después de impuestos', 'Todos los estados'],
  ['100000', '$100,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$100,000 después de impuestos', 'Todos los estados'],
  ['120000', '$120,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$120,000 después de impuestos', 'Todos los estados'],
  ['150000', '$150,000 After Taxes', 'Every State Compared', 'Take-home pay across all 50 states', 'and D.C. for 2027.', '$150,000 después de impuestos', 'Todos los estados'],
  ['hourly-15', '$15/Hour After Taxes', 'Every State Compared', 'Annual take-home at 40 hours a week', 'across all 50 states and D.C.', '$15/hora después de impuestos', 'Todos los estados'],
  ['hourly-20', '$20/Hour After Taxes', 'Every State Compared', 'Annual take-home at 40 hours a week', 'across all 50 states and D.C.', '$20/hora después de impuestos', 'Todos los estados'],
  ['hourly-25', '$25/Hour After Taxes', 'Every State Compared', 'Annual take-home at 40 hours a week', 'across all 50 states and D.C.', '$25/hora después de impuestos', 'Todos los estados'],
  ['hourly-30', '$30/Hour After Taxes', 'Every State Compared', 'Annual take-home at 40 hours a week', 'across all 50 states and D.C.', '$30/hora después de impuestos', 'Todos los estados'],
  ['hourly-35', '$35/Hour After Taxes', 'Every State Compared', 'Annual take-home at 40 hours a week', 'across all 50 states and D.C.', '$35/hora después de impuestos', 'Todos los estados'],
];
for (const [slug, l1, l2, s1, s2, esL1, esL2] of SALARY_OG) {
  OG_PAGES.push({ file: `after-taxes-${slug}.png`, badge: '2027', line1: l1, line2: l2, sub1: s1, sub2: s2, keep: '50+DC', keepLabel: 'states in one comparison table', meta: 'Salary / 2027' });
  ES_OG_PAGES.push({ file: `es-after-taxes-${slug}.png`, badge: '2027', locale: 'es', line1: esL1, line2: esL2, sub1: 'Pago neto en los 50 estados', sub2: 'y D.C. con reglas de 2027.', keep: '50+DC', keepLabel: 'estados en una tabla comparativa', meta: 'Salario / 2027' });
}
OG_PAGES.push({ file: 'after-taxes-hub.png', badge: '2027', line1: 'Salary After Taxes', line2: 'Every State Compared', sub1: 'Salary and hourly pages from $15/hr', sub2: 'to $150,000 across all 50 states and D.C.', keep: '13', keepLabel: 'salary and hourly pages for 2027', meta: 'Salary / 2027' });
ES_OG_PAGES.push({ file: 'es-after-taxes-hub.png', badge: '2027', locale: 'es', line1: 'Salario después de impuestos', line2: 'Todos los estados', sub1: 'Páginas por salario y tarifa por hora', sub2: 'de $15/hora a $150,000 en 2027.', keep: '13', keepLabel: 'páginas de salario y por hora', meta: 'Salario / 2027' });

for (const page of [...OG_PAGES, ...EXTRA_OG_PAGES, ...ES_OG_PAGES]) {
  const svg = ogSvg(page);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(ogDir, page.file));
  console.log(`generated og/${page.file}`);
}

console.log('Generated icons and editorial OG images.');
