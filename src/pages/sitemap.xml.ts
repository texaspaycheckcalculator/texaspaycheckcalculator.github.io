import type { APIRoute } from 'astro';
import { CALCULATOR_PAGES } from '../data/calculator-pages';
import { SITE } from '../data/site';

const TRUST_PATHS = ['/about/', '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const paths = [...CALCULATOR_PAGES.map((page) => page.path), ...TRUST_PATHS];

  const urls = paths
    .map((path) => {
      const loc = `${base}${path}`;
      const isCalculator = CALCULATOR_PAGES.some((p) => p.path === path);
      const priority = path === '/' ? '1.0' : isCalculator ? '0.8' : '0.3';
      const changefreq = isCalculator ? 'monthly' : 'yearly';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
