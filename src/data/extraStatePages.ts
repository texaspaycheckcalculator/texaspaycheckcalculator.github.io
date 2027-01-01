import { EXTRA_STATES, type ExtraStateDef } from './extraStatesData';
import { buildStatePage } from './statePageBuilder';
import { quickFigure } from '../lib/examples';
import { money } from '../lib/format';
import type { PaycheckResult } from '../lib/tax';
import type { CalculatorPageData } from './types';

function stateLocalDetail(result: PaycheckResult, def: ExtraStateDef): string {
  const parts: string[] = [];
  if (result.stateIncomeTax > 0.004) parts.push(`${money(result.stateIncomeTax)} ${def.stateTaxLabel.toLowerCase()}`);
  if (result.localTax > 0.004) parts.push(`${money(result.localTax)} ${(def.localTaxLabel ?? 'local tax').toLowerCase()}`);
  if (result.stateLeave > 0.004) parts.push(`${money(result.stateLeave)} ${(def.leaveLabel ?? 'state leave contribution').toLowerCase()}`);
  return parts.length ? parts.join(' + ') : 'no state or local income tax';
}

function build(def: ExtraStateDef): CalculatorPageData {
  const r60 = quickFigure(def.key).result;
  const r100 = quickFigure(def.key, 100000).result;
  const rows = def.rateRows
    .map(([label, value]) => `<tr><td>${label}</td><td class="num">${value}</td></tr>`)
    .join('');
  const stateLocal60 = r60.stateIncomeTax + r60.localTax + r60.stateLeave;
  const stateLocal100 = r100.stateIncomeTax + r100.localTax + r100.stateLeave;

  return buildStatePage({
    slug: def.slug,
    stateKey: def.key,
    stateName: def.name,
    title: def.title,
    description: def.description,
    heroLead: def.heroLead,
    heroFact: { value: def.heroFact.value, label: def.heroFact.label, note: def.heroFact.note },
    quickLead: def.quickLead,
    taxSummary: def.taxSummary,
    stateTaxLabel: def.stateTaxLabel,
    localTaxLabel: def.localTaxLabel,
    leaveLabel: def.leaveLabel,
    paycheckIntro: `A 2027 ${def.name} paycheck includes ${def.taxSummary}${def.localTaxLabel || def.leaveLabel ? ', plus the state or local payroll items noted below' : ''}. ${def.localCard}`,
    stateTaxCard: def.stateCard,
    localCard: def.localCard,
    localTaxHtml: def.localHtml,
    rateTableTitle: `${def.name} income tax rates and deductions for 2027`,
    rateIntro: def.rateIntro,
    rateTableHtml: `
      <div class="table-wrap"><table>
        <thead><tr><th>${def.name} 2027 item</th><th>Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="note">${def.rateNote}</p>
    `,
    rateExplanationHtml: `
      <p>For a single worker earning $60,000, ${def.name} state and local deductions total about <strong>${money(stateLocal60)}</strong> (${stateLocalDetail(r60, def)}). At $100,000 they total about <strong>${money(stateLocal100)}</strong> (${stateLocalDetail(r100, def)}).</p>
      <p>${def.rateNote}</p>
    `,
    withholdingHtml: `
      <p>${def.withholdingNote}</p>
      <p>Federal withholding follows <strong>Form W-4</strong>. Traditional 401(k) deferrals and Section 125 health premiums generally reduce state taxable wages where the state starts from federal taxable income; this calculator applies the same pre-tax wage base to federal and state withholding.</p>
    `,
    retirementNote: `${def.name} generally follows federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions for wage tax withholding, so these payroll deductions reduce ${def.name} taxable wages as well as federal wages where the state starts from federal taxable income. Traditional 401(k) deferrals do not reduce Social Security or Medicare.`,
    examplesNote: `Single filer, paid every two weeks, no pre-tax deductions and no local tax unless you enter one. ${def.rateNote}`,
    sources: def.sources.map((source) => ({ label: source.label, url: source.url })),
    faqRate: { question: def.faqRate.q, answer: def.faqRate.a },
    faqLocal: { question: def.faqLocal.q, answer: def.faqLocal.a },
    related: def.related,
  });
}

export const EXTRA_STATE_PAGES: CalculatorPageData[] = EXTRA_STATES.map(build);
