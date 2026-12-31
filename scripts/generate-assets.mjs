import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const ogDir = path.join(publicDir, 'og');
await mkdir(ogDir, { recursive: true });

const MARK = `
  <g transform="translate(64, 52)">
    <rect width="58" height="58" rx="17" fill="#17A47A"/>
    <path d="M16 18h26M16 28.5h15M16 39h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="39" cy="39" r="10" fill="#F2B84B"/>
    <path d="M34.8 39.2l2.8 2.8 5.2-5.8" fill="none" stroke="#0B1F2A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

const OG_PAGES = [
  {
    file: 'home.png',
    badge: 'TX',
    line1: 'Texas Paycheck',
    line2: 'Calculator',
    sub1: 'See your 2027 take-home pay after',
    sub2: 'federal taxes, Social Security & Medicare.',
    accent: '#34C99A',
    keep: '84.1%',
  },
  {
    file: 'florida-paycheck-calculator.png',
    badge: 'FL',
    line1: 'Florida Paycheck',
    line2: 'Calculator',
    sub1: 'No state income tax. Estimate 2027',
    sub2: 'take-home pay in seconds.',
    accent: '#34C99A',
    keep: '84.1%',
  },
  {
    file: 'nyc-paycheck-calculator.png',
    badge: 'NYC',
    line1: 'NYC Paycheck',
    line2: 'Calculator',
    sub1: 'Federal, NY State & NYC resident tax,',
    sub2: 'plus PFL and disability in one estimate.',
    accent: '#F2B84B',
    keep: '76.1%',
  },
  {
    file: 'illinois-paycheck-calculator.png',
    badge: 'IL',
    line1: 'Illinois Paycheck',
    line2: 'Calculator',
    sub1: '4.95% flat tax and 2027 IL-W-4',
    sub2: 'allowances, explained in plain English.',
    accent: '#6F9DEA',
    keep: '79.4%',
  },
  {
    file: 'ohio-paycheck-calculator.png',
    badge: 'OH',
    line1: 'Ohio Paycheck',
    line2: 'Calculator',
    sub1: 'State, city and school district taxes',
    sub2: 'in one clean 2027 estimate.',
    accent: '#F2B84B',
    keep: '81.7%',
  },
  {
    file: 'michigan-paycheck-calculator.png',
    badge: 'MI',
    line1: 'Michigan Paycheck',
    line2: 'Calculator',
    sub1: '4.25% state tax, personal exemptions',
    sub2: 'and Michigan city taxes.',
    accent: '#46B7C7',
    keep: '80.3%',
  },
  {
    file: 'colorado-paycheck-calculator.png',
    badge: 'CO',
    line1: 'Colorado Paycheck',
    line2: 'Calculator',
    sub1: 'New 2027 graduated tax rates and',
    sub2: 'the employee FAMLI premium included.',
    accent: '#B08BE0',
    keep: '80.1%',
  },
  {
    file: 'oregon-paycheck-calculator.png',
    badge: 'OR',
    line1: 'Oregon Paycheck',
    line2: 'Calculator',
    sub1: 'Oregon tax, Paid Leave, transit tax',
    sub2: 'and Portland-area local options.',
    accent: '#34C99A',
    keep: '76.8%',
  },
  {
    file: 'adp-salary-paycheck-calculator.png',
    badge: 'ADP',
    line1: 'ADP Salary',
    line2: 'Paycheck Calculator',
    sub1: 'Independent 2027 salary-to-take-home',
    sub2: 'estimate. Not affiliated with ADP.',
    accent: '#6F9DEA',
    keep: '84.1%',
  },
  {
    file: 'default.png',
    badge: '2027',
    line1: 'Free Paycheck',
    line2: 'Calculators',
    sub1: 'Texas, Florida, NYC, Illinois, Ohio,',
    sub2: 'Michigan, Colorado, Oregon & salary.',
    accent: '#34C99A',
    keep: '2027',
  },
];

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function ogSvg(page) {
  const titleSize = page.line1.length > 15 || page.line2.length > 17 ? 66 : 78;
  const badgeWidth = page.badge.length > 2 ? 112 : 88;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#081923"/>
      <stop offset="0.55" stop-color="#0B232B"/>
      <stop offset="1" stop-color="#0A342D"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.88" cy="0.08" r="0.62">
      <stop offset="0" stop-color="#22B588" stop-opacity="0.42"/>
      <stop offset="1" stop-color="#22B588" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.05" cy="1" r="0.55">
      <stop offset="0" stop-color="#46B7C7" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#46B7C7" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#FFFFFF" fill-opacity="0.08"/>
    </pattern>
    <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#000000" flood-opacity="0.32"/>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  ${MARK}
  <text x="140" y="76" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="3.2" fill="#C8F4E2">TEXASPAYCHECKCALCULATOR.GITHUB.IO</text>
  <text x="140" y="101" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="500" letter-spacing="1.6" fill="#8FB7B0">FREE 2027 PAYCHECK CALCULATOR</text>

  <rect x="72" y="204" width="8" height="${titleSize * 2 - 20}" rx="4" fill="${page.accent}"/>
  <text x="104" y="274" font-family="Segoe UI, Arial, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="-2.8" fill="#FFFFFF">${esc(page.line1)}</text>
  <text x="104" y="${274 + titleSize + 10}" font-family="Segoe UI, Arial, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="-2.8" fill="${page.accent}">${esc(page.line2)}</text>

  <text x="106" y="468" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" fill="#D7E6E3">${esc(page.sub1)}</text>
  <text x="106" y="504" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" fill="#D7E6E3">${esc(page.sub2)}</text>

  <!-- mini result card -->
  <g filter="url(#cardShadow)">
    <rect x="858" y="172" width="278" height="290" rx="26" fill="#0F2D35" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.5"/>
  </g>
  <text x="884" y="212" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="#9EC4BC">ESTIMATED TAKE-HOME</text>
  <rect x="1064" y="194" width="50" height="22" rx="8" fill="#FFFFFF" fill-opacity="0.1"/>
  <text x="1089" y="210" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#C8F4E2">2027</text>
  <text x="884" y="282" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="800" letter-spacing="-2.5" fill="#FFFFFF">${esc(page.keep)}</text>
  <text x="884" y="310" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="500" fill="#A8C8C2">of gross pay kept</text>

  <rect x="884" y="338" width="226" height="13" rx="6.5" fill="#FFFFFF" fill-opacity="0.13"/>
  <rect x="884" y="338" width="150" height="13" rx="6.5" fill="${page.accent}"/>
  <rect x="1036" y="338" width="34" height="13" fill="#6F9DEA"/>
  <rect x="1072" y="338" width="30" height="13" fill="#46B7C7"/>
  <rect x="1104" y="338" width="20" height="13" fill="#A4B4BD"/>

  <circle cx="890" cy="386" r="5" fill="${page.accent}"/>
  <text x="902" y="391" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#D7E6E3">Take-home</text>
  <circle cx="1010" cy="386" r="5" fill="#6F9DEA"/>
  <text x="1022" y="391" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#D7E6E3">Federal tax</text>
  <circle cx="890" cy="416" r="5" fill="#46B7C7"/>
  <text x="902" y="421" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#D7E6E3">FICA</text>
  <circle cx="1010" cy="416" r="5" fill="#A4B4BD"/>
  <text x="1022" y="421" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#D7E6E3">State &amp; benefits</text>

  <!-- badge bottom left -->
  <rect x="72" y="548" width="${badgeWidth}" height="44" rx="14" fill="${page.accent}"/>
  <text x="${72 + badgeWidth / 2}" y="577" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#081923">${esc(page.badge)}</text>
  <text x="${72 + badgeWidth + 20}" y="577" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="600" fill="#E5F1EE">No signup  ·  Private by design  ·  2027 tax rules</text>
</svg>`;
}

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0F8A68"/>
      <stop offset="1" stop-color="#075945"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="132" fill="url(#g)"/>
  <circle cx="394" cy="112" r="160" fill="#FFFFFF" fill-opacity="0.06"/>
  <path d="M144 170h224M144 250h126M144 330h84" stroke="#FFFFFF" stroke-width="36" stroke-linecap="round"/>
  <circle cx="340" cy="330" r="86" fill="#F2B84B"/>
  <path d="M303 332l24 24 46-50" fill="none" stroke="#0B1F2A" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// Icons
await sharp(Buffer.from(ICON_SVG)).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
await sharp(Buffer.from(ICON_SVG)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
await sharp(Buffer.from(ICON_SVG)).resize(48, 48).png().toFile(path.join(publicDir, 'favicon-48.png'));

for (const page of OG_PAGES) {
  const svg = ogSvg(page);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(ogDir, page.file));
  console.log(`generated og/${page.file}`);
}

console.log('Generated icons and OG images.');
