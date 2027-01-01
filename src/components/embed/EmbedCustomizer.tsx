import { useMemo, useState } from 'preact/hooks';
import { STATE_OPTIONS } from '../../lib/tax';
import { STATE_LABELS_ES, type Locale } from '../../lib/i18n';
import './embed-customizer.css';

interface Props {
  locale?: Locale;
  siteBase: string;
}

export default function EmbedCustomizer({ locale = 'en', siteBase }: Props) {
  const es = locale === 'es';
  const states = STATE_OPTIONS.filter((o) => o.value !== 'OTHER');
  const [state, setState] = useState('TX');
  const [lang, setLang] = useState<'en' | 'es'>(es ? 'es' : 'en');
  const [width, setWidth] = useState('100%');
  const [copied, setCopied] = useState(false);
  const code = useMemo(() => {
    const src = `${siteBase}${lang === 'es' ? '/es/embed/' : '/embed/'}?state=${state}`;
    const title = lang === 'es' ? 'Calculadora de cheque de pago 2027 — The Paycheck Desk' : '2027 Paycheck Calculator — The Paycheck Desk';
    return `<iframe src="${src}" title="${title}" width="${width}" height="470" style="border:0;max-width:660px" loading="lazy"></iframe>`;
  }, [state, lang, width, siteBase]);

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const stateLabel = (value: string) => {
    const option = states.find((o) => o.value === value);
    if (!option) return value;
    return es || lang === 'es' ? (STATE_LABELS_ES[option.value] ?? option.label) : option.label;
  };

  return (
    <div class="embed-customizer">
      <div class="embed-customizer-grid">
        <label class="embed-customizer-field">
          <span>{es ? 'Estado predeterminado' : 'Default state'}</span>
          <select value={state} onChange={(e) => setState((e.currentTarget as HTMLSelectElement).value)}>
            {states.map((option) => (
              <option key={option.value} value={option.value}>
                {stateLabel(option.value)}
              </option>
            ))}
          </select>
        </label>
        <label class="embed-customizer-field">
          <span>{es ? 'Idioma' : 'Language'}</span>
          <select value={lang} onChange={(e) => setLang((e.currentTarget as HTMLSelectElement).value as 'en' | 'es')}>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </label>
        <label class="embed-customizer-field">
          <span>{es ? 'Ancho' : 'Width'}</span>
          <select value={width} onChange={(e) => setWidth((e.currentTarget as HTMLSelectElement).value)}>
            <option value="100%">100%</option>
            <option value="660">660px</option>
            <option value="520">520px</option>
            <option value="420">420px</option>
          </select>
        </label>
      </div>
      <pre><code>{code}</code></pre>
      <div class="embed-customizer-actions">
        <button type="button" class="embed-copy-btn" onClick={copy}>
          {copied ? (es ? '¡Copiado!' : 'Copied!') : es ? 'Copiar código' : 'Copy code'}
        </button>
        <a href={`${lang === 'es' ? '/es/embed/' : '/embed/'}?state=${state}`} target="_blank" rel="noopener noreferrer">
          {es ? 'Abrir vista previa en una pestaña nueva' : 'Open preview in a new tab'}
        </a>
      </div>
    </div>
  );
}
