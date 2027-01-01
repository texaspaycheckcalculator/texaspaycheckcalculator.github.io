import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import './tools.css';
import { trackEvent } from '../../lib/track';
import { money, money0, percent } from '../../lib/format';
import {
  calculate401kImpact,
  calculateBonus,
  calculateEmployerCost,
  calculateRaise,
  calculateSelfEmployment,
  compareOffers,
  hourlyToSalary,
  targetGrossForNet,
} from '../../lib/tools';
import {
  FILING_LABELS_ES,
  FREQUENCY_LABELS_ES,
  STATE_LABELS_ES,
} from '../../lib/i18n';
import {
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  type FilingStatus,
  type PayFrequency,
  type StateKey,
} from '../../lib/tax';

interface Props {
  tool: string;
}

interface Option {
  value: string;
  label: string;
}

const STATE_OPTIONS_LIST: Option[] = STATE_OPTIONS.map(({ value }) => ({
  value,
  label: STATE_LABELS_ES[value],
}));
const FILING_OPTIONS: Option[] = (Object.keys(FILING_LABELS_ES) as FilingStatus[]).map((value) => ({
  value,
  label: FILING_LABELS_ES[value],
}));
const FREQUENCY_OPTIONS: Option[] = (Object.keys(PERIODS_PER_YEAR) as PayFrequency[]).map((value) => ({
  value,
  label: `${FREQUENCY_LABELS_ES[value]} (${PERIODS_PER_YEAR[value]})`,
}));

