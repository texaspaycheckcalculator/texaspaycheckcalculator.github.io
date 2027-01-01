import { buildEsStatePage } from './statePageBuilderEs';

export const connecticutEs = buildEsStatePage({
  stateKey: 'CT',
  stateName: 'Connecticut',
  title: 'Calculadora de cheque de pago de Connecticut 2027 – Tramos y licencia pagada',
  description:
    'Calculadora gratuita de cheque de pago de Connecticut para 2027. Estima tu sueldo neto después del impuesto estatal de 2% a 6.99%, la contribución de licencia pagada del 0.5%, impuesto federal y FICA.',
  heroLead:
    'Connecticut combina un impuesto sobre la renta de 2% a 6.99% con una contribución de Licencia Pagada del 0.5% en 2027. Escribe tu sueldo para ver la retención estatal, la deducción por licencia y los impuestos federales juntos.',
  heroFact: {
    value: '0.5%',
    label: 'Tasa de licencia pagada de Connecticut para el empleado en 2027',
    note: 'Se retiene sobre salarios hasta $192,300. El impuesto sobre la renta va de 2% a 6.99%.',
  },
  quickLead:
    'Connecticut grava los salarios de 2% a 6.99% después de una exención personal que se elimina gradualmente, y los empleados pagan una contribución de Licencia Pagada del 0.5% sobre salarios hasta $192,300 en 2027.',
  taxSummary:
    'impuesto federal, impuesto de Connecticut, contribución de Licencia Pagada de Connecticut del 0.5%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Connecticut',
  leaveLabel: 'Licencia Pagada de Connecticut',
  intro:
    'Un cheque de pago de 2027 en Connecticut tiene cuatro capas principales: impuesto federal sobre la renta, impuesto estatal de Connecticut, la contribución del empleado a la Licencia Pagada de Connecticut del 0.5% y FICA. Connecticut no tiene impuesto municipal ni de condado sobre la renta, pero su impuesto estatal usa códigos de retención del Formulario CT-W4 y una exención personal que se elimina gradualmente en lugar de una deducción estándar fija.',
  stateCard:
    'Siete tramos de 2% a 6.99% sobre el salario gravable de Connecticut. La exención personal es de hasta $15,000 para soltero, $19,000 jefe de familia, $24,000 casado en conjunto (un ingreso) o $12,000 casado por separado, y se reduce a medida que sube el salario.',
  localCard:
    'Sin impuesto municipal ni de condado en Connecticut. Los empleados pagan 0.5% de Licencia Pagada sobre salarios hasta $192,300 — máximo $961.50 al año.',
  localHtml: `
    <p>Connecticut <strong>no tiene impuesto local sobre la renta</strong> de los salarios. Las ciudades y pueblos recaudan principalmente impuestos a la propiedad, no retenciones de nómina. La única deducción estatal de nómina además del impuesto sobre la renta es la contribución del empleado a la <strong>Licencia Pagada de Connecticut</strong> del <strong>0.5%</strong> sobre salarios hasta la base del Seguro Social ($192,300 en 2027), un máximo de $961.50 por empleado.</p>
    <p>La calculadora aplica códigos de retención de Connecticut según el estado civil fiscal: código F para soltero, código C para casado en conjunto con un solo ingreso, código B para jefe de familia y código A para casado por separado. Si estás casado y ambos cónyuges trabajan, normalmente corresponde el código A; el CT-W4 pregunta por los ingresos del cónyuge, así que revisa tu formulario.</p>
  `,
  rateIntro:
    'Las reglas y tablas de retención de Connecticut para 2027 (TPG-211) no cambiaron respecto a 2026. El impuesto sobre la renta tiene siete tasas de 2% a 6.99%, con tramos más amplios para jefe de familia y casado en conjunto. Una exención personal se elimina gradualmente al subir el salario y los trabajadores de ingresos bajos y medios reciben un crédito tributario personal decreciente.',
  rateRows: [
    ['Tramo 1 (soltero / casado por separado)', '2% hasta $10,000'],
    ['Tramo 2', '4.5% de $10,000 a $50,000'],
    ['Tramo 3', '5.5% de $50,000 a $100,000'],
    ['Tramo 4', '6% de $100,000 a $200,000'],
    ['Tramo 5', '6.5% de $200,000 a $250,000'],
    ['Tramo 6', '6.9% de $250,000 a $500,000'],
    ['Tramo 7', '6.99% sobre $500,000'],
    ['Exención personal (soltero; se elimina entre $30,000 y $44,000)', '$15,000'],
    ['Exención personal (casado en conjunto, un ingreso)', '$24,000'],
    ['Exención personal (jefe de familia)', '$19,000'],
    ['Licencia Pagada de Connecticut (empleado)', '0.5% hasta $192,300'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'Los tramos de jefe de familia y casado en conjunto son más amplios (2% hasta $16,000 y $20,000, respectivamente). La retención de 2027 también aplica una nivelación del tramo del 2%, una recuperación para ingresos altos y un crédito tributario personal; la calculadora modela los tres con las tablas TPG-211. La exención de casado por separado es de $12,000 y se elimina entre $24,000 y $35,000.',
  withholdingHtml: `
    <p>Los empleados en Connecticut completan el <strong>Formulario CT-W4</strong> para elegir un código de retención, no un número de asignaciones. Los códigos A, B, C y F corresponden al estado civil y a los ingresos del cónyuge; el código D aplica a parejas con ingresos altos o ingresos adicionales; el código E exime a quienes no esperan deber impuesto estatal. La retención federal sigue el <strong>Formulario W-4</strong>.</p>
    <p>La retención estatal de Connecticut parte de los salarios después de deducciones antes de impuestos que reducen el salario gravable federal, como el 401(k) tradicional y el seguro médico de la Sección 125. La contribución de Licencia Pagada del 0.5% es distinta: aplica sobre salarios brutos hasta $192,300 y no se reduce por el 401(k) ni por deducciones de la Sección 125.</p>
  `,
  retirementNote:
    'Connecticut generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA para la retención estatal, así que estas deducciones reducen el salario gravable de Connecticut y el federal. La contribución de Licencia Pagada del 0.5% se calcula sobre salarios brutos y no se reduce por el 401(k).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Connecticut de 2027, la eliminación gradual de la exención, nivelación del 2%, recuperación, crédito tributario personal (código F) y Licencia Pagada del 0.5% hasta $192,300. Sin impuesto local.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de Connecticut para 2027?',
    answer:
      'Connecticut tiene siete tasas: 2%, 4.5%, 5.5%, 6%, 6.5%, 6.9% y 6.99%. Para soltero, los tramos son hasta $10,000 al 2%, de $10,000 a $50,000 al 4.5%, de $50,000 a $100,000 al 5.5%, de $100,000 a $200,000 al 6%, de $200,000 a $250,000 al 6.5%, de $250,000 a $500,000 al 6.9% y más de $500,000 al 6.99%. Jefe de familia y casado en conjunto tienen tramos más amplios. La exención personal es de hasta $15,000 para soltero (o $24,000 para casado en conjunto con un ingreso) y se elimina gradualmente al subir el salario. Las reglas de retención de 2027 son iguales a las de 2026.',
  },
  faqLocal: {
    question: '¿Connecticut tiene impuestos locales sobre la renta o retención por licencia pagada?',
    answer:
      'Connecticut no tiene impuesto municipal ni de condado sobre la renta de los salarios. Los empleados pagan una contribución de Licencia Pagada de Connecticut del 0.5% sobre salarios hasta $192,300 en 2027, con un máximo de $961.50 al año. La contribución no se reduce por aportaciones al 401(k) ni por deducciones de la Sección 125.',
  },
  related: ['MA', 'NJ', 'NYC'],
  sources: [
    { label: 'Connecticut DRS: reglas de cálculo de retención TPG-211 para 2027', url: 'https://portal.ct.gov/-/media/drs/forms/2026/wth/tpg-211_1226.pdf?rev=28ebdb064a7f45cbaa497a29be68d4ae' },
    { label: 'Connecticut DRS: formularios y tablas de retención 2026–2027', url: 'https://portal.ct.gov/drs/drs-forms/current-year-forms/withholding-forms' },
    { label: 'Connecticut Paid Leave: tasa de contribución del empleado y base salarial', url: 'https://ctpaidleave.org/how-ct-paid-leave-works/contributions' },
  ],
});

export const utahEs = buildEsStatePage({
  stateKey: 'UT',
  stateName: 'Utah',
  title: 'Calculadora de cheque de pago de Utah 2027 – 4.45% de tasa fija',
  description:
    'Calculadora gratuita de cheque de pago de Utah para 2027. Estima tu sueldo neto después del impuesto estatal fijo del 4.45%, la asignación decreciente de retención, impuesto federal y FICA.',
  heroLead:
    'Utah mantiene una tasa fija de impuesto sobre la renta de 4.45% en 2027. Escribe tu sueldo para aplicar la asignación decreciente de retención de Utah junto con la retención federal y FICA.',
  heroFact: {
    value: '4.45%',
    label: 'Tasa fija del impuesto sobre la renta de Utah para 2027',
    note: 'La retención resta una asignación de hasta $485 para soltero o $970 para casado, que se elimina al subir el salario.',
  },
  quickLead:
    'Utah grava los salarios con una tasa fija de 4.45% en 2027, menos una asignación de retención decreciente de hasta $485 para soltero o $970 para casado.',
  taxSummary: 'impuesto federal, impuesto de Utah del 4.45%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Utah',
  intro:
    'Un cheque de pago de 2027 en Utah tiene tres capas de retención: impuesto federal, impuesto estatal fijo de Utah del 4.45% y FICA. Utah no tiene impuesto local sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado, así que la retención estatal es una tasa fija con una asignación que se elimina gradualmente.',
  stateCard:
    'Tasa fija de 4.45% para 2027 sobre el salario gravable de Utah. La retención resta una asignación anual de $485 para soltero (o $970 para casado), reducida en 1.3% del salario que exceda $9,348 para soltero o $18,696 para casado.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Utah y sin contribución estatal por licencia pagada. Solo se retienen impuesto federal, impuesto de Utah y FICA.',
  localHtml: `
    <p>Utah <strong>no tiene impuesto local sobre la renta</strong> de los salarios y los empleadores no retienen una contribución estatal por discapacidad o licencia familiar pagada. La declaración estatal de Utah usa un crédito tributario del contribuyente basado en la deducción estándar federal y las exenciones personales; la retención usa la asignación más simple que se muestra aquí, así que puede haber un reembolso o un pequeño saldo al declarar.</p>
    <p>Si declaras casado en conjunto, la retención de Utah usa la asignación de casado ($970, eliminada sobre $18,696). Jefe de familia y casado por separado usan la asignación de soltero ($485, eliminada sobre $9,348).</p>
  `,
  rateIntro:
    'Utah usa una tasa fija de impuesto individual desde 2021. La tasa es de <strong>4.45% para 2027</strong>, igual que en 2026. En lugar de una deducción estándar en las tablas de retención, Utah resta una asignación decreciente del salario anual gravable antes de aplicar el 4.45%.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '4.45%'],
    ['Asignación anual de retención — soltero, casado por separado o jefe de familia', '$485'],
    ['Asignación anual de retención — casado en conjunto', '$970'],
    ['La asignación empieza a reducirse sobre salarios de', '$9,348 (soltero) / $18,696 (casado)'],
    ['Tasa de reducción de la asignación', '1.3% del exceso'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La asignación es de $485 (o $970) menos 1.3% del salario sobre $9,348 (o $18,696), sin bajar de cero. La declaración de Utah para 2027 usa un crédito tributario del 6% de la deducción estándar federal y las exenciones personales, que también se elimina gradualmente; las tablas de retención usan la asignación indicada aquí. La asignación se elimina por completo sobre aproximadamente $46,656 para soltero y $93,312 para casado.',
  withholdingHtml: `
    <p>Utah no exige un certificado estatal de retención separado. Los empleadores usan el estado civil fiscal de tu <strong>Formulario W-4</strong> federal: soltero, casado por separado y jefe de familia usan la tabla de soltero de Utah; casado en conjunto usa la tabla de casado. La retención federal sigue tu W-4.</p>
    <p>Utah calcula la retención sobre salarios sujetos a retención federal, así que las aportaciones al 401(k) tradicional y las primas médicas de la Sección 125 que reducen el salario gravable federal generalmente también reducen el salario gravable de Utah. Esta calculadora aplica la misma base antes de impuestos al impuesto federal y al de Utah.</p>
  `,
  retirementNote:
    'La retención de Utah parte de salarios sujetos a retención federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Utah y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Utah de 4.45% y la asignación decreciente de 2027 ($485 para soltero, reducida en 1.3% del salario sobre $9,348). Sin impuesto local.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Utah para 2027?',
    answer:
      'La tasa del impuesto sobre la renta individual de Utah es fija de 4.45% para 2027, igual que en 2026. Para la retención, Utah resta una asignación anual de $485 para soltero, jefe de familia y casado por separado, o $970 para casado en conjunto, reducida en 1.3% del salario que exceda $9,348 o $18,696. En la declaración anual, Utah permite en cambio un crédito tributario del contribuyente basado en la deducción estándar federal y las exenciones personales.',
  },
  faqLocal: {
    question: '¿Utah tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Utah no tiene impuesto municipal ni de condado sobre la renta de los salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de Utah consiste solo en el impuesto estatal fijo del 4.45%, junto con el impuesto federal sobre la renta y FICA.',
  },
  related: ['CO', 'AZ', 'CA'],
  sources: [
    { label: 'Utah State Tax Commission: Publicación 14, guía de retención', url: 'https://tax.utah.gov/forms-pubs/pub-14/' },
    { label: 'Utah State Tax Commission: formularios e instrucciones de impuesto sobre la renta', url: 'https://tax.utah.gov/forms-pubs/' },
  ],
});

export const iowaEs = buildEsStatePage({
  stateKey: 'IA',
  stateName: 'Iowa',
  title: 'Calculadora de cheque de pago de Iowa 2027 – Tasa fija del 3.8%',
  description:
    'Calculadora gratuita de cheque de pago de Iowa para 2027. Estima tu sueldo neto después de la tasa fija estatal del 3.8%, la deducción de retención de 2027, impuesto federal y FICA.',
  heroLead:
    'Iowa grava los salarios con una tasa fija de 3.8% en 2027 después de una deducción de retención ajustada por inflación. Escribe tu sueldo para ver el impuesto de Iowa, la retención federal y FICA juntos.',
  heroFact: {
    value: '3.8%',
    label: 'Tasa fija del impuesto sobre la renta de Iowa para 2027',
    note: 'La retención deduce $13,400 para soltero, $20,125 para jefe de familia o $26,800 para casado en conjunto con un ingreso antes del 3.8%.',
  },
  quickLead:
    'Iowa grava los salarios con una tasa fija de 3.8% en 2027 después de una deducción anual de retención de $13,400 para soltero, $20,125 para jefe de familia o $26,800 para casado en conjunto con un solo ingreso.',
  taxSummary: 'impuesto federal, impuesto de Iowa del 3.8%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Iowa',
  intro:
    'Un cheque de pago de 2027 en Iowa tiene tres capas: impuesto federal, impuesto estatal fijo de Iowa del 3.8% y FICA. Iowa no tiene impuesto local sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado, así que la retención estatal es una tasa fija después de la deducción del W-4 de Iowa.',
  stateCard:
    'Tasa fija de 3.8% para 2027 después de una deducción de retención de $13,400 para soltero o casado por separado, $20,125 para jefe de familia, o $26,800 para casado en conjunto con un cónyuge sin ingresos del trabajo.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Iowa y sin deducción estatal por licencia pagada. La retención de Iowa se limita al impuesto estatal del 3.8%.',
  localHtml: `
    <p>Iowa <strong>no tiene impuesto local sobre la renta</strong> de salarios — las ciudades y condados no retienen un impuesto sobre ingresos del cheque de pago. Iowa tampoco retiene una contribución estatal por discapacidad o licencia familiar pagada a los empleados. La retención de tu cheque es impuesto federal, impuesto de Iowa y FICA.</p>
    <p>La calculadora sigue la fórmula de retención de 2027 del Departamento de Ingresos de Iowa. Los montos de deducción son distintos de la deducción estándar federal y se ajustan por inflación cada año; los empleados con asignaciones o créditos adicionales en el Formulario IA W-4 pueden ver una retención diferente.</p>
  `,
  rateIntro:
    'Iowa adoptó una tasa fija de impuesto sobre la renta individual. La fórmula de retención de 2027 mantiene una tasa de <strong>3.8%</strong> y ajusta por inflación los montos de deducción anuales. Las nuevas deducciones aplican a salarios pagados a partir del 1 de enero de 2027.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '3.80%'],
    ['Deducción — soltero, casado por separado u otro', '$13,400'],
    ['Deducción — jefe de familia', '$20,125'],
    ['Deducción — casado en conjunto, cónyuge sin ingresos del trabajo', '$26,800'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La deducción se resta del salario gravable bruto del período de pago y el saldo se multiplica por 3.8%. La calculadora usa la deducción estándar de tu estado civil y no incluye asignaciones adicionales del W-4 de Iowa. Para casado en conjunto donde ambos cónyuges trabajan, Iowa usa la columna de $13,400 salvo que elijas otra cosa.',
  withholdingHtml: `
    <p>Los empleados en Iowa completan el <strong>Formulario IA W-4</strong> (versión de 2024 o posterior) para informar su estado civil, si el cónyuge tiene ingresos del trabajo y cualquier asignación o retención adicional. La retención federal sigue el <strong>Formulario W-4</strong>. Si no hay un IA W-4 vigente, los empleadores usan la deducción predeterminada de soltero/otro.</p>
    <p>La retención de Iowa parte del salario gravable bruto después de deducciones antes de impuestos como el 401(k) tradicional y las primas médicas de la Sección 125. Esta calculadora aplica la misma base antes de impuestos al impuesto federal y al de Iowa; las asignaciones adicionales del IA W-4 de $40 anuales cada una no se modelan.</p>
  `,
  retirementNote:
    'Iowa generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Iowa y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Iowa del 3.8% y la deducción anual de retención de $13,400 para 2027, sin asignaciones adicionales del W-4 de Iowa y sin impuesto local.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Iowa para 2027?',
    answer:
      'Iowa grava los salarios individuales con una tasa fija de 3.8% en 2027. La retención resta una deducción anual de $13,400 para soltero, casado por separado u otro; $20,125 para jefe de familia; o $26,800 para casado en conjunto con un cónyuge sin ingresos del trabajo. Los montos de deducción de 2027 se ajustaron por inflación y aplican a salarios pagados desde el 1 de enero de 2027.',
  },
  faqLocal: {
    question: '¿Iowa tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Iowa no tiene impuesto municipal ni de condado sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de Iowa es el impuesto estatal del 3.8%; las otras retenciones del cheque son impuesto federal y FICA.',
  },
  related: ['IL', 'KS', 'CO'],
  sources: [
    { label: 'Departamento de Ingresos de Iowa: instrucciones de la fórmula de retención 2027', url: 'https://revenue.iowa.gov/media/61/download?inline=' },
    { label: 'Departamento de Ingresos de Iowa: información sobre retención', url: 'https://revenue.iowa.gov/taxes/tax-guidance/withholding-tax/iowa-withholding-tax-information' },
    { label: 'Departamento de Ingresos de Iowa: fórmulas y tablas de retención 2027', url: 'https://revenue.iowa.gov/press-release/2026-11-17/idr-releases-2027-individual-income-tax-withholding-formulas-tables' },
  ],
});

export const kentuckyEs = buildEsStatePage({
  stateKey: 'KY',
  stateName: 'Kentucky',
  title: 'Calculadora de cheque de pago de Kentucky 2027 – 3.5% fijo y deducción de $3,470',
  description:
    'Calculadora gratuita de cheque de pago de Kentucky para 2027. Estima tu sueldo neto después de la tasa fija estatal de 3.5%, la deducción estándar de $3,470, impuesto ocupacional local opcional, impuesto federal y FICA.',
  heroLead:
    'Kentucky grava los salarios con una tasa fija de 3.5% en 2027 después de una deducción estándar de $3,470. Escribe tu sueldo — y la tasa de impuesto ocupacional local si aplica — para ver cuánto te llega.',
  heroFact: {
    value: '3.5%',
    label: 'Tasa fija del impuesto sobre la renta de Kentucky para 2027',
    note: 'Se aplica después de la deducción estándar de $3,470. Louisville y Lexington agregan impuestos ocupacionales locales.',
  },
  quickLead:
    'Kentucky grava los salarios con una tasa fija de 3.5% en 2027 después de una deducción estándar de $3,470, y algunas ciudades agregan un impuesto ocupacional local.',
  taxSummary:
    'impuesto federal, impuesto de Kentucky del 3.5%, impuesto ocupacional local si aplica, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Kentucky',
  localTaxLabel: 'impuesto ocupacional local de Kentucky',
  intro:
    'Un cheque de pago de 2027 en Kentucky tiene impuesto federal, un impuesto estatal fijo de Kentucky del 3.5% después de la deducción estándar de $3,470, FICA y, en algunas ciudades o condados, un impuesto ocupacional local. La retención estatal de Kentucky es simple: una tasa, una deducción y sin exenciones personales ni asignaciones.',
  stateCard:
    'Tasa fija de 3.5% para 2027 después de la deducción estándar de $3,470. La misma fórmula aplica a todos los estados civiles; no hay exenciones personales ni asignaciones para la retención estatal.',
  localCard:
    'Sin impuesto local estatal, pero algunas ciudades y condados cobran impuestos ocupacionales — Louisville Metro (2.2% residentes, 1.45% no residentes) y Lexington-Fayette (2.25%). Ingresa tu tasa local si aplica.',
  localHtml: `
    <p>El impuesto sobre la renta de Kentucky es uniforme en todo el estado, pero los <strong>impuestos ocupacionales locales</strong> no. Louisville Metro (condado de Jefferson) generalmente retiene <strong>2.2%</strong> a los residentes que trabajan en el condado y <strong>1.45%</strong> a los trabajadores no residentes. Lexington-Fayette cobra una tarifa ocupacional de <strong>2.25%</strong> sobre la compensación, y los residentes del condado de Fayette pueden ver además un impuesto escolar distinto. Otras ciudades, condados y distritos escolares fijan sus propias tasas — algunos no tienen ninguna.</p>
    <p>Estos impuestos locales son separados del impuesto sobre la renta de Kentucky y suelen calcularse sobre salarios brutos. Ingresa tu tasa local en la calculadora para incluirla; déjala en 0 si no trabajas en una jurisdicción que cobre. Las reglas de residencia, lugar de trabajo y créditos pueden ser complejas; confirma tu tasa con tu empleador o gobierno local.</p>
  `,
  rateIntro:
    'Kentucky usa una tasa fija de impuesto sobre la renta individual. La tasa es de <strong>3.5% para 2027</strong> (igual que en 2026), aplicada después de una deducción estándar ajustada por inflación de <strong>$3,470</strong> para 2027. Kentucky no tiene exenciones personales ni tramos por estado civil para la retención de salarios.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '3.50%'],
    ['Deducción estándar', '$3,470'],
    ['Exenciones personales', 'Ninguna'],
    ['Tramos por estado civil', 'Ninguno — misma tasa y deducción'],
    ['Impuesto ocupacional local (opcional)', 'Ingresa la tasa de tu ciudad o condado'],
  ],
  rateNote:
    'La fórmula de retención de 2027 del Departamento de Ingresos de Kentucky multiplica los salarios anuales menos $3,470 por 3.5% y divide entre el número de períodos de pago. Los impuestos ocupacionales locales, donde aplican, los fijan por separado la ciudad, el condado o el distrito escolar.',
  withholdingHtml: `
    <p>Kentucky no usa asignaciones para la retención. Los empleados solo necesitan el <strong>Formulario K-4</strong> si reclaman una exención o quieren retención adicional. Los empleadores aplican la tasa fija de 3.5% a los salarios anualizados después de la deducción estándar de $3,470; la retención federal sigue el <strong>Formulario W-4</strong>. Los impuestos ocupacionales locales usan formularios y reglas separados de la ciudad o el condado.</p>
    <p>El impuesto sobre la renta de Kentucky parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA que reducen el salario federal generalmente también reducen el salario de Kentucky. Los impuestos ocupacionales locales suelen basarse en salarios brutos y pueden no seguir las mismas deducciones.</p>
  `,
  retirementNote:
    'Kentucky generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Kentucky y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare. Los impuestos ocupacionales locales pueden basarse en salarios brutos.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos ni impuesto ocupacional local. Incluye la tasa fija de Kentucky del 3.5% y la deducción estándar de $3,470 para 2027. Agrega tu tasa ocupacional local si aplica.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Kentucky para 2027?',
    answer:
      'La tasa del impuesto sobre la renta individual de Kentucky es fija de 3.5% para 2027, igual que en 2026. La deducción estándar de 2027 usada en la fórmula de retención es de $3,470. No hay exenciones personales ni tramos por estado civil, así que los salarios anuales menos $3,470 se gravan al 3.5% para todos los estados civiles.',
  },
  faqLocal: {
    question: '¿Kentucky tiene impuestos locales sobre la renta?',
    answer:
      'Kentucky no tiene un impuesto local estatal sobre la renta, pero algunas ciudades y condados cobran impuestos ocupacionales sobre los salarios. Louisville Metro generalmente cobra 2.2% a residentes y 1.45% a no residentes, y Lexington-Fayette cobra 2.25%. Otros lugares fijan sus propias tasas o no tienen ninguno. Estos impuestos locales son separados del impuesto estatal del 3.5% y pueden ingresarse en el campo de tasa local de la calculadora.',
  },
  related: ['TN', 'IN', 'OH'],
  sources: [
    { label: 'Departamento de Ingresos de Kentucky: fórmula de retención 2027', url: 'https://revenue.ky.gov/Forms/2027%20Withholding%20Comp%20Formula%2042A003%20TCF.pdf' },
    { label: 'Departamento de Ingresos de Kentucky: anuncio de la deducción estándar 2027', url: 'https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2027-Standard-Deduction.aspx' },
    { label: 'Departamento de Ingresos de Kentucky: retención de nómina del empleador', url: 'https://revenue.ky.gov/Business/Pages/Employer-Payroll-Withholding.aspx' },
  ],
});

