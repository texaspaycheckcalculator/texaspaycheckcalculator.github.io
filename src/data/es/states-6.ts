import { buildEsStatePage } from './statePageBuilderEs';
import { EXTRA_STATES } from '../extraStatesData';

export const EXTRA_ES_PAGES = EXTRA_STATES.map((def) =>
  buildEsStatePage({
    stateKey: def.key,
    stateName: def.nameEs,
    title: def.titleEs,
    description: def.descriptionEs,
    heroLead: def.heroLeadEs,
    heroFact: {
      value: def.heroFact.value,
      label: def.heroFact.labelEs,
      note: def.heroFact.noteEs,
    },
    quickLead: def.quickLeadEs,
    taxSummary: def.taxSummaryEs,
    stateTaxLabel: def.stateTaxLabelEs,
    localTaxLabel: def.localTaxLabelEs,
    leaveLabel: def.leaveLabelEs,
    intro: `Un cheque de pago de 2027 en ${def.nameEs} combina ${def.taxSummaryEs}${def.localTaxLabelEs || def.leaveLabelEs ? ', además de los conceptos estatales o locales indicados abajo' : ''}. ${def.localCardEs}`,
    stateCard: def.stateCardEs,
    localCard: def.localCardEs,
    localHtml: def.localHtmlEs,
    rateIntro: def.rateIntroEs,
    rateRows: def.rateRowsEs,
    rateNote: def.rateNoteEs,
    withholdingHtml: `
      <p>${def.withholdingNoteEs}</p>
      <p>La retención federal sigue el <strong>Formulario W-4</strong>. Las aportaciones al 401(k) tradicional y las primas médicas de la Sección 125 generalmente reducen el salario gravable estatal cuando el estado parte del ingreso gravable federal; esta calculadora aplica la misma base antes de impuestos a la retención federal y estatal.</p>
    `,
    retirementNote: `${def.nameEs} generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA para la retención de salarios, así que estas deducciones reducen el salario gravable de ${def.nameEs} y el federal cuando el estado parte del ingreso gravable federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.`,
    examplesNote: `Soltero, pagado cada dos semanas, sin deducciones antes de impuestos ni impuesto local salvo que lo ingreses. ${def.rateNoteEs}`,
    faqRate: { question: def.faqRate.qEs, answer: def.faqRate.aEs },
    faqLocal: { question: def.faqLocal.qEs, answer: def.faqLocal.aEs },
    related: def.relatedEs,
    sources: def.sources.map((source) => ({ label: source.labelEs, url: source.url })),
  }),
);
