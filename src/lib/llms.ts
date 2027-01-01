import { CALCULATOR_PAGES } from '../data/calculator-pages';
import { CALCULATORS, SITE } from '../data/site';
import { TOOLS } from '../data/tools';
import { GUIDES } from '../data/guides';
import { ES_CALCULATOR_PAGES } from '../data/es';
import { ES_GUIDES } from '../data/es/guides';
import { ES_TOOLS } from '../data/es/tools';
import { SALARY_SPECS } from '../data/salaryPages';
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

  const tools = TOOLS.map((tool) => `- [${tool.h1}](${base}${tool.path}): ${tool.description}`).join('\n');
  const guides = GUIDES.map((guide) => `- [${guide.h1}](${base}${guide.path}): ${guide.description}`).join('\n');
  const esCalculators = ES_CALCULATOR_PAGES.map(
    (page) => `- [${page.h1}](${base}${page.path}): ${page.description}`,
  ).join('\n');
  const esGuides = ES_GUIDES.map((guide) => `- [${guide.h1}](${base}${guide.path}): ${guide.description}`).join('\n');
  const esTools = ES_TOOLS.map((tool) => `- [${tool.h1}](${base}${tool.path}): ${tool.description}`).join('\n');
  const salaryPages = [
    `- [Salary after taxes in 2027](${base}/after-taxes/): index of all salary and hourly after-tax comparison pages.`,
    ...SALARY_SPECS.map(
      (spec) =>
        `- [${spec.label} after taxes in 2027 – every state compared](${base}/after-taxes/${spec.param}/): all 50 states and D.C. take-home pay on ${spec.label}.`,
    ),
  ].join('\n');
  const esSalaryPages = [
    `- [Salario después de impuestos en 2027](${base}/es/despues-de-impuestos/): índice de todas las páginas de salario y tarifa por hora.`,
    ...SALARY_SPECS.map(
      (spec) =>
        `- [${spec.labelEs} después de impuestos en 2027 – todos los estados](${base}/es/despues-de-impuestos/${spec.esParam}/): pago neto en los 50 estados y D.C. para ${spec.labelEs}.`,
    ),
  ].join('\n');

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

## Tools

${tools}

## Guides

${guides}

## Salary comparison pages

${salaryPages}

## Español (Spanish edition)

- [Inicio en español](${base}/es/): calculadora de cheque de pago de Texas y selector de 51 estados y ciudades (los 50 estados y D.C.), con reglas de 2027.
- [Guías en español](${base}/es/guias/): 15 guías sobre FICA, OASDI, FIT, YTD, tabla de salario por hora, impuestos retenidos, cheques de pago al año, comparación Texas/Florida/NYC, W-2 vs 1099, finiquito, recibo de pago, 401(k), horas extra, HSA/FSA y reembolsos.
- [Herramientas en español](${base}/es/herramientas/): 21 herramientas — bonos, comparar ofertas, pago neto deseado, salario por hora, aumentos, impuestos 1099, costo de empleador, 401(k), retención W-4, horas extra, finiquito, ahorro HSA/FSA, frecuencia de pago, mudanza, Roth vs 401(k) tradicional, aportación del empleador al 401(k), W-2 vs 1099, impuestos multiestatales, revisión de retención, RSU y bono bruto.
- [Salario después de impuestos en español](${base}/es/despues-de-impuestos/): índice de páginas para $40,000 a $150,000 al año y $15 a $35 por hora en los 50 estados y D.C.
- [Metodología en español](${base}/es/metodologia/): supuestos, fuentes oficiales y límites de las estimaciones.
- [Privacidad en español](${base}/es/privacidad/): datos locales, Consent Mode v2 y opciones de cookies.
- [Directorio en español](${base}/es/calculadoras/) y [búsqueda](${base}/es/buscar/): todas las calculadoras, herramientas y guías en un solo lugar.

## Calculadoras en español (Spanish calculators)

${esCalculators}

## Guías en español (Spanish guides)

${esGuides}

## Herramientas en español (Spanish tools)

${esTools}

## Páginas de salario en español (Spanish salary pages)

${esSalaryPages}

## Methodology and trust pages

- [About & methodology](${base}/about/): calculation formulas, 2027 tax rules, assumptions, limitations and editorial standards.
- [Contact & corrections](${base}/contact/): how to report a rate error or calculator bug through GitHub Issues.
- [Privacy policy](${base}/privacy-policy/): calculator data stays in the browser; sharing links encode inputs in the URL; Google Tag Manager disclosure.
- [Terms of use](${base}/terms/): acceptable use, intellectual property, third-party links and liability limits.
- [Disclaimer](${base}/disclaimer/): estimates only, no professional advice, no affiliation with ADP or government agencies.
- [Site updates](${base}/updates/): public changelog of calculators, tools, guides and corrections.
- [Editorial policy](${base}/editorial-policy/): how rates are researched, reviewed and corrected.
- [All calculators directory](${base}/calculators/) and [site search](${base}/search/): every calculator, tool and guide in one place.

## Optional

