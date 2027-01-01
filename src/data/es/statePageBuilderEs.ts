import { createDefaultInput } from '../../lib/defaults';
import { money } from '../../lib/format';
import {
  ES_CALCULATORS,
  getEsCalculatorByStateKey,
} from '../../lib/i18n';
import { calculatePaycheck, type PaycheckResult, type StateKey } from '../../lib/tax';
import type { CalculatorPageData, FaqItem, SourceLink } from '../types';

export interface EsStateConfig {
  stateKey: StateKey;
  stateName: string;
  title: string;
  description: string;
  heroLead: string;
  heroFact: { value: string; label: string; note: string };
  quickLead: string;
  taxSummary: string;
  stateTaxLabel: string;
  localTaxLabel?: string;
  leaveLabel?: string;
  intro: string;
  stateCard: string;
  localCard: string;
  localHtml: string;
  rateIntro: string;
  rateRows: [string, string][];
  rateNote: string;
  withholdingHtml: string;
  retirementNote: string;
  examplesNote: string;
  faqRate: FaqItem;
  faqLocal: FaqItem;
  related: StateKey[];
  sources: SourceLink[];
}

function calc(state: StateKey, salary: number): PaycheckResult {
  return calculatePaycheck({
    ...createDefaultInput(state),
    annualSalary: salary,
    filingStatus: 'single',
    payFrequency: 'biweekly',
  });
}

function stateLocalDetail(r: PaycheckResult, config: EsStateConfig): string {
  const parts: string[] = [];
  if (r.stateIncomeTax > 0.004) parts.push(`${money(r.stateIncomeTax)} de ${config.stateTaxLabel.toLowerCase()}`);
  if (r.localTax > 0.004) parts.push(`${money(r.localTax)} de ${(config.localTaxLabel ?? 'impuesto local').toLowerCase()}`);
  if (r.stateLeave > 0.004) parts.push(`${money(r.stateLeave)} de ${(config.leaveLabel ?? 'contribuciones estatales').toLowerCase()}`);
  return parts.length ? parts.join(' + ') : 'sin impuesto estatal sobre la renta ni deducción estatal de nómina';
}

function ficaOf(r: PaycheckResult): number {
  return r.socialSecurity + r.medicare + r.additionalMedicare;
}

function stateLocalOf(r: PaycheckResult): number {
  return r.stateIncomeTax + r.localTax + r.stateLeave;
}

function exampleRows(specials: {
  r40: PaycheckResult;
  r60: PaycheckResult;
  r75: PaycheckResult;
  r100: PaycheckResult;
}): string {
  return [40000, 60000, 75000, 100000]
    .map((salary) => {
      const r =
        salary === 40000
          ? specials.r40
          : salary === 60000
            ? specials.r60
            : salary === 75000
              ? specials.r75
              : specials.r100;
      const sl = stateLocalOf(r);
      return `<tr><td>${money(salary).replace('.00', '')}</td><td class="num">${money(r.federalIncomeTax)}</td><td class="num">${money(ficaOf(r))}</td><td class="num">${sl > 0 ? money(sl) : '—'}</td><td class="num">${money(r.netAnnual)}</td><td class="num">${money(r.netPerPeriod)}</td></tr>`;
    })
    .join('');
}

/**
 * Builds a Spanish calculator page using the same 2027 engine as the English site.
 * All dollar figures are computed at build time so translations never drift from the math.
 */
