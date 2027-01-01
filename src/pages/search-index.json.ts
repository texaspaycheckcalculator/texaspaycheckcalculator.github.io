import type { APIRoute } from 'astro';
import { CALCULATOR_PAGES } from '../data/calculator-pages';
import { TOOLS } from '../data/tools';
import { GUIDES } from '../data/guides';
import { ES_CALCULATOR_PAGES } from '../data/es';
import { ES_TOOLS } from '../data/es/tools';
import { ES_GUIDES } from '../data/es/guides';
import { SALARY_SPECS } from '../data/salaryPages';

interface SearchEntry {
  t: string;
  d: string;
  p: string;
  l: 'en' | 'es';
  c: 'calculator' | 'tool' | 'guide' | 'page';
  s: string;
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

function entry(
  t: string,
  d: string,
  p: string,
  l: 'en' | 'es',
  c: SearchEntry['c'],
  keywords: string[] = [],
): SearchEntry {
  return { t, d, p, l, c, s: normalize([t, d, ...keywords].join(' ')) };
}

export const GET: APIRoute = () => {
  const entries: SearchEntry[] = [];

  for (const page of CALCULATOR_PAGES) {
    entries.push(
      entry(page.title, page.description, page.path, 'en', 'calculator', [
        page.stateKey === 'OTHER' ? 'adp salary' : page.stateKey,
        page.h1,
      ]),
    );
  }
  for (const tool of TOOLS) {
    entries.push(entry(tool.title, tool.description, tool.path, 'en', 'tool', [tool.h1, tool.kicker]));
  }
  for (const guide of GUIDES) {
    entries.push(entry(guide.title, guide.description, guide.path, 'en', 'guide', [guide.h1, guide.topic]));
  }
  for (const spec of SALARY_SPECS) {
    entries.push(
      entry(
        `${spec.label} after taxes in 2027 – every state compared`,
        `Compare take-home pay on ${spec.label} across all 50 states and D.C. for 2027.`,
        `/after-taxes/${spec.param}/`,
        'en',
        'page',
      ),
    );
    entries.push(
      entry(
        `${spec.labelEs} después de impuestos en 2027 – todos los estados`,
        `Compara el pago neto de ${spec.labelEs} en los 50 estados y D.C. para 2027.`,
        `/es/despues-de-impuestos/${spec.esParam}/`,
        'es',
        'page',
      ),
    );
  }
  entries.push(
    entry('Salary after taxes in 2027', 'Compare take-home pay by salary and hourly rate across all 50 states and D.C. for 2027.', '/after-taxes/', 'en', 'page', ['salary', 'after tax', 'take home', 'hourly']),
    entry('Salario después de impuestos en 2027', 'Compara el pago neto por salario y tarifa por hora en los 50 estados y D.C. para 2027.', '/es/despues-de-impuestos/', 'es', 'page', ['salario', 'sueldo neto', 'por hora']),
    entry('All calculators, tools and guides', 'Directory of every 2027 paycheck calculator, tool and guide.', '/calculators/', 'en', 'page'),
    entry('Paycheck guides hub', 'Plain-English 2027 guides to FICA, OASDI, FIT, pay schedules and state comparisons.', '/guides/', 'en', 'page'),
    entry('About and methodology', 'How 2027 paycheck estimates work, sources, assumptions and limits.', '/about/', 'en', 'page'),
    entry('Contact and corrections', 'Report a rate error, broken link or calculation issue.', '/contact/', 'en', 'page'),
    entry('Privacy policy', 'Calculator data stays in the browser, cookies, Consent Mode v2 and GTM disclosure.', '/privacy-policy/', 'en', 'page'),
    entry('Terms of use', 'Terms for using the calculators and content.', '/terms/', 'en', 'page'),
    entry('Disclaimer', 'Educational estimates only; no affiliation with ADP or government agencies.', '/disclaimer/', 'en', 'page'),
    entry('Site updates and changelog', 'Public record of calculator releases, rate reviews and corrections.', '/updates/', 'en', 'page'),
    entry('Editorial and corrections policy', 'How rates are researched, reviewed, corrected and updated.', '/editorial-policy/', 'en', 'page'),
    entry('Embed the paycheck calculator', 'Free iframe widget for 2027 take-home pay estimates.', '/embed/', 'en', 'page'),
  );

  for (const page of ES_CALCULATOR_PAGES) {
    entries.push(
      entry(page.title, page.description, page.path, 'es', 'calculator', [
        page.stateKey,
        page.h1,
        'calculadora de cheque de pago sueldo neto',
      ]),
    );
  }
  for (const tool of ES_TOOLS) {
    entries.push(entry(tool.title, tool.description, tool.path, 'es', 'tool', [tool.h1, tool.kicker]));
  }
  for (const guide of ES_GUIDES) {
    entries.push(entry(guide.title, guide.description, guide.path, 'es', 'guide', [guide.h1, guide.kicker]));
  }
  entries.push(
    entry('Todas las calculadoras, herramientas y guías', 'Directorio de calculadoras de cheque de pago, herramientas y guías de 2027.', '/es/calculadoras/', 'es', 'page'),
    entry('Guías de cheque de pago', 'Guías en español sobre FICA, OASDI, FIT, YTD, salario por hora y estados.', '/es/guias/', 'es', 'page'),
    entry('Herramientas de pago', 'Herramientas en español para bonos, ofertas, aumentos, 1099 y 401(k).', '/es/herramientas/', 'es', 'page'),
    entry('Sobre y metodología', 'Cómo funcionan las estimaciones de 2027, fuentes oficiales y límites.', '/es/metodologia/', 'es', 'page'),
    entry('Contacto y correcciones', 'Reporta un error de tasa, enlace roto o cálculo.', '/es/contacto/', 'es', 'page'),
    entry('Política de privacidad', 'Datos locales, cookies, Consent Mode v2 y divulgación de GTM.', '/es/privacidad/', 'es', 'page'),
    entry('Términos de uso', 'Términos para usar las calculadoras y el contenido.', '/es/terminos/', 'es', 'page'),
    entry('Aviso legal', 'Solo estimaciones educativas; sin afiliación con ADP ni agencias gubernamentales.', '/es/aviso-legal/', 'es', 'page'),
    entry('Actualizaciones y registro de cambios', 'Registro público de cambios, revisión de tasas y correcciones.', '/es/actualizaciones/', 'es', 'page'),
    entry('Política editorial y de correcciones', 'Cómo se investigan, revisan, corrigen y actualizan las tasas.', '/es/politica-editorial/', 'es', 'page'),
    entry('Incrustar la calculadora de cheque de pago', 'Widget gratuito en iframe para estimaciones de pago neto 2027.', '/es/embed/', 'es', 'page'),
  );

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
