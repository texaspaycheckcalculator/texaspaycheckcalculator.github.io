import { buildEsStatePage } from './statePageBuilderEs';

export const texasEs = buildEsStatePage({
  stateKey: 'TX',
  stateName: 'Texas',
  title: 'Calculadora de cheque de pago de Texas 2027 – Sueldo neto sin impuesto estatal',
  description:
    'Calculadora gratuita de cheque de pago de Texas para 2027. Calcula tu sueldo neto después del impuesto federal, Seguro Social y Medicare. Texas no tiene impuesto estatal sobre la renta.',
  heroLead:
    'Mira cuánto de tu sueldo realmente llega a tu cuenta en Texas. Escribe tu pago, frecuencia y estado civil fiscal: Texas no cobra impuesto estatal sobre la renta, así que solo aplican el impuesto federal y FICA.',
  heroFact: {
    value: '0.00%',
    label: 'Impuesto estatal sobre la renta en Texas',
    note: 'Texas no cobra impuesto estatal ni local sobre salarios. Solo aplican el impuesto federal y FICA.',
  },
  quickLead: 'Texas no tiene impuesto estatal ni local sobre la renta de salarios.',
  taxSummary: 'impuesto federal sobre la renta, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Texas',
  intro:
    'Un cheque de pago de 2027 en Texas tiene dos capas principales de retención: impuesto federal sobre la renta y FICA (Seguro Social y Medicare). Como Texas no tiene impuesto estatal sobre la renta ni impuestos locales sobre salarios, no hay una línea estatal en tu recibo.',
  stateCard:
    'Sin impuesto estatal sobre la renta de salarios. Texas financia su gobierno con impuestos a la propiedad y al consumo, no con retención de nómina.',
  localCard:
    'Sin impuesto municipal o del condado sobre salarios y sin retención estatal por licencias familiares o discapacidad.',
  localHtml: `
    <p>Texas es uno de los estados sin impuesto personal sobre la renta. Las ciudades y condados de Texas no cobran impuestos locales sobre salarios, aunque sí aplican impuestos a la propiedad, al consumo y algunos impuestos especiales que no se descuentan de tu cheque. Tampoco existe una retención estatal por licencia familiar pagada o discapacidad.</p>
  `,
  rateIntro:
    'Texas no tiene tabla estatal de impuesto sobre la renta. Las cifras que debes conocer para tu cheque de 2027 son las federales y las de FICA.',
  rateRows: [
    ['Impuesto estatal sobre la renta', '0%'],
    ['Impuesto local sobre salarios', '0%'],
    ['Base del Seguro Social 2027', '$192,300'],
    ['Tasa del Seguro Social (empleado)', '6.2%'],
    ['Tasa de Medicare (empleado)', '1.45%'],
    ['Deducción estándar federal (soltero)', '$16,600'],
    ['Límite de aportación al 401(k)', '$25,500'],
  ],
  rateNote:
    'La calculadora aplica las tablas federales de retención de 2027 y FICA. No se descuenta impuesto estatal porque Texas no lo impone.',
  withholdingHtml: `
    <p>En Texas, tu empleador solo usa el <strong>Formulario W-4</strong> federal para calcular la retención del impuesto sobre la renta. Los pasos 2, 3 y 4 del W-4 ajustan la retención federal según tus otros empleos, créditos o deducciones.</p>
    <p>Un 401(k) tradicional reduce el salario gravable federal, pero no reduce FICA. El seguro médico y las aportaciones HSA/FSA por nómina reducen tanto el impuesto federal como FICA.</p>
  `,
  retirementNote:
    'Texas no tiene impuesto estatal sobre la renta, así que una aportación al 401(k) tradicional solo reduce el salario gravable federal y el impuesto federal sobre la renta; no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Texas no tiene impuesto estatal sobre la renta; solo se incluyen impuesto federal y FICA.',
  faqRate: {
    question: '¿Texas tiene impuesto estatal sobre la renta en 2027?',
    answer:
      'No. Texas no tiene impuesto estatal sobre la renta personal ni impuestos locales sobre salarios. Los únicos impuestos que se descuentan de un cheque de pago en Texas son el impuesto federal sobre la renta, el Seguro Social (6.2% hasta $192,300) y Medicare (1.45%).',
  },
  faqLocal: {
    question: '¿Qué impuestos locales se descuentan del cheque en Texas?',
    answer:
      'Ninguno. Las ciudades y condados de Texas no cobran impuesto sobre salarios. Sí existen impuestos locales a la propiedad, al consumo y otros impuestos especiales, pero no aparecen como retención en tu recibo de nómina.',
  },
  related: ['FL', 'NYC', 'CA'],
  sources: [
    { label: 'Texas Comptroller of Public Accounts: impuestos administrados', url: 'https://comptroller.texas.gov/taxes/' },
  ],
});

