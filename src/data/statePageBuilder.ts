import { createDefaultInput } from '../lib/defaults';
import { money } from '../lib/format';
import { calculatePaycheck, type PaycheckResult, type StateKey } from '../lib/tax';
import { COMMON_FEDERAL_SOURCES } from './common';
import type { CalculatorPageData, FaqItem, PageSection, SourceLink } from './types';

export interface StatePageConfig {
  slug: string;
  stateKey: StateKey;
  stateName: string;
  title: string;
  description: string;
  heroLead: string;
  heroFact: { value: string; label: string; note: string };
  /** Opening bold sentence of the quick answer, e.g. "California taxes wages at 1% to 13.3% plus 1.4% SDI." */
  quickLead: string;
  /** What the take-home is after, e.g. "federal tax, California income tax, SDI, Social Security and Medicare". */
  taxSummary: string;
  stateTaxLabel: string;
  localTaxLabel?: string;
  leaveLabel?: string;
  paycheckIntro: string;
  stateTaxCard: string;
  localCard: string;
  localTaxHtml: string;
  rateTableTitle: string;
  rateIntro: string;
  rateTableHtml: string;
  rateExplanationHtml: string;
  extraSections?: PageSection[];
  withholdingHtml: string;
  retirementNote: string;
  examplesNote: string;
  sources: SourceLink[];
  faqRate: FaqItem;
  faqLocal: FaqItem;
  related: string[];
}

function calc(state: StateKey, salary: number): PaycheckResult {
  return calculatePaycheck({
    ...createDefaultInput(state),
    annualSalary: salary,
    filingStatus: 'single',
    payFrequency: 'biweekly',
  });
}

function stateLocalDetail(r: PaycheckResult, config: StatePageConfig): string {
  const parts: string[] = [];
  if (r.stateIncomeTax > 0.004) parts.push(`${money(r.stateIncomeTax)} ${config.stateTaxLabel.toLowerCase()}`);
  if (r.localTax > 0.004) parts.push(`${money(r.localTax)} ${(config.localTaxLabel ?? 'local income tax').toLowerCase()}`);
  if (r.stateLeave > 0.004) parts.push(`${money(r.stateLeave)} ${(config.leaveLabel ?? 'state leave contributions').toLowerCase()}`);
  return parts.length ? parts.join(' + ') : 'no state income tax or state payroll deduction';
}

function ficaOf(r: PaycheckResult): number {
  return r.socialSecurity + r.medicare + r.additionalMedicare;
}

function stateLocalOf(r: PaycheckResult): number {
  return r.stateIncomeTax + r.localTax + r.stateLeave;
}

function faq60(config: StatePageConfig, r60: PaycheckResult): FaqItem {
  return {
    question: `How much is $60,000 after taxes in ${config.stateName}?`,
    answer: `A single ${config.stateName} worker earning $60,000 in 2027 takes home about ${money(r60.netAnnual)} a year, or ${money(r60.netPerPeriod)} every two weeks, with no pre-tax deductions. Federal income tax is about ${money(r60.federalIncomeTax)}, Social Security and Medicare ${money(ficaOf(r60))}, and state and local deductions ${money(stateLocalOf(r60))} (${stateLocalDetail(r60, config)}).`,
  };
}

function faq100(config: StatePageConfig, r100: PaycheckResult): FaqItem {
  return {
    question: `How much is $100,000 after taxes in ${config.stateName}?`,
    answer: `A single ${config.stateName} worker earning $100,000 in 2027 keeps about ${money(r100.netAnnual)} a year, or ${money(r100.netPerPeriod)} every two weeks, with no pre-tax deductions. Federal income tax is about ${money(r100.federalIncomeTax)}, Social Security and Medicare ${money(ficaOf(r100))}, and state and local deductions ${money(stateLocalOf(r100))} (${stateLocalDetail(r100, config)}).`,
  };
}

