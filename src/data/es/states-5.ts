import { buildEsStatePage } from './statePageBuilderEs';

export const indianaEs = buildEsStatePage({
  stateKey: 'IN',
  stateName: 'Indiana',
  title: 'Calculadora de cheque de pago de Indiana 2027 – 2.9% estatal + impuesto del condado',
  description:
    'Calculadora gratuita de cheque de pago de Indiana para 2027. Estima tu sueldo neto después del impuesto estatal del 2.9%, el impuesto de tu condado, impuesto federal y FICA.',
  heroLead:
    'La tasa estatal de Indiana baja a 2.9% en 2027 y la mayoría de los residentes también paga un impuesto de condado de 0.5% a 3% sobre el mismo salario gravable. Escribe tu sueldo y la tasa de tu condado para ver cuánto conservas.',
  heroFact: {
    value: '2.9%',
    label: 'Tasa estatal del impuesto sobre la renta de Indiana para 2027',
    note: 'Baja de 2.95% en 2026. El impuesto del condado agrega 0.5% a 3% según dónde vivas.',
  },
  quickLead:
    'La tasa estatal del impuesto sobre la renta de Indiana baja a 2.9% en 2027, y la mayoría de los residentes también paga un impuesto de condado de 0.5% a 3% sobre el mismo salario gravable.',
  taxSummary:
    'impuesto federal, impuesto estatal de Indiana del 2.9%, impuesto del condado, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Indiana',
  localTaxLabel: 'impuesto del condado de Indiana',
  intro:
    'Un cheque de pago de 2027 en Indiana tiene cuatro capas de retención: impuesto federal, impuesto estatal de Indiana del 2.9%, impuesto del condado de Indiana y FICA. La tasa del condado depende de dónde vivías el 1 de enero y aplica al mismo salario gravable que el impuesto estatal después de las exenciones personales.',
  stateCard:
    'Tasa fija de 2.9% para 2027 después de $1,000 por exención personal (una para soltero, dos para casado en conjunto si se reclama al cónyuge). Indiana no tiene deducción estándar para la retención; las exenciones por dependientes son adicionales.',
  localCard:
    'Impuesto de condado de 0.5% a 3% sobre el mismo salario gravable que el impuesto estatal. Las tasas varían por condado: ingresa la tasa de tu condado de residencia de 2027 en la calculadora.',
  localHtml: `
    <p>Indiana es uno de los pocos estados donde <strong>cada condado</strong> puede cobrar su propio impuesto sobre la renta de salarios. Las tasas van de <strong>0.5% en el condado de Porter a 3.0% en el condado de Randolph</strong> para 2027. Ejemplos: condado de Marion (Indianápolis) 2.02%, condado de Lake 1.5%, condado de Hamilton 1.1%, condado de Allen 1.59% y condado de St. Joseph 1.75%. Cuatro condados cambiaron su tasa para 2027: LaPorte 1.65%, Miami 2.4%, Monroe 2.205% y Tippecanoe 1.38%.</p>
    <p>El impuesto del condado usa la misma base de salario gravable que el impuesto estatal de Indiana — después de las exenciones personales del Formulario WH-4. La tasa que aplica es la del condado donde vivías el 1 de enero (o el condado de empleo principal en Indiana si vivías fuera del estado el 1 de enero). Como la calculadora usa 0% por defecto, ingresa la tasa de tu condado para incluirla.</p>
  `,
  rateIntro:
    'La tasa del impuesto sobre el ingreso bruto ajustado individual de Indiana baja a <strong>2.9% para 2027</strong>, desde 2.95% en 2026. El estado aplica esa tasa después de $1,000 por exención personal, y los condados agregan sus propias tasas de impuesto sobre la renta sobre el mismo salario gravable.',
  rateRows: [
    ['Tasa estatal del impuesto sobre la renta', '2.90% fijo'],
    ['Exención personal (línea 5 del Formulario WH-4)', '$1,000 cada una'],
    ['Exenciones por dependientes (líneas 6 a 8)', '$1,500 a $3,000 cada una (no incluidas)'],
    ['Rango del impuesto del condado', '0.5% – 3.0%'],
    ['Condado de Marion (Indianápolis)', '2.02%'],
    ['Condado de Lake / Hamilton / Allen', '1.5% / 1.1% / 1.59%'],
  ],
  rateNote:
    'El Aviso Departamental n.º 1 (vigente desde el 1 de enero de 2027) fija las tasas de los condados. El impuesto estatal y el del condado aplican a los salarios después de las exenciones del Formulario WH-4. Las tasas de los condados pueden cambiar en enero y octubre; la calculadora limita el campo de tasa del condado a 0%–3%.',
  withholdingHtml: `
    <p>Los empleados en Indiana completan el <strong>Formulario WH-4</strong> para reclamar exenciones personales y por dependientes e identificar su condado de residencia en Indiana. La retención federal sigue el <strong>Formulario W-4</strong>. La calculadora incluye las exenciones personales que normalmente reclamarías (una para soltero, jefe de familia o casado por separado; dos para casado en conjunto) y deja fuera las exenciones por dependientes.</p>
    <p>Indiana parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable estatal y del condado en Indiana además del federal. Esta calculadora aplica la misma base antes de impuestos a la retención federal, estatal y del condado.</p>
  `,
  retirementNote:
    'Indiana generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable estatal y del condado en Indiana además del federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Usa la tasa estatal de Indiana de 2.9%, una exención personal de $1,000 y ningún impuesto de condado por defecto. Agrega la tasa de tu condado (0.5%–3%) en la calculadora para incluir el impuesto del condado.',
  faqRate: {
    question: '¿Cuál es la tasa estatal del impuesto sobre la renta de Indiana para 2027?',
    answer:
      'La tasa estatal del impuesto sobre la renta individual de Indiana es de 2.9% para 2027, por debajo de 2.95% en 2026. La tasa aplica al salario gravable después de $1,000 por exención personal reclamada en el Formulario WH-4. Los condados agregan sus propias tasas de impuesto sobre la renta de 0.5% a 3% sobre el mismo salario gravable.',
  },
  faqLocal: {
    question: '¿Cómo funciona el impuesto del condado de Indiana en 2027?',
    answer:
      'Los 92 condados de Indiana fijan cada uno una tasa local de impuesto sobre la renta, desde 0.5% en el condado de Porter hasta 3.0% en el condado de Randolph para 2027. El condado de Marion (Indianápolis) es 2.02%, Lake 1.5%, Hamilton 1.1% y Allen 1.59%. El impuesto usa el mismo salario gravable que el impuesto estatal después de las exenciones del WH-4 y se basa en tu condado de residencia el 1 de enero (o el condado principal de trabajo en Indiana si vives fuera del estado). Ingresa la tasa de tu condado en la calculadora.',
  },
  related: ['IL', 'KY', 'MI'],
  sources: [
    { label: 'Departamento de Ingresos de Indiana: Aviso Departamental n.º 1 (tasas de condados 2027)', url: 'https://www.in.gov/dor/files/dn01.pdf' },
    { label: 'Departamento de Ingresos de Indiana: tasas, tarifas y penalidades', url: 'https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/' },
    { label: 'Departamento de Ingresos de Indiana: formularios de retención y WH-4', url: 'https://www.in.gov/dor/tax-forms/withholding-tax-forms/' },
  ],
});