export const floridaEs = buildEsStatePage({
  stateKey: 'FL',
  stateName: 'Florida',
  title: 'Calculadora de cheque de pago de Florida 2027 – Sueldo neto sin impuesto estatal',
  description:
    'Calculadora gratuita de cheque de pago de Florida para 2027. Estima tu sueldo neto después del impuesto federal, Seguro Social y Medicare. Florida no tiene impuesto estatal sobre la renta.',
  heroLead:
    'Florida no tiene impuesto estatal sobre la renta, así que tu cheque depende del impuesto federal y FICA. Escribe tu sueldo para ver tu pago neto estimado de 2027.',
  heroFact: {
    value: '0.00%',
    label: 'Impuesto estatal sobre la renta en Florida',
    note: 'Sin impuesto estatal ni local sobre salarios. Solo impuesto federal y FICA.',
  },
  quickLead: 'Florida no tiene impuesto estatal sobre la renta ni impuestos locales sobre salarios.',
  taxSummary: 'impuesto federal sobre la renta, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Florida',
  intro:
    'Un cheque de pago de 2027 en Florida tiene las mismas capas que en Texas: impuesto federal sobre la renta y FICA. Florida no cobra impuesto personal sobre la renta ni impuestos locales sobre salarios, y no tiene retención estatal por licencias.',
  stateCard:
    'Sin impuesto estatal sobre la renta personal. Florida no emite un formulario estatal de retención para empleados.',
  localCard:
    'Sin impuesto municipal o del condado sobre salarios y sin retención estatal por licencia familiar o discapacidad.',
  localHtml: `
    <p>Florida no impone impuesto sobre la renta personal. Sus ciudades y condados pueden cobrar impuestos a la propiedad, al consumo y tasas de servicio, pero ninguno se descuenta de los salarios. Si vives en Florida y trabajas en otro estado, ese otro estado podría retener impuestos según sus reglas.</p>
  `,
  rateIntro:
    'Florida no tiene tabla estatal de impuesto sobre la renta. Para estimar tu cheque de 2027 solo necesitas las reglas federales y de FICA.',
  rateRows: [
    ['Impuesto estatal sobre la renta', '0%'],
    ['Impuesto local sobre salarios', '0%'],
    ['Base del Seguro Social 2027', '$192,300'],
    ['Tasa del Seguro Social (empleado)', '6.2%'],
    ['Tasa de Medicare (empleado)', '1.45%'],
    ['Deducción estándar federal (soltero)', '$16,600'],
    ['Límite de aportación al 401(k)', '$25,500'],
  ],
  rateNote:
    'La calculadora aplica las tablas federales de 2027 y FICA. Al no existir impuesto estatal sobre la renta en Florida, no hay retención estatal.',
  withholdingHtml: `
    <p>En Florida solo se usa el <strong>Formulario W-4</strong> federal. Ajusta los pasos 2, 3 y 4 si tienes varios empleos, créditos o deducciones que quieras reflejar en la retención.</p>
    <p>Las aportaciones tradicionales al 401(k) reducen el salario gravable federal pero no FICA; el seguro médico y HSA/FSA por nómina reducen ambos.</p>
  `,
  retirementNote:
    'Florida no tiene impuesto estatal sobre la renta, así que el 401(k) tradicional solo reduce el salario gravable federal y el impuesto federal sobre la renta; no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Florida no tiene impuesto estatal sobre la renta; solo se incluyen impuesto federal y FICA.',
  faqRate: {
    question: '¿Florida tiene impuesto estatal sobre la renta en 2027?',
    answer:
      'No. Florida no tiene impuesto estatal sobre la renta personal. Los cheques de pago en Florida solo tienen retención federal, Seguro Social (6.2% hasta $192,300) y Medicare (1.45%, más 0.9% adicional sobre $200,000).',
  },
  faqLocal: {
    question: '¿Florida cobra impuestos locales sobre salarios?',
    answer:
      'No. Ninguna ciudad ni condado de Florida cobra un impuesto local general sobre salarios. Existen impuestos locales a la propiedad y al consumo, pero no se descuentan de tu cheque.',
  },
  related: ['TX', 'NYC', 'GA'],
  sources: [
    { label: 'Florida Department of Revenue: impuestos administrados', url: 'https://floridarevenue.com/taxes/pages/default.aspx' },
  ],
});