/**
 * Builds a full editorial calculator page from state-specific editorial copy
 * while computing every dollar figure from the 2027 tax engine.
 */
export function buildStatePage(config: StatePageConfig): CalculatorPageData {
  const { stateKey, stateName, slug } = config;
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

  const quickAnswer = `<p><strong>${config.quickLead}</strong> A single ${stateName} worker earning <strong>$60,000</strong> takes home about <strong>${money(r60.netAnnual)} a year</strong> — roughly <strong>${money(r60.netPerPeriod)} every two weeks</strong> — after ${config.taxSummary}.</p>`;

  const sections: PageSection[] = [
    {
      id: `what-comes-out-of-${slug}-paycheck`,
      title: `What comes out of a ${stateName} paycheck?`,
      tocLabel: 'What comes out of your pay',
      html: `
        <p>${config.paycheckIntro}</p>
        <div class="check-grid">
          <div class="check-card"><strong>Federal income tax</strong>IRS Publication 15-T (2027) percentage-method withholding based on your pay, filing status and Form W-4.</div>
          <div class="check-card"><strong>${stateName} income tax</strong>${config.stateTaxCard}</div>
          <div class="check-card"><strong>Local and leave programs</strong>${config.localCard}</div>
          <div class="check-card"><strong>FICA</strong>Social Security at 6.2% up to $192,300 and Medicare at 1.45%, plus 0.9% Additional Medicare on wages above $200,000.</div>
        </div>
        ${config.localTaxHtml}
      `,
    },
    {
      id: `${slug}-income-tax-rates-2027`,
      title: config.rateTableTitle,
      tocLabel: '2027 tax rates & brackets',
      html: `
        <p>${config.rateIntro}</p>
        ${config.rateTableHtml}
        ${config.rateExplanationHtml}
        <div class="callout"><div><p><strong>Worked example — $60,000 salary:</strong> state and local deductions total <strong>${money(stateLocalOf(r60))}</strong> (${stateLocalDetail(r60, config)}). Combined with ${money(r60.federalIncomeTax)} of federal income tax and ${money(ficaOf(r60))} of FICA, total withholding is <strong>${money(r60.totalTaxes)}</strong> and take-home pay is <strong>${money(r60.netAnnual)}</strong> a year, or <strong>${money(r60.netPerPeriod)}</strong> every two weeks.</p></div></div>
      `,
    },
    {
      id: `${slug}-paycheck-calculator-examples`,
      title: `${stateName} paycheck calculator: take-home examples for 2027`,
      tocLabel: 'Take-home pay examples',
      html: `
        <p>These estimates are for a single worker paid every two weeks, with no pre-tax deductions, using 2027 ${stateName} rules:</p>
        {{EXAMPLES_TABLE}}
        <p>At $40,000 a year, take-home pay is about <strong>${money(r40.netAnnual)}</strong>; at $60,000 it is <strong>${money(r60.netAnnual)}</strong>; at $75,000 it is <strong>${money(r75.netAnnual)}</strong>; and at $100,000 it is <strong>${money(r100.netAnnual)}</strong>. State and local deductions rise from ${money(stateLocalOf(r40))} at $40,000 to ${money(stateLocalOf(r100))} at $100,000, while federal income tax and FICA apply everywhere.</p>
      `,
    },
    {
      id: `${slug}-hourly-paycheck-calculator`,
      title: `${stateName} hourly paycheck calculator and overtime`,
      tocLabel: 'Hourly pay & overtime',
      html: `
        <p>Switch the calculator to <strong>Hourly</strong> to estimate an hourly schedule. At <strong>$25 an hour</strong> for 40 hours a week, gross pay is ${money(hourlyGross)} a year. A single ${stateName} worker with no pre-tax deductions keeps about <strong>${money(hourly.netAnnual)} a year</strong>, or <strong>${money(hourly.netPerPeriod)} every two weeks</strong>, after federal tax, state and local deductions of about ${money(stateLocalOf(hourly))}, Social Security and Medicare.</p>
        <p>Most hourly employees covered by the federal FLSA earn 1.5 times their regular rate for hours worked over 40 in a workweek. Enter overtime hours in the calculator and the estimate adds the extra gross wages, withholding and any state payroll contributions automatically. Overtime is taxed as ordinary wages — it can change your withholding, but it does not get a special lower rate.</p>
      `,
    },
    ...(config.extraSections ?? []),
    {
      id: `${slug}-401k-benefits-w4`,
      title: `401(k), benefits and W-4 details in ${stateName}`,
      tocLabel: '401(k), benefits & W-4',
      html: `
        ${config.withholdingHtml}
        <ul class="check-list">
          <li><strong>Traditional 401(k):</strong> ${config.retirementNote} The 2027 federal employee deferral limit is $25,500.</li>
          <li><strong>Health, dental and vision through a Section 125 plan:</strong> lowers federal income tax and FICA when taken through payroll; state treatment follows the notes above.</li>
          <li><strong>HSA and FSA contributions:</strong> lower federal income tax and FICA when made through payroll. Check state conformity in the notes above.</li>
          <li><strong>Roth 401(k) and other post-tax deductions:</strong> do not reduce current taxable wages.</li>
        </ul>
        <p>Use the <a href="/#calculator">paycheck calculator</a> to add a 401(k) percentage, health premiums or HSA/FSA amounts and see the effect on take-home pay, or read our <a href="/401k-calculator/">401(k) take-home calculator</a> for the tax saving alone.</p>
      `,
    },
    {
      id: `adp-${slug}-paycheck-calculator`,
      title: `ADP ${stateName} paycheck calculator: why estimates vary`,
      tocLabel: 'ADP & payroll differences',
      html: `
        <p>If an <strong>ADP ${stateName} paycheck calculator</strong> result or your pay stub does not match this page, check these items:</p>
        <ul>
          <li><strong>2027 tax table updates.</strong> Payroll systems must use the 2027 federal, state and local withholding tables; a stub using older tables will differ.</li>
          <li><strong>State withholding certificate.</strong> Filing status, exemptions or credits on your state form and your federal Form W-4 change the result.</li>
          <li><strong>Local and leave deductions.</strong> ${config.localCard.replace(/<[^>]+>/g, '')}</li>
          <li><strong>Benefits and timing.</strong> 401(k), health, HSA/FSA, post-tax deductions, bonuses and reaching the Social Security wage base all change a specific paycheck.</li>
        </ul>
        <p>Our tool is independent and not affiliated with ADP. For a second estimate that includes other states and pay types, try the <a href="/adp-salary-paycheck-calculator/">salary paycheck calculator</a> or <a href="/compare-paycheck-offers/">compare two offers side by side</a>.</p>
      `,
    },
  ];

  const faqs: FaqItem[] = [
    faq60(config, r60),
    faq100(config, r100),
    config.faqRate,
    config.faqLocal,
    {
      question: `How much is $25 an hour after taxes in ${stateName}?`,
      answer: `At $25 an hour for 40 hours a week ($52,000 a year), a single ${stateName} worker with no pre-tax deductions takes home about ${money(hourly.netAnnual)} a year, or ${money(hourly.netPerPeriod)} every two weeks, after federal tax, state and local deductions and FICA.`,
    },
    {
      question: `Do 401(k) contributions reduce ${stateName} income tax?`,
      answer: config.retirementNote,
    },
  ];

  return {
    slug,
    path: `/${slug}/`,
    stateKey,
    title: config.title,
    description: config.description,
    h1: `${stateName} Paycheck Calculator`,
    heroLead: config.heroLead,
    quickAnswer,
    examples: {
      state: stateKey,
      note: config.examplesNote,
    },
    sections,
    faqs,
    faqTitle: `${stateName} paycheck FAQs`,
    sources: [...COMMON_FEDERAL_SOURCES, ...config.sources],
    related: config.related,
  };
}
