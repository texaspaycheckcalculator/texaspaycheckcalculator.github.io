import type { APIRoute } from 'astro';
import { CALCULATOR_PAGES } from '../data/calculator-pages';
import { GUIDES } from '../data/guides';
import { TOOLS } from '../data/tools';
import { SITE } from '../data/site';
import { ES_CALCULATOR_PAGES } from '../data/es';
import { ES_GUIDES } from '../data/es/guides';
import { ES_TOOLS } from '../data/es/tools';
import { ES_TRUST_PATHS } from '../lib/i18n';
import { SALARY_SPECS } from '../data/salaryPages';

const TRUST_PATHS = ['/about/', '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/', '/updates/', '/editorial-policy/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);

  const entries: { path: string; priority: string; changefreq: string }[] = [
    ...CALCULATOR_PAGES.map((page) => ({
      path: page.path,
      priority: page.path === '/' ? '1.0' : '0.9',
      changefreq: 'monthly',
    })),
    ...TOOLS.map((tool) => ({ path: tool.path, priority: '0.8', changefreq: 'monthly' })),
    { path: '/guides/', priority: '0.7', changefreq: 'monthly' },
    { path: '/calculators/', priority: '0.8', changefreq: 'monthly' },
    { path: '/search/', priority: '0.4', changefreq: 'yearly' },
    ...GUIDES.map((guide) => ({ path: guide.path, priority: '0.7', changefreq: 'monthly' })),
    ...TRUST_PATHS.map((path) => ({ path, priority: '0.3', changefreq: 'yearly' })),
    ...ES_CALCULATOR_PAGES.map((page) => ({
      path: page.path,
      priority: page.path === '/es/' ? '0.9' : '0.8',
      changefreq: 'monthly',
    })),
    { path: '/es/guias/', priority: '0.7', changefreq: 'monthly' },
    { path: '/es/calculadoras/', priority: '0.8', changefreq: 'monthly' },
    { path: '/es/buscar/', priority: '0.4', changefreq: 'yearly' },
    ...ES_GUIDES.map((guide) => ({ path: guide.path, priority: '0.7', changefreq: 'monthly' })),
    { path: '/es/herramientas/', priority: '0.7', changefreq: 'monthly' },
    ...ES_TOOLS.map((tool) => ({ path: tool.path, priority: '0.7', changefreq: 'monthly' })),
    { path: '/after-taxes/', priority: '0.8', changefreq: 'monthly' },
    ...SALARY_SPECS.map((spec) => ({ path: `/after-taxes/${spec.param}/`, priority: '0.6', changefreq: 'monthly' })),
    { path: '/es/despues-de-impuestos/', priority: '0.8', changefreq: 'monthly' },
    ...SALARY_SPECS.map((spec) => ({ path: `/es/despues-de-impuestos/${spec.esParam}/`, priority: '0.6', changefreq: 'monthly' })),
    ...ES_TRUST_PATHS.map((path) => ({ path, priority: '0.3', changefreq: 'yearly' })),
  ];

  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${base}${entry.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