export const nycEs = buildEsStatePage({
  stateKey: 'NYC',
  stateName: 'Nueva York (NYC)',
  title: 'Calculadora de cheque de pago de NYC 2027 – Impuestos de NY y de la ciudad',
  description:
    'Calculadora gratuita de cheque de pago de Nueva York y NYC para 2027. Estima tu sueldo neto después del impuesto estatal, impuesto de la ciudad, licencia familiar pagada, discapacidad, impuesto federal y FICA.',
  heroLead:
    'Nueva York combina varias capas: impuesto estatal progresivo, impuesto de residente de la ciudad de Nueva York, licencia familiar pagada y seguro de discapacidad. Escribe tu sueldo para ver tu pago neto estimado de 2027.',
  heroFact: {
    value: '3.078–3.876%',
    label: 'Impuesto de residente de la ciudad de Nueva York',
    note: 'Se suma al impuesto estatal de Nueva York. Quienes viven fuera de la ciudad no pagan este nivel.',
  },
  quickLead:
    'Nueva York combina impuesto estatal progresivo, impuesto de residente de la ciudad de Nueva York, licencia familiar pagada y seguro de discapacidad.',
  taxSummary:
    'impuesto federal, impuesto estatal de Nueva York, impuesto de la ciudad de Nueva York, licencia familiar pagada, seguro de discapacidad, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto estatal de Nueva York',
  localTaxLabel: 'impuesto de residente de NYC',
  leaveLabel: 'licencia familiar y discapacidad de NY',
  intro:
    'Un cheque de pago de 2027 en la ciudad de Nueva York puede incluir hasta seis retenciones: impuesto federal, impuesto estatal de Nueva York, impuesto de residente de NYC, licencia familiar pagada (PFL), seguro de discapacidad y FICA. Si vives fuera de los cinco condados, no pagas el impuesto de residente de la ciudad.',
  stateCard:
    'Tasas estatales de 3.8% a 10.9% según tu ingreso gravable de Nueva York, con una deducción estándar de $8,000 para solteros y $16,050 para casados en conjunto.',
  localCard:
    'Impuesto de residente de NYC de 3.078% a 3.876% sobre el mismo ingreso gravable estatal. PFL de 0.452% (máximo $451.81) y seguro de discapacidad de hasta $0.60 por semana.',
  localHtml: `
    <p>El <strong>impuesto de residente de la ciudad de Nueva York</strong> aplica a quienes viven en los cinco condados (Manhattan, Brooklyn, Queens, Bronx y Staten Island) y se calcula sobre tu ingreso gravable de Nueva York, además del impuesto estatal. Los viajeros que viven fuera de la ciudad pagan impuesto estatal pero no el de la ciudad. Los residentes de Yonkers pagan un recargo del 16.75% sobre el impuesto estatal.</p>
    <p>La calculadora incluye por defecto la <strong>licencia familiar pagada de NY</strong> (0.452% de los salarios, máximo $451.81 al año) y el <strong>seguro de discapacidad</strong> (0.5% hasta $0.60 por semana). Puedes desactivarlos en “Deducciones y datos del W-4” si tu empleador no los retiene. Selecciona tu lugar de residencia en el campo “¿Dónde vives?”.</p>
  `,
  rateIntro:
    'Nueva York usa tasas progresivas para el impuesto estatal y la ciudad aplica su propia tabla sobre el mismo ingreso gravable. La reforma de 2025 agregó tasas más altas para ingresos muy altos a partir de 2027.',
  rateRows: [
    ['Tasas estatales de Nueva York 2027', '3.8%, 4.3%, 5.05%, 5.3%, 5.8%, 6.85%, 9.65%, 10.3% y 10.9%'],
    ['Tasas del impuesto de residente de NYC', '3.078%, 3.762%, 3.819% y 3.876%'],
    ['Deducción estándar estatal (soltero)', '$8,000'],
    ['Deducción estándar estatal (casado en conjunto)', '$16,050'],
    ['Licencia familiar pagada de NY', '0.452% (máximo $451.81)'],
    ['Seguro de discapacidad de NY', '0.5% (máximo $0.60 por semana)'],
    ['Recargo de residente de Yonkers', '16.75% del impuesto estatal'],
  ],
  rateNote:
    'Las tasas estatales aplican al ingreso gravable de Nueva York después de la deducción estándar estatal. El impuesto de la ciudad usa el mismo ingreso gravable. Los porcentajes de PFL y discapacidad pueden variar cada año; aquí se usan las cifras estatales de 2027.',
  withholdingHtml: `
    <p>Los empleados en Nueva York completan el <strong>Formulario IT-2104</strong> para la retención estatal y el <strong>Formulario W-4</strong> para la federal. El IT-2104 permite indicar exenciones y retención adicional. La calculadora usa la deducción estándar estatal según tu estado civil fiscal y no aplica exenciones personales adicionales.</p>
    <p>Nueva York generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones reducen el salario gravable estatal y federal. La PFL y el seguro de discapacidad se calculan sobre salarios brutos.</p>
  `,
  retirementNote:
    'Nueva York generalmente permite que las aportaciones al 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA reduzcan el salario gravable estatal y federal; el 401(k) no reduce FICA, y la licencia familiar pagada y el seguro de discapacidad se calculan sobre salarios brutos.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye impuesto estatal de Nueva York, impuesto de residente de NYC, licencia familiar pagada (0.452%, máximo $451.81), seguro de discapacidad (máximo $0.60/semana).',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Nueva York para 2027?',
    answer:
      'Nueva York tiene tasas estatales de 3.8% a 10.9% (las tasas más altas aplican a ingresos muy altos desde 2027) y la ciudad de Nueva York agrega 3.078% a 3.876% sobre el mismo ingreso gravable. La deducción estándar estatal es de $8,000 para solteros y $16,050 para casados en conjunto.',
  },
  faqLocal: {
    question: '¿Quién paga el impuesto de residente de la ciudad de Nueva York?',
    answer:
      'Solo quienes viven en los cinco condados de la ciudad de Nueva York. Los viajeros que viven en el resto del estado u otro estado pagan impuesto estatal de Nueva York (si trabajan allí) pero no el impuesto de residente de NYC. Los residentes de Yonkers pagan un recargo del 16.75% sobre el impuesto estatal.',
  },
  related: ['FL', 'NJ', 'CA'],
  sources: [
    { label: 'Nueva York: cambios en tasas de retención (2027)', url: 'https://www.tax.ny.gov/bus/wt/rate.htm' },
    { label: 'Nueva York: tablas de retención estatal NYS-50-T-NYS (2027)', url: 'https://www.tax.ny.gov/forms/publications/2027/wt/nys50-t-nys-127.htm' },
  ],
});

