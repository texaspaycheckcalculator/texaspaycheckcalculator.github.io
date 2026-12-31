import { CALCULATOR_PAGES } from '../data/calculator-pages';
import { CALCULATORS, SITE } from '../data/site';
import { buildExamplesTable, buildStateComparisonTable } from './examples';

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function inline(value: string): string {
  return decodeEntities(
    value
      .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
      .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
      .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
      .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, '*$1*')
      .replace(/<a\s+[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function separateBold(value: string): string {
  return value.replace(/(\*\*[^*]+\*\*)(?=[A-Za-z0-9])/g, '$1 ');
}

/** Convert the simple HTML fragments used in page data into readable Markdown-ish text. */
export function htmlToText(raw: string): string {
  let html = raw;

  // Tables first, so cell content can be inlined cleanly.
  html = html.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_match, table: string) => {
    const rows = [...table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((row) => {
      const cells = [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((cell) =>
        inline(cell[1]),
      );
      return `| ${cells.join(' | ')} |`;
    });
    return `\n\n${rows.join('\n')}\n\n`;
  });

  html = html
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_m, text: string) => `\n\n### ${inline(text)}\n\n`)
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_m, text: string) => `\n\n#### ${inline(text)}\n\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_m, text: string) => `\n- ${inline(text)}`)
    .replace(/<div[^>]*class="[^"]*check-card[^"]*"[^>]*>([\s\S]*?)<\/div>/gi, (_m, text: string) => `\n- ${separateBold(inline(text))}`)
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_m, text: string) => `\n\n${inline(text)}\n\n`)
    .replace(/<div[^>]*class="[^"]*callout[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi, (_m, text: string) => `\n\n> ${separateBold(inline(text))}\n\n`);

  // Fallback for any remaining tags/content.
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function pageMarkdown(slug: string): string {
  const page = CALCULATOR_PAGES.find((item) => item.slug === slug);
  if (!page) return '';
  const nav = CALCULATORS.find((item) => item.slug === slug);
  const base = SITE.url;

  const examplesHtml = page.examples ? buildExamplesTable(page.examples) : '';
  const comparisonHtml = page.showStateComparison ? buildStateComparisonTable() : '';

  const sections = page.sections
    .map((section) => {
      const html = section.html
        .replace('{{EXAMPLES_TABLE}}', examplesHtml)
        .replace('{{STATE_COMPARISON_TABLE}}', comparisonHtml);
      return `## ${section.title}\n\n${htmlToText(html)}`;
    })
    .join('\n\n');

  const faqs = page.faqs
    .map((faq) => `### ${inline(faq.question)}\n\n${htmlToText(faq.answer)}`)
    .join('\n\n');

  const sources = page.sources.map((source) => `- [${source.label}](${source.url})`).join('\n');

  return [
    `# ${page.h1}`,
    '',
    `URL: ${base}${nav?.path ?? page.path}`,
    `Primary topic: ${nav?.primaryKeyword ?? ''}`,
    '',
    page.heroLead,
    '',
    `**Quick answer:** ${htmlToText(page.quickAnswer)}`,
    '',
    sections,
    '',
    `## ${page.faqTitle ?? `${nav?.navLabel ?? ''} paycheck FAQs`}`,
    '',
    faqs,
    '',
    '## Sources and methodology',
    '',
    `Reviewed ${SITE.updatedLabel}. Estimates only; not tax, payroll or legal advice. Calculator inputs stay in the browser.`,
    '',
    sources,
    '',
  ].join('\n');
}

export function buildLlmsTxt(): string {
  const base = SITE.url;
  const calculators = CALCULATORS.map((item) => {
    return `- [${item.title}](${base}${item.path}): ${item.blurb}`;
  }).join('\n');

  return `# ${SITE.name}

> ${SITE.description}

The Paycheck Desk is an independent, privacy-first set of free 2027 paycheck calculators. Every calculation runs in the browser. Estimates are for education and planning only and are not tax, legal, financial or payroll advice. Not affiliated with ADP, SmartAsset, any government agency or any payroll provider.

Key facts:
- Tax year: 2027
- Tax rules reviewed: ${SITE.updatedLabel}
- Federal method: IRS Publication 15-T (2027) percentage method for automated payroll systems
- Inputs: salary or hourly rate, hours, overtime, pay frequency, filing status, state, local residency/city details, pre-tax deductions, W-4 details
- Outputs: estimated take-home pay per paycheck and per year, federal/state/local tax breakdown, FICA, deductions, effective tax rate, tax on the next $100
- No signup; calculator inputs are never sent to a server
- Official sources are linked on every calculator page

## Calculators

${calculators}

## Methodology and trust pages

- [About & methodology](${base}/about/): calculation formulas, 2027 tax rules, assumptions, limitations and editorial standards.
- [Contact & corrections](${base}/contact/): how to report a rate error or calculator bug through GitHub Issues.
- [Privacy policy](${base}/privacy-policy/): calculator data stays in the browser; sharing links encode inputs in the URL; Google Tag Manager disclosure.
- [Terms of use](${base}/terms/): acceptable use, intellectual property, third-party links and liability limits.
- [Disclaimer](${base}/disclaimer/): estimates only, no professional advice, no affiliation with ADP or government agencies.

## Optional

- [Full text for LLMs](${base}/llms-full.txt): complete text of every calculator guide, example table and FAQ in Markdown.
- [Sitemap](${base}/sitemap.xml): canonical list of all indexable pages.
- [Robots policy](${base}/robots.txt): all crawlers and AI agents are allowed to read the site.
`;
}

export function buildLlmsFullTxt(): string {
  const base = SITE.url;
  const header = `# ${SITE.name} — Full content for LLMs

> ${SITE.description}

Tax year 2027. Sources reviewed ${SITE.updatedLabel}. Independent estimates only — not tax, legal, financial or payroll advice. Not affiliated with ADP or any government agency. All calculations run in the browser; calculator inputs are not sent to a server.

Canonical site: ${base}/
Index file: ${base}/llms.txt

---

`;

  const pages = CALCULATOR_PAGES.map((page) => pageMarkdown(page.slug)).join('\n\n---\n\n');
  const trust = `

---

# Trust and legal summary

## About and methodology
${base}/about/ — Independent editorial team. 2027 federal withholding follows IRS Publication 15-T Worksheet 1A; FICA uses the 2027 Social Security wage base of $192,300, Medicare 1.45% and Additional Medicare 0.9% over $200,000. State rules cover Texas, Florida, New York City, Illinois, Ohio, Michigan, Colorado and Oregon, including local taxes where modeled. Estimates assume one job, a full year of residency and no supplemental wages unless W-4 entries are added.

## Privacy
${base}/privacy-policy/ — Calculator inputs are processed locally in the browser and are not transmitted or stored. Shared result links encode inputs in the URL. Google Tag Manager container GTM-T4V92LRX is loaded for measurement tags. No accounts, no email collection, no sale of personal information.

## Terms and disclaimer
${base}/terms/ and ${base}/disclaimer/ — Educational estimates only; not tax, legal, financial or payroll advice. Actual withholding can differ because of employer payroll settings, benefits, rounding, multiple jobs, bonuses or local rules. ADP is a trademark of its owner and is used only to describe an independent calculator.

## Contact
${base}/contact/ — Corrections and bug reports through GitHub Issues: ${SITE.repoIssuesUrl}
`;

  return `${header}${pages}${trust}`;
}