export const louisianaEs = buildEsStatePage({
  stateKey: 'LA',
  stateName: 'Luisiana',
  title: 'Calculadora de cheque de pago de Luisiana 2027 – 3% fijo y retención de 3.09%',
  description:
    'Calculadora gratuita de cheque de pago de Luisiana para 2027. Estima tu sueldo neto después de la retención estatal de 3.09%, la deducción estándar de 2027, impuesto federal y FICA.',
  heroLead:
    'El impuesto sobre la renta de Luisiana es fijo de 3%, y la retención de nómina de 2027 usa 3.09% después de una deducción estándar reclamada en el Formulario L-4. Escribe tu sueldo para ver el impuesto de Luisiana, la retención federal y FICA.',
  heroFact: {
    value: '3.09%',
    label: 'Tasa de la fórmula de retención de Luisiana para 2027',
    note: 'El impuesto sobre la renta es de 3%. La nómina retiene un poco más para reducir saldos a pagar al declarar.',
  },
  quickLead:
    'Luisiana tiene un impuesto sobre la renta fijo de 3%, y la retención de nómina de 2027 usa 3.09% después de una deducción estándar de $13,313 para soltero o $26,626 para casado en conjunto, jefe de familia o cónyuge sobreviviente.',
  taxSummary: 'impuesto federal, retención del impuesto sobre la renta de Luisiana, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Luisiana',
  intro:
    'Un cheque de pago de 2027 en Luisiana tiene tres capas principales de retención: impuesto federal, impuesto sobre la renta de Luisiana y FICA. Luisiana usa un impuesto fijo y una tasa de retención de 3.09% después de la deducción estándar reclamada en el Formulario L-4. No hay impuesto local sobre la renta de salarios.',
  stateCard:
    'Impuesto fijo de 3% para 2027; los empleadores retienen al 3.09% después de la deducción estándar del Formulario L-4: $13,313 para soltero o casado por separado, o $26,626 para casado en conjunto, jefe de familia o cónyuge sobreviviente.',
  localCard:
    'Sin impuesto municipal ni de parroquia sobre la renta de salarios en Luisiana y sin deducción estatal por licencia pagada. Solo aplica la retención del impuesto estatal.',
  localHtml: `
    <p>Luisiana <strong>no tiene impuesto local sobre la renta</strong> de los salarios — las parroquias y ciudades no retienen un impuesto local sobre ingresos, y el estado no deduce de los cheques una contribución por licencia familiar o discapacidad pagada. La retención del impuesto estatal, el impuesto federal y FICA son las únicas retenciones de nómina.</p>
    <p>La tasa del impuesto sobre la renta de Luisiana es de <strong>3%</strong>, pero la fórmula de retención de 2027 usa <strong>3.09%</strong> para que los empleados tengan menos probabilidad de deber un saldo al declarar. Si la retención mayor supera tu impuesto real del 3%, la diferencia se reembolsa al presentar tu declaración de Luisiana.</p>
  `,
  rateIntro:
    'Luisiana reemplazó su impuesto progresivo sobre la renta por una tasa fija. Para 2027 la tasa del impuesto individual es de <strong>3%</strong>, mientras que la retención de nómina usa la fórmula de <strong>3.09%</strong> publicada por el Departamento de Ingresos de Luisiana para 2027. La deducción estándar de retención sube a $13,313 para soltero o $26,626 para casado en conjunto, jefe de familia y cónyuge sobreviviente.',
  rateRows: [
    ['Tasa del impuesto sobre la renta individual', '3.00% fijo'],
    ['Tasa de retención de nómina', '3.09%'],
    ['Deducción estándar — código 1 del L-4 (soltero / casado por separado)', '$13,313'],
    ['Deducción estándar — código 2 del L-4 (casado en conjunto, jefe de familia, cónyuge sobreviviente)', '$26,626'],
    ['Deducción estándar — código 0 o sin formulario', '$0'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'Las tablas de retención de 2027 provienen de una regla de emergencia vigente desde el 1 de enero de 2027 y mantienen la tasa de 3.09% usada en 2026. La calculadora asume el código 1 del L-4 para soltero y casado por separado, y el código 2 para casado en conjunto y jefe de familia. Si presentaste código 0 o ningún L-4, tu empleador retiene sin deducción estándar; la declaración de impuestos puede usar montos ajustados por inflación ligeramente distintos.',
  withholdingHtml: `
    <p>Los empleados en Luisiana completan el <strong>Formulario L-4</strong> para elegir un código de deducción estándar (0, 1 o 2) y solicitar retención adicional o reducida. La retención federal sigue el <strong>Formulario W-4</strong>. La calculadora asume el código 1 para soltero y casado por separado, y el código 2 para casado en conjunto, jefe de familia o cónyuge sobreviviente. Si tienes cónyuge que trabaja o un segundo empleo, el código 0 o 1 puede evitar retención insuficiente.</p>
    <p>El impuesto sobre la renta de Luisiana parte del ingreso bruto ajustado federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Luisiana y el federal. Esta calculadora aplica la misma base antes de impuestos a la retención federal y a la de Luisiana.</p>
  `,
  retirementNote:
    'Luisiana generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Luisiana y el federal. El 401(k) tradicional no reduce el Seguro Social ni Medicare.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Usa la fórmula de retención de Luisiana de 2027 al 3.09% con una deducción estándar de $13,313 (código 1 del L-4). La tasa del impuesto es 3%; el exceso de retención se reembolsa al declarar. Sin impuesto local.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Luisiana para 2027?',
    answer:
      'El impuesto sobre la renta individual de Luisiana es fijo de 3% para 2027. La retención de nómina usa una fórmula de 3.09% después de la deducción estándar reclamada en el Formulario L-4: $13,313 para soltero o casado por separado, o $26,626 para casado en conjunto, jefe de familia o cónyuge sobreviviente. La tasa de 3.09% es ligeramente superior al impuesto de 3% para que los empleados tengan menos probabilidad de deber al declarar.',
  },
  faqLocal: {
    question: '¿Luisiana tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Luisiana no tiene impuesto municipal ni de parroquia sobre la renta de salarios ni una deducción estatal por licencia familiar o discapacidad pagada por el empleado. La retención de tu cheque es impuesto federal, retención del impuesto sobre la renta de Luisiana (3.09% después de la deducción estándar del L-4) y FICA.',
  },
  related: ['TX', 'TN', 'AL'],
  sources: [
    { label: 'Departamento de Ingresos de Luisiana: tablas de retención 2027 (regla de emergencia)', url: 'https://dam.ldr.la.gov/lawspolicies/2027%20Withholding%20Tables.pdf' },
    { label: 'Departamento de Ingresos de Luisiana: R-1306 tablas y fórmulas de retención', url: 'https://dam.ldr.la.gov/taxforms/1306-1-26.pdf' },
    { label: 'Departamento de Ingresos de Luisiana: por qué las tablas de retención usan 3.09%', url: 'https://revenue.louisiana.gov/tax-education-and-faqs/faqs/income-tax-reform/why-do-the-withholding-tables-use-3-09/' },
  ],
});

export const nevadaEs = buildEsStatePage({
  stateKey: 'NV',
  stateName: 'Nevada',
  title: 'Calculadora de cheque de pago de Nevada 2027 – Sin impuesto estatal sobre la renta',
  description:
    'Calculadora gratuita de cheque de pago de Nevada para 2027. Nevada no tiene impuesto estatal sobre la renta de salarios: estima tu sueldo neto después del impuesto federal, Seguro Social y Medicare.',
  heroLead:
    'Nevada no grava los salarios. Escribe tu sueldo para ver tu pago neto de 2027 después del impuesto federal sobre la renta, Seguro Social y Medicare, sin impuesto estatal ni local.',
  heroFact: {
    value: '0%',
    label: 'Impuesto estatal de Nevada sobre la renta de salarios',
    note: 'Sin impuesto estatal ni local sobre salarios. Solo impuesto federal y FICA.',
  },
  quickLead:
    'Nevada no tiene impuesto estatal sobre la renta de salarios, así que un cheque de pago de Nevada solo retiene impuesto federal, Seguro Social y Medicare.',
  taxSummary: 'impuesto federal, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Nevada',
  intro:
    'Un cheque de pago de 2027 en Nevada es simple: impuesto federal sobre la renta, Seguro Social y Medicare. Nevada no impone impuesto estatal sobre la renta de salarios, no hay impuesto local sobre salarios y no hay contribución estatal por licencia pagada a cargo del empleado.',
  stateCard:
    'Sin impuesto estatal de Nevada sobre la renta de salarios. Los empleadores no retienen impuesto estatal sobre la renta en los cheques de Nevada.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Nevada y sin deducción estatal por licencia familiar o discapacidad pagada por el empleado.',
  localHtml: `
    <p>Nevada <strong>no tiene impuesto local sobre la renta</strong> de los salarios. Las ciudades y condados no retienen un impuesto local sobre ingresos, y Nevada no cobra a los empleados una contribución estatal por discapacidad o licencia familiar pagada. El seguro de desempleo estatal lo pagan los empleadores, no se deduce del salario del empleado.</p>
    <p>Como no hay una declaración de impuesto estatal sobre la renta de salarios en Nevada, la única retención es federal: impuesto sobre la renta según el <strong>Formulario W-4</strong>, Seguro Social y Medicare. Eso hace de Nevada uno de los estados con mayor pago neto para cualquier salario.</p>
  `,
  rateIntro:
    'La Constitución de Nevada prohíbe un impuesto estatal sobre la renta de las personas, así que la tasa estatal sobre salarios es de <strong>0%</strong> para 2027. No hay impuesto local sobre la renta ni deducción estatal por licencia pagada; el impuesto federal y FICA siguen aplicando.',
  rateRows: [
    ['Impuesto estatal sobre salarios', '0%'],
    ['Impuesto local sobre salarios', 'Ninguno'],
    ['Contribución estatal por licencia / discapacidad del empleado', 'Ninguna'],
    ['Impuesto federal sobre la renta', 'Tablas federales del Formulario W-4 de 2027'],
    ['Seguro Social (6.2%) y Medicare (1.45%)', 'Base del Seguro Social de $192,300'],
  ],
  rateNote:
    'Los empleadores de Nevada pagan el seguro de desempleo estatal, pero no se deduce del salario del empleado. La calculadora sigue aplicando las tablas federales de retención por método porcentual de 2027 y FICA.',
  withholdingHtml: `
    <p>Los empleadores de Nevada no retienen impuesto estatal sobre la renta y no existe un certificado estatal de retención. Tu único formulario de retención es el <strong>Formulario W-4</strong> federal, que fija la retención del impuesto federal. El Seguro Social y Medicare se retienen a las tasas estándar de FICA de 2027 hasta la base del Seguro Social de $192,300.</p>
    <p>Los beneficios antes de impuestos siguen importando para el impuesto federal: el 401(k) tradicional reduce el impuesto federal sobre la renta pero no FICA; el seguro médico de la Sección 125 y HSA/FSA reducen ambos. No hay efecto en el impuesto estatal porque Nevada no grava los salarios.</p>
  `,
  retirementNote:
    'Nevada no grava los salarios ni las aportaciones a planes de retiro, así que un 401(k) tradicional aquí solo afecta los impuestos federales: reduce el impuesto federal sobre la renta pero no el Seguro Social ni Medicare. El seguro médico de la Sección 125 y HSA/FSA reducen tanto el impuesto federal como FICA.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Nevada no tiene impuesto estatal sobre la renta, impuesto local sobre salarios ni deducción estatal por licencia pagada, así que solo se restan impuesto federal y FICA.',
  faqRate: {
    question: '¿Nevada tiene impuesto estatal sobre la renta?',
    answer:
      'No. Nevada no impone un impuesto estatal sobre la renta de salarios ni de otras rentas individuales. Los empleadores no retienen impuesto estatal sobre la renta en los cheques de pago y no hay una declaración estatal de impuesto sobre la renta para salarios. Solo se retienen impuesto federal sobre la renta y FICA.',
  },
  faqLocal: {
    question: '¿Nevada tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Las ciudades y condados de Nevada no cobran impuesto local sobre la renta de salarios, y los empleados no pagan una deducción estatal de Nevada por licencia familiar o discapacidad. Los empleadores de Nevada pagan el seguro de desempleo, pero no se deduce del salario del empleado.',
  },
  related: ['TX', 'TN', 'WA'],
  sources: [
    { label: 'Departamento de Impuestos de Nevada', url: 'https://tax.nv.gov/' },
    { label: 'Departamento de Impuestos de Nevada: tipos de impuestos', url: 'https://tax.nv.gov/TaxTypes/' },
  ],
});

export const tennesseeEs = buildEsStatePage({
  stateKey: 'TN',
  stateName: 'Tennessee',
  title: 'Calculadora de cheque de pago de Tennessee 2027 – Sin impuesto estatal sobre salarios',
  description:
    'Calculadora gratuita de cheque de pago de Tennessee para 2027. Tennessee no grava los salarios: estima tu sueldo neto después del impuesto federal, Seguro Social y Medicare.',
  heroLead:
    'Tennessee no grava los salarios. Escribe tu sueldo para ver tu pago neto de 2027 después del impuesto federal sobre la renta, Seguro Social y Medicare, sin impuesto estatal ni deducción estatal por licencia.',
  heroFact: {
    value: '0%',
    label: 'Impuesto estatal de Tennessee sobre la renta de salarios',
    note: 'Sin impuesto estatal sobre salarios ni impuesto local. Solo impuesto federal y FICA.',
  },
  quickLead:
    'Tennessee no grava los salarios, así que un cheque de pago de Tennessee solo retiene impuesto federal, Seguro Social y Medicare.',
  taxSummary: 'impuesto federal, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Tennessee',
  intro:
    'Un cheque de pago de 2027 en Tennessee es sencillo: impuesto federal sobre la renta, Seguro Social y Medicare. Tennessee no grava los salarios, no hay impuesto local sobre la renta de salarios y no hay contribución estatal por licencia pagada a cargo del empleado.',
  stateCard:
    'Sin impuesto estatal de Tennessee sobre la renta de salarios. Los empleadores no retienen impuesto estatal sobre la renta en los cheques de Tennessee.',
  localCard:
    'Sin impuesto municipal ni de condado sobre la renta de salarios en Tennessee y sin deducción estatal por licencia familiar o discapacidad pagada por el empleado.',
  localHtml: `
    <p>Tennessee <strong>no tiene impuesto local sobre la renta de salarios</strong>. Las ciudades pueden cobrar impuestos comerciales a las empresas, pero esos no se retienen del salario de los empleados, y no existe un impuesto municipal o de condado sobre los ingresos del cheque. Tennessee tampoco cobra una contribución estatal por discapacidad o licencia familiar pagada a los empleados.</p>
    <p>Tennessee alguna vez gravó intereses y dividendos con el impuesto Hall, pero ese impuesto fue derogado por completo y nunca aplicó a los salarios. Para los empleados, las únicas retenciones del cheque son impuesto federal, Seguro Social y Medicare.</p>
  `,
  rateIntro:
    'Tennessee no impone un impuesto estatal sobre la renta de salarios, así que la tasa estatal sobre salarios es de <strong>0%</strong> para 2027. No hay impuesto local sobre la renta ni deducción estatal por licencia pagada; el impuesto federal y FICA siguen aplicando.',
  rateRows: [
    ['Impuesto estatal sobre salarios', '0%'],
    ['Impuesto local sobre salarios', 'Ninguno'],
    ['Contribución estatal por licencia / discapacidad del empleado', 'Ninguna'],
    ['Impuesto federal sobre la renta', 'Tablas federales del Formulario W-4 de 2027'],
    ['Seguro Social (6.2%) y Medicare (1.45%)', 'Base del Seguro Social de $192,300'],
  ],
  rateNote:
    'Tennessee no tiene una declaración individual de impuesto sobre la renta para salarios. La calculadora aplica las tablas federales de retención por método porcentual de 2027 y FICA.',
  withholdingHtml: `
    <p>Los empleadores de Tennessee no retienen impuesto estatal sobre la renta y no existe un certificado estatal de retención. Tu único formulario de retención es el <strong>Formulario W-4</strong> federal, que fija la retención del impuesto federal. El Seguro Social y Medicare siguen las tasas de FICA de 2027 y la base del Seguro Social de $192,300.</p>
    <p>Los beneficios antes de impuestos siguen afectando la retención federal: el 401(k) tradicional reduce el impuesto federal sobre la renta pero no FICA; el seguro médico de la Sección 125 y HSA/FSA reducen ambos. No hay efecto en el impuesto estatal porque Tennessee no grava los salarios.</p>
  `,
  retirementNote:
    'Tennessee no grava los salarios ni las aportaciones a planes de retiro, así que un 401(k) tradicional aquí solo afecta los impuestos federales: reduce el impuesto federal sobre la renta pero no el Seguro Social ni Medicare. El seguro médico de la Sección 125 y HSA/FSA reducen tanto el impuesto federal como FICA.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Tennessee no tiene impuesto estatal sobre la renta de salarios, impuesto local sobre salarios ni deducción estatal por licencia pagada, así que solo se restan impuesto federal y FICA.',
  faqRate: {
    question: '¿Tennessee tiene impuesto estatal sobre la renta?',
    answer:
      'No. Tennessee no grava los salarios. El antiguo impuesto Hall sobre intereses y dividendos fue derogado por completo y nunca aplicó a los salarios, así que un cheque de pago en Tennessee no tiene retención de impuesto estatal sobre la renta. Solo se retienen impuesto federal, Seguro Social y Medicare.',
  },
  faqLocal: {
    question: '¿Tennessee tiene impuestos locales sobre la renta o deducciones por licencia pagada?',
    answer:
      'No. Las ciudades y condados de Tennessee no cobran impuesto sobre la renta de salarios. Algunas ciudades cobran impuestos comerciales a los empleadores, pero no se retienen del salario, y Tennessee no cobra a los empleados una deducción estatal por licencia familiar o discapacidad.',
  },
  related: ['FL', 'NV', 'KY'],
  sources: [
    { label: 'Departamento de Ingresos de Tennessee', url: 'https://www.tn.gov/revenue.html' },
    { label: 'Departamento de Ingresos de Tennessee: impuestos', url: 'https://www.tn.gov/revenue/taxes.html' },
  ],
});