export const illinoisEs = buildEsStatePage({
  stateKey: 'IL',
  stateName: 'Illinois',
  title: 'Calculadora de cheque de pago de Illinois 2027 – Tasa fija del 4.95%',
  description:
    'Calculadora gratuita de cheque de pago de Illinois para 2027. Estima tu sueldo neto después del impuesto estatal del 4.95%, la asignación básica del IL-W-4, impuesto federal y FICA.',
  heroLead:
    'Illinois aplica una tasa fija de 4.95% después de una asignación básica por persona. Escribe tu sueldo para ver el impuesto de Illinois, el impuesto federal y FICA juntos.',
  heroFact: {
    value: '4.95%',
    label: 'Tasa fija del impuesto sobre la renta de Illinois',
    note: 'Después de la asignación básica de $3,025 por persona. Sin impuesto local sobre salarios.',
  },
  quickLead: 'Illinois aplica una tasa fija de 4.95% sobre el salario gravable después de una asignación básica de $3,025 por persona.',
  taxSummary: 'impuesto federal sobre la renta, impuesto de Illinois, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Illinois',
  intro:
    'Un cheque de pago de 2027 en Illinois tiene tres capas de impuesto: federal, estatal de Illinois y FICA. Illinois usa una tasa fija de 4.95% y no cobra impuestos locales sobre salarios, aunque sí existen impuestos a la propiedad y al consumo.',
  stateCard:
    'Tasa fija de 4.95% sobre el salario gravable después de la asignación básica de $3,025 por persona (una para soltero, dos para casado en conjunto en esta calculadora).',
  localCard: 'Sin impuesto municipal o del condado sobre salarios y sin retención estatal por licencias.',
  localHtml: `
    <p>Illinois no tiene impuesto local sobre la renta de salarios. Chicago y otras ciudades cobran impuestos al consumo, a la propiedad y algunos impuestos especiales, pero no una retención general sobre el sueldo. La calculadora no incluye impuestos locales de Illinois.</p>
  `,
  rateIntro:
    'Illinois tiene una tasa fija de 4.95% para personas físicas. La retención estatal usa el Formulario IL-W-4 y permite una asignación básica de $3,025 por persona, más asignaciones adicionales para dependientes o personas de 65 años o más.',
  rateRows: [
    ['Tasa del impuesto sobre la renta', '4.95% fija'],
    ['Asignación básica del IL-W-4', '$3,025 por persona'],
    ['Asignaciones para dependientes', 'No incluidas en esta estimación'],
    ['Impuesto local sobre salarios', 'Ninguno'],
    ['Deducción estándar federal (soltero)', '$16,600'],
  ],
  rateNote:
    'La calculadora usa una asignación básica para soltero, jefe de familia o casado por separado, y dos para casado en conjunto. No modela asignaciones adicionales por dependientes ni créditos estatales.',
  withholdingHtml: `
    <p>Los empleados en Illinois completan el <strong>Formulario IL-W-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> para la federal. El número de asignaciones y cualquier retención adicional en el IL-W-4 cambian el impuesto estatal.</p>
    <p>Illinois parte del salario gravable federal para la retención, así que las aportaciones al 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen también el impuesto de Illinois. Esta calculadora aplica la misma base gravable para ambas jurisdicciones.</p>
  `,
  retirementNote:
    'Illinois generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable de Illinois y el federal (el 401(k) no reduce FICA).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Illinois de 4.95% con una asignación básica de $3,025.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Illinois para 2027?',
    answer:
      'Illinois tiene una tasa fija de 4.95% para personas físicas en 2027. La retención estatal permite una asignación básica de $3,025 por persona; los contribuyentes con dependientes u otras circunstancias pueden reclamar asignaciones adicionales en el Formulario IL-W-4.',
  },
  faqLocal: {
    question: '¿Illinois tiene impuestos locales sobre la renta o retención por licencia?',
    answer:
      'No. Las ciudades y condados de Illinois no cobran un impuesto general sobre salarios y el estado no retiene una contribución de licencia familiar pagada en la nómina de los empleados. Los impuestos locales de Illinois son principalmente al consumo, a la propiedad y especiales.',
  },
  related: ['OH', 'MI', 'CO'],
  sources: [
    { label: 'Illinois Department of Revenue: tablas de retención 2027 (IL-700-T)', url: 'https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html' },
  ],
});

