import { buildStatePage } from '../statePageBuilder';
import { quickFigure } from '../../lib/examples';
import { money } from '../../lib/format';

const r60 = quickFigure('SC').result;
const r100 = quickFigure('SC', 100000).result;

export const southCarolina = buildStatePage({
  slug: 'south-carolina-paycheck-calculator',
  stateKey: 'SC',
  stateName: 'South Carolina',
  title: 'South Carolina Paycheck Calculator 2027 – 1.99% & 5.21% Withholding',
  description:
    'Free South Carolina paycheck calculator for 2027. Estimate take-home pay after South Carolina’s 1.99% and 5.21% withholding rates, the SCIAD deduction, federal tax and FICA.',
  heroLead:
    'South Carolina’s 2027 withholding formula uses two rates — 1.99% on the first $19,000 of withholding wages and 5.21% above — plus a SCIAD deduction and a $2,250 allowance. Enter your salary to see state tax, federal withholding and FICA.',
  heroFact: {
    value: '5.21%',
    label: 'South Carolina top withholding rate for 2027',
    note: 'The first $19,000 of withholding wages is taxed at 1.99%. SCIAD is 10% of wages up to $3,750.',
  },
  quickLead:
    'South Carolina’s 2027 withholding formula taxes the first $19,000 of withholding wages at 1.99% and the rest at 5.21%, after a $2,250 allowance and a SCIAD deduction of 10% of wages up to $3,750.',
  taxSummary: 'federal income tax, South Carolina income tax, Social Security and Medicare',
  stateTaxLabel: 'South Carolina income tax',
  paycheckIntro:
    'A 2027 South Carolina paycheck has three withholding layers: federal income tax, South Carolina income tax and FICA. South Carolina replaced its old brackets and standard deduction with a new two-rate withholding formula under Act 110 of 2026. There is no local wage income tax.',
  stateTaxCard:
    '2027 withholding uses two rates: 1.99% below $19,000 of taxable wages and 5.21% minus $611.80 above. Employees claiming one or more allowances get a SCIAD deduction of 10% of wages up to $3,750 and $2,250 per allowance.',
  localCard:
    'No South Carolina city or county wage income tax and no employee-paid state family leave or disability deduction.',
  localTaxHtml: `
    <p>South Carolina has <strong>no local income tax</strong> on wages and does not withhold an employee-paid state disability or paid family leave contribution. Your South Carolina withholding is state income tax only, alongside federal income tax and FICA.</p>
    <p>South Carolina’s 2027 <strong>withholding</strong> formula is not identical to the annual tax return. For payroll, the South Carolina Income Adjusted Deduction (SCIAD) is limited to 10% of wages up to $3,750 and applies only if the employee claims at least one allowance. On the annual return, the SCIAD can be up to $15,000 for single filers ($22,500 head of household, $30,000 joint) but phases out at higher federal AGI. Your refund or balance due reconciles the two.</p>
  `,
  rateTableTitle: 'South Carolina income tax withholding formula for 2027',
  rateIntro:
    'South Carolina enacted a new individual income tax structure in 2026. For 2027 <strong>withholding</strong>, the Department of Revenue’s formula (WH-1603F) uses two rates of 1.99% and 5.21%, one allowance amount and the SCIAD deduction. The top rate can fall in later years if revenue growth triggers the Act 110 rate-reduction test; no 2027 reduction applies to the withholding formula as published for 2027.',
  rateTableHtml: `
    <div class="table-wrap"><table>
      <thead><tr><th>South Carolina 2027 withholding item</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Rate on first $19,000 of withholding wages</td><td class="num">1.99%</td></tr>
        <tr><td>Rate above $19,000</td><td class="num">5.21% minus $611.80</td></tr>
        <tr><td>SCIAD (with 1+ allowances)</td><td class="num">10% of wages, max $3,750</td></tr>
        <tr><td>Value per SC W-4 allowance</td><td class="num">$2,250</td></tr>
        <tr><td>Allowances assumed by the calculator</td><td class="num">1 (2 if married filing jointly)</td></tr>
        <tr><td>Local wage income tax</td><td class="num">None</td></tr>
      </tbody>
    </table></div>
    <p class="note">If an employee claims zero allowances, the 2027 withholding formula gives no SCIAD and no allowance deduction. The calculator assumes one allowance for single, married filing separately or head of household, and two for married filing jointly. Extra allowances on the SC W-4 reduce withholding further; extra withholding can be requested on the form.</p>
  `,
  rateExplanationHtml: `
    <p>For a single worker earning $60,000 with one allowance, the SCIAD is $3,750 (10% of wages capped) and the allowance is $2,250, leaving $54,000 of withholding wages. At 5.21% minus $611.80, South Carolina income tax is <strong>${money(r60.stateIncomeTax)}</strong>. At $100,000, withholding is about <strong>${money(r100.stateIncomeTax)}</strong>.</p>
    <p>Actual South Carolina liability on the annual return can be lower or higher than payroll withholding because the return’s SCIAD is larger but phased out based on federal AGI. Many workers receive an SC refund even though withholding looks higher during the year.</p>
  `,
  withholdingHtml: `
    <p>South Carolina employees complete the <strong>2027 Form SC W-4</strong>. The form’s Personal Allowances Worksheet sets the number of allowances (each worth $2,250 for 2027), and claiming at least one allowance unlocks the SCIAD deduction of 10% of wages up to $3,750. Federal withholding follows <strong>Form W-4</strong>.</p>
    <p>South Carolina starts from federal adjusted gross income on the return and its withholding tables start from federal taxable wages, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce South Carolina wages as well as federal wages. This calculator applies the same pre-tax wage base for federal and South Carolina withholding.</p>
  `,
  retirementNote:
    'South Carolina starts from federal adjusted gross income, so traditional 401(k) deferrals, Section 125 health premiums and HSA/FSA contributions generally reduce South Carolina taxable wages as well as federal wages. Traditional 401(k) deferrals do not reduce Social Security or Medicare.',
  examplesNote:
    'Single filer, paid every two weeks, no pre-tax deductions. Uses South Carolina’s 2027 withholding formula: 1 allowance ($2,250), SCIAD of 10% capped at $3,750, 1.99% up to $19,000 and 5.21% minus $611.80 above. No local income tax.',
  sources: [
    {
      label: 'South Carolina DOR: 2027 withholding tax formula (WH-1603F)',
      url: 'https://dor.sc.gov/sites/dor/files/forms/WH1603F_2027.pdf',
    },
    {
      label: 'South Carolina DOR: Withholding tax information and 2027 tables',
      url: 'https://www.dor.sc.gov/withholding',
    },
    {
      label: 'South Carolina DOR: Information Letter #26-20, Individual Income Tax Reform',
      url: 'https://dor.sc.gov/income-tax-individual-income-tax-reform',
    },
  ],
  faqRate: {
    question: 'What are South Carolina’s income tax rates for 2027?',
    answer:
      'South Carolina’s 2027 withholding formula uses two rates: 1.99% on the first $19,000 of withholding wages and 5.21% above that, with a subtraction of $611.80. Withholding also subtracts $2,250 per allowance claimed on the SC W-4 and, if at least one allowance is claimed, a SCIAD of 10% of wages capped at $3,750. The annual return uses the same 1.99% and 5.21% rates but a different SCIAD that can be up to $15,000 for single filers before phasing out.',
  },
  faqLocal: {
    question: 'Does South Carolina have local income taxes or paid leave deductions?',
    answer:
      'No. South Carolina has no city or county wage income tax and no employee-paid state family leave or disability payroll deduction. South Carolina withholding is state income tax only, alongside federal income tax and FICA.',
  },
  related: ['', 'north-carolina-paycheck-calculator', 'georgia-paycheck-calculator', 'virginia-paycheck-calculator'],
});