- [Full text for LLMs](${base}/llms-full.txt): complete text of every calculator guide, example table and FAQ in Markdown.
- [Sitemap](${base}/sitemap.xml): canonical list of all indexable pages.
- [Robots policy](${base}/robots.txt): all crawlers and AI agents are allowed to read the site.
`;
}

function genericMarkdown(input: {
  h1: string;
  url: string;
  topic: string;
  lead: string;
  quickAnswer?: string;
  sections: { title: string; html: string }[];
  faqs: { question: string; answer: string }[];
  faqTitle: string;
  sources: { label: string; url: string }[];
}): string {
  const sections = input.sections
    .map((section) => `## ${section.title}\n\n${htmlToText(section.html)}`)
    .join('\n\n');
  const faqs = input.faqs
    .map((faq) => `### ${inline(faq.question)}\n\n${htmlToText(faq.answer)}`)
    .join('\n\n');
  const sources = input.sources.map((source) => `- [${source.label}](${source.url})`).join('\n');
  return [
    `# ${input.h1}`,
    '',
    `URL: ${input.url}`,
    `Primary topic: ${input.topic}`,
    '',
    input.lead,
    '',
    input.quickAnswer ? `**Quick answer:** ${htmlToText(input.quickAnswer)}\n` : '',
    sections,
    '',
    `## ${input.faqTitle}`,
    '',
    faqs,
    '',
    '## Sources and methodology',
    '',
    `Reviewed ${SITE.updatedLabel}. Estimates and general information only; not tax, payroll or legal advice.`,
    '',
    sources,
    '',
  ].join('\n');
}

function toolMarkdown(slug: string): string {
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) return '';
  return genericMarkdown({
    h1: tool.h1,
    url: `${SITE.url}${tool.path}`,
    topic: tool.kicker,
    lead: tool.heroLead,
    quickAnswer: tool.quickAnswer,
    sections: tool.sections,
    faqs: tool.faqs,
    faqTitle: 'Frequently asked questions',
    sources: tool.sources,
  });
}

function guideMarkdown(slug: string): string {
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) return '';
  return genericMarkdown({
    h1: guide.h1,
    url: `${SITE.url}${guide.path}`,
    topic: guide.topic,
    lead: guide.heroLead,
    quickAnswer: guide.quickAnswer,
    sections: guide.sections,
    faqs: guide.faqs,
    faqTitle: 'Frequently asked questions',
    sources: guide.sources,
  });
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
  const tools = TOOLS.map((tool) => toolMarkdown(tool.slug)).join('\n\n---\n\n');
  const guides = GUIDES.map((guide) => guideMarkdown(guide.slug)).join('\n\n---\n\n');

  const esPagesMd = ES_CALCULATOR_PAGES.map((page) =>
    genericMarkdown({
      h1: page.h1,
      url: `${base}${page.path}`,
      topic: page.stateKey,
      lead: page.heroLead,
      quickAnswer: page.quickAnswer,
      sections: page.sections,
      faqs: page.faqs,
      faqTitle: page.faqTitle ?? 'Preguntas frecuentes',
      sources: page.sources,
    }),
  ).join('\n\n---\n\n');
  const esToolsMd = ES_TOOLS.map((tool) =>
    genericMarkdown({
      h1: tool.h1,
      url: `${base}${tool.path}`,
      topic: tool.kicker,
      lead: tool.heroLead,
      quickAnswer: tool.quickAnswer,
      sections: tool.sections,
      faqs: tool.faqs,
      faqTitle: 'Preguntas frecuentes',
      sources: tool.sources,
    }),
  ).join('\n\n---\n\n');
  const esGuidesMd = ES_GUIDES.map((guide) =>
    genericMarkdown({
      h1: guide.h1,
      url: `${base}${guide.path}`,
      topic: guide.kicker,
      lead: guide.heroLead,
      quickAnswer: guide.quickAnswer,
      sections: guide.sections,
      faqs: guide.faqs,
      faqTitle: 'Preguntas frecuentes',
      sources: guide.sources,
    }),
  ).join('\n\n---\n\n');
  const esBlock = `\n\n---\n\n# Edición en español (Español)\n\n${esPagesMd}\n\n---\n\n${esToolsMd}\n\n---\n\n${esGuidesMd}`;
  const trust = `

---

# Trust and legal summary

## About and methodology
${base}/about/ — Independent editorial team. 2027 federal withholding follows IRS Publication 15-T Worksheet 1A; FICA uses the 2027 Social Security wage base of $192,300, Medicare 1.45% and Additional Medicare 0.9% over $200,000. State rules cover 51 state and city calculators across all 50 states and Washington, D.C. (including New York City), with local taxes modeled for Ohio, Michigan, Oregon, Pennsylvania, Maryland, Indiana, Kentucky, Alabama, Delaware and Missouri. The site also publishes 21 pay planning tools, 26 salary comparison pages (13 each in English and Spanish: $40,000–$150,000 a year and $15–$35 an hour) and 15 guides. Estimates assume one job, a full year of residency and no supplemental wages unless W-4 entries are added.

## Privacy
${base}/privacy-policy/ — Calculator inputs are processed locally in the browser and are not transmitted or stored. Shared result links encode inputs in the URL. Google Tag Manager container GTM-T4V92LRX is loaded for measurement tags. No accounts, no email collection, no sale of personal information.

## Terms and disclaimer
${base}/terms/ and ${base}/disclaimer/ — Educational estimates only; not tax, legal, financial or payroll advice. Actual withholding can differ because of employer payroll settings, benefits, rounding, multiple jobs, bonuses or local rules. ADP is a trademark of its owner and is used only to describe an independent calculator.

## Contact
${base}/contact/ — Corrections and bug reports through GitHub Issues: ${SITE.repoIssuesUrl}
`;

  return `${header}${pages}\n\n---\n\n${tools}\n\n---\n\n${guides}${esBlock}\n\n---\n\n${trust}`;
}