export const ohioEs = buildEsStatePage({
  stateKey: 'OH',
  stateName: 'Ohio',
  title: 'Calculadora de cheque de pago de Ohio 2027 – Impuesto estatal y municipal',
  description:
    'Calculadora gratuita de cheque de pago de Ohio para 2027. Estima tu sueldo neto después del impuesto estatal, impuesto municipal o escolar, impuesto federal y FICA.',
  heroLead:
    'Ohio combina el impuesto estatal con posibles impuestos municipales y de distrito escolar. Escribe tu sueldo y elige tu ciudad para ver un pago neto estimado de 2027.',
  heroFact: {
    value: '1.60%',
    label: 'Tasa estatal más baja de retención en Ohio',
    note: 'Tres tramos estatales, más impuesto municipal y de distrito escolar donde corresponda.',
  },
  quickLead: 'Ohio usa tres tramos estatales (1.6%, 2.99% y 3.4%) y muchas ciudades agregan un impuesto municipal sobre salarios.',
  taxSummary: 'impuesto federal, impuesto estatal de Ohio, posible impuesto municipal o escolar, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto estatal de Ohio',
  localTaxLabel: 'impuesto municipal o escolar',
  intro:
    'Un cheque de pago de 2027 en Ohio incluye impuesto federal, impuesto estatal de Ohio, FICA y, según dónde vivas o trabajes, un impuesto municipal y/o un impuesto de distrito escolar. Los impuestos municipales de Ohio son una de las partes que más sorprende a los trabajadores.',
  stateCard:
    'Tramos de 1.6% (hasta $26,050), 2.99% ($26,050 a $100,000) y 3.4% (más de $100,000), después de una exención de $650 por persona.',
  localCard:
    'Impuesto municipal sobre salarios (por ejemplo Columbus 2.5%, Cincinnati 1.8%) y, en algunos distritos, un impuesto escolar adicional. El campo de ciudad permite elegir una tasa o escribirla.',
  localHtml: `
    <p>Ohio permite que las ciudades cobren un impuesto sobre la renta de las personas físicas. La tasa varía por ciudad: Columbus y Cleveland están en 2.5%, Cincinnati en 1.8%, Toledo, Dayton y Akron en 2.5%, y Youngstown en 2.75%. En la calculadora, elige tu ciudad o selecciona “Otra ciudad” para ingresar la tasa de tu municipio. El impuesto municipal se calcula sobre el salario bruto en esta estimación.</p>
    <p>Si tu distrito escolar tiene un impuesto escolar, ingresa su tasa en el campo correspondiente. Los municipios también pueden cobrar impuestos de servicios locales, que no se modelan aquí.</p>
  `,
  rateIntro:
    'Ohio tiene tres tasas estatales progresivas. La retención estatal usa una tabla anual de retención con una exención de $650 por persona del Formulario IT-4.',
  rateRows: [
    ['Tramo estatal 1', '1.6% hasta $26,050'],
    ['Tramo estatal 2', '2.99% de $26,050 a $100,000'],
    ['Tramo estatal 3', '3.4% sobre $100,000'],
    ['Exención estatal (IT-4)', '$650 por persona'],
    ['Impuesto municipal típico', '1.5% a 2.8% sobre salarios'],
    ['Impuesto escolar', 'Varía por distrito; se ingresa manualmente'],
  ],
  rateNote:
    'La calculadora usa una exención estatal para soltero y dos para casado en conjunto. El impuesto municipal y escolar se estima sobre el salario bruto; verifica tu tasa con tu municipio o distrito escolar.',
  withholdingHtml: `
    <p>Los empleados en Ohio completan el <strong>Formulario IT-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> para la federal. El impuesto municipal se retiene según tu lugar de residencia y de trabajo; es posible que debas presentar un formulario municipal distinto.</p>
    <p>Ohio generalmente permite que las aportaciones al 401(k) tradicional y las deducciones de salud/HSA/FSA por nómina reduzcan el salario gravable estatal, pero el impuesto municipal y escolar se calcula aquí sobre salarios brutos.</p>
  `,
  retirementNote:
    'Ohio generalmente permite que las aportaciones al 401(k) tradicional y las deducciones de salud y HSA/FSA reduzcan el salario gravable estatal, aunque el impuesto municipal y escolar se calcula sobre salarios brutos en esta estimación.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tres tramos estatales de Ohio y una exención de $650. Los ejemplos no incluyen impuesto municipal ni escolar salvo que los ingreses.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de Ohio para 2027?',
    answer:
      'Ohio tiene tres tramos: 1.6% hasta $26,050, 2.99% de $26,050 a $100,000 y 3.4% sobre $100,000 de ingreso gravable estatal. La retención usa una exención de $650 por persona del Formulario IT-4.',
  },
  faqLocal: {
    question: '¿Cómo funcionan los impuestos municipales y escolares de Ohio?',
    answer:
      'Muchas ciudades de Ohio cobran un impuesto municipal sobre salarios, normalmente entre 1.5% y 2.8%; Columbus y Cleveland están en 2.5% y Cincinnati en 1.8%. Algunos distritos escolares también aplican un impuesto escolar. Elige tu ciudad o ingresa la tasa en la calculadora; el impuesto se estima sobre el salario bruto.',
  },
  related: ['MI', 'PA', 'IL'],
  sources: [
    { label: 'Ohio Department of Taxation: retención del empleador', url: 'https://tax.ohio.gov/business/employer-withholding' },
  ],
});

