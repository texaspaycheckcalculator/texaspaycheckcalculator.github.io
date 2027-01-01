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
  <text x="1144" y="31" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="1.4" fill="#C9C2B3">TAX YEAR 2027  /  SOURCES REVIEWED DEC 31, 2026</text>

  <!-- Left editorial block -->
  <text x="60" y="116" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="2.4" fill="${ACCENT_DARK}">FREE 2027 PAYCHECK CALCULATOR  /  ${esc(page.badge)}</text>
  <text x="58" y="218" font-family="${SERIF}" font-size="${titleSize}" font-weight="700" letter-spacing="-2.8" fill="${INK}">${esc(page.line1)}</text>
  <text x="58" y="${218 + titleSize + 6}" font-family="${SERIF}" font-size="${titleSize}" font-weight="700" font-style="italic" letter-spacing="-2.8" fill="${ACCENT}">${esc(page.line2)}</text>

  <line x1="60" y1="378" x2="750" y2="378" stroke="${INK}" stroke-width="1.5"/>
  <text x="60" y="420" font-family="${SANS}" font-size="22" font-weight="500" fill="${INK2}">${esc(page.sub1)}</text>
  <text x="60" y="452" font-family="${SANS}" font-size="${sub2Size}" font-weight="500" fill="${INK2}">${esc(page.sub2)}</text>

  <!-- Bottom bar -->
  <rect x="60" y="536" width="${badgeWidth}" height="38" fill="${INK}"/>
  <text x="${60 + badgeWidth / 2}" y="562" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="700" letter-spacing="1" fill="${PAPER}">${esc(page.badge)}</text>
  <text x="${60 + badgeWidth + 18}" y="562" font-family="${MONO}" font-size="13" letter-spacing="0.9" fill="${MUTED}">NO SIGNUP  ·  PRIVATE BY DESIGN  ·  BROWSER-ONLY MATH</text>
  <text x="1144" y="592" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="0.8" fill="${ACCENT_DARK}">texaspaycheckcalculator.github.io</text>

  <!-- Pay stub card -->
  <g transform="rotate(-2.2 1000 310)">
    <rect x="860" y="120" width="294" height="372" fill="${ACCENT}" transform="translate(8 8)"/>
    <rect x="860" y="120" width="294" height="372" fill="${INK}" stroke="${INK}" stroke-width="1.5"/>
    <text x="884" y="154" font-family="${MONO}" font-size="11.5" letter-spacing="1.8" fill="#BFB7A7">${esc(page.meta).toUpperCase()}</text>
    <text x="1130" y="154" text-anchor="end" font-family="${MONO}" font-size="11.5" letter-spacing="1.4" fill="#F29A7C">2027</text>
    <line x1="884" y1="170" x2="1130" y2="170" stroke="${PAPER}" stroke-opacity="0.32" stroke-dasharray="4 4"/>

    <text x="884" y="198" font-family="${MONO}" font-size="10.5" letter-spacing="1.6" fill="#BFB7A7">ESTIMATED TAKE-HOME</text>
    <text x="882" y="262" font-family="${SANS}" font-size="62" font-weight="800" letter-spacing="-3.4" fill="#FFFDF8">${esc(page.keep)}</text>
    <text x="884" y="288" font-family="${SANS}" font-size="${(page.keepLabel || 'of gross pay kept').length > 28 ? 13 : 15}" fill="#BFB7A7">${esc(page.keepLabel || 'of gross pay kept')}</text>

    <rect x="884" y="312" width="246" height="12" fill="${PAPER}" fill-opacity="0.14"/>
    <rect x="884" y="312" width="160" height="12" fill="#2A9D78"/>
    <rect x="1046" y="312" width="34" height="12" fill="#E4572E"/>
    <rect x="1082" y="312" width="26" height="12" fill="#E2A63D"/>
    <rect x="1110" y="312" width="20" height="12" fill="#6B9BCC"/>

    <text x="884" y="356" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="${PAPER}">■ TAKE-HOME</text>
    <text x="1130" y="356" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">EST.</text>
    <line x1="884" y1="372" x2="1130" y2="372" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="398" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="#E4572E">■ FEDERAL</text>
    <text x="1130" y="398" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">WITHHELD</text>
    <line x1="884" y1="414" x2="1130" y2="414" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="440" font-family="${MONO}" font-size="10.5" letter-spacing="1" fill="#E2A63D">■ FICA</text>
    <text x="1130" y="440" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="#BFB7A7">6.2% + 1.45%</text>
    <line x1="884" y1="456" x2="1130" y2="456" stroke="${PAPER}" stroke-opacity="0.2"/>
    <text x="884" y="478" font-family="${MONO}" font-size="10" letter-spacing="1.2" fill="#8F897C">UPDATED FOR 2027 RULES</text>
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
  { file: 'guides.png', badge: 'GUIDES', line1: 'Paycheck Guides', line2: '& Research Desk', sub1: 'Plain-English 2027 guides to FICA, OASDI, FIT,', sub2: 'pay schedules, hourly pay and state comparisons.', keep: '08', keepLabel: 'guides with clear worked examples', meta: 'Guides / Index' },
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
];

for (const page of [...OG_PAGES, ...EXTRA_OG_PAGES]) {
  const svg = ogSvg(page);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(ogDir, page.file));
  console.log(`generated og/${page.file}`);
}

console.log('Generated icons and editorial OG images.');