function toNumber(event: Event): number {
  const value = (event.currentTarget as HTMLInputElement).value;
  if (value.trim() === '') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function nv(value: number): string {
  return value === 0 ? '' : String(value);
}

function stateLabel(state: StateKey): string {
  return STATE_LABELS_ES[state];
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

function Seg({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div class="tool-field">
      <span class="tool-label">{label}</span>
      <div class="tool-seg" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            class={value === option.value ? 'is-active' : ''}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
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

function ficaOf(r: { socialSecurity: number; medicare: number; additionalMedicare: number }): number {
  return r.socialSecurity + r.medicare + r.additionalMedicare;
}

function stateLocalOf(r: { stateIncomeTax: number; localTax: number; stateLeave: number }): number {
  return r.stateIncomeTax + r.localTax + r.stateLeave;
}

/* 1. Calculadora de bonos */
function BonusTool() {
  const [bonus, setBonus] = useState(10000);
  const [ytd, setYtd] = useState(60000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(() => calculateBonus({ bonus, ytdWages: ytd, state, filingStatus: filing }), [bonus, ytd, state, filing]);

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Datos del bono</div>
          <NumField label="Monto del bono antes de impuestos" value={bonus} onChange={setBonus} prefix="$" step={500} />
          <div class="tool-grid-2">
            <NumField label="Salarios ya pagados este año" value={ytd} onChange={setYtd} prefix="$" step={1000} />
            <SelectField label="Estado" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          </div>
          <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Asume que el bono se paga por separado del salario regular, por lo que aplica la tasa federal fija del 22% para salarios suplementarios. Si tu empleador lo suma al salario regular, la retención puede variar.</p>
        </div>
        <div class="tool-result">
          <Top label="Pago neto estimado del bono" />
          <div class="tool-big">{money(r.net)}</div>
          <div class="tool-unit">
            Conservas el <strong>{percent(r.keepRate)}</strong> de un bono de {money0(r.bonus)}
          </div>
          <table class="tool-table">
            <thead><tr><th>Retención</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td>Impuesto federal suplementario (22% fijo)</td><td class="neg">−{money(r.federal)}</td></tr>
              <tr><td>Seguro Social (6.2%)</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
              <tr><td>Medicare (1.45%)</td><td class="neg">−{money(r.medicare)}</td></tr>
              {r.additionalMedicare > 0 && <tr><td>Medicare adicional (0.9%)</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>}
              <tr><td>Impuesto estatal y local</td><td class="neg">−{money(r.stateLocal)}</td></tr>
              <tr class="is-total"><td>Bono neto</td><td>{money(r.net)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">La tasa federal es 22% hasta $1 millón y 37% por encima de $1 millón. Los montos estatales y locales son estimaciones incrementales de 2027 para tu estado. No es asesoría fiscal.</p>
        </div>
      </div>
    </div>
  );
}

/* 2. Comparar ofertas */
function CompareTool() {
  const [salaryA, setSalaryA] = useState(70000);
  const [stateA, setStateA] = useState<StateKey>('TX');
  const [salaryB, setSalaryB] = useState(75000);
  const [stateB, setStateB] = useState<StateKey>('NYC');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => compareOffers({ salaryA, stateA, salaryB, stateB, filingStatus: filing, payFrequency: frequency }),
    [salaryA, stateA, salaryB, stateB, filing, frequency],
  );
  const aLabel = stateLabel(stateA);
  const bLabel = stateLabel(stateB);

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Dos ofertas, lado a lado</div>
          <div class="tool-offer-grid">
            <div class="tool-offer">
              <div class="tool-offer-title"><span class="tool-offer-mark">A</span> Oferta A</div>
              <NumField label="Salario anual" value={salaryA} onChange={setSalaryA} prefix="$" step={1000} />
              <SelectField label="Estado" value={stateA} onChange={(v) => setStateA(v as StateKey)} options={STATE_OPTIONS_LIST} />
            </div>
            <div class="tool-offer">
              <div class="tool-offer-title"><span class="tool-offer-mark">B</span> Oferta B</div>
              <NumField label="Salario anual" value={salaryB} onChange={setSalaryB} prefix="$" step={1000} />
              <SelectField label="Estado" value={stateB} onChange={(v) => setStateB(v as StateKey)} options={STATE_OPTIONS_LIST} />
            </div>
          </div>
          <div class="tool-grid-2">
            <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
            <SelectField label="Frecuencia de pago" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <p class="tool-footnote">Ambas ofertas usan el estado civil fiscal y la frecuencia de pago elegidos arriba, sin deducciones antes de impuestos ni bonos. Las ofertas en Nueva York asumen residencia en NYC.</p>
        </div>
        <div class="tool-result">
          <Top label="¿Qué oferta paga más después de impuestos?" />
          {r.winner === 'tie' ? (
            <>
              <div class="tool-big">{money(0)}</div>
              <div class="tool-unit">diferencia en el pago neto anual</div>
            </>
          ) : (
            <>
              <div class="tool-big">{money(Math.abs(r.annualDiff))}</div>
              <div class="tool-unit">
                más de pago neto al año con la <strong>Oferta {r.winner}</strong>
              </div>
            </>
          )}
          <div class="tool-compare">
            <div class={`tool-compare-card${r.winner === 'A' ? ' is-winner' : ''}`}>
              <span>Oferta A · {aLabel}</span>
              <strong>{money(r.a.netAnnual)}</strong>
              <small>{money(r.a.netPerPeriod)} por cheque · {money(r.a.totalTaxes)} en impuestos</small>
            </div>
            <div class={`tool-compare-card${r.winner === 'B' ? ' is-winner' : ''}`}>
              <span>Oferta B · {bLabel}</span>
              <strong>{money(r.b.netAnnual)}</strong>
              <small>{money(r.b.netPerPeriod)} por cheque · {money(r.b.totalTaxes)} en impuestos</small>
            </div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Concepto</th><th>Oferta A</th><th>Oferta B</th></tr></thead>
            <tbody>
              <tr><td>Salario bruto</td><td>{money(r.a.grossAnnual)}</td><td>{money(r.b.grossAnnual)}</td></tr>
              <tr><td>Impuesto federal sobre la renta</td><td class="neg">−{money(r.a.federalIncomeTax)}</td><td class="neg">−{money(r.b.federalIncomeTax)}</td></tr>
              <tr><td>FICA</td><td class="neg">−{money(ficaOf(r.a))}</td><td class="neg">−{money(ficaOf(r.b))}</td></tr>
              <tr><td>Estatal y local</td><td class="neg">−{money(stateLocalOf(r.a))}</td><td class="neg">−{money(stateLocalOf(r.b))}</td></tr>
              <tr class="is-total"><td>Pago neto anual</td><td>{money(r.a.netAnnual)}</td><td>{money(r.b.netAnnual)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Ambas ofertas usan la misma frecuencia de pago, estado civil fiscal y sin deducciones antes de impuestos. No incluye costo de vida, beneficios ni transporte.</p>
        </div>
      </div>
    </div>
  );
}

/* 3. Pago neto deseado */
function TargetNetTool() {
  const [target, setTarget] = useState(2000);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => targetGrossForNet({ targetNetPerPaycheck: target, state, filingStatus: filing, payFrequency: frequency }),
    [target, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">El pago que quieres recibir</div>
          <NumField label="Pago neto deseado por cheque" value={target} onChange={setTarget} prefix="$" step={100} />
          <div class="tool-grid-2">
            <SelectField label="Frecuencia de pago" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
            <SelectField label="Estado" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
          </div>
          <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Escribe el monto que quieres ver en tu cuenta cada día de pago. La herramienta calcula el salario bruto necesario para producirlo bajo reglas de 2027, sin deducciones antes de impuestos.</p>
        </div>
        <div class="tool-result">
          <Top label="Salario necesario antes de impuestos" />
          {r ? (
            <>
              <div class="tool-big">{money0(r.grossAnnual)}</div>
              <div class="tool-unit">
                salario bruto · <strong>{money(r.grossPerPaycheck)}</strong> por cheque antes de impuestos
              </div>
              <div class="tool-sub">
                Para recibir <strong>{money(target)}</strong> por cheque ({money(r.targetAnnualNet)} al año) en {stateLabel(state)}.
              </div>
              <table class="tool-table">
                <thead><tr><th>Estimación anual</th><th>Monto</th></tr></thead>
                <tbody>
                  <tr><td>Salario bruto necesario</td><td>{money(r.result.grossAnnual)}</td></tr>
                  <tr><td>Impuesto federal sobre la renta</td><td class="neg">−{money(r.result.federalIncomeTax)}</td></tr>
                  <tr><td>Seguro Social y Medicare</td><td class="neg">−{money(ficaOf(r.result))}</td></tr>
                  <tr><td>Estatal, local y licencias</td><td class="neg">−{money(stateLocalOf(r.result))}</td></tr>
                  <tr class="is-total"><td>Pago neto anual</td><td>{money(r.result.netAnnual)}</td></tr>
                </tbody>
              </table>
              <p class="tool-note">Se busca el salario bruto hasta que el pago neto estimado alcanza tu objetivo. El resultado se redondea hacia arriba al siguiente $100 de salario. Las ofertas reales pueden variar unos dólares.</p>
            </>
          ) : (
            <p class="tool-sub">Escribe un pago neto deseado mayor que cero.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* 4. Salario por hora */
function HourlySalaryTool() {
  const [rate, setRate] = useState(25);
  const [hours, setHours] = useState(40);
  const [ot, setOt] = useState(0);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => hourlyToSalary({ hourlyRate: rate, hoursPerWeek: hours, overtimeHours: ot, state, filingStatus: filing }),
    [rate, hours, ot, state, filing],
  );
  const th = r.takeHome;

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Tu horario por hora</div>
          <NumField label="Tarifa por hora" value={rate} onChange={setRate} prefix="$" suffix="/hr" step={0.5} />
          <div class="tool-grid-2">
            <NumField label="Horas regulares por semana" value={hours} onChange={setHours} suffix="hrs" step={1} />
            <NumField label="Horas extra (1.5×)" value={ot} onChange={setOt} suffix="hrs" step={1} />
          </div>
          <div class="tool-grid-2">
            <SelectField label="Estado para la estimación neta" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <p class="tool-footnote">Asume 52 semanas laborales al año. Las horas extra se pagan a 1.5 veces la tarifa regular y van además de las horas regulares. El pago neto usa pago quincenal y sin deducciones.</p>
        </div>
        <div class="tool-result">
          <Top label="Pago anual antes de impuestos" />
          <div class="tool-big">{money(r.annualPay)}</div>
          <div class="tool-unit">
            al año · <strong>{money(r.weeklyPay)}</strong> brutos por semana
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Semanal</span><strong>{money(r.weeklyPay)}</strong></div>
            <div class="tool-mini"><span>Cada 2 semanas</span><strong>{money(r.biweeklyPay)}</strong></div>
            <div class="tool-mini"><span>Mensual</span><strong>{money(r.monthlyPay)}</strong></div>
          </div>
          {th && (
            <table class="tool-table">
              <thead><tr><th>Con impuestos de {stateLabel(state)}</th><th>Bruto</th><th>Pago neto</th></tr></thead>
              <tbody>
                <tr><td>Por año</td><td>{money(r.annualPay)}</td><td>{money(th.netAnnual)}</td></tr>
                <tr><td>Cada 2 semanas</td><td>{money(r.biweeklyPay)}</td><td>{money(th.netPerPeriod)}</td></tr>
                <tr class="is-total"><td>Impuestos totales anuales</td><td>—</td><td>{money(th.totalTaxes)}</td></tr>
              </tbody>
            </table>
          )}
          <p class="tool-note">Sueldo bruto = (horas regulares + horas extra × 1.5) × tarifa × 52 semanas. El pago neto es una estimación después del impuesto federal, FICA y las reglas de {stateLabel(state)}.</p>
        </div>
      </div>
    </div>
  );
}

/* 5. Aumento de sueldo */
function RaiseTool() {
  const [salary, setSalary] = useState(60000);
  const [raiseType, setRaiseType] = useState<'percent' | 'amount'>('percent');
  const [raiseValue, setRaiseValue] = useState(10);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () => calculateRaise({ currentSalary: salary, raiseType, raiseValue, state, filingStatus: filing, payFrequency: frequency }),
    [salary, raiseType, raiseValue, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Tu sueldo actual y el aumento</div>
          <NumField label="Salario anual actual" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <Seg
            label="El aumento se expresa como"
            value={raiseType}
            onChange={(v) => setRaiseType(v as 'percent' | 'amount')}
            options={[
              { value: 'percent', label: 'Porcentaje' },
              { value: 'amount', label: 'Monto en dólares' },
            ]}
          />
          <NumField
            label={raiseType === 'percent' ? 'Porcentaje de aumento' : 'Monto del aumento por año'}
            value={raiseValue}
            onChange={setRaiseValue}
            prefix={raiseType === 'amount' ? '$' : undefined}
            suffix={raiseType === 'percent' ? '%' : undefined}
            step={raiseType === 'percent' ? 0.5 : 500}
          />
          <div class="tool-grid-2">
            <SelectField label="Estado" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Frecuencia de pago" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
        </div>
        <div class="tool-result">
          <Top label="Cuánto vale el aumento después de impuestos" />
          <div class="tool-big">{money(r.annualNetIncrease)}</div>
          <div class="tool-unit">
            más de pago neto al año · <strong>{money(r.perPaycheckIncrease)}</strong> por cheque
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Nuevo salario</span><strong>{money0(r.newSalary)}</strong></div>
            <div class="tool-mini"><span>Aumento</span><strong>{money0(r.raiseAmount)}</strong></div>
            <div class="tool-mini"><span>Te queda</span><strong>{percent(r.netRaiseKeepRate, 0)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Concepto</th><th>Antes</th><th>Después</th></tr></thead>
            <tbody>
              <tr><td>Salario bruto</td><td>{money(r.before.grossAnnual)}</td><td>{money(r.after.grossAnnual)}</td></tr>
              <tr><td>Impuestos totales</td><td class="neg">−{money(r.before.totalTaxes)}</td><td class="neg">−{money(r.after.totalTaxes)}</td></tr>
              <tr><td>Pago neto anual</td><td>{money(r.before.netAnnual)}</td><td>{money(r.after.netAnnual)}</td></tr>
              <tr class="is-total"><td>Aumento neto</td><td>—</td><td class="pos">+{money(r.annualNetIncrease)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Mismo estado civil fiscal, estado y sin deducciones antes de impuestos antes y después del aumento. Un aumento nunca reduce tu pago neto; solo la parte superior se grava a una tasa más alta.</p>
        </div>
      </div>
    </div>
  );
}

/* 6. Impuestos 1099 */
function SelfEmployedTool() {
  const [profit, setProfit] = useState(100000);
  const [otherWages, setOtherWages] = useState(0);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const r = useMemo(
    () => calculateSelfEmployment({ netProfit: profit, otherWages, state, filingStatus: filing }),
    [profit, otherWages, state, filing],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Ingresos por trabajo independiente</div>
          <NumField label="Ganancia neta del negocio (después de gastos)" value={profit} onChange={setProfit} prefix="$" step={1000} />
          <NumField label="Salarios W-2 de otros empleos (opcional)" value={otherWages} onChange={setOtherWages} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <SelectField label="Estado" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          </div>
          <p class="tool-footnote">Usa la ganancia neta esperada del año (ingresos 1099-NEC/Anexo C menos gastos del negocio). Asumimos que no tienes otros ingresos, créditos, deducciones detalladas ni deducción QBI.</p>
        </div>
        <div class="tool-result">
          <Top label="Pago trimestral de impuestos" />
          <div class="tool-big">{money(r.quarterlyPayment)}</div>
          <div class="tool-unit">
            aparta cada trimestre · <strong>{money(r.totalTax)}</strong> de impuesto anual total
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Impuesto de trabajo independiente</span><strong>{money(r.seTax)}</strong></div>
            <div class="tool-mini"><span>Impuesto federal sobre la renta</span><strong>{money(r.federalIncomeTax)}</strong></div>
            <div class="tool-mini"><span>Ganancia después de impuestos</span><strong>{money(r.afterTaxProfit)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Impuesto</th><th>Estimación anual</th></tr></thead>
            <tbody>
              <tr><td>Parte del Seguro Social (12.4% de ganancias netas)</td><td class="neg">−{money(r.socialSecurity)}</td></tr>
              <tr><td>Parte de Medicare (2.9% de ganancias netas)</td><td class="neg">−{money(r.medicare)}</td></tr>
              {r.additionalMedicare > 0 && <tr><td>Medicare adicional (0.9%)</td><td class="neg">−{money(r.additionalMedicare)}</td></tr>}
              <tr><td>Impuesto de trabajo independiente</td><td class="neg">−{money(r.seTax)}</td></tr>
              <tr><td>Impuesto federal sobre la renta</td><td class="neg">−{money(r.federalIncomeTax)}</td></tr>
              <tr><td>Impuesto estatal y local sobre la renta</td><td class="neg">−{money(r.stateAndLocalTax)}</td></tr>
              <tr class="is-total"><td>Impuesto total</td><td>{money(r.totalTax)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">Ganancias netas = 92.35% de la ganancia neta del negocio. Puedes deducir la mitad del impuesto de trabajo independiente en tu declaración, lo que se refleja en la estimación del impuesto federal. Las fechas trimestrales suelen ser 15 de abril, 15 de junio, 15 de septiembre y 15 de enero.</p>
        </div>
      </div>
    </div>
  );
}

/* 7. Costo de nómina del empleador */
function EmployerCostTool() {
  const [salary, setSalary] = useState(75000);
  const [suiRate, setSuiRate] = useState(2.7);
  const [suiBase, setSuiBase] = useState(9000);
  const [includeFuta, setIncludeFuta] = useState(true);
  const r = useMemo(
    () => calculateEmployerCost({ salary, suiRatePercent: suiRate, suiWageBase: suiBase, includeFuta }),
    [salary, suiRate, suiBase, includeFuta],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Datos del empleado y del seguro estatal</div>
          <NumField label="Salario anual" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <div class="tool-grid-2">
            <NumField label="Tasa estatal de desempleo (SUI)" value={suiRate} onChange={setSuiRate} suffix="%" step={0.1} />
            <NumField label="Base salarial de SUI" value={suiBase} onChange={setSuiBase} prefix="$" step={500} />
          </div>
          <label class="tool-check">
            <input type="checkbox" checked={includeFuta} onChange={(e) => setIncludeFuta((e.currentTarget as HTMLInputElement).checked)} />
            <span>Incluir FUTA federal (0.6% sobre los primeros $7,000)</span>
          </label>
          <p class="tool-footnote">Las tasas y bases de SUI dependen de tu estado y de tu historial de experiencia. Las cifras de 2.7% / $9,000 son un ejemplo genérico: reemplázalas por las de tu aviso estatal.</p>
        </div>
        <div class="tool-result">
          <Top label="Costo anual real del empleado" />
          <div class="tool-big">{money(r.totalCost)}</div>
          <div class="tool-unit">
            salario más <strong>{money(r.totalTaxes)}</strong> en impuestos de nómina del empleador ({percent(r.overheadRate)} de recargo)
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Costo mensual</span><strong>{money(r.monthlyCost)}</strong></div>
            <div class="tool-mini"><span>Costo trimestral</span><strong>{money(r.quarterlyCost)}</strong></div>
            <div class="tool-mini"><span>Impuestos del empleador</span><strong>{money(r.totalTaxes)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Costo anual</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td>Salario bruto</td><td>{money(r.salary)}</td></tr>
              <tr><td>Seguro Social del empleador (6.2%)</td><td>{money(r.socialSecurity)}</td></tr>
              <tr><td>Medicare del empleador (1.45%)</td><td>{money(r.medicare)}</td></tr>
              <tr><td>FUTA (0.6% sobre los primeros $7,000)</td><td>{money(r.futa)}</td></tr>
              <tr><td>Desempleo estatal (SUI)</td><td>{money(r.sui)}</td></tr>
              <tr class="is-total"><td>Costo total del empleador</td><td>{money(r.totalCost)}</td></tr>
            </tbody>
          </table>
          <p class="tool-note">FUTA asume el crédito estatal completo y ninguna reducción de crédito. No incluye compensación laboral, beneficios de salud, aportaciones de retiro ni otros beneficios. No es asesoría fiscal.</p>
        </div>
      </div>
    </div>
  );
}

/* 8. Impacto del 401(k) */
function K401Tool() {
  const [salary, setSalary] = useState(60000);
  const [pct, setPct] = useState(5);
  const [state, setState] = useState<StateKey>('TX');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const r = useMemo(
    () =>
      calculate401kImpact({
        salary,
        percent: Math.min(100, pct),
        state,
        filingStatus: filing,
        payFrequency: frequency,
      }),
    [salary, pct, state, filing, frequency],
  );

  return (
    <div class="tool-root">
      <div class="tool-workspace">
        <div class="tool-panel">
          <div class="tool-panel-title">Tu aportación al 401(k)</div>
          <NumField label="Salario anual" value={salary} onChange={setSalary} prefix="$" step={1000} />
          <NumField label="Aportación al 401(k) tradicional" value={pct} onChange={setPct} suffix="% del sueldo" step={0.5} />
          <div class="tool-grid-2">
            <SelectField label="Estado" value={state} onChange={(v) => setState(v as StateKey)} options={STATE_OPTIONS_LIST} />
            <SelectField label="Frecuencia de pago" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCY_OPTIONS} />
          </div>
          <SelectField label="Estado civil fiscal" value={filing} onChange={(v) => setFiling(v as FilingStatus)} options={FILING_OPTIONS} />
          <p class="tool-footnote">Solo aportación del empleado. El límite de 2027 es de $25,500 (las aportaciones adicionales para mayores de 50 años son aparte). La aportación del empleador no se incluye en el pago neto ni en estas cifras.</p>
        </div>
        <div class="tool-result">
          <Top label="Impuestos ahorrados con tu 401(k)" />
          <div class="tool-big">{money(r.taxSavings)}</div>
          <div class="tool-unit">
            menos de impuesto sobre la renta este año · <strong>{money(r.contribution)}</strong> invertidos para el retiro
          </div>
          <div class="tool-mini-grid">
            <div class="tool-mini"><span>Por cheque</span><strong>{money(r.perPaycheckContribution)}</strong></div>
            <div class="tool-mini"><span>Pago neto antes</span><strong>{money(r.before.netAnnual)}</strong></div>
            <div class="tool-mini"><span>Pago neto después</span><strong>{money(r.after.netAnnual)}</strong></div>
          </div>
          <table class="tool-table">
            <thead><tr><th>Impacto anual</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td>Aportación al 401(k)</td><td class="neg">−{money(r.contribution)}</td></tr>
              <tr><td>Pago neto sin 401(k)</td><td>{money(r.before.netAnnual)}</td></tr>
              <tr><td>Pago neto con 401(k)</td><td>{money(r.after.netAnnual)}</td></tr>
              <tr><td>Reducción del pago neto</td><td class="neg">−{money(r.annualTakeHomeChange)}</td></tr>
              <tr class="is-total"><td>Impuesto sobre la renta ahorrado</td><td class="pos">{money(r.taxSavings)}</td></tr>
            </tbody>
          </table>
          {r.capApplied && (
            <div class="tool-message">Tu porcentaje supera el límite de 2027 del empleado, así que la calculadora limitó la aportación a $25,500.</div>
          )}
          <p class="tool-note">Un 401(k) tradicional reduce el impuesto federal y de la mayoría de los estados sobre la renta, pero no el Seguro Social ni Medicare. Los impuestos se calculan sobre montos anuales; los sistemas de nómina redondean cada cheque.</p>
        </div>
      </div>
    </div>
  );
}

export default function ToolIslandEs({ tool }: Props) {
  const usedRef = useRef(false);

  useEffect(() => {
    trackEvent('tool_view', { tool });
  }, [tool]);

  const markUsed = () => {
    if (usedRef.current) return;
    usedRef.current = true;
    trackEvent('tool_use', { tool });
  };

  let content: ComponentChildren = null;
  switch (tool) {
    case 'bonus-tax-calculator':
      content = <BonusTool />;
      break;
    case 'compare-paycheck-offers':
      content = <CompareTool />;
      break;
    case 'target-take-home-pay-calculator':
      content = <TargetNetTool />;
      break;
    case 'hourly-to-salary-calculator':
      content = <HourlySalaryTool />;
      break;
    case 'pay-raise-calculator':
      content = <RaiseTool />;
      break;
    case '1099-tax-calculator':
      content = <SelfEmployedTool />;
      break;
    case 'employer-payroll-tax-calculator':
      content = <EmployerCostTool />;
      break;
    case '401k-calculator':
      content = <K401Tool />;
      break;
    default:
      return null;
  }

  return (
    <div class="tool-island-wrap" onInputCapture={markUsed} onClickCapture={markUsed}>
      {content}
    </div>
  );
}
