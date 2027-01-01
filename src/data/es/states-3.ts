import { buildEsStatePage } from './statePageBuilderEs';

export const pennsylvaniaEs = buildEsStatePage({
  stateKey: 'PA',
  stateName: 'Pensilvania',
  title: 'Calculadora de cheque de pago de Pensilvania 2027 – 3.07% e impuesto local',
  description:
    'Calculadora gratuita de cheque de pago de Pensilvania para 2027. Estima tu sueldo neto después del impuesto estatal del 3.07%, el impuesto local sobre ingresos, impuesto federal y FICA.',
  heroLead:
    'Pensilvania cobra una tasa fija de 3.07% sobre los salarios brutos sin deducción estándar, y muchas personas también pagan un impuesto local sobre ingresos. Escribe tu sueldo y la tasa local para ver tu pago neto de 2027.',
  heroFact: {
    value: '3.07%',
    label: 'Tasa fija del impuesto sobre la renta de Pensilvania',
    note: 'Sin deducción estándar. La mayoría de los municipios agregan un impuesto local sobre ingresos de alrededor de 1%.',
  },
  quickLead: 'Pensilvania cobra 3.07% sobre los salarios sin deducción estándar, y la mayoría de los residentes también paga un impuesto local de aproximadamente 1%.',
  taxSummary: 'impuesto federal, impuesto de Pensilvania del 3.07%, impuesto local sobre ingresos, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Pensilvania',
  localTaxLabel: 'impuesto local sobre ingresos',
  intro:
    'Un cheque de pago de 2027 en Pensilvania incluye impuesto federal, impuesto estatal fijo de Pensilvania, un impuesto local sobre ingresos para la mayoría de los trabajadores y FICA. Pensilvania no tiene deducción estándar ni exención personal similar a otros estados: la tasa de 3.07% aplica desde el primer dólar de compensación gravable.',
  stateCard:
    'Tasa fija de 3.07% sobre el salario gravable de Pensilvania. Sin deducción estándar ni exención personal para la retención de salarios.',
  localCard:
    'El impuesto local sobre ingresos (EIT) lo fijan tu municipio y distrito escolar; suele ser alrededor de 1%, pero en Filadelfia es mucho mayor (aproximadamente 3.73% para residentes). Ingresa tu tasa en la calculadora.',
  localHtml: `
    <p>Pensilvania tiene uno de los sistemas de impuestos locales sobre ingresos más fragmentados del país. La mayoría de los empleados paga un <strong>impuesto local sobre ingresos de alrededor de 1%</strong>, dividido entre el municipio y el distrito escolar. Las tasas varían: algunas zonas no tienen impuesto local, muchas están en 1% y los residentes de Filadelfia pagan aproximadamente <strong>3.73%</strong> (los no residentes que trabajan en Filadelfia pagan alrededor de 3.42%). Usa el campo de tasa local de la calculadora para ajustarla a tu municipio; si vives y trabajas en lugares distintos, pueden aplicar reglas de crédito especiales.</p>
    <p>Algunos municipios también cobran un Impuesto de Servicios Locales fijo de hasta $52 al año. No se incluye en esta estimación porque es un monto fijo por persona, no un porcentaje del salario.</p>
  `,
  rateIntro:
    'El impuesto personal sobre la renta de Pensilvania es una tasa fija. La tasa de 2027 se mantiene en <strong>3.07%</strong>. A diferencia de la mayoría de los estados, Pensilvania no permite una deducción estándar ni una exención personal contra el ingreso de salarios.',
  rateRows: [
    ['Impuesto estatal sobre la renta', '3.07% fijo'],
    ['Deducción estándar', 'Ninguna'],
    ['Impuesto local sobre ingresos (típico)', '≈ 1.00%'],
    ['Impuesto municipal de Filadelfia (residente)', '≈ 3.73%'],
    ['Impuesto municipal de Filadelfia (no residente)', '≈ 3.42%'],
    ['Impuesto de Servicios Locales', 'Hasta $52 al año (no incluido)'],
  ],
  rateNote:
    'Las tasas locales las fijan los municipios y distritos escolares y pueden cambiar. Confirma tu tasa con tu empleador o recaudador local. La tasa de Filadelfia baja ligeramente cada 1 de julio, así que la retención de 2027 usa una combinación de tasas.',
  withholdingHtml: `
    <p>Pensilvania no usa un certificado estatal de asignaciones como la mayoría de los estados. Los empleadores retienen el impuesto personal de Pensilvania a la tasa fija sin exenciones; el <strong>Formulario REV-419</strong> se usa solo para solicitar una exención de retención en casos limitados. El impuesto local se retiene según tu municipio de residencia y de trabajo.</p>
    <p>Para la retención federal se usa el <strong>Formulario W-4</strong>. Pensilvania generalmente no permite que las aportaciones al 401(k) tradicional reduzcan el salario gravable estatal, y esta calculadora estima el impuesto estatal y local sobre salarios brutos. Confirma tu retención local con tu empleador si tienes dudas.</p>
  `,
  retirementNote:
    'Pensilvania generalmente no permite que las aportaciones al 401(k) tradicional reduzcan el salario gravable estatal: el estado grava las aportaciones cuando se hacen y generalmente no grava las distribuciones posteriores. Esta calculadora estima el impuesto estatal y local sobre salarios brutos; el impuesto federal sí refleja la aportación al 401(k).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. El impuesto estatal de Pensilvania es de 3.07% sobre salarios brutos sin deducción estándar. El impuesto local usa la tasa predeterminada de 1%; cámbiala para tu municipio o Filadelfia.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Pensilvania para 2027?',
    answer:
      'Pensilvania tiene una tasa fija de 3.07% para el impuesto personal sobre la renta de salarios en 2027. No hay deducción estándar ni exención personal contra el ingreso de salarios, y muchos trabajadores también pagan un impuesto local sobre ingresos de alrededor de 1% fijado por su municipio y distrito escolar.',
  },
  faqLocal: {
    question: '¿Cuánto es el impuesto local sobre ingresos en Pensilvania?',
    answer:
      'La mayoría de los municipios de Pensilvania cobra un impuesto local sobre ingresos de alrededor de 1%, a menudo dividido entre el municipio y el distrito escolar. Las tasas varían: algunos lugares no tienen impuesto local y los residentes de Filadelfia pagan aproximadamente 3.73% (no residentes alrededor de 3.42%). Ingresa tu tasa local en la calculadora.',
  },
  related: ['NJ', 'OH', 'NYC'],
  sources: [
    { label: 'Pennsylvania Department of Revenue: tasas de impuestos', url: 'https://pa.gov/agencies/revenue/resources/tax-rates' },
    { label: 'Ciudad de Filadelfia: impuesto a las ganancias para empleados', url: 'https://www.phila.gov/services/payments-assistance-taxes/taxes/income-taxes/earnings-tax-employees/' },
    { label: 'Pennsylvania Department of Revenue: guía del impuesto personal sobre la renta', url: 'https://pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/gross-compensation' },
  ],
});