export const michiganEs = buildEsStatePage({
  stateKey: 'MI',
  stateName: 'Míchigan',
  title: 'Calculadora de cheque de pago de Míchigan 2027 – Tasa del 4.25% y impuesto municipal',
  description:
    'Calculadora gratuita de cheque de pago de Míchigan para 2027. Estima tu sueldo neto después del impuesto estatal del 4.25%, la exención personal, impuesto municipal de Detroit o Grand Rapids, impuesto federal y FICA.',
  heroLead:
    'Míchigan aplica una tasa fija de 4.25% después de una exención personal de $6,100. Si vives o trabajas en Detroit o Grand Rapids, también puede aplicarse un impuesto municipal. Escribe tu sueldo para ver tu pago neto de 2027.',
  heroFact: {
    value: '4.25%',
    label: 'Tasa fija del impuesto sobre la renta de Míchigan',
    note: 'Después de una exención personal de $6,100. El impuesto municipal puede sumar más.',
  },
  quickLead: 'Míchigan aplica una tasa fija de 4.25% después de una exención personal de $6,100 por persona.',
  taxSummary: 'impuesto federal, impuesto de Míchigan, posible impuesto municipal, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Míchigan',
  localTaxLabel: 'impuesto municipal',
  intro:
    'Un cheque de pago de 2027 en Míchigan tiene tres capas habituales: impuesto federal, impuesto estatal de Míchigan y FICA. Algunas ciudades, como Detroit y Grand Rapids, agregan un impuesto municipal sobre salarios.',
  stateCard:
    'Tasa fija de 4.25% sobre el salario gravable después de una exención personal de $6,100 por persona (una para soltero, dos para casado en conjunto en esta calculadora).',
  localCard:
    'Detroit cobra 2.4% a residentes y 1.2% a no residentes; Grand Rapids cobra 1.5% a residentes y 0.75% a no residentes. Otras ciudades pueden aplicar tasas distintas.',
  localHtml: `
    <p>Míchigan permite impuestos municipales sobre la renta en algunas ciudades. En la calculadora puedes elegir Detroit (residente o no residente), Grand Rapids (residente o no residente) o “Otra ciudad de Míchigan” para ingresar una tasa. El impuesto municipal se calcula sobre el salario bruto en esta estimación.</p>
  `,
  rateIntro:
    'Míchigan tiene una tasa fija de 4.25% para personas físicas. La retención estatal se calcula con el Formulario MI-W4 y una exención personal de $6,100 por persona.',
  rateRows: [
    ['Tasa del impuesto sobre la renta', '4.25% fija'],
    ['Exención personal', '$6,100 por persona'],
    ['Impuesto municipal de Detroit', '2.4% residentes / 1.2% no residentes'],
    ['Impuesto municipal de Grand Rapids', '1.5% residentes / 0.75% no residentes'],
    ['Impuesto local sobre salarios', 'Solo en ciudades que lo cobran'],
  ],
  rateNote:
    'La calculadora usa una exención personal para soltero y dos para casado en conjunto. El impuesto municipal se estima sobre salarios brutos; verifica si tu ciudad lo cobra.',
  withholdingHtml: `
    <p>Los empleados en Míchigan completan el <strong>Formulario MI-W4</strong> para la retención estatal y el <strong>Formulario W-4</strong> para la federal. Si tu ciudad cobra impuesto municipal, tu empleador también puede retenerlo según tu lugar de residencia y trabajo.</p>
    <p>Míchigan parte del salario gravable federal, así que las aportaciones al 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el impuesto estatal y el federal. El impuesto municipal se calcula sobre salarios brutos en esta estimación.</p>
  `,
  retirementNote:
    'Míchigan generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones reducen el salario gravable estatal y federal (el 401(k) no reduce FICA). El impuesto municipal se estima sobre salarios brutos.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Míchigan de 4.25% con una exención personal de $6,100. Los ejemplos no incluyen impuesto municipal salvo que lo elijas.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Míchigan para 2027?',
    answer:
      'Míchigan tiene una tasa fija de 4.25% para personas físicas en 2027. Se aplica después de una exención personal de $6,100 por persona; una para soltero y dos para casado en conjunto en esta calculadora.',
  },
  faqLocal: {
    question: '¿Qué ciudades de Míchigan cobran impuesto municipal sobre salarios?',
    answer:
      'Detroit cobra 2.4% a residentes y 1.2% a no residentes; Grand Rapids cobra 1.5% a residentes y 0.75% a no residentes. Otras ciudades de Míchigan pueden tener impuestos municipales propios. Elige tu ciudad o ingresa la tasa en la calculadora.',
  },
  related: ['OH', 'IL', 'PA'],
  sources: [
    { label: 'Michigan Department of Treasury: formularios de retención 2027', url: 'https://michigan.gov/taxes/biz-forms/withholding/2027-withholding-tax-forms' },
  ],
});
