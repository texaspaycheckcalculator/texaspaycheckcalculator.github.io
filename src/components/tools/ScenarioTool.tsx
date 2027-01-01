import { useMemo, useState } from 'preact/hooks';
import './tools.css';
import { money, money0, percent } from '../../lib/format';
import {
  calculateBonusGrossUp,
  calculateEmployerMatch,
  calculateMultiState,
  calculateRelocation,
  calculateRothVsTraditional,
  calculateRsu,
  checkWithholding,
  compareW2Vs1099,
} from '../../lib/tools';
import {
  FILING_STATUS_LABELS,
  FREQUENCY_LABELS,
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  type FilingStatus,
  type PayFrequency,
  type StateKey,
} from '../../lib/tax';
import { FILING_LABELS_ES, FREQUENCY_LABELS_ES, STATE_LABELS_ES, type Locale } from '../../lib/i18n';

interface Props {
  slug: string;
  locale?: Locale;
}

interface Option {
  value: string;
  label: string;
}

function toNumber(event: Event): number {
  const value = (event.currentTarget as HTMLInputElement).value;
  if (value.trim() === '') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function nv(value: number): string {
  return value === 0 ? '' : String(value);
}

function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}) {
  return (
    <label class="tool-field">
      <span class="tool-label">{label}</span>
      <span class="tool-affix">
        {prefix && <span class="tool-prefix">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step={step}
          placeholder="0"
          value={nv(value)}
          onInput={(event) => onChange(Math.max(0, toNumber(event)))}
        />
        {suffix && <span class="tool-suffix">{suffix}</span>}
      </span>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
}) {
  return (
    <label class="tool-field">
      <span class="tool-label">{label}</span>
      <select
        class="tool-select"
        value={value}
        onChange={(event) => onChange((event.currentTarget as HTMLSelectElement).value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Top({ label, tag = '2027' }: { label: string; tag?: string }) {
  return (
    <div class="tool-result-top">
      <span class="tool-result-label">{label}</span>
      <span class="tool-result-tag">{tag}</span>
    </div>
  );
}

const STR = {
  en: {
    state: 'State', fromState: 'Current state', toState: 'New state', filing: 'Filing status',
    frequency: 'Pay schedule', salary: 'Annual salary', relocationTitle: 'Relocation details',
    relocationResult: 'Estimated take-home in new state', relocationUnit: (a: string, b: string) => `vs ${a} in ${b}`,
    relocationDiff: 'Yearly difference', relocationEquivalent: 'Salary needed in new state to match current take-home',
    netAnnual: 'Net annual pay', stateLocal: 'State & local tax',
    rothTitle: 'Roth vs traditional 401(k)', contribution: 'Annual 401(k) contribution', currentRate: 'Current marginal tax rate',
    retirementRate: 'Expected retirement tax rate', years: 'Years until retirement', annualReturn: 'Expected annual return',
    rothResult: 'Estimated after-tax difference', rothFavors: (who: string) => `${who} has the higher estimated after-tax value`,
    rothFavorsRoth: 'Roth', rothFavorsTrad: 'Traditional', tradValue: 'Traditional after-tax value', rothValue: 'Roth after-tax value',
    futureValue: 'Future value before tax', contribution2: 'Annual contribution',
    matchTitle: 'Employer match details', salary2: 'Gross salary', employeePercent: 'Your contribution (%)',
    employerMatchPercent: 'Employer match (%)', matchLimitPercent: 'Match limit (% of salary)', matchResult: 'Estimated employer match',
    employeeContribution: 'Your annual contribution', totalContribution: 'Total annual contribution', maximumMatch: 'Maximum possible match',
    missedMatch: 'Match you are not claiming',
    w2Title: 'W-2 vs 1099 offers', w2Salary: 'W-2 salary offer', contractorIncome: '1099 gross income offer',
    w2Result: 'Take-home difference (1099 minus W-2)', w2Net: 'W-2 take-home', contractorNet: '1099 take-home after tax',
    w2Tax: 'W-2 total tax', contractorTax: '1099 total tax', w2Better: 'W-2 offer leaves more', contractorBetter: '1099 offer leaves more',
    multiTitle: 'Two-state work details', stateA: 'State A', daysA: 'Days in State A', stateB: 'State B', daysB: 'Days in State B',
    multiResult: 'Estimated state & local tax', multiUnit: (a: string, b: string) => `${a} in State A + ${b} in State B`,
    wageA: 'Wages allocated to State A', wageB: 'Wages allocated to State B', taxA: 'State A tax', taxB: 'State B tax',
    federalAndFica: 'Federal income tax + FICA', netAnnual2: 'Estimated annual take-home', netPerPeriod2: 'Estimated per-paycheck take-home',
    checkTitle: 'Withholding checkup', federalPerCheck: 'Federal income tax per paycheck', statePerCheck: 'State & local tax per paycheck',
    checkResult: 'Estimated refund (positive) or amount owed', checkOnTrack: 'On track for a refund', checkOwe: 'May owe at filing',
    expectedFederal: 'Expected federal tax', withheldFederal: 'Federal withheld for year', federalDifference: 'Federal refund / (owe)',
    expectedState: 'Expected state & local tax', withheldState: 'State withheld for year', stateDifference: 'State refund / (owe)',
    rsuTitle: 'RSU vest details', vestValue: 'RSU value at vest', ytd: 'Wages already paid this year',
    rsuResult: 'Estimated net RSU proceeds', rsuUnit: (rate: string) => `You keep ${rate} of the vest value`,
    federalSupplemental: 'Federal supplemental tax (22%)', socialSecurity: 'Social Security', medicare: 'Medicare',
    additionalMedicare: 'Additional Medicare', stateLocal2: 'State & local payroll tax', totalTax: 'Total withholding', net: 'Net proceeds',
    grossUpTitle: 'Gross-up target', desiredNet: 'Net bonus you want to receive', ytd2: 'Wages already paid this year',
    grossUpResult: 'Gross bonus required', grossUpUnit: (tax: string) => `${tax} withheld from the gross bonus`,
    grossBonus: 'Gross bonus', federalWithheld: 'Federal supplemental withholding', fica: 'FICA', stateLocal3: 'State & local tax',
    totalWithheld: 'Total withholding', netReceived: 'Net bonus you receive',
  },
  es: {
    state: 'Estado', fromState: 'Estado actual', toState: 'Nuevo estado', filing: 'Estado civil fiscal',
    frequency: 'Frecuencia de pago', salary: 'Salario anual', relocationTitle: 'Datos de la mudanza',
    relocationResult: 'Pago neto estimado en el nuevo estado', relocationUnit: (a: string, b: string) => `vs. ${a} en ${b}`,
    relocationDiff: 'Diferencia anual', relocationEquivalent: 'Salario necesario en el nuevo estado para igualar el neto actual',
    netAnnual: 'Pago neto anual', stateLocal: 'Impuesto estatal y local',
    rothTitle: 'Roth vs 401(k) tradicional', contribution: 'Aportación anual al 401(k)', currentRate: 'Tasa marginal actual',
    retirementRate: 'Tasa esperada en el retiro', years: 'Años hasta el retiro', annualReturn: 'Rendimiento anual esperado',
    rothResult: 'Diferencia estimada después de impuestos', rothFavors: (who: string) => `${who} tiene mayor valor estimado después de impuestos`,
    rothFavorsRoth: 'Roth', rothFavorsTrad: 'Tradicional', tradValue: 'Valor tradicional después de impuestos', rothValue: 'Valor Roth después de impuestos',
    futureValue: 'Valor futuro antes de impuestos', contribution2: 'Aportación anual',
    matchTitle: 'Datos de aportación del empleador', salary2: 'Salario bruto', employeePercent: 'Tu aportación (%)',
    employerMatchPercent: 'Aportación del empleador (%)', matchLimitPercent: 'Límite de aportación (% del salario)', matchResult: 'Aportación estimada del empleador',
    employeeContribution: 'Tu aportación anual', totalContribution: 'Aportación anual total', maximumMatch: 'Aportación máxima posible',
    missedMatch: 'Aportación que no estás aprovechando',
    w2Title: 'Ofertas W-2 vs 1099', w2Salary: 'Oferta de salario W-2', contractorIncome: 'Oferta de ingreso bruto 1099',
    w2Result: 'Diferencia de pago neto (1099 menos W-2)', w2Net: 'Pago neto W-2', contractorNet: 'Pago neto 1099 después de impuestos',
    w2Tax: 'Impuesto total W-2', contractorTax: 'Impuesto total 1099', w2Better: 'La oferta W-2 deja más', contractorBetter: 'La oferta 1099 deja más',
    multiTitle: 'Datos de trabajo en dos estados', stateA: 'Estado A', daysA: 'Días en el Estado A', stateB: 'Estado B', daysB: 'Días en el Estado B',
    multiResult: 'Impuesto estatal y local estimado', multiUnit: (a: string, b: string) => `${a} en el Estado A + ${b} en el Estado B`,
    wageA: 'Salario asignado al Estado A', wageB: 'Salario asignado al Estado B', taxA: 'Impuesto del Estado A', taxB: 'Impuesto del Estado B',
    federalAndFica: 'Impuesto federal + FICA', netAnnual2: 'Pago neto anual estimado', netPerPeriod2: 'Pago neto estimado por cheque',
    checkTitle: 'Revisión de retención', federalPerCheck: 'Impuesto federal por cheque', statePerCheck: 'Impuesto estatal y local por cheque',
    checkResult: 'Reembolso estimado (positivo) o monto a deber', checkOnTrack: 'Vas camino a un reembolso', checkOwe: 'Podrías deber al declarar',
    expectedFederal: 'Impuesto federal esperado', withheldFederal: 'Federal retenido en el año', federalDifference: 'Reembolso / (deuda) federal',
    expectedState: 'Impuesto estatal y local esperado', withheldState: 'Estatal retenido en el año', stateDifference: 'Reembolso / (deuda) estatal',
    rsuTitle: 'Datos de consolidación de RSU', vestValue: 'Valor de RSU al consolidarse', ytd: 'Salarios ya pagados este año',
    rsuResult: 'Ganancia neta estimada de RSU', rsuUnit: (rate: string) => `Conservas ${rate} del valor consolidado`,
    federalSupplemental: 'Impuesto federal suplementario (22%)', socialSecurity: 'Seguro Social', medicare: 'Medicare',
    additionalMedicare: 'Medicare adicional', stateLocal2: 'Impuesto estatal y local de nómina', totalTax: 'Retención total', net: 'Ganancia neta',
    grossUpTitle: 'Objetivo de bruto', desiredNet: 'Bono neto que quieres recibir', ytd2: 'Salarios ya pagados este año',
    grossUpResult: 'Bono bruto necesario', grossUpUnit: (tax: string) => `${tax} retenidos del bono bruto`,
    grossBonus: 'Bono bruto', federalWithheld: 'Retención federal suplementaria', fica: 'FICA', stateLocal3: 'Impuesto estatal y local',
    totalWithheld: 'Retención total', netReceived: 'Bono neto que recibes',
  },
} as const;

function useOptions(locale: Locale) {
  const states: Option[] = STATE_OPTIONS.map((o) => ({
    value: o.value,
    label: locale === 'es' ? (STATE_LABELS_ES[o.value] ?? o.label) : o.label,
  }));
  const filings: Option[] = (Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((value) => ({
    value,
    label: locale === 'es' ? FILING_LABELS_ES[value] : FILING_STATUS_LABELS[value],
  }));
  const frequencies: Option[] = (Object.keys(PERIODS_PER_YEAR) as PayFrequency[]).map((value) => ({
    value,
    label: `${locale === 'es' ? FREQUENCY_LABELS_ES[value] : FREQUENCY_LABELS[value]} (${PERIODS_PER_YEAR[value]})`,
  }));
  return { states, filings, frequencies };
}

function RelocationTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings, frequencies } = useOptions(locale);
  const [salary, setSalary] = useState(60000);
  const [fromState, setFromState] = useState<StateKey>('TX');
  const [toState, setToState] = useState<StateKey>('CA');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => calculateRelocation({ salary, fromState, toState, filingStatus: filing, payFrequency: frequency }),
    [salary, fromState, toState, filing, frequency],
  );
  const name = (s: StateKey) => (locale === 'es' ? (STATE_LABELS_ES[s] ?? s) : (states.find((o) => o.value === s)?.label ?? s));
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.relocationTitle}</div>
        <NumField label={L.salary} value={salary} onChange={setSalary} prefix="$" step={1000} />
        <div class="tool-grid-2">
          <SelectField label={L.fromState} value={fromState} onChange={(v) => setFromState(v as StateKey)} options={states} />
          <SelectField label={L.toState} value={toState} onChange={(v) => setToState(v as StateKey)} options={states} />
        </div>
        <div class="tool-grid-2">
          <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
          <SelectField label={L.frequency} value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={frequencies} />
        </div>
        <p class="tool-footnote">{locale === 'es' ? 'Sin deducciones antes de impuestos y con tasas locales predeterminadas. Para una ciudad o condado específico, usa la calculadora de ese estado.' : 'No pre-tax deductions and default local rates. For a specific city or county, open that state’s calculator.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.relocationResult} />
        <div class="tool-big">{money(r.atTo.netAnnual)}</div>
        <div class="tool-unit">{L.relocationUnit(money(r.atFrom.netAnnual), name(fromState))}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Comparación' : 'Comparison'}</th><th>{locale === 'es' ? 'Monto' : 'Amount'}</th></tr></thead><tbody>
          <tr><td>{L.netAnnual} — {name(fromState)}</td><td>{money(r.atFrom.netAnnual)}</td></tr>
          <tr><td>{L.netAnnual} — {name(toState)}</td><td>{money(r.atTo.netAnnual)}</td></tr>
          <tr><td>{L.stateLocal} — {name(fromState)}</td><td>−{money(r.fromStateLocal)}</td></tr>
          <tr><td>{L.stateLocal} — {name(toState)}</td><td>−{money(r.toStateLocal)}</td></tr>
          <tr class="is-total"><td>{L.relocationDiff}</td><td>{money(r.yearlyDifference)}</td></tr>
          <tr><td>{L.relocationEquivalent}</td><td>{money0(r.equivalentSalaryInTo)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'Los impuestos locales varían por ciudad y condado; una mudanza a mitad de año requiere declaraciones parciales en ambos estados.' : 'Local taxes vary by city and county; a mid-year move creates part-year returns in both states.'}</p>
      </div>
    </div></div>
  );
}

function RothTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const [contribution, setContribution] = useState(6000);
  const [currentRate, setCurrentRate] = useState(22);
  const [retirementRate, setRetirementRate] = useState(15);
  const [years, setYears] = useState(25);
  const [annualReturn, setAnnualReturn] = useState(7);
  const r = useMemo(
    () => calculateRothVsTraditional({ annualContribution: contribution, currentTaxRatePercent: currentRate, retirementTaxRatePercent: retirementRate, years, annualReturnPercent: annualReturn }),
    [contribution, currentRate, retirementRate, years, annualReturn],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.rothTitle}</div>
        <NumField label={L.contribution} value={contribution} onChange={setContribution} prefix="$" step={500} />
        <div class="tool-grid-2">
          <NumField label={L.currentRate} value={currentRate} onChange={setCurrentRate} suffix="%" step={1} />
          <NumField label={L.retirementRate} value={retirementRate} onChange={setRetirementRate} suffix="%" step={1} />
        </div>
        <div class="tool-grid-2">
          <NumField label={L.years} value={years} onChange={setYears} suffix={locale === 'es' ? 'años' : 'years'} step={1} />
          <NumField label={L.annualReturn} value={annualReturn} onChange={setAnnualReturn} suffix="%" step={0.5} />
        </div>
        <p class="tool-footnote">{locale === 'es' ? 'Comparación simplificada; no incluye impuestos estatales, aportación del empleador ni cambios de ley.' : 'Simplified comparison; it omits state taxes, employer match and changes in tax law.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.rothResult} />
        <div class="tool-big">{money(Math.abs(r.difference))}</div>
        <div class="tool-unit">{L.rothFavors(r.rothWins ? L.rothFavorsRoth : L.rothFavorsTrad)}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Resultado' : 'Result'}</th><th>{locale === 'es' ? 'Monto' : 'Amount'}</th></tr></thead><tbody>
          <tr><td>{L.contribution2}</td><td>{money(r.annualContribution)}</td></tr>
          <tr><td>{L.futureValue}</td><td>{money(r.futureValue)}</td></tr>
          <tr><td>{L.tradValue}</td><td>{money(r.traditionalAfterTax)}</td></tr>
          <tr><td>{L.rothValue}</td><td>{money(r.rothAfterTax)}</td></tr>
          <tr class="is-total"><td>{L.rothResult}</td><td>{money(r.difference)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'El límite de aportación del empleado para 2027 es $25,500. Los rendimientos no están garantizados.' : 'The 2027 employee deferral limit is $25,500. Investment returns are not guaranteed.'}</p>
      </div>
    </div></div>
  );
}

function MatchTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const [salary, setSalary] = useState(75000);
  const [employeePercent, setEmployeePercent] = useState(6);
  const [employerMatchPercent, setEmployerMatchPercent] = useState(100);
  const [matchLimitPercent, setMatchLimitPercent] = useState(4);
  const r = useMemo(
    () => calculateEmployerMatch({ salary, employeePercent, employerMatchPercent, matchLimitPercent }),
    [salary, employeePercent, employerMatchPercent, matchLimitPercent],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.matchTitle}</div>
        <NumField label={L.salary2} value={salary} onChange={setSalary} prefix="$" step={1000} />
        <div class="tool-grid-2">
          <NumField label={L.employeePercent} value={employeePercent} onChange={setEmployeePercent} suffix="%" step={0.5} />
          <NumField label={L.employerMatchPercent} value={employerMatchPercent} onChange={setEmployerMatchPercent} suffix="%" step={5} />
        </div>
        <NumField label={L.matchLimitPercent} value={matchLimitPercent} onChange={setMatchLimitPercent} suffix="%" step={0.5} />
        <p class="tool-footnote">{locale === 'es' ? 'Ejemplo: 100% hasta 4% significa que el empleador aporta 4% si tú aportas al menos 4%.' : 'Example: 100% up to 4% means the employer adds 4% when you contribute at least 4%.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.matchResult} />
        <div class="tool-big">{money(r.employerMatch)}</div>
        <div class="tool-unit">{locale === 'es' ? `sobre un salario de ${money0(r.salary)}` : `on a ${money0(r.salary)} salary`}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Concepto' : 'Item'}</th><th>{locale === 'es' ? 'Anual' : 'Annual'}</th></tr></thead><tbody>
          <tr><td>{L.employeeContribution}</td><td>{money(r.employeeContribution)}</td></tr>
          <tr><td>{L.matchResult}</td><td>{money(r.employerMatch)}</td></tr>
          <tr class="is-total"><td>{L.totalContribution}</td><td>{money(r.totalContribution)}</td></tr>
          <tr><td>{L.maximumMatch}</td><td>{money(r.maximumMatch)}</td></tr>
          <tr><td>{L.missedMatch}</td><td>{money(r.missedMatch)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'Revisa el resumen de tu plan para el período de consolidación y las reglas específicas.' : 'Check your plan summary for vesting and plan-specific rules.'}</p>
      </div>
    </div></div>
  );
}