export function buildEsStatePage(config: EsStateConfig): CalculatorPageData {
  const { stateKey, stateName } = config;
  const nav = getEsCalculatorByStateKey(stateKey);
  if (!nav) throw new Error(`Missing Spanish nav entry for ${stateKey}`);
  const r40 = calc(stateKey, 40000);
  const r60 = calc(stateKey, 60000);
  const r75 = calc(stateKey, 75000);
  const r100 = calc(stateKey, 100000);
  const hourly = calculatePaycheck({
    ...createDefaultInput(stateKey),
    payMode: 'hourly',
    hourlyRate: 25,
    hoursPerWeek: 40,
    overtimeHours: 0,
    doubleTimeHours: 0,
    filingStatus: 'single',
  });
  const hourlyGross = 25 * 40 * 52;
  const slug = nav.slug === 'inicio' ? 'texas' : nav.slug;

  const quickAnswer = `<p><strong>${config.quickLead}</strong> Un trabajador soltero en ${stateName} que gana <strong>$60,000</strong> recibe aproximadamente <strong>${money(r60.netAnnual)} al año</strong> — unos <strong>${money(r60.netPerPeriod)} cada dos semanas</strong> — después de ${config.taxSummary}.</p>`;

  const rows = config.rateRows
    .map(([label, value]) => `<tr><td>${label}</td><td class="num">${value}</td></tr>`)
    .join('');

  const sections = [
    {
      id: `que-sale-del-cheque-${slug}`,
      title: `¿Qué sale de un cheque de pago en ${stateName}?`,
      tocLabel: 'Qué sale de tu cheque',
      html: `
        <p>${config.intro}</p>
        <div class="check-grid">
          <div class="check-card"><strong>Impuesto federal sobre la renta</strong>Retención por el método porcentual de la Publicación 15-T del IRS (2027), según tu sueldo, estado civil fiscal y Formulario W-4.</div>
          <div class="check-card"><strong>Impuesto estatal de ${stateName}</strong>${config.stateCard}</div>
          <div class="check-card"><strong>Impuestos locales y licencias</strong>${config.localCard}</div>
          <div class="check-card"><strong>FICA</strong>Seguro Social al 6.2% hasta $192,300 y Medicare al 1.45%, más 0.9% de Medicare adicional sobre salarios superiores a $200,000.</div>
        </div>
        ${config.localHtml}
      `,
    },
    {
      id: `tasas-${slug}-2027`,
      title: `Tasas y deducciones de ${stateName} para 2027`,
      tocLabel: 'Tasas y deducciones 2027',
      html: `
        <p>${config.rateIntro}</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Concepto estatal 2027</th><th>Valor</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
        <p class="note">${config.rateNote}</p>
        <div class="callout"><div><p><strong>Ejemplo con $60,000 de sueldo:</strong> las deducciones estatales y locales suman <strong>${money(stateLocalOf(r60))}</strong> (${stateLocalDetail(r60, config)}). Con ${money(r60.federalIncomeTax)} de impuesto federal y ${money(ficaOf(r60))} de FICA, la retención total es <strong>${money(r60.totalTaxes)}</strong> y el pago neto queda en <strong>${money(r60.netAnnual)}</strong> al año, o <strong>${money(r60.netPerPeriod)}</strong> cada dos semanas.</p></div></div>
      `,
    },
    {
      id: `ejemplos-${slug}`,
      title: `Calculadora de cheque de pago en ${stateName}: ejemplos de sueldo neto 2027`,
      tocLabel: 'Ejemplos de sueldo neto',
      html: `
        <p>Estas estimaciones son para un trabajador soltero pagado cada dos semanas, sin deducciones antes de impuestos, con las reglas de ${stateName} de 2027:</p>
        <div class="table-wrap"><table class="example-table">
          <thead><tr><th>Sueldo anual</th><th>Impuesto federal</th><th>Seguro Social + Medicare</th><th>Estatal y local</th><th>Pago neto anual</th><th>Pago neto por cheque</th></tr></thead>
          <tbody>${exampleRows({ r40, r60, r75, r100 })}</tbody>
        </table></div>
        <p class="note">${config.examplesNote}</p>
        <p>Con $40,000 al año el pago neto es de aproximadamente <strong>${money(r40.netAnnual)}</strong>; con $60,000 es <strong>${money(r60.netAnnual)}</strong>; con $75,000 es <strong>${money(r75.netAnnual)}</strong>; y con $100,000 es <strong>${money(r100.netAnnual)}</strong>. Las deducciones estatales y locales pasan de ${money(stateLocalOf(r40))} a ${money(stateLocalOf(r100))} entre esos dos extremos, mientras que el impuesto federal y FICA aplican en todo el país.</p>
      `,
    },
    {
      id: `por-hora-${slug}`,
      title: `Cheque de pago por hora en ${stateName} y horas extra`,
      tocLabel: 'Pago por hora y horas extra',
      html: `
        <p>Cambia la calculadora a <strong>Por hora</strong> para estimar un horario por hora. A <strong>$25 por hora</strong> durante 40 horas semanales, el sueldo bruto anual es de ${money(hourlyGross)}. Un trabajador soltero en ${stateName} sin deducciones antes de impuestos conserva aproximadamente <strong>${money(hourly.netAnnual)} al año</strong>, o <strong>${money(hourly.netPerPeriod)} cada dos semanas</strong>, después de impuestos federales, deducciones estatales y locales de unos ${money(stateLocalOf(hourly))}, Seguro Social y Medicare.</p>
        <p>La mayoría de los empleados por hora cubiertos por la ley federal FLSA reciben 1.5 veces su tarifa regular por las horas trabajadas después de 40 en una semana. Si agregas horas extra en la calculadora, la estimación suma automáticamente el sueldo bruto adicional, la retención y las contribuciones estatales de nómina. Las horas extra se gravan como salario ordinario: pueden cambiar tu retención, pero no tienen una tasa especial más baja.</p>
      `,
    },
    {
      id: `401k-${slug}`,
      title: `401(k), beneficios y W-4 en ${stateName}`,
      tocLabel: '401(k), beneficios y W-4',
      html: `
        ${config.withholdingHtml}
        <ul class="check-list">
          <li><strong>401(k) tradicional:</strong> ${config.retirementNote} El límite federal de aportación del empleado para 2027 es de $25,500.</li>
          <li><strong>Seguro médico, dental y de visión con un plan de la Sección 125:</strong> reduce el impuesto federal sobre la renta y FICA cuando se toma por nómina; el trato estatal se explica arriba.</li>
          <li><strong>HSA y FSA:</strong> reducen el impuesto federal sobre la renta y FICA cuando se aportan por nómina. Revisa la conformidad estatal en las notas de esta página.</li>
          <li><strong>Roth 401(k) y otras deducciones después de impuestos:</strong> no reducen el salario gravable actual.</li>
        </ul>
        <p>Usa la <a href="/es/#calculator">calculadora de cheque de pago</a> para agregar un porcentaje de 401(k), prima de seguro médico o HSA/FSA y ver el efecto en tu pago neto.</p>
      `,
    },
    {
      id: `adp-${slug}`,
      title: `Calculadora de cheque de pago ADP en ${stateName}: por qué varía la estimación`,
      tocLabel: 'ADP y diferencias de nómina',
      html: `
        <p>Si el resultado de una <strong>calculadora de cheque de pago ADP en ${stateName}</strong> o tu recibo de nómina no coincide con esta página, revisa estos puntos:</p>
        <ul>
          <li><strong>Tablas fiscales de 2027.</strong> Los sistemas de nómina deben usar las tablas federales, estatales y locales de 2027; un recibo con tablas anteriores dará una cifra distinta.</li>
          <li><strong>Certificado estatal de retención.</strong> El estado civil fiscal, las exenciones o créditos en tu formulario estatal y tu Formulario W-4 federal cambian el resultado.</li>
          <li><strong>Deducciones locales y de licencias.</strong> ${config.localCard.replace(/<[^>]+>/g, '')}</li>
          <li><strong>Beneficios y momento de pago.</strong> El 401(k), seguro médico, HSA/FSA, deducciones después de impuestos, bonos y alcanzar la base del Seguro Social cambian un cheque específico.</li>
        </ul>
        <p>Nuestra herramienta es independiente y no está afiliada a ADP. Para una segunda estimación con otros estados, prueba la <a href="/es/">calculadora de cheque de pago de Texas</a> o compara dos ofertas con nuestra <a href="/compare-paycheck-offers/">herramienta de comparación</a> (en inglés).</p>
      `,
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: `¿Cuánto queda de $60,000 después de impuestos en ${stateName}?`,
      answer: `Un trabajador soltero en ${stateName} que gana $60,000 en 2027 recibe aproximadamente ${money(r60.netAnnual)} al año, o ${money(r60.netPerPeriod)} cada dos semanas, sin deducciones antes de impuestos. El impuesto federal sobre la renta es de unos ${money(r60.federalIncomeTax)}, el Seguro Social y Medicare de ${money(ficaOf(r60))}, y las deducciones estatales y locales de ${money(stateLocalOf(r60))} (${stateLocalDetail(r60, config)}).`,
    },
    {
      question: `¿Cuánto queda de $100,000 después de impuestos en ${stateName}?`,
      answer: `Un trabajador soltero en ${stateName} que gana $100,000 en 2027 conserva aproximadamente ${money(r100.netAnnual)} al año, o ${money(r100.netPerPeriod)} cada dos semanas, sin deducciones antes de impuestos. El impuesto federal sobre la renta es de unos ${money(r100.federalIncomeTax)}, el Seguro Social y Medicare de ${money(ficaOf(r100))}, y las deducciones estatales y locales de ${money(stateLocalOf(r100))} (${stateLocalDetail(r100, config)}).`,
    },
    config.faqRate,
    config.faqLocal,
    {
      question: `¿Cuánto queda de $25 por hora después de impuestos en ${stateName}?`,
      answer: `A $25 por hora durante 40 horas semanales ($52,000 al año), un trabajador soltero en ${stateName} sin deducciones antes de impuestos recibe aproximadamente ${money(hourly.netAnnual)} al año, o ${money(hourly.netPerPeriod)} cada dos semanas, después del impuesto federal, las deducciones estatales y locales y FICA.`,
    },
    {
      question: `¿Las aportaciones al 401(k) reducen el impuesto sobre la renta en ${stateName}?`,
      answer: config.retirementNote,
    },
  ];

  const relatedLinks = config.related
    .map((key) => ES_CALCULATORS.find((item) => item.stateKey === key))
    .filter((item): item is (typeof ES_CALCULATORS)[number] => Boolean(item))
    .map((item) => ({
      href: item.path,
      label: item.title,
      badge: item.badge,
      blurb: `Estimación de pago neto 2027 para ${item.navLabel}.`,
    }));

  const federalSources: SourceLink[] = [
    { label: 'Publicación 15-T del IRS (2027): métodos de retención federal', url: 'https://www.irs.gov/publications/p15t' },
    { label: 'Administración del Seguro Social: base de contribución 2027', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
    { label: 'Formulario W-4 del IRS (2027)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
    { label: 'Aviso 2026-66 del IRS: límites de planes de retiro 2027', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
  ];

  return {
    slug: nav.slug,
    path: nav.path,
    stateKey,
    title: config.title,
    description: config.description,
    h1: `Calculadora de cheque de pago de ${stateName}`,
    h1Em: stateName,
    heroLead: config.heroLead,
    heroFact: config.heroFact,
    quickAnswer,
    sections,
    faqs,
    faqTitle: `${stateName}: preguntas frecuentes`,
    sources: [...federalSources, ...config.sources],
    related: [],
    relatedLinks,
  };
}