export const northCarolinaEs = buildEsStatePage({
  stateKey: 'NC',
  stateName: 'Carolina del Norte',
  title: 'Calculadora de cheque de pago de Carolina del Norte 2027 – Tasa fija del 3.49%',
  description:
    'Calculadora gratuita de cheque de pago de Carolina del Norte para 2027. Estima tu sueldo neto después de la nueva tasa estatal fija del 3.49%, la deducción estándar de $12,750, impuesto federal y FICA.',
  heroLead:
    'La tasa del impuesto sobre la renta de Carolina del Norte baja a 3.49% en 2027. Escribe tu sueldo para ver la nueva tasa estatal, la deducción estándar y la retención federal juntas.',
  heroFact: {
    value: '3.49%',
    label: 'Tasa fija de Carolina del Norte para 2027',
    note: 'Baja de 3.99% en 2026. Se aplica después de una deducción estándar de $12,750 para soltero.',
  },
  quickLead: 'Carolina del Norte aplica una tasa fija de 3.49% en 2027 después de una deducción estándar de $12,750 para soltero ($25,500 para casado en conjunto).',
  taxSummary: 'impuesto federal, impuesto de Carolina del Norte del 3.49%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Carolina del Norte',
  intro:
    'Un cheque de pago de 2027 en Carolina del Norte tiene tres capas de retención: impuesto federal, impuesto estatal fijo de Carolina del Norte y FICA. El estado no tiene impuesto local sobre salarios ni deducción estatal por licencia, así que la retención estatal es una tasa fija después de la deducción estándar.',
  stateCard:
    'Tasa fija de 3.49% para 2027 sobre el ingreso gravable de Carolina del Norte después de la deducción estándar: $12,750 para soltero o casado por separado, $19,125 para jefe de familia y $25,500 para casado en conjunto.',
  localCard: 'Sin impuesto municipal o del condado sobre salarios ni deducción estatal por licencia pagada.',
  localHtml: `
    <p>Carolina del Norte no tiene impuesto local sobre la renta de salarios. Los condados pueden cobrar impuestos a la propiedad y a las ventas, y algunas ciudades cobran impuestos de ocupación o privilegios, pero ninguno se descuenta de tu cheque. Los trabajadores tampoco pagan una contribución estatal por licencia familiar o discapacidad en Carolina del Norte.</p>
  `,
  rateIntro:
    'Carolina del Norte usa una tasa fija de impuesto sobre la renta individual y programó reducciones adicionales. La tasa fue de 3.99% en 2026 y baja a <strong>3.49% para el año fiscal 2027</strong> bajo la Ley de Sesión 2026-41. Las tablas de retención de 2027 del Departamento de Ingresos reflejan la tasa de 3.49%.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '3.49%'],
    ['Deducción estándar (soltero / casado por separado)', '$12,750'],
    ['Deducción estándar (jefe de familia)', '$19,125'],
    ['Deducción estándar (casado en conjunto)', '$25,500'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'Las deducciones estándar se restan antes de aplicar la tasa de 3.49%. Carolina del Norte no permite una exención personal adicional para la retención de salarios además de la deducción estándar.',
  withholdingHtml: `
    <p>Los empleados en Carolina del Norte completan el <strong>Formulario NC-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. El NC-4 indica tu estado civil fiscal y retención adicional. Si no presentas un NC-4, tu empleador retiene como soltero sin monto adicional.</p>
    <p>Carolina del Norte parte del salario gravable federal, así que las aportaciones al 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el impuesto estatal además del federal. Esta calculadora aplica la misma base gravable antes de impuestos.</p>
  `,
  retirementNote:
    'Carolina del Norte generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable estatal y federal (el 401(k) no reduce FICA).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Carolina del Norte de 3.49% para 2027 y la deducción estándar de $12,750 para soltero ($25,500 en conjunto, $19,125 jefe de familia).',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Carolina del Norte para 2027?',
    answer:
      'La tasa del impuesto sobre la renta individual de Carolina del Norte es de 3.49% para el año fiscal 2027, por debajo de 3.99% en 2026. La tasa es fija para todos los niveles de ingreso y se aplica después de la deducción estándar: $12,750 soltero, $19,125 jefe de familia o $25,500 casado en conjunto.',
  },
  faqLocal: {
    question: '¿Carolina del Norte tiene impuestos locales o retención por licencia pagada?',
    answer:
      'No. Carolina del Norte no tiene impuesto municipal ni del condado sobre salarios y no retiene una contribución estatal por licencia familiar o discapacidad. La retención de tu cheque es impuesto federal, impuesto estatal del 3.49% y FICA.',
  },
  related: ['GA', 'VA', 'FL'],
  sources: [
    { label: 'Estatutos de Carolina del Norte §105-153.7: tasas del impuesto sobre la renta', url: 'https://ncleg.gov/gascripts/statutes/statutelookup.pl?statute=105-153.7' },
    { label: 'North Carolina Department of Revenue: tablas de tasas', url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules' },
    { label: 'North Carolina Department of Revenue: deducción estándar', url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions' },
  ],
});

export const virginiaEs = buildEsStatePage({
  stateKey: 'VA',
  stateName: 'Virginia',
  title: 'Calculadora de cheque de pago de Virginia 2027 – Tramos y deducción de $9,200',
  description:
    'Calculadora gratuita de cheque de pago de Virginia para 2027. Estima tu sueldo neto después de los tramos estatales de 2% a 5.75%, la deducción estándar de $9,200, impuesto federal y FICA.',
  heroLead:
    'Virginia usa cuatro tramos progresivos y una deducción estándar más alta en 2027. Escribe tu sueldo para ver el impuesto de Virginia, la retención federal y FICA en una sola estimación.',
  heroFact: {
    value: '5.75%',
    label: 'Tasa máxima del impuesto sobre la renta de Virginia',
    note: 'Aplica sobre ingreso gravable mayor a $17,000. La deducción estándar sube a $9,200 en 2027.',
  },
  quickLead: 'Virginia aplica tasas de 2%, 3%, 5% y 5.75% después de una deducción estándar de $9,200 y una exención personal de $930 en 2027.',
  taxSummary: 'impuesto federal, impuesto de Virginia, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Virginia',
  intro:
    'Un cheque de pago de 2027 en Virginia tiene tres capas principales de retención: impuesto federal, impuesto estatal de Virginia y FICA. Virginia no tiene impuesto local sobre salarios, así que la retención estatal depende solo de tu ingreso gravable de Virginia después de la deducción estándar y la exención personal.',
  stateCard:
    'Cuatro tramos —2%, 3%, 5% y 5.75%— aplicados después de la deducción estándar de $9,200 ($18,400 para casado en conjunto) y una exención personal de $930 ($1,860 en conjunto).',
  localCard: 'Sin impuesto municipal o del condado sobre salarios ni contribución estatal por licencia pagada. Solo se retiene el impuesto estatal sobre la renta.',
  localHtml: `
    <p>Virginia no tiene impuesto local sobre la renta de salarios. Las ciudades y condados cobran impuestos a la propiedad (incluido el impuesto a la propiedad personal de vehículos) y algunos impuestos regionales, pero no un impuesto local general sobre salarios. Virginia tampoco descuenta de los salarios una prima estatal por discapacidad o licencia familiar.</p>
  `,
  rateIntro:
    'Virginia aplica cuatro tasas progresivas al ingreso individual. La legislación presupuestaria de 2026 aumentó la deducción estándar de $8,750 a <strong>$9,200 para solteros</strong> y de $17,500 a <strong>$18,400 para casados en conjunto</strong> para el año fiscal 2027. Cada contribuyente también recibe una exención personal de $930 ($1,860 en conjunto).',
  rateRows: [
    ['Tramo 1', '2% hasta $3,000'],
    ['Tramo 2', '3% de $3,000 a $5,000'],
    ['Tramo 3', '5% de $5,000 a $17,000'],
    ['Tramo 4', '5.75% sobre $17,000'],
    ['Deducción estándar (soltero / casado en conjunto)', '$9,200 / $18,400'],
    ['Exención personal (soltero / casado en conjunto)', '$930 / $1,860'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'Jefe de familia usa la deducción estándar de $9,200 y la exención de $930 como estimación. Los tramos de Virginia no se ajustan por inflación.',
  withholdingHtml: `
    <p>Los empleados en Virginia completan el <strong>Formulario VA-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. El VA-4 indica tus exenciones y retención adicional. Si no presentas un VA-4, tu empleador retiene sin exenciones salvo que declares exención.</p>
    <p>Virginia parte del ingreso bruto ajustado federal y generalmente sigue el tratamiento del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que esta calculadora usa la misma base gravable antes de impuestos para el impuesto federal y el de Virginia.</p>
  `,
  retirementNote:
    'Virginia generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable estatal y federal (el 401(k) no reduce FICA).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Virginia de 2% a 5.75%, la deducción estándar de $9,200 de 2027 y la exención personal de $930.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de Virginia para 2027?',
    answer:
      'Virginia tiene cuatro tramos: 2% sobre los primeros $3,000 de ingreso gravable, 3% de $3,000 a $5,000, 5% de $5,000 a $17,000 y 5.75% sobre $17,000. Para 2027 la deducción estándar es de $9,200 para soltero ($18,400 en conjunto), más una exención personal de $930 ($1,860 en conjunto).',
  },
  faqLocal: {
    question: '¿Virginia tiene impuestos locales sobre la renta?',
    answer:
      'No. Las ciudades y condados de Virginia no imponen un impuesto general sobre la renta de salarios. La retención de tu cheque incluye impuesto federal, impuesto estatal de Virginia y FICA; los impuestos locales a la propiedad y otras tasas se cobran por separado.',
  },
  related: ['NC', 'MD', 'PA'],
  sources: [
    { label: 'Virginia Tax: resumen legislativo 26-82 (deducción estándar 2027)', url: 'https://tax.virginia.gov/laws-rules-decisions/legislative-summaries/26-82' },
    { label: 'Virginia Tax: impuesto sobre la renta individual', url: 'https://tax.virginia.gov/tax-types/individual-income-tax' },
  ],
});

export const washingtonEs = buildEsStatePage({
  stateKey: 'WA',
  stateName: 'Washington',
  title: 'Calculadora de cheque de pago de Washington 2027 – PFML y WA Cares',
  description:
    'Calculadora gratuita de cheque de pago de Washington para 2027. Sin impuesto estatal sobre la renta: estima tu sueldo neto después del impuesto federal, FICA, PFML del 0.8484% y WA Cares del 0.58%.',
  heroLead:
    'Washington no tiene impuesto estatal sobre la renta de salarios, pero sí dos programas de nómina: licencia familiar y médica pagada (PFML) y WA Cares. Escribe tu sueldo para ver esas deducciones junto con el impuesto federal y FICA.',
  heroFact: {
    value: '1.43%',
    label: 'Deducción estatal combinada de Washington en 2027',
    note: 'Parte del empleado de PFML de 0.8484% hasta $192,300 más WA Cares de 0.58% sin límite salarial.',
  },
  quickLead:
    'Washington no tiene impuesto estatal sobre la renta, pero los trabajadores pagan una parte de PFML de 0.8484% (hasta $192,300 de salarios) y una prima de WA Cares de 0.58% en 2027.',
  taxSummary: 'impuesto federal, PFML de Washington, WA Cares, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Washington',
  leaveLabel: 'PFML y WA Cares de Washington',
  intro:
    'Un cheque de pago de 2027 en Washington no tiene retención de impuesto estatal sobre la renta. En su lugar, los trabajadores ven dos deducciones estatales de nómina: la parte del empleado de licencia familiar y médica pagada (PFML) y la prima del Fondo WA Cares. El impuesto federal y FICA siguen aplicando como en todo el país.',
  stateCard:
    'Sin impuesto estatal sobre la renta de salarios en Washington. El impuesto estatal a las ganancias de capital aplica a ciertas ganancias de inversión altas, no a los cheques de pago normales.',
  localCard:
    'Sin impuesto local sobre salarios. Los empleados pagan 0.8484% de PFML sobre salarios hasta $192,300 y 0.58% de WA Cares sin límite salarial en 2027.',
  localHtml: `
    <p>Washington no tiene impuesto estatal ni local sobre la renta de salarios, pero en 2027 se retienen dos programas de nómina para empleados:</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Deducción de Washington</th><th>Tasa del empleado 2027</th><th>Límite salarial</th><th>Máximo anual</th></tr></thead>
      <tbody>
        <tr><td>Licencia familiar y médica pagada (PFML)</td><td class="num">0.8484%</td><td class="num">$192,300</td><td class="num">$1,631.47</td></tr>
        <tr><td>Prima del Fondo WA Cares</td><td class="num">0.58%</td><td class="num">Sin límite</td><td class="num">Sin límite</td></tr>
      </tbody>
    </table></div>
    <p>La prima total de PFML para 2027 es de 1.20% de los salarios cubiertos, frente a 1.13% en 2026. Los empleados pagan 70.7% del total (0.8484%) y los empleadores el 29.3% restante (0.3516%). El límite salarial de PFML sigue la base del Seguro Social, que es de $192,300 en 2027. WA Cares es 0.58% de los salarios brutos sin límite; los trabajadores con una exención aprobada (por ejemplo, ciertos trabajadores con seguro privado de cuidado a largo plazo o con estatus migratorio o de fuera del estado) no lo pagan.</p>
  `,
  rateIntro:
    'Washington no tiene un impuesto personal sobre la renta de salarios, así que no hay tramos estatales que consultar. La estimación de 2027 depende de la prima de PFML y la prima de WA Cares, publicadas por las agencias estatales de Washington.',
  rateRows: [
    ['Impuesto estatal sobre la renta de salarios', 'Ninguno'],
    ['Prima total de PFML', '1.20% de los salarios cubiertos'],
    ['Parte del empleado en PFML', '70.7% del total = 0.8484%'],
    ['Parte del empleador en PFML', '29.3% del total = 0.3516%'],
    ['Límite salarial de PFML', '$192,300 (base del Seguro Social 2027)'],
    ['Prima de WA Cares del empleado', '0.58% de salarios brutos, sin límite'],
  ],
  rateNote:
    'PFML y WA Cares se calculan sobre salarios brutos, así que un 401(k) tradicional o una prima de salud no los reducen. Los empleadores pueden pagar la parte del empleado de PFML como beneficio; si el tuyo lo hace, tu pago neto será mayor que esta estimación.',
  withholdingHtml: `
    <p>Washington no tiene formulario de retención de impuesto estatal sobre la renta. Los empleadores retienen el impuesto federal según el <strong>Formulario W-4</strong>, FICA, la parte del empleado de PFML y WA Cares. Los empleados nuevos completan el proceso de exención de WA Cares solo si califican; si no, la prima del 0.58% se retiene automáticamente.</p>
    <p>Como no hay impuesto estatal sobre la renta, un 401(k) tradicional, una prima de salud o HSA/FSA solo cambian la retención federal y FICA (salud y HSA/FSA también reducen FICA; el 401(k) no). Ninguna de esas deducciones reduce PFML ni WA Cares, que se calculan sobre salarios brutos.</p>
  `,
  retirementNote:
    'Washington no tiene impuesto estatal sobre la renta, así que un 401(k) tradicional solo reduce el salario gravable federal y el impuesto federal sobre la renta; no reduce FICA, PFML ni WA Cares. HSA/FSA y el seguro médico de la Sección 125 reducen el impuesto federal y FICA, pero no PFML ni WA Cares.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Sin impuesto estatal sobre la renta en Washington. Incluye PFML del empleado de 0.8484% hasta $192,300 y WA Cares de 0.58% sobre todos los salarios.',
  faqRate: {
    question: '¿Washington tiene impuesto estatal sobre la renta en 2027?',
    answer:
      'No. Washington no grava los salarios regulares con un impuesto estatal sobre la renta. Los trabajadores pagan impuesto federal y FICA, más una prima de PFML del 0.8484% sobre salarios hasta $192,300 y una prima de WA Cares del 0.58% sobre todos los salarios en 2027. Washington sí grava ciertas ganancias de capital altas, pero eso no es retención de nómina.',
  },
  faqLocal: {
    question: '¿Cuáles son las tasas de PFML y WA Cares de Washington para 2027?',
    answer:
      'La prima total de PFML de 2027 es de 1.20% de los salarios cubiertos; los empleados pagan 70.7% de eso, es decir 0.8484%, hasta la base del Seguro Social de $192,300. La prima de WA Cares es de 0.58% de los salarios brutos sin límite salarial. Juntas suman aproximadamente 1.43% de los salarios para la mayoría de los trabajadores.',
  },
  related: ['OR', 'CA', 'TX'],
  sources: [
    { label: 'Washington Paid Family & Medical Leave: actualizaciones 2027', url: 'https://paidleave.wa.gov/updates' },
    { label: 'Washington Employment Security Department: tasa PFML 2027', url: 'https://esd.wa.gov/about-us/news-release/2026/paid-family-medical-leave-premium-rate-increases-12-2027' },
    { label: 'WA Cares Fund: información de prima y exenciones', url: 'https://wacaresfund.wa.gov/' },
  ],
});

export const massachusettsEs = buildEsStatePage({
  stateKey: 'MA',
  stateName: 'Massachusetts',
  title: 'Calculadora de cheque de pago de Massachusetts 2027 – 5%, recargo y PFML',
  description:
    'Calculadora gratuita de cheque de pago de Massachusetts para 2027. Estima tu sueldo neto después del impuesto estatal del 5%, el recargo del 4% en ingresos altos, PFML del 0.46%, impuesto federal y FICA.',
  heroLead:
    'Massachusetts mantiene una tasa fija de 5%, agrega un recargo del 4% en ingresos muy altos y retiene 0.46% para licencia familiar y médica pagada. Escribe tu sueldo para ver todas esas capas junto con el impuesto federal y FICA.',
  heroFact: {
    value: '5%',
    label: 'Tasa fija del impuesto sobre la renta de Massachusetts',
    note: 'Más un recargo del 4% sobre ingresos altos y PFML del empleado de 0.46% hasta $192,300.',
  },
  quickLead:
    'Massachusetts grava los salarios a una tasa fija de 5% después de una exención personal, más 0.46% de PFML en 2027; el ingreso gravable mayor a $1,143,700 paga un recargo adicional del 4%.',
  taxSummary: 'impuesto federal, impuesto de Massachusetts del 5%, PFML del 0.46%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Massachusetts',
  leaveLabel: 'PFML de Massachusetts',
  intro:
    'Un cheque de pago de 2027 en Massachusetts incluye impuesto federal, impuesto estatal fijo de 5%, la contribución del empleado a PFML del 0.46% y FICA. Massachusetts no tiene impuesto local sobre salarios, usa exenciones personales en lugar de una deducción estándar y tiene un recargo para ingresos muy altos.',
  stateCard:
    'Tasa fija de 5% sobre salarios después de la exención personal ($4,400 soltero, $6,800 jefe de familia, $8,800 en conjunto), más 4% sobre ingreso gravable mayor a $1,143,700.',
  localCard:
    'Sin impuesto local sobre salarios. Los empleados pagan 0.46% de licencia familiar y médica pagada (PFML) de Massachusetts sobre salarios hasta $192,300.',
  localHtml: `
    <p>Massachusetts no tiene impuesto municipal ni del condado sobre la renta de salarios. El programa estatal de Licencia Familiar y Médica Pagada (PFML) se financia con una contribución de nómina: para 2027 la tasa total es de 0.88% de los salarios cubiertos, con los empleados pagando hasta <strong>0.46%</strong> y los empleadores grandes pagando el otro 0.42%. La base salarial es la base del Seguro Social, <strong>$192,300 en 2027</strong>, así que la contribución máxima del empleado es de aproximadamente $884.58 al año.</p>
    <p>PFML aplica a salarios brutos hasta el límite, así que una aportación al 401(k) tradicional no la reduce. Los empleadores pueden cubrir una parte mayor de la contribución del empleado, pero no pueden exigirle más de 0.46% en 2027.</p>
  `,
  rateIntro:
    'Massachusetts usa una tasa fija de 5% sobre la mayoría del ingreso gravable. Los votantes aprobaron un recargo del 4% (impuesto Fair Share) sobre ingreso gravable por encima de un umbral que sube con la inflación cada año; el umbral preliminar de retención para 2027 es <strong>$1,143,700</strong>, frente a $1,107,750 en 2026. Massachusetts no tiene deducción estándar: permite una exención personal.',
  rateRows: [
    ['Tasa base del impuesto sobre la renta', '5%'],
    ['Recargo para ingresos altos', '+4% (9% total) sobre $1,143,700'],
    ['Exención personal (soltero / casado por separado)', '$4,400'],
    ['Exención personal (jefe de familia)', '$6,800'],
    ['Exención personal (casado en conjunto)', '$8,800'],
    ['Tasa PFML del empleado (2027)', '0.46% hasta $192,300'],
  ],
  rateNote:
    'La exención personal se reduce en ingresos muy altos en la declaración anual; la calculadora aplica la exención completa como estimación de retención. El umbral del recargo de 2027 es la cifra preliminar ajustada por inflación y puede ser finalizado por el Departamento de Ingresos.',
  withholdingHtml: `
    <p>Los empleados en Massachusetts completan el <strong>Formulario M-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. El M-4 indica tu estado civil fiscal, número de exenciones personales y retención adicional. Si no presentas un M-4, tu empleador retiene como soltero sin exenciones más la contribución de PFML.</p>
    <p>Massachusetts parte del ingreso bruto federal y permite que el 401(k) tradicional y las aportaciones a HSA reduzcan el salario gravable estatal. El seguro médico de la Sección 125 también reduce el salario gravable de Massachusetts. Esta calculadora usa la misma base gravable antes de impuestos que la federal.</p>
  `,
  retirementNote:
    'Massachusetts generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable estatal y federal. PFML se calcula sobre salarios brutos y no se reduce por el 401(k).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa de Massachusetts de 5%, la exención personal de $4,400, PFML del empleado de 0.46% hasta $192,300 y el recargo del 4% sobre $1,143,700 (umbral preliminar 2027).',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Massachusetts para 2027?',
    answer:
      'Massachusetts tiene una tasa fija de 5%. El ingreso gravable por encima del umbral de ingresos altos —$1,143,700 en la guía preliminar de retención de 2027— paga un recargo adicional del 4%, es decir 9% sobre esa parte. Massachusetts también retiene PFML del empleado de 0.46% sobre salarios hasta $192,300.',
  },
  faqLocal: {
    question: '¿Massachusetts tiene impuestos locales o deducción por licencia pagada?',
    answer:
      'Massachusetts no tiene impuesto municipal ni del condado sobre salarios. Los trabajadores pagan una contribución estatal de licencia familiar y médica pagada (PFML) de hasta 0.46% de los salarios hasta $192,300 en 2027. La prima total de PFML es de 0.88%, y los empleadores grandes pagan el 0.42% restante.',
  },
  related: ['NJ', 'NYC', 'MD'],
  sources: [
    { label: 'Massachusetts Department of Revenue: tasas de impuestos', url: 'https://mass.gov/info-details/tax-rates' },
    { label: 'Massachusetts Department of Revenue: exenciones del impuesto personal', url: 'https://mass.gov/info-details/personal-income-tax-exemptions' },
    { label: 'Massachusetts Department of Family and Medical Leave: tasas de contribución', url: 'https://www.mass.gov/info-details/paid-family-and-medical-leave-employer-contribution-rates-and-calculator' },
  ],
});

export const marylandEs = buildEsStatePage({
  stateKey: 'MD',
  stateName: 'Maryland',
  title: 'Calculadora de cheque de pago de Maryland 2027 – Impuesto estatal, condado y FAMLI',
  description:
    'Calculadora gratuita de cheque de pago de Maryland para 2027. Estima tu sueldo neto después del impuesto estatal, impuesto del condado, nueva deducción FAMLI, impuesto federal y FICA.',
  heroLead:
    'Maryland combina un impuesto estatal de diez tramos con un impuesto del condado y una nueva deducción FAMLI del 0.45% a partir de 2027. Escribe tu sueldo y la tasa de tu condado para ver cuánto llega a tu cuenta.',
  heroFact: {
    value: '0.45%',
    label: 'Tasa FAMLI del empleado en Maryland desde el 1 de enero de 2027',
    note: 'Se retiene sobre salarios hasta $192,300. El impuesto del condado suma 2.25% a 3.3%.',
  },
  quickLead: 'El impuesto sobre la renta de Maryland va de 2% a 6.5%, los condados agregan 2.25% a 3.3% y una nueva deducción FAMLI del 0.45% comienza en 2027.',
  taxSummary: 'impuesto federal, impuesto de Maryland, impuesto del condado, FAMLI, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Maryland',
  localTaxLabel: 'impuesto del condado de Maryland',
  leaveLabel: 'FAMLI de Maryland',
  intro:
    'Un cheque de pago de 2027 en Maryland puede tener cinco capas: impuesto federal, impuesto estatal de Maryland, impuesto del condado, la nueva deducción de licencia familiar y médica pagada (FAMLI) y FICA. Maryland es uno de los pocos estados donde casi todos los residentes pagan un impuesto local sobre la renta, así que la tasa de tu condado importa tanto como los tramos estatales.',
  stateCard:
    'Diez tramos de 2% a 6.5% sobre el ingreso gravable de Maryland después de una deducción estándar de $3,500 para soltero o $7,000 en conjunto, y $3,200 por exención personal.',
  localCard:
    'Impuesto del condado de 2.25% a 3.3% sobre el ingreso gravable de Maryland, más FAMLI del empleado de 0.45% sobre salarios hasta $192,300 desde el 1 de enero de 2027.',
  localHtml: `
    <p>Los condados de Maryland y la ciudad de Baltimore cobran un impuesto local sobre el ingreso gravable de Maryland. Las tasas van de <strong>2.25% a 3.3%</strong>; por ejemplo, el condado de Worcester está en 2.25%, la ciudad de Baltimore en 3.2% y el condado de Montgomery tiene tasas graduadas de 2.7% a 3.3% en 2027. Como la mayoría de los impuestos de condado son fijos, la calculadora te permite ingresar la tasa de tu condado y usa 3.0% como estimación predeterminada. Si tu condado usa tasas graduadas, ingresa la tasa que corresponde a tu ingreso.</p>
    <p><strong>FAMLI de Maryland</strong> comienza a retenerse el 1 de enero de 2027. La tasa total de contribución es de 0.9% de los salarios hasta la base del Seguro Social ($192,300 en 2027), dividida por igual entre empleador y empleado. Los empleadores pueden retener hasta <strong>0.45%</strong> del empleado; esta calculadora incluye la parte completa del 0.45%.</p>
  `,
  rateIntro:
    'El impuesto estatal sobre la renta de Maryland tiene diez tramos. La legislación presupuestaria de 2025 agregó las tasas máximas de 6.25% y 6.5% para ingresos altos. Para la retención de 2027, la deducción estándar es de $3,500 para soltero y casado por separado, y $7,000 para casado en conjunto o jefe de familia. Cada exención personal vale $3,200.',
  rateRows: [
    ['Tramo 1', '2% hasta $1,000'],
    ['Tramo 2', '3% de $1,000 a $2,000'],
    ['Tramo 3', '4% de $2,000 a $3,000'],
    ['Tramo 4', '4.75% de $3,000 a $100,000 (soltero)'],
    ['Tramo 5', '5% de $100,000 a $125,000 (soltero)'],
    ['Tramo 6', '5.25% de $125,000 a $150,000 (soltero)'],
    ['Tramo 7', '5.5% de $150,000 a $250,000 (soltero)'],
    ['Tramo 8', '5.75% de $250,000 a $500,000 (soltero)'],
    ['Tramo 9', '6.25% de $500,000 a $1,000,000 (soltero)'],
    ['Tramo 10', '6.5% sobre $1,000,000 (soltero)'],
    ['Deducción estándar (soltero / casado en conjunto o jefe de familia)', '$3,500 / $7,000'],
    ['Exención personal', '$3,200 por persona'],
    ['Impuesto del condado', '2.25% a 3.3% (3.0% predeterminado)'],
    ['FAMLI del empleado', '0.45% hasta $192,300'],
  ],
  rateNote:
    'La calculadora usa la deducción estándar de $3,500 o $7,000 y una exención personal de $3,200 para soltero o jefe de familia, y dos para casado en conjunto. No modela exenciones por dependientes ni deducciones detalladas. La tabla de casado en conjunto y jefe de familia es más amplia; consulta la FAQ de tasas.',
  withholdingHtml: `
    <p>Los empleados en Maryland completan el <strong>Formulario MW507</strong> para la retención estatal y del condado, y el <strong>Formulario W-4</strong> federal. El MW507 indica tu estado civil fiscal, exenciones personales y condado de residencia, que fija la tasa local. Si no presentas un MW507, tu empleador retiene como soltero sin exenciones.</p>
    <p>Maryland parte del ingreso bruto ajustado federal, así que las aportaciones al 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable estatal y del condado además del federal. Esta calculadora usa la misma base gravable antes de impuestos.</p>
  `,
  retirementNote:
    'Maryland generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable estatal, del condado y federal. FAMLI se calcula sobre salarios brutos hasta $192,300 y no se reduce por el 401(k).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos estatales de Maryland de 2% a 6.5%, la deducción estándar de $3,500, una exención personal de $3,200, un impuesto de condado predeterminado de 3.0% y FAMLI de 0.45% hasta $192,300.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de Maryland para 2027?',
    answer:
      'Maryland tiene diez tramos estatales: 2%, 3%, 4%, 4.75%, 5%, 5.25%, 5.5%, 5.75%, 6.25% y 6.5%. Para soltero, el tramo de 4.75% va de $3,000 a $100,000 y la tasa de 6.5% aplica sobre $1,000,000. Para casado en conjunto y jefe de familia los rangos son más amplios: 4.75% hasta $150,000, 5% hasta $175,000, 5.25% hasta $225,000, 5.5% hasta $300,000, 5.75% hasta $600,000, 6.25% hasta $1,200,000 y 6.5% sobre $1,200,000.',
  },
  faqLocal: {
    question: '¿Cuánto son el impuesto del condado y FAMLI de Maryland en 2027?',
    answer:
      'Los condados de Maryland y la ciudad de Baltimore cobran un impuesto local sobre la renta de 2.25% a 3.3% del ingreso gravable de Maryland. A partir del 1 de enero de 2027, FAMLI de Maryland también retiene hasta 0.45% de los salarios hasta $192,300 a los empleados; los empleadores pagan otro 0.45%.',
  },
  related: ['VA', 'PA', 'NYC'],
  sources: [
    { label: 'Maryland Comptroller: formularios de retención 2027', url: 'https://services.marylandcomptroller.gov/taxes/en/2027-withholding-forms?id=kb_article_view&sysparm_article=KB0010275' },
    { label: 'Maryland Comptroller: tasas y tramos del impuesto sobre la renta', url: 'https://services.marylandcomptroller.gov/taxes?id=kb_article_view&sysparm_article=KB0010014' },
    { label: 'Maryland FAMLI: contribuciones de empleados (0.45% desde 2027)', url: 'https://paidleave.maryland.gov/employees' },
    { label: 'Maryland Department of Labor: contribuciones FAMLI del empleador', url: 'https://labor.maryland.gov/famli/employers/make-contributions' },
  ],
});
