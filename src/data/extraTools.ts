import { EXTRA_TOOLS_DEFS } from './extraToolsData';
import type { ToolPageData } from './tools';
import type { EsToolData } from './es/tools';

const FEDERAL_EN = [
  { label: 'IRS Publication 15-T (2027): Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/publications/p15t' },
  { label: 'Social Security Administration: 2027 contribution and benefit base', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
  { label: 'IRS Notice 2026-66: 2027 retirement plan limits', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
  { label: 'IRS Form W-4 (2027)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
];

const FEDERAL_ES = [
  { label: 'Publicación 15-T del IRS (2027): métodos de retención federal', url: 'https://www.irs.gov/publications/p15t' },
  { label: 'Administración del Seguro Social: base de contribución 2027', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
  { label: 'Aviso 2026-66 del IRS: límites de planes de retiro 2027', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
  { label: 'Formulario W-4 del IRS (2027)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
];

export const EXTRA_TOOLS: ToolPageData[] = EXTRA_TOOLS_DEFS.map((def) => ({
  slug: def.slug,
  path: def.path,
  title: def.title,
  description: def.description,
  h1: def.h1,
  kicker: def.kicker,
  heroLead: def.heroLead,
  heroFact: { value: def.heroFact.value, label: def.heroFact.label, note: def.heroFact.note },
  quickAnswer: def.quickAnswer,
  sections: [
    {
      id: `${def.slug}-how`,
      title: 'How this estimate works',
      html: `<p>${def.how}</p>`,
    },
    {
      id: `${def.slug}-assumptions`,
      title: 'Assumptions and limits',
      html: `<p>${def.assumptions}</p>`,
    },
    {
      id: `${def.slug}-next`,
      title: 'Related tools and next steps',
      html: `<ul class="check-list">${def.related
        .map((item) => `<li><a href="${item.href}">${item.label}</a> — ${item.blurb}</li>`)
        .join('')}</ul>`,
    },
  ],
  faqs: def.faqs.map((faq) => ({ question: faq.q, answer: faq.a })),
  sources: FEDERAL_EN,
  related: def.related.map((item) => ({
    href: item.href,
    label: item.label,
    badge: item.badge,
    blurb: item.blurb,
  })),
}));

export const EXTRA_ES_TOOLS: EsToolData[] = EXTRA_TOOLS_DEFS.map((def) => ({
  slug: def.esSlug,
  tool: def.slug,
  path: def.esPath,
  title: def.titleEs,
  description: def.descriptionEs,
  h1: def.h1Es,
  kicker: def.kickerEs,
  heroLead: def.heroLeadEs,
  heroFact: { value: def.heroFact.value, label: def.heroFact.labelEs, note: def.heroFact.noteEs },
  quickAnswer: def.quickAnswerEs,
  sections: [
    {
      id: `${def.esSlug}-como`,
      title: 'Cómo funciona esta estimación',
      html: `<p>${def.howEs}</p>`,
    },
    {
      id: `${def.esSlug}-supuestos`,
      title: 'Supuestos y límites',
      html: `<p>${def.assumptionsEs}</p>`,
    },
    {
      id: `${def.esSlug}-siguiente`,
      title: 'Herramientas relacionadas y siguientes pasos',
      html: `<ul class="check-list">${def.related
        .map((item) => `<li><a href="${item.hrefEs}">${item.labelEs}</a> — ${item.blurbEs}</li>`)
        .join('')}</ul>`,
    },
  ],
  faqs: def.faqs.map((faq) => ({ question: faq.qEs, answer: faq.aEs })),
  sources: FEDERAL_ES,
  related: def.related.map((item) => ({
    href: item.hrefEs,
    label: item.labelEs,
    badge: item.badgeEs,
    blurb: item.blurbEs,
  })),
}));
