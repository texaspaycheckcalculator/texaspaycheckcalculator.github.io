import { useEffect, useMemo, useState } from 'preact/hooks';
import { createDefaultInput } from '../../lib/defaults';
import { money, money0, percent } from '../../lib/format';
import {
  ES_CALCULATORS,
  FILING_LABELS_ES,
  FREQUENCY_LABELS_ES,
  STATE_LABELS_ES,
} from '../../lib/i18n';
import {
  PERIODS_PER_YEAR,
  STATE_OPTIONS,
  calculatePaycheck,
  type FilingStatus,
  type PayFrequency,
  type StateKey,
} from '../../lib/tax';
import './embed.css';

const STATES = STATE_OPTIONS.filter((option) => option.value !== 'OTHER');
const FILINGS: FilingStatus[] = ['single', 'mfj', 'hoh'];
const FREQUENCIES: PayFrequency[] = ['weekly', 'biweekly', 'semimonthly', 'monthly'];
const ES_STATE_PATHS: Partial<Record<StateKey, string>> = Object.fromEntries(
  ES_CALCULATORS.map((item) => [item.stateKey, item.path]),
);

function toNumber(event: Event): number {
  const raw = (event.currentTarget as HTMLInputElement).value.trim();
  if (raw === '') return 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export default function EmbedWidgetEs() {
  const [state, setState] = useState<StateKey>('TX');
  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('state');
      if (param && STATES.some((option) => option.value === param)) setState(param as StateKey);
    } catch {
      /* ignore */
    }
  }, []);
  const [salary, setSalary] = useState(60000);
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');

  const result = useMemo(
    () =>
      calculatePaycheck({
        ...createDefaultInput(state),
        annualSalary: salary,
        filingStatus: filing,
        payFrequency: frequency,
      }),
    [state, salary, filing, frequency],
  );

  const href = ES_STATE_PATHS[state] ?? '/es/';

  return (
    <div class="embed-root">
      <div class="embed-head">
        <span class="embed-brand">The Paycheck Desk</span>
        <span class="embed-year">Estimación 2027</span>
      </div>
      <div class="embed-grid">
        <div class="embed-fields">
          <label class="embed-field">
            <span>Estado</span>
            <select value={state} onChange={(event) => setState((event.currentTarget as HTMLSelectElement).value as StateKey)}>
              {STATES.map((option) => (
                <option key={option.value} value={option.value}>
                  {STATE_LABELS_ES[option.value]}
                </option>
              ))}
            </select>
          </label>
          <label class="embed-field">
            <span>Salario bruto anual</span>
            <span class="embed-affix">
              <i aria-hidden="true">$</i>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="1000"
                value={salary === 0 ? '' : salary}
                placeholder="0"
                onInput={(event) => setSalary(toNumber(event))}
              />
            </span>
          </label>
          <div class="embed-row">
            <label class="embed-field">
              <span>Estado civil fiscal</span>
              <select value={filing} onChange={(event) => setFiling((event.currentTarget as HTMLSelectElement).value as FilingStatus)}>
                {FILINGS.map((value) => (
                  <option key={value} value={value}>
                    {FILING_LABELS_ES[value]}
                  </option>
                ))}
              </select>
            </label>
            <label class="embed-field">
              <span>Frecuencia de pago</span>
              <select value={frequency} onChange={(event) => setFrequency((event.currentTarget as HTMLSelectElement).value as PayFrequency)}>
                {FREQUENCIES.map((value) => (
                  <option key={value} value={value}>
                    {FREQUENCY_LABELS_ES[value]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div class="embed-result">
          <span class="embed-result-label">Pago neto estimado</span>
          <strong class="embed-big">{money(result.netPerPeriod)}</strong>
          <span class="embed-unit">
            por cheque · {FREQUENCY_LABELS_ES[frequency]} ({PERIODS_PER_YEAR[frequency]}/año)
          </span>
          <div class="embed-stats">
            <div>
              <span>Pago neto / año</span>
              <b>{money0(result.netAnnual)}</b>
            </div>
            <div>
              <span>Impuestos totales</span>
              <b>{money0(result.totalTaxes)}</b>
            </div>
            <div>
              <span>Tasa efectiva</span>
              <b>{percent(result.effectiveTaxRate)}</b>
            </div>
          </div>
        </div>
      </div>
      <div class="embed-foot">
        <span>
          {STATE_LABELS_ES[state]} · {FILING_LABELS_ES[filing]} · sin deducciones antes de impuestos · solo estimaciones, no es asesoría fiscal
        </span>
        <a href={href} target="_blank" rel="noopener noreferrer">
          Calculadora completa →
        </a>
      </div>
    </div>
  );
}