export const oklahomaEs = buildEsStatePage({
  stateKey: 'OK',
  stateName: 'Oklahoma',
  title: 'Calculadora de cheque de pago de Oklahoma 2027 – Tramos de 0% a 4.5%',
  description:
    'Calculadora gratuita de cheque de pago de Oklahoma para 2027. Estima tu sueldo neto después de los tramos estatales de 0% a 4.5%, la deducción estándar de $6,350, la exención personal, impuesto federal y FICA.',
  heroLead:
    'Oklahoma grava el ingreso gravable con tasas de 0%, 2.5%, 3.5% y 4.5% en 2027. Escribe tu sueldo para ver el impuesto de Oklahoma después de la deducción estándar y la exención personal, junto con la retención federal y FICA.',
  heroFact: {
    value: '4.5%',
    label: 'Tasa máxima del impuesto sobre la renta de Oklahoma para 2027',
    note: 'Los primeros $3,750 de ingreso gravable no pagan impuesto para soltero; $7,500 para casado en conjunto y jefe de familia.',
  },
  quickLead:
    'Oklahoma grava el ingreso gravable con tasas de 0%, 2.5%, 3.5% y 4.5% en 2027, después de una deducción estándar de $6,350 y una exención personal de $1,000 para soltero.',
  taxSummary: 'impuesto federal, impuesto de Oklahoma, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Oklahoma',
  intro:
    'Un cheque de pago de 2027 en Oklahoma tiene tres capas de retención: impuesto federal, impuesto de Oklahoma y FICA. Oklahoma usa cuatro tramos progresivos con una banda de tasa cero al inicio, más una deducción estándar y una exención personal de $1,000. No hay impuesto local sobre la renta de salarios.',
  stateCard:
    'Cuatro tramos: 0% sobre los primeros $3,750 de ingreso gravable ($7,500 casado en conjunto/jefe de familia), luego 2.5% hasta $4,900 ($9,800), 3.5% hasta $7,200 ($14,400) y 4.5% por encima. La deducción estándar es $6,350 soltero / $9,350 jefe de familia / $12,700 casado en conjunto, más $1,000 por exención personal.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Oklahoma y sin deducción estatal por licencia familiar o discapacidad pagada por el empleado.',
  localHtml: `
    <p>Oklahoma <strong>no tiene impuesto local sobre la renta</strong> de los salarios — las ciudades y condados no retienen un impuesto sobre ingresos, y el estado no cobra a los empleados una contribución por discapacidad o licencia familiar pagada. La retención de Oklahoma se limita al impuesto estatal sobre la renta, junto con el impuesto federal y FICA.</p>
    <p>La declaración de impuestos de Oklahoma también ofrece créditos como el crédito por ingreso del trabajo y el crédito tributario por hijos que no forman parte de la retención de nómina. La calculadora estima la fórmula de retención usando la deducción estándar, las exenciones personales y la tabla de tramos.</p>
  `,
  rateIntro:
    'Oklahoma mantuvo su tabla de tasas de 2026 para 2027: <strong>0%, 2.5%, 3.5% y 4.5%</strong>. La deducción estándar está fijada por ley en $6,350 para soltero o casado por separado y $12,700 para casado en conjunto, con $9,350 para jefe de familia, y cada exención personal vale $1,000.',
  rateRows: [
    ['Primera banda', '0% hasta $3,750 (conjunto/jefe: hasta $7,500)'],
    ['Segunda banda', '2.5% de $3,750 a $4,900 (conjunto/jefe: $7,500 a $9,800)'],
    ['Tercera banda', '3.5% de $4,900 a $7,200 (conjunto/jefe: $9,800 a $14,400)'],
    ['Banda superior', '4.5% sobre $7,200 (conjunto/jefe: sobre $14,400)'],
    ['Deducción estándar', '$6,350 soltero / $9,350 jefe de familia / $12,700 casado en conjunto'],
    ['Exención personal', '$1,000 cada una ($2,000 casado en conjunto)'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La calculadora resta la deducción estándar y $1,000 por exención personal (una para soltero, casado por separado o jefe de familia; dos para casado en conjunto). Las exenciones por dependientes, el crédito tributario por hijos y otros créditos no se modelan. No hay una reducción automática de tasas para 2027; una reducción condicionada a ingresos podría considerarse para 2028 como pronto.',
  withholdingHtml: `
    <p>Los empleados en Oklahoma pueden presentar el <strong>Formulario OK-W-4</strong> para reclamar asignaciones de retención. Cada asignación vale la exención personal de $1,000. La retención federal sigue el <strong>Formulario W-4</strong>. Si no se presenta el formulario de Oklahoma, los empleadores generalmente retienen como soltero sin asignaciones; la calculadora asume que reclamas tu propia exención (una asignación para soltero, casado por separado o jefe de familia; dos para casado en conjunto).</p>
    <p>Oklahoma parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Oklahoma y el federal. Esta calculadora aplica la misma base antes de impuestos a la retención federal y a la de Oklahoma.</p>
  `,
  retirementNote:
    'Oklahoma generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Oklahoma y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Oklahoma de 2027 (0%, 2.5%, 3.5% y 4.5%), la deducción estándar de $6,350 para soltero y una exención personal de $1,000. Sin impuesto local.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Oklahoma para 2027?',
    answer:
      'Las tasas del impuesto sobre la renta individual de Oklahoma son 0%, 2.5%, 3.5% y 4.5% para 2027, iguales que en 2026. Los primeros $3,750 de ingreso gravable no pagan impuesto para soltero ($7,500 para casado en conjunto y jefe de familia), luego 2.5% hasta $4,900, 3.5% hasta $7,200 y 4.5% por encima ($9,800 y $14,400 para conjunto/jefe de familia). La deducción estándar es $6,350 soltero, $9,350 jefe de familia o $12,700 casado en conjunto, más $1,000 por exención personal.',
  },
  faqLocal: {
    question: '¿Oklahoma tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Oklahoma no tiene impuesto municipal ni de condado sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de Oklahoma consiste solo en el impuesto estatal sobre la renta, junto con el impuesto federal y FICA.',
  },
  related: ['KS', 'TN', 'LA'],
  sources: [
    { label: 'Comisión de Impuestos de Oklahoma: tablas de retención 2027 (Paquete OW-2)', url: 'https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/publications/businesses/withholding-tables/WHTables-2027.pdf' },
    { label: 'Comisión de Impuestos de Oklahoma: hoja de impuesto estimado individual 2027', url: 'https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/software-developers/DevOW-8-ES-27.pdf' },
  ],
});

export const southCarolinaEs = buildEsStatePage({
  stateKey: 'SC',
  stateName: 'Carolina del Sur',
  title: 'Calculadora de cheque de pago de Carolina del Sur 2027 – Retención de 1.99% y 5.21%',
  description:
    'Calculadora gratuita de cheque de pago de Carolina del Sur para 2027. Estima tu sueldo neto después de la fórmula de retención de 2027, la deducción SCIAD, impuesto federal y FICA.',
  heroLead:
    'La fórmula de retención de Carolina del Sur para 2027 usa dos tasas — 1.99% sobre los primeros $19,000 de salario gravable y 5.21% por encima — más una deducción SCIAD y una asignación de $2,250. Escribe tu sueldo para ver el impuesto estatal, la retención federal y FICA.',
  heroFact: {
    value: '5.21%',
    label: 'Tasa máxima de retención de Carolina del Sur para 2027',
    note: 'Los primeros $19,000 de salario gravable pagan 1.99%. El SCIAD es 10% del salario hasta $3,750.',
  },
  quickLead:
    'La fórmula de retención de Carolina del Sur para 2027 grava los primeros $19,000 de salario gravable al 1.99% y el resto al 5.21%, después de una asignación de $2,250 y una deducción SCIAD del 10% del salario hasta $3,750.',
  taxSummary: 'impuesto federal, impuesto de Carolina del Sur, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Carolina del Sur',
  intro:
    'Un cheque de pago de 2027 en Carolina del Sur tiene tres capas de retención: impuesto federal, impuesto de Carolina del Sur y FICA. Carolina del Sur reemplazó sus antiguos tramos y deducción estándar por una nueva fórmula de retención de dos tasas bajo la Ley 110 de 2026. No hay impuesto local sobre la renta de salarios.',
  stateCard:
    'La retención de 2027 usa dos tasas: 1.99% por debajo de $19,000 de salario gravable y 5.21% menos $611.80 por encima. Los empleados que reclaman una o más asignaciones reciben una deducción SCIAD del 10% del salario hasta $3,750 y $2,250 por asignación.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Carolina del Sur y sin deducción estatal por licencia familiar o discapacidad pagada por el empleado.',
  localHtml: `
    <p>Carolina del Sur <strong>no tiene impuesto local sobre la renta</strong> de los salarios y no retiene una contribución estatal por discapacidad o licencia familiar pagada a los empleados. La retención de Carolina del Sur es solo el impuesto estatal sobre la renta, junto con el impuesto federal y FICA.</p>
    <p>La fórmula de <strong>retención</strong> de 2027 de Carolina del Sur no es idéntica a la declaración anual. Para la nómina, la Deducción Ajustada de Ingresos de Carolina del Sur (SCIAD) se limita al 10% del salario hasta $3,750 y aplica solo si el empleado reclama al menos una asignación. En la declaración anual, el SCIAD puede llegar a $15,000 para soltero ($22,500 jefe de familia, $30,000 casado en conjunto), pero se elimina gradualmente con ingreso bruto ajustado federal más alto. Tu reembolso o saldo a pagar reconcilia ambas cifras.</p>
  `,
  rateIntro:
    'Carolina del Sur promulgó una nueva estructura del impuesto sobre la renta individual en 2026. Para la <strong>retención</strong> de 2027, la fórmula del Departamento de Ingresos (WH-1603F) usa dos tasas de 1.99% y 5.21%, un monto de asignación y la deducción SCIAD. La tasa máxima puede bajar en años posteriores si el crecimiento de ingresos activa la prueba de reducción de la Ley 110; según la fórmula publicada para 2027, no hay reducción para 2027.',
  rateRows: [
    ['Tasa sobre los primeros $19,000 de salario de retención', '1.99%'],
    ['Tasa sobre $19,000', '5.21% menos $611.80'],
    ['SCIAD (con 1 o más asignaciones)', '10% del salario, máximo $3,750'],
    ['Valor por asignación del W-4 de Carolina del Sur', '$2,250'],
    ['Asignaciones que asume la calculadora', '1 (2 si es casado en conjunto)'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'Si un empleado no reclama asignaciones, la fórmula de retención de 2027 no otorga SCIAD ni deducción por asignación. La calculadora asume una asignación para soltero, casado por separado o jefe de familia, y dos para casado en conjunto. Asignaciones adicionales en el W-4 de Carolina del Sur reducen más la retención; se puede solicitar retención adicional en el formulario.',
  withholdingHtml: `
    <p>Los empleados en Carolina del Sur completan el <strong>Formulario SC W-4 de 2027</strong>. La hoja de asignaciones personales del formulario determina el número de asignaciones (cada una vale $2,250 para 2027), y reclamar al menos una asignación habilita la deducción SCIAD del 10% del salario hasta $3,750. La retención federal sigue el <strong>Formulario W-4</strong>.</p>
    <p>Carolina del Sur parte del ingreso bruto ajustado federal en la declaración y sus tablas de retención parten del salario gravable federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario de Carolina del Sur además del federal. Esta calculadora aplica la misma base antes de impuestos a la retención federal y a la de Carolina del Sur.</p>
  `,
  retirementNote:
    'Carolina del Sur parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Carolina del Sur además del federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Usa la fórmula de retención de Carolina del Sur para 2027: 1 asignación ($2,250), SCIAD del 10% con tope de $3,750, 1.99% hasta $19,000 y 5.21% menos $611.80 por encima. Sin impuesto local.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Carolina del Sur para 2027?',
    answer:
      'La fórmula de retención de Carolina del Sur para 2027 usa dos tasas: 1.99% sobre los primeros $19,000 de salario de retención y 5.21% por encima, con una resta de $611.80. La retención también resta $2,250 por asignación reclamada en el SC W-4 y, si se reclama al menos una asignación, un SCIAD del 10% del salario con tope de $3,750. La declaración anual usa las mismas tasas de 1.99% y 5.21% pero un SCIAD distinto que puede llegar a $15,000 para soltero antes de eliminarse gradualmente.',
  },
  faqLocal: {
    question: '¿Carolina del Sur tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Carolina del Sur no tiene impuesto municipal ni de condado sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de Carolina del Sur es solo el impuesto estatal sobre la renta, junto con el impuesto federal y FICA.',
  },
  related: ['NC', 'GA', 'VA'],
  sources: [
    { label: 'Departamento de Ingresos de Carolina del Sur: fórmula de retención 2027 (WH-1603F)', url: 'https://dor.sc.gov/sites/dor/files/forms/WH1603F_2027.pdf' },
    { label: 'Departamento de Ingresos de Carolina del Sur: información y tablas de retención 2027', url: 'https://www.dor.sc.gov/withholding' },
    { label: 'Departamento de Ingresos de Carolina del Sur: Carta Informativa n.º 26-20, reforma del impuesto sobre la renta', url: 'https://dor.sc.gov/income-tax-individual-income-tax-reform' },
  ],
});

export const alabamaEs = buildEsStatePage({
  stateKey: 'AL',
  stateName: 'Alabama',
  title: 'Calculadora de cheque de pago de Alabama 2027 – Impuesto de 2% a 5% y deducción federal',
  description:
    'Calculadora gratuita de cheque de pago de Alabama para 2027. Estima tu sueldo neto después del impuesto estatal de 2% a 5%, la deducción del impuesto federal, la deducción estándar decreciente, impuesto federal y FICA.',
  heroLead:
    'Alabama aplica tramos de 2%, 4% y 5% después de restar el impuesto federal sobre la renta que pagas, una deducción estándar decreciente y una exención personal. Escribe tu sueldo para ver el impuesto de Alabama, la retención federal y FICA juntos.',
  heroFact: {
    value: '5%',
    label: 'Tasa máxima del impuesto sobre la renta de Alabama para 2027',
    note: 'Alabama resta el impuesto federal retenido antes de aplicar sus tramos de 2%, 4% y 5%.',
  },
  quickLead:
    'Alabama grava los salarios con tramos de 2%, 4% y 5% después de una deducción estándar decreciente, una exención personal de $1,500 para soltero y una deducción por el impuesto federal retenido.',
  taxSummary:
    'impuesto federal, impuesto de Alabama, impuesto ocupacional local si aplica, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Alabama',
  localTaxLabel: 'impuesto ocupacional local de Alabama',
  intro:
    'Un cheque de pago de 2027 en Alabama tiene impuesto federal, impuesto de Alabama, FICA y, en algunas ciudades, un impuesto ocupacional local. Alabama es inusual porque su fórmula de retención resta el impuesto federal retenido de tu pago antes de aplicar el impuesto estatal — así que los cálculos federal y estatal están vinculados.',
  stateCard:
    'Tres tramos — 2% sobre los primeros $500, 4% sobre los siguientes $2,500 y 5% por encima de $3,000 (el doble para casado en conjunto) — aplicados después de una deducción estándar decreciente, una exención personal de $1,500 para soltero o $3,000 para casado/jefe de familia, y el impuesto federal retenido.',
  localCard:
    'Sin impuesto local estatal sobre la renta. Algunas ciudades cobran un impuesto ocupacional local sobre los salarios; ingresa la tasa de tu ciudad si aplica; de lo contrario, déjala en 0.',
  localHtml: `
    <p>Alabama <strong>no tiene un impuesto local estatal sobre la renta</strong>. Algunas ciudades — Birmingham es el ejemplo más conocido — cobran un <strong>impuesto ocupacional local</strong> sobre los salarios ganados en la ciudad. Las tasas, exenciones y reglas de presentación varían por ciudad, y el impuesto es separado del impuesto sobre la renta de Alabama. Ingresa la tasa de tu ciudad en la calculadora si tu lugar de trabajo retiene uno; de lo contrario, déjala en 0.</p>
    <p>Alabama tampoco tiene una deducción estatal por licencia familiar o discapacidad pagada por el empleado. Tus únicas retenciones estatales son el impuesto sobre la renta de Alabama y cualquier impuesto ocupacional local, además del impuesto federal y FICA.</p>
  `,
  rateIntro:
    'Las tasas del impuesto sobre la renta individual de Alabama y su estructura de retención no cambian para 2027: <strong>2%, 4% y 5%</strong>. La fórmula de retención resta el impuesto federal retenido, una deducción estándar decreciente que se reduce al subir el ingreso bruto anual y una exención personal antes de aplicar los tramos. Ninguna ley de Alabama cambió estos montos para 2027; el folleto de retención de enero de 2026 sigue siendo la guía vigente.',
  rateRows: [
    ['Primer tramo (soltero / casado por separado / jefe de familia)', '2% sobre los primeros $500'],
    ['Segundo tramo', '4% sobre los siguientes $2,500'],
    ['Tramo superior', '5% sobre $3,000'],
    ['Primer tramo (casado en conjunto)', '2% sobre los primeros $1,000'],
    ['Segundo tramo (casado en conjunto)', '4% sobre los siguientes $5,000'],
    ['Tramo superior (casado en conjunto)', '5% sobre $6,000'],
    ['Deducción estándar máxima', '$3,000 soltero · $4,250 MFS · $5,200 HOH · $8,500 conjunto'],
    ['Deducción estándar mínima', '$2,500 (soltero/MFS/HOH) · $5,000 conjunto'],
    ['Exención personal', '$1,500 soltero/MFS · $3,000 HOH · $3,000 conjunto'],
    ['Deducción del impuesto federal', 'Se resta el impuesto federal retenido'],
  ],
  rateNote:
    'La deducción estándar decreciente baja a medida que el ingreso bruto anual crece de aproximadamente $26,000 a $35,500 para soltero, jefe de familia y casado en conjunto (y de $13,000 a $17,750 para casado por separado). Las exenciones por dependientes y los impuestos ocupacionales locales de las ciudades no se incluyen salvo que ingreses una tasa local.',
  withholdingHtml: `
    <p>Los empleados en Alabama completan el <strong>Formulario A-4</strong> para elegir su reclamo de retención: 0, soltero (S), casado por separado (MS), casado en conjunto (M) o jefe de familia (H). La retención federal sigue el <strong>Formulario W-4</strong>. La calculadora aplica el reclamo estándar del A-4 para tu estado civil con la exención personal completa y sin exenciones por dependientes.</p>
    <p>La fórmula de retención de Alabama parte de los salarios después de deducciones antes de impuestos que reducen el salario gravable federal, y luego resta el impuesto federal anualizado retenido. El 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA reducen el salario gravable de Alabama y el federal, y también cambian la deducción del impuesto federal.</p>
  `,
  retirementNote:
    'Alabama generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Alabama y el federal. Alabama también resta el impuesto federal retenido en su fórmula de retención, así que tus elecciones en el W-4 federal pueden afectar el resultado estatal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos ni impuesto ocupacional local. Incluye los tramos de Alabama de 2% a 5%, la deducción estándar decreciente ($2,500 en este nivel de ingreso), la exención personal de $1,500 para soltero y la deducción por el impuesto federal retenido.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Alabama para 2027?',
    answer:
      'Las tasas del impuesto sobre la renta individual de Alabama son 2% sobre los primeros $500 de ingreso gravable, 4% sobre los siguientes $2,500 y 5% sobre $3,000 para soltero, jefe de familia y casado por separado. Para casado en conjunto los tramos son 2% sobre los primeros $1,000, 4% sobre los siguientes $5,000 y 5% sobre $6,000. La fórmula de retención resta el impuesto federal retenido, una deducción estándar decreciente y una exención personal ($1,500 soltero, $3,000 casado o jefe de familia) antes de aplicar las tasas. Las tasas y deducciones no cambian para 2027.',
  },
  faqLocal: {
    question: '¿Alabama tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'Alabama no tiene un impuesto local estatal sobre la renta ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. Algunas ciudades cobran un impuesto ocupacional local sobre los salarios ganados en la ciudad y las tasas varían. Ingresa la tasa de tu ciudad en la calculadora si aplica; de lo contrario, el campo local queda en 0.',
  },
  related: ['GA', 'TN', 'FL'],
  sources: [
    { label: 'Departamento de Ingresos de Alabama: folleto de tablas de retención (edición enero 2026, vigente para 2027)', url: 'https://www.revenue.alabama.gov/wp-content/uploads/2026/01/whbooklet_0126.pdf' },
    { label: 'Departamento de Ingresos de Alabama: retención del impuesto sobre la renta', url: 'https://www.revenue.alabama.gov/tax-types/income-tax-withholding' },
    { label: 'Departamento de Ingresos de Alabama: ¿cuánto es la deducción estándar de Alabama?', url: 'https://www.revenue.alabama.gov/faqs/how-much-is-the-alabama-standard-deduction/' },
  ],
});

export const kansasEs = buildEsStatePage({
  stateKey: 'KS',
  stateName: 'Kansas',
  title: 'Calculadora de cheque de pago de Kansas 2027 – Impuesto de 5.2% y 5.58%',
  description:
    'Calculadora gratuita de cheque de pago de Kansas para 2027. Estima tu sueldo neto después de los tramos de 5.2% y 5.58%, la deducción estándar de $3,605, la exención personal, impuesto federal y FICA.',
  heroLead:
    'Kansas grava los primeros $23,000 de ingreso gravable al 5.2% y el resto al 5.58% para soltero en 2027, sin reducción de tasas programada para el año. Escribe tu sueldo para ver el impuesto de Kansas, la retención federal y FICA.',
  heroFact: {
    value: '5.58%',
    label: 'Tasa máxima del impuesto sobre la renta de Kansas para 2027',
    note: 'Aplica sobre $23,000 de ingreso gravable de Kansas ($46,000 en conjunto). Sin reducción de tasas para 2027.',
  },
  quickLead:
    'Kansas grava los primeros $23,000 de ingreso gravable al 5.2% y el resto al 5.58% para soltero en 2027, después de una deducción estándar de $3,605 y una exención personal de $9,160.',
  taxSummary: 'impuesto federal, impuesto de Kansas, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Kansas',
  intro:
    'Un cheque de pago de 2027 en Kansas tiene tres capas de retención: impuesto federal, impuesto de Kansas y FICA. Kansas usa dos tasas de impuesto sobre la renta, una deducción estándar y una exención personal mucho mayor que la de la mayoría de los estados. No hay impuesto local sobre la renta de salarios.',
  stateCard:
    'Dos tasas para 2027: 5.2% hasta $23,000 de ingreso gravable ($46,000 en conjunto) y 5.58% por encima. La deducción estándar es $3,605 soltero, $4,120 casado por separado, $6,180 jefe de familia u $8,240 en conjunto; la exención personal es $9,160 soltero/MFS/HOH más $2,320 adicionales para jefe de familia, o $18,320 en conjunto.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Kansas y sin deducción estatal por licencia familiar o discapacidad pagada por el empleado.',
  localHtml: `
    <p>Kansas <strong>no tiene impuesto local sobre la renta</strong> de los salarios ni una deducción estatal por discapacidad o licencia familiar pagada por el empleado. La retención de Kansas es solo el impuesto estatal sobre la renta, junto con el impuesto federal y FICA. Las ciudades y condados recaudan ingresos con impuestos a la propiedad y a las ventas, no con retenciones de nómina.</p>
    <p>El Departamento de Ingresos de Kansas certificó en el Aviso 26-11 que no aplica una reducción automática de tasas para el año fiscal 2027. Las tasas de 5.2% y 5.58%, los umbrales de los tramos, la deducción estándar y la exención personal se mantienen iguales que en 2026.</p>
  `,
  rateIntro:
    'Kansas tiene un impuesto sobre la renta individual de dos tasas desde 2024: <strong>5.2% y 5.58%</strong>. Las tasas y los montos fijos en dólares pasan a 2027 sin ajuste por inflación y sin reducción de tasas certificada. Kansas también permite una exención personal grande y una exención adicional para jefes de familia.',
  rateRows: [
    ['Tasa inferior (soltero / MFS / jefe de familia)', '5.2% hasta $23,000'],
    ['Tasa superior (soltero / MFS / jefe de familia)', '5.58% sobre $23,000'],
    ['Tasa inferior (casado en conjunto)', '5.2% hasta $46,000'],
    ['Tasa superior (casado en conjunto)', '5.58% sobre $46,000'],
    ['Deducción estándar', '$3,605 soltero · $4,120 MFS · $6,180 HOH · $8,240 conjunto'],
    ['Exención personal', '$9,160 (+ $2,320 extra para HOH) · $18,320 conjunto'],
    ['Exención por dependiente', '$2,320 cada uno (no incluida)'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La calculadora resta la deducción estándar y la exención personal (incluidos los $2,320 adicionales para jefe de familia) antes de aplicar las dos tasas. Las exenciones por dependientes, los adicionales por edad de 65 años o ceguera y otros créditos no se modelan. Kansas no ha publicado tablas de retención separadas para 2027 porque las tasas y deducciones no cambiaron desde la ley de 2024.',
  withholdingHtml: `
    <p>Los empleados en Kansas completan el <strong>Formulario K-4</strong> para reclamar asignaciones de retención; la retención federal sigue el <strong>Formulario W-4</strong>. En las tablas de retención de Kansas, la exención personal está incorporada en la asignación estándar ($9,160 para soltero, jefe de familia o casado por separado; $18,320 para casado en conjunto), y los jefes de familia pueden reclamar una asignación adicional de $2,320. La calculadora asume la exención personal estándar más el extra de jefe de familia, sin dependientes.</p>
    <p>Kansas parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Kansas y el federal. Esta calculadora aplica la misma base antes de impuestos a la retención federal y a la de Kansas.</p>
  `,
  retirementNote:
    'Kansas generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Kansas y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye las tasas de Kansas de 2027 (5.2% y 5.58%), la deducción estándar de $3,605 y la exención personal de $9,160. Jefe de familia agrega una exención de $2,320. Sin impuesto local.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Kansas para 2027?',
    answer:
      'Kansas tiene dos tasas del impuesto sobre la renta individual para 2027: 5.2% sobre ingreso gravable hasta $23,000 para soltero, jefe de familia y casado por separado, y 5.58% por encima. Para casado en conjunto el tramo de 5.2% llega a $46,000 y 5.58% aplica por encima. La deducción estándar es $3,605 soltero, $4,120 casado por separado, $6,180 jefe de familia u $8,240 en conjunto, y la exención personal es $9,160 ($18,320 en conjunto) más $2,320 adicionales para jefe de familia. El Departamento de Ingresos certificó que no hay reducción de tasas para el año fiscal 2027.',
  },
  faqLocal: {
    question: '¿Kansas tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Kansas no tiene impuesto municipal ni de condado sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de Kansas es solo el impuesto estatal sobre la renta, junto con el impuesto federal y FICA.',
  },
  related: ['CO', 'OK', 'IA'],
  sources: [
    { label: 'Departamento de Ingresos de Kansas: formulario K-40ES de impuesto estimado individual 2027', url: 'https://www.ksrevenue.gov/pdf/k-40es27.pdf' },
    { label: 'Departamento de Ingresos de Kansas: guía de retención KW-100', url: 'https://www.ksrevenue.gov/kw100.html' },
    { label: 'Departamento de Ingresos de Kansas: actualización legislativa 2026 (tasas y deducciones 2027)', url: 'https://www.ksrevenue.gov/pdf/2026LegChangesPresentation.pdf' },
  ],
});