function W2Vs1099Tool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings, frequencies } = useOptions(locale);
  const [w2Salary, setW2Salary] = useState(90000);
  const [contractorIncome, setContractorIncome] = useState(100000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => compareW2Vs1099({ w2Salary, contractorIncome, state, filingStatus: filing, payFrequency: frequency }),
    [w2Salary, contractorIncome, state, filing, frequency],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.w2Title}</div>
        <div class="tool-grid-2">
          <NumField label={L.w2Salary} value={w2Salary} onChange={setW2Salary} prefix="$" step={1000} />
          <NumField label={L.contractorIncome} value={contractorIncome} onChange={setContractorIncome} prefix="$" step={1000} />
        </div>
        <div class="tool-grid-2">
          <SelectField label={L.state} value={state} onChange={(v) => setState(v as StateKey)} options={states} />
          <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
        </div>
        <SelectField label={L.frequency} value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={frequencies} />
        <p class="tool-footnote">{locale === 'es' ? 'No incluye beneficios W-2 ni gastos del negocio 1099; es una comparación de efectivo después de impuestos.' : 'Does not include W-2 benefits or 1099 business expenses; it compares after-tax cash.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.w2Result} />
        <div class="tool-big">{money(Math.abs(r.difference))}</div>
        <div class="tool-unit">{r.w2Better ? L.w2Better : L.contractorBetter}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Oferta' : 'Offer'}</th><th>{locale === 'es' ? 'Neto' : 'Net'}</th></tr></thead><tbody>
          <tr><td>{L.w2Net}</td><td>{money(r.w2Net)}</td></tr>
          <tr><td>{L.contractorNet}</td><td>{money(r.contractorNet)}</td></tr>
          <tr><td>{L.w2Tax}</td><td>−{money(r.w2Tax)}</td></tr>
          <tr><td>{L.contractorTax}</td><td>−{money(r.contractorTax)}</td></tr>
          <tr class="is-total"><td>{L.w2Result}</td><td>{money(r.difference)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'El contratista paga el impuesto de trabajo independiente y suele cubrir beneficios por su cuenta.' : 'Contractors pay self-employment tax and often cover benefits themselves.'}</p>
      </div>
    </div></div>
  );
}

function MultiStateTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings, frequencies } = useOptions(locale);
  const [salary, setSalary] = useState(90000);
  const [stateA, setStateA] = useState<StateKey>('CA');
  const [stateB, setStateB] = useState<StateKey>('TX');
  const [daysA, setDaysA] = useState(3);
  const [daysB, setDaysB] = useState(2);
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => calculateMultiState({ salary, stateA, daysA, stateB, daysB, filingStatus: filing, payFrequency: frequency }),
    [salary, stateA, daysA, stateB, daysB, filing, frequency],
  );
  const name = (s: StateKey) => (locale === 'es' ? (STATE_LABELS_ES[s] ?? s) : (states.find((o) => o.value === s)?.label ?? s));
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.multiTitle}</div>
        <NumField label={L.salary} value={salary} onChange={setSalary} prefix="$" step={1000} />
        <div class="tool-grid-2">
          <SelectField label={L.stateA} value={stateA} onChange={(v) => setStateA(v as StateKey)} options={states} />
          <NumField label={L.daysA} value={daysA} onChange={setDaysA} step={1} />
        </div>
        <div class="tool-grid-2">
          <SelectField label={L.stateB} value={stateB} onChange={(v) => setStateB(v as StateKey)} options={states} />
          <NumField label={L.daysB} value={daysB} onChange={setDaysB} step={1} />
        </div>
        <div class="tool-grid-2">
          <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
          <SelectField label={L.frequency} value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={frequencies} />
        </div>
        <p class="tool-footnote">{locale === 'es' ? 'Asignación por días trabajados; revisa reglas de residencia, reciprocidad y créditos de tu estado.' : 'Workday allocation; check your states’ residency, reciprocity and credit rules.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.multiResult} />
        <div class="tool-big">{money(r.stateLocalTotal)}</div>
        <div class="tool-unit">{L.multiUnit(money(r.taxA), money(r.taxB))}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Concepto' : 'Item'}</th><th>{locale === 'es' ? 'Monto' : 'Amount'}</th></tr></thead><tbody>
          <tr><td>{L.wageA} — {name(stateA)}</td><td>{money(r.wageA)}</td></tr>
          <tr><td>{L.wageB} — {name(stateB)}</td><td>{money(r.wageB)}</td></tr>
          <tr><td>{L.taxA}</td><td>−{money(r.taxA)}</td></tr>
          <tr><td>{L.taxB}</td><td>−{money(r.taxB)}</td></tr>
          <tr><td>{L.federalAndFica}</td><td>−{money(r.federalAndFica)}</td></tr>
          <tr class="is-total"><td>{L.netAnnual2}</td><td>{money(r.netAnnual)}</td></tr>
          <tr><td>{L.netPerPeriod2}</td><td>{money(r.netPerPeriod)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'Los estados pueden usar reglas de residencia o domicilio en lugar de días trabajados. Confirma con un profesional.' : 'States may use residency or domicile rules instead of workdays. Confirm with a tax professional.'}</p>
      </div>
    </div></div>
  );
}

function CheckupTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings, frequencies } = useOptions(locale);
  const [salary, setSalary] = useState(75000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const [federalPerCheck, setFederalPerCheck] = useState(500);
  const [statePerCheck, setStatePerCheck] = useState(0);
  const r = useMemo(
    () => checkWithholding({ salary, state, filingStatus: filing, payFrequency: frequency, federalPerCheck, statePerCheck }),
    [salary, state, filing, frequency, federalPerCheck, statePerCheck],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.checkTitle}</div>
        <NumField label={L.salary} value={salary} onChange={setSalary} prefix="$" step={1000} />
        <div class="tool-grid-2">
          <SelectField label={L.state} value={state} onChange={(v) => setState(v as StateKey)} options={states} />
          <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
        </div>
        <SelectField label={L.frequency} value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={frequencies} />
        <div class="tool-grid-2">
          <NumField label={L.federalPerCheck} value={federalPerCheck} onChange={setFederalPerCheck} prefix="$" step={10} />
          <NumField label={L.statePerCheck} value={statePerCheck} onChange={setStatePerCheck} prefix="$" step={10} />
        </div>
        <p class="tool-footnote">{locale === 'es' ? 'Compara solo retención de impuesto sobre la renta; FICA no genera reembolso. Usa los montos reales de tu recibo de pago.' : 'Compares income tax withholding only; FICA does not create a refund. Use the actual amounts from your pay stub.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.checkResult} />
        <div class="tool-big">{money(Math.abs(r.totalDifference))}</div>
        <div class="tool-unit">{r.totalDifference >= 0 ? L.checkOnTrack : L.checkOwe}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Impuesto' : 'Tax'}</th><th>{locale === 'es' ? 'Esperado' : 'Expected'}</th><th>{locale === 'es' ? 'Retenido' : 'Withheld'}</th></tr></thead><tbody>
          <tr><td>{L.expectedFederal}</td><td>{money(r.expectedFederal)}</td><td>{money(r.withheldFederal)}</td></tr>
          <tr><td>{L.federalDifference}</td><td colSpan={2}>{money(r.federalDifference)}</td></tr>
          <tr><td>{L.expectedState}</td><td>{money(r.expectedStateLocal)}</td><td>{money(r.withheldState)}</td></tr>
          <tr><td>{L.stateDifference}</td><td colSpan={2}>{money(r.stateDifference)}</td></tr>
          <tr class="is-total"><td>{L.checkResult}</td><td colSpan={2}>{money(r.totalDifference)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'Bonos, segundos empleos, ingresos de inversión y créditos pueden cambiar el resultado.' : 'Bonuses, second jobs, investment income and credits can change the result.'}</p>
      </div>
    </div></div>
  );
}

function RsuTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings } = useOptions(locale);
  const [vestValue, setVestValue] = useState(25000);
  const [ytd, setYtd] = useState(120000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => calculateRsu({ vestValue, ytdWages: ytd, state, filingStatus: filing }),
    [vestValue, ytd, state, filing],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.rsuTitle}</div>
        <NumField label={L.vestValue} value={vestValue} onChange={setVestValue} prefix="$" step={1000} />
        <div class="tool-grid-2">
          <NumField label={L.ytd} value={ytd} onChange={setYtd} prefix="$" step={1000} />
          <SelectField label={L.state} value={state} onChange={(v) => setState(v as StateKey)} options={states} />
        </div>
        <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
        <p class="tool-footnote">{locale === 'es' ? 'Asume que las RSU se liquidan como salario suplementario y que el empleador retiene 22% federal.' : 'Assumes RSUs are supplemental wages and the employer withholds 22% federal.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.rsuResult} />
        <div class="tool-big">{money(r.net)}</div>
        <div class="tool-unit">{L.rsuUnit(percent(r.keepRate))}</div>
        <table class="tool-table"><thead><tr><th>{L.totalWithheld}</th><th>{locale === 'es' ? 'Monto' : 'Amount'}</th></tr></thead><tbody>
          <tr><td>{L.federalSupplemental}</td><td class="neg">−{money(r.federal)}</td></tr>
          <tr><td>{L.socialSecurity}</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
          <tr><td>{L.medicare}</td><td class="neg">−{money(r.medicare)}</td></tr>
          {r.additionalMedicare > 0 && <tr><td>{L.additionalMedicare}</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>}
          <tr><td>{L.stateLocal2}</td><td class="neg">−{money(r.stateLocal)}</td></tr>
          <tr class="is-total"><td>{L.net}</td><td>{money(r.net)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'La retención del 22% puede ser menor que tu tasa marginal real; la diferencia se reconcilia al declarar impuestos.' : 'The 22% withholding may be lower than your actual marginal rate; the difference is reconciled at tax filing.'}</p>
      </div>
    </div></div>
  );
}

