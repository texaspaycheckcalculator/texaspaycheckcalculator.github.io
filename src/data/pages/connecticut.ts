import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('CT').result;
const r100 = quickFigure('CT', 100000).result;

export const connecticut = buildStatePage({
  slug: 'connecticut-paycheck-calculator',
  stateKey: 'CT',
  stateName: 'Connecticut',
  title: 'Connecticut Paycheck Calculator 2027 – Tax Brackets & Paid Leave',
  description:
    'Free Connecticut paycheck calculator for 2027. Estimate take-home pay after Connecticut income tax, the 0.5% CT Paid Leave contribution, federal tax and FICA.',
  heroLead:
    'Connecticut pairs a 2%–6.99% income tax with a 0.5% Paid Leave contribution in 2027. Enter your salary to see the state withholding, the leave deduction and federal taxes together.',
  heroFact: {
    value: '0.5%',
    label: 'Connecticut Paid Leave employee rate for 2027',
    note: 'Withheld on wages up to $192,300. Income tax rates run from 2% to 6.99%.',
  },
  quickLead:
    'Connecticut taxes wages at 2% to 6.99% after a phase-out personal exemption, and employees pay a 0.5% Paid Leave contribution on wages up to $192,300 in 2027.',
  taxSummary:
    'federal income tax, Connecticut income tax, the 0.5% CT Paid Leave contribution, Social Security and Medicare',
  stateTaxLabel: 'Connecticut income tax',
  leaveLabel: 'Connecticut Paid Leave',
  paycheckIntro:
    'A 2027 Connecticut paycheck has four main layers: federal income tax, Connecticut income tax, the 0.5% CT Paid Leave employee contribution and FICA. Connecticut has no city or county income tax, but its income tax uses withholding codes from Form CT-W4 and a phase-out personal exemption rather than a flat standard deduction.',
  stateTaxCard:
    'Seven brackets from 2% to 6.99% on Connecticut taxable wages. The personal exemption is up to $15,000 single, $19,000 head of household, $24,000 married filing jointly (one earner) or $12,000 married filing separately, and phases out as salary rises.',
  localCard:
    'No Connecticut city or county income tax. Employees pay 0.5% CT Paid Leave on wages up to $192,300 — up to $961.50 a year.',
  localTaxHtml: `
    <p>Connecticut has <strong>no local income tax</strong> on wages. Cities and towns raise revenue mainly through property taxes, not payroll withholding. The only statewide payroll deduction beyond income tax is the <strong>Connecticut Paid Leave</strong> employee contribution of <strong>0.5%</strong> on wages up to the Social Security wage base ($192,300 in 2027), a maximum of $961.50 per employee.</p>
    <p>The calculator applies Connecticut withholding codes based on filing status: code F for single, code C for married filing jointly with one earner, code B for head of household and code A for married filing separately. If you are married and both spouses work, your W-4 equivalent is usually code A — the CT-W4 asks about spousal income, so check your form if you both work.</p>
  `,
  rateTableTitle: 'Connecticut income tax rates, exemption and Paid Leave for 2027',
  rateIntro:
    'Connecticut’s 2027 withholding calculation rules and tables (TPG-211) are unchanged from 2026. The income tax has seven rates from 2% to 6.99%, with wider brackets for head of household and married filing jointly. A personal exemption phases out as annual salary rises, and low- and middle-income workers receive a sliding personal tax credit.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>Connecticut taxable income (single / MFS)</th><th>Rate</th><th>Joint (one earner) / HOH brackets</th></tr></thead>
      <tbody>
        <tr><td>$0 – $10,000</td><td class="num">2%</td><td class="num">Joint: $20,000 · HOH: $16,000</td></tr>
        <tr><td>$10,000 – $50,000</td><td class="num">4.5%</td><td class="num">Joint: $100,000 · HOH: $80,000</td></tr>
        <tr><td>$50,000 – $100,000</td><td class="num">5.5%</td><td class="num">Joint: $200,000 · HOH: $160,000</td></tr>
        <tr><td>$100,000 – $200,000</td><td class="num">6%</td><td class="num">Joint: $400,000 · HOH: $320,000</td></tr>
        <tr><td>$200,000 – $250,000</td><td class="num">6.5%</td><td class="num">Joint: $500,000 · HOH: $400,000</td></tr>
        <tr><td>$250,000 – $500,000</td><td class="num">6.9%</td><td class="num">Joint: $1,000,000 · HOH: $800,000</td></tr>
        <tr><td>Over $500,000</td><td class="num">6.99%</td><td class="num">Joint over $1,000,000 · HOH over $800,000</td></tr>
      </tbody>
    </table></div>
    <p class="note">Personal exemption: $15,000 single (phases out from $30,000 to $44,000), $19,000 head of household ($38,000–$56,000), $24,000 married filing jointly one earner ($48,000–$71,000) and $12,000 married filing separately ($24,000–$35,000). Connecticut withholding also applies a 2% phase-out add-back, a high-income recapture and a personal tax credit; the calculator models all three using TPG-211 tables.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000, the personal exemption has fully phased out, so Connecticut taxable wages are $60,000. The initial bracket tax is $2,550; after the 2% phase-out add-back, recapture and 10% personal tax credit, state income tax is <strong>${money(r60.stateIncomeTax)}</strong>. Paid Leave adds <strong>${money(r60.stateLeave)}</strong> (0.5% of $60,000).</p>
    <p>At $100,000, Connecticut income tax is about <strong>${money(r100.stateIncomeTax)}</strong> and Paid Leave reaches its $500 midpoint on the way to the $961.50 annual cap. Because the exemption and credit phase out at higher salaries, the effective Connecticut rate rises faster than the bracket table alone suggests.</p>
  `,
  withholdingHtml: `
    <p>Connecticut employees complete <strong>Form CT-W4</strong> to choose a withholding code, not a number of allowances. Codes A, B, C and F correspond to filing status and spousal income; code D applies to higher-income joint filers and people with significant other income; code E exempts workers who expect no Connecticut tax. Federal withholding still follows <strong>Form W-4</strong>.</p>
    <p>Connecticut income tax withholding starts from wages after pre-tax deductions that reduce federal taxable wages, such as traditional 401(k) deferrals and Section 125 health premiums. The 0.5% CT Paid Leave contribution is different: it applies to gross wages up to $192,300 and is not reduced by 401(k) or Section 125 deductions.</p>
  `,
  retirementNote:
    'Connecticut generally follows the federal treatment of traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions for income tax withholding, so these deductions reduce Connecticut taxable wages as well as federal wages. The 0.5% CT Paid Leave contribution is based on gross wages and is not reduced by a 401(k).',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Includes Connecticut’s 2027 brackets, exemption phase-out, 2% phase-out add-back, recapture, personal tax credit (code F) and 0.5% CT Paid Leave on wages up to $192,300. No local income tax.',
  sources: [
    {
      label: 'Connecticut DRS: TPG-211 2027 Withholding Calculation Rules',
      url: 'https://portal.ct.gov/-/media/drs/forms/2026/wth/tpg-211_1226.pdf?rev=28ebdb064a7f45cbaa497a29be68d4ae',
    },
    {
      label: 'Connecticut DRS: 2026–2027 withholding forms and tables',
      url: 'https://portal.ct.gov/drs/drs-forms/current-year-forms/withholding-forms',
    },
    {
      label: 'Connecticut Paid Leave: employee contribution rate and wage base',
      url: 'https://ctpaidleave.org/how-ct-paid-leave-works/contributions',
    },
  ],
  faqRate: {
    question: 'What are the Connecticut income tax brackets for 2027?',
    answer:
      'Connecticut has seven rates: 2%, 4.5%, 5.5%, 6%, 6.5%, 6.9% and 6.99%. For single filers the brackets are $0–$10,000 at 2%, $10,000–$50,000 at 4.5%, $50,000–$100,000 at 5.5%, $100,000–$200,000 at 6%, $200,000–$250,000 at 6.5%, $250,000–$500,000 at 6.9% and above $500,000 at 6.99%. Head of household and married filing jointly have wider brackets. A personal exemption of up to $15,000 single (or $24,000 joint one-earner) phases out as salary rises, and the 2027 withholding rules are unchanged from 2026.',
  },
  faqLocal: {
    question: 'Does Connecticut have local income taxes or paid leave withholding?',
    answer:
      'Connecticut has no city or county income tax on wages. Employees do pay a 0.5% Connecticut Paid Leave contribution on wages up to $192,300 in 2027 — a maximum of $961.50 per year. The contribution is not reduced by 401(k) or Section 125 deductions.',
  },
  related: ['', 'massachusetts-paycheck-calculator', 'new-jersey-paycheck-calculator'],
});
