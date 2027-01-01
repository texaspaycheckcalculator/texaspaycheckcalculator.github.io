import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import './search.css';
import type { Locale } from '../../lib/i18n';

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

const TYPE_LABELS: Record<Locale, Record<SearchEntry['c'], string>> = {
  en: { calculator: 'Calculator', tool: 'Tool', guide: 'Guide', page: 'Page' },
  es: { calculator: 'Calculadora', tool: 'Herramienta', guide: 'Guía', page: 'Página' },
};

const COPY: Record<Locale, { placeholder: string; button: string; empty: string; noResults: string; results: (n: number) => string; hint: string }> = {
  en: {
    placeholder: 'Search calculators, tools and guides…',
    button: 'Search',
    empty: 'Try “FICA”, “bonus”, “California”, “401k” or “overtime”.',
    noResults: 'No matching pages found. Try a state name, a pay topic or a tax acronym.',
    results: (n) => `${n} result${n === 1 ? '' : 's'} for`,
    hint: 'Search across 30 state/city calculators, 13 tools, 15 guides and trust pages in English and Spanish.',
  },
  es: {
    placeholder: 'Busca calculadoras, herramientas y guías…',
    button: 'Buscar',
    empty: 'Prueba “FICA”, “bonus”, “California”, “401k” o “horas extra”.',
    noResults: 'No se encontraron páginas. Prueba con un estado, un tema de pago o una sigla fiscal.',
    results: (n) => `${n} resultado${n === 1 ? '' : 's'} para`,
    hint: 'Busca entre 30 calculadoras por estado/ciudad, 13 herramientas, 15 guías y páginas de confianza en inglés y español.',
  },
};

export default function SearchIsland({ locale = 'en' }: { locale?: Locale }) {
  const [index, setIndex] = useState<SearchEntry[]>([]);
  const [query, setQuery] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const T = COPY[locale];

  useEffect(() => {
    let cancelled = false;
    fetch('/search-index.json')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('bad response'))))
      .then((data: SearchEntry[]) => {
        if (cancelled) return;
        setIndex(Array.isArray(data) ? data : []);
        setLoaded(true);
      })
      .catch(() => {
        if (cancelled) return;
        setError(
          locale === 'es' ? 'No se pudo cargar el índice de búsqueda.' : 'Could not load the search index.',
        );
        setLoaded(true);
      });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKey);
    };
  }, [locale]);

  const tokens = useMemo(
    () =>
      normalize(query)
        .split(/\s+/)
        .map((token) => token.trim())
        .filter((token) => token.length >= 2),
    [query],
  );

  const results = useMemo(() => {
    const pool = index.filter((entry) => entry.l === locale);
    if (tokens.length === 0) return [];
    return pool
      .filter((entry) => tokens.every((token) => entry.s.includes(token)))
      .sort((a, b) => {
        const aTitle = normalize(a.t);
        const bTitle = normalize(b.t);
        const aStart = tokens.every((token) => aTitle.includes(token)) ? 0 : 1;
        const bStart = tokens.every((token) => bTitle.includes(token)) ? 0 : 1;
        return aStart - bStart || a.t.length - b.t.length;
      })
      .slice(0, 14);
  }, [index, locale, tokens]);

  return (
    <div class="search-root">
      <form
        class="search-form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          inputRef.current?.focus();
        }}
      >
        <label class="search-label" for="site-search-input">
          {T.button}
        </label>
        <div class="search-row">
          <input
            ref={inputRef}
            id="site-search-input"
            class="search-input"
            type="search"
            inputMode="search"
            autocomplete="off"
            spellcheck={false}
            placeholder={T.placeholder}
            value={query}
            onInput={(event) => setQuery((event.currentTarget as HTMLInputElement).value)}
            aria-label={T.placeholder}
          />
          {query && (
            <button type="button" class="search-clear" onClick={() => setQuery('')}>
              {locale === 'es' ? 'Limpiar' : 'Clear'}
            </button>
          )}
        </div>
        <p class="search-hint">{T.hint}</p>
      </form>

      {error && <p class="search-status">{error}</p>}
      {!error && !loaded && <p class="search-status">{locale === 'es' ? 'Cargando índice…' : 'Loading index…'}</p>}

      {loaded && tokens.length === 0 && (
        <div class="search-empty">
          <p>{T.empty}</p>
        </div>
      )}

      {loaded && tokens.length > 0 && results.length === 0 && (
        <div class="search-empty">
          <p>{T.noResults}</p>
        </div>
      )}

      {results.length > 0 && (
        <div class="search-results" aria-live="polite">
          <p class="search-count">
            {T.results(results.length)} <strong>{query}</strong>
          </p>
          <ul class="search-list">
            {results.map((entry) => (
              <li key={entry.p}>
                <a href={entry.p} class="search-card">
                  <span class="search-type">{TYPE_LABELS[locale][entry.c]}</span>
                  <span class="search-copy">
                    <strong>{entry.t}</strong>
                    <span>{entry.d}</span>
                  </span>
                  <span class="search-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