function GrossUpTool({ locale }: { locale: Locale }) {
  const L = STR[locale];
  const { states, filings } = useOptions(locale);
  const [desiredNet, setDesiredNet] = useState(5000);
  const [ytd, setYtd] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => calculateBonusGrossUp({ desiredNet, ytdWages: ytd, state, filingStatus: filing }),
    [desiredNet, ytd, state, filing],
  );
  return (
    <div class="tool-root"><div class="tool-workspace">
      <div class="tool-panel">
        <div class="tool-panel-title">{L.grossUpTitle}</div>
        <NumField label={L.desiredNet} value={desiredNet} onChange={setDesiredNet} prefix="$" step={500} />
        <div class="tool-grid-2">
          <NumField label={L.ytd2} value={ytd} onChange={setYtd} prefix="$" step={1000} />
          <SelectField label={L.state} value={state} onChange={(v) => setState(v as StateKey)} options={states} />
        </div>
        <SelectField label={L.filing} value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={filings} />
        <p class="tool-footnote">{locale === 'es' ? 'Asume un bono separado con retención federal suplementaria del 22%.' : 'Assumes a separate bonus with 22% federal supplemental withholding.'}</p>
      </div>
      <div class="tool-result">
        <Top label={L.grossUpResult} />
        <div class="tool-big">{money(r.grossBonus)}</div>
        <div class="tool-unit">{L.grossUpUnit(money(r.totalTaxes))}</div>
        <table class="tool-table"><thead><tr><th>{locale === 'es' ? 'Concepto' : 'Item'}</th><th>{locale === 'es' ? 'Monto' : 'Amount'}</th></tr></thead><tbody>
          <tr><td>{L.grossBonus}</td><td>{money(r.grossBonus)}</td></tr>
          <tr><td>{L.federalWithheld}</td><td class="neg">−{money(r.federal)}</td></tr>
          <tr><td>{L.fica}</td><td class="neg">−{money(r.fica)}</td></tr>
          <tr><td>{L.stateLocal3}</td><td class="neg">−{money(r.stateLocal)}</td></tr>
          <tr><td>{L.totalWithheld}</td><td class="neg">−{money(r.totalTaxes)}</td></tr>
          <tr class="is-total"><td>{L.netReceived}</td><td>{money(r.net)}</td></tr>
        </tbody></table>
        <p class="tool-note">{locale === 'es' ? 'El resultado usa búsqueda binaria sobre la retención suplementaria; tu empleador puede redondear distinto.' : 'The result solves for gross using supplemental withholding; your employer may round slightly differently.'}</p>
      </div>
    </div></div>
  );
}

export default function ScenarioTool({ slug, locale = 'en' }: Props) {
  switch (slug) {
    case 'relocation-calculator':
      return <RelocationTool locale={locale} />;
    case 'roth-vs-traditional-401k-calculator':
      return <RothTool locale={locale} />;
    case 'employer-401k-match-calculator':
      return <MatchTool locale={locale} />;
    case 'w2-vs-1099-offer-calculator':
      return <W2Vs1099Tool locale={locale} />;
    case 'multi-state-remote-tax-calculator':
      return <MultiStateTool locale={locale} />;
    case 'withholding-checkup-calculator':
      return <CheckupTool locale={locale} />;
    case 'rsu-tax-calculator':
      return <RsuTool locale={locale} />;
    case 'bonus-gross-up-calculator':
      return <GrossUpTool locale={locale} />;
    default:
      return null;
  }
}
