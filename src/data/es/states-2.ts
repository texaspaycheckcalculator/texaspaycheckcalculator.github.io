import { buildEsStatePage } from './statePageBuilderEs';

export const coloradoEs = buildEsStatePage({
  stateKey: 'CO',
  stateName: 'Colorado',
  title: 'Calculadora de cheque de pago de Colorado 2027 – Tramos y FAMLI',
  description:
    'Calculadora gratuita de cheque de pago de Colorado para 2027. Estima tu sueldo neto después del impuesto federal, los tramos estatales de 3.7% a 8.4%, FAMLI y FICA.',
  heroLead:
    'Colorado cambió su impuesto sobre la renta para 2027: ahora usa seis tramos progresivos y una prima FAMLI del 0.43% a cargo del empleado. Escribe tu sueldo para ver tu pago neto estimado.',
  heroFact: {
    value: '3.70%',
    label: 'Tramo más bajo de Colorado en 2027',
    note: 'Nueva tabla de seis tramos hasta 8.4%, más la prima FAMLI del empleado de 0.43%.',
  },
  quickLead: 'Colorado usa seis tramos progresivos de 3.7% a 8.4% en 2027 y una prima FAMLI del 0.43% a cargo del empleado.',
  taxSummary: 'impuesto federal, impuesto de Colorado, prima FAMLI, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Colorado',
  leaveLabel: 'FAMLI de Colorado',
  intro:
    'Un cheque de pago de 2027 en Colorado puede tener cuatro retenciones: impuesto federal, impuesto estatal de Colorado, prima FAMLI del empleado y FICA. Colorado no tiene impuestos generales de ciudades o condados sobre salarios, aunque algunas ciudades cobran pequeños impuestos de privilegio ocupacional.',
  stateCard:
    'Seis tramos progresivos de 3.7% a 8.4% sobre el salario gravable de Colorado, después de una asignación de $5,500 para soltero, $8,500 para jefe de familia y $11,000 para casado en conjunto.',
  localCard:
    'Prima FAMLI del 0.43% a cargo del empleado sobre salarios hasta $192,300 (prima total 0.86%, compartida con el empleador). Sin impuesto local general sobre la renta.',
  localHtml: `
    <p>Colorado no tiene un impuesto general de ciudades o condados sobre la renta de salarios. Algunas ciudades, como Denver, cobran un impuesto fijo de privilegio ocupacional (OPT) a empleadores y empleados; esos montos son pequeños y no se incluyen en esta calculadora.</p>
    <p><strong>FAMLI</strong> (Seguro de Licencia Familiar y Médica) tiene una prima total de 0.86% para 2027. La mitad (0.43%) la paga el empleado y se aplica a salarios hasta la base del Seguro Social de $192,300. Es una deducción después de impuestos: no reduce el salario gravable federal ni estatal. La prima máxima del empleado en 2027 es de aproximadamente $826.89 al año.</p>
  `,
  rateIntro:
    'Colorado reemplazó su tasa fija del 4.4% con una tabla progresiva de seis tramos a partir de 2027. La retención estatal usa la misma tabla con una asignación anual según el estado civil fiscal.',
  rateRows: [
    ['Tramo 1', '3.7% hasta $25,000'],
    ['Tramo 2', '4.2% de $25,000 a $100,000'],
    ['Tramo 3', '4.4% de $100,000 a $500,000'],
    ['Tramo 4', '7.4% de $500,000 a $750,000'],
    ['Tramo 5', '7.9% de $750,000 a $1,000,000'],
    ['Tramo 6', '8.4% sobre $1,000,000'],
    ['Asignación estatal (soltero / jefe de familia / casado en conjunto)', '$5,500 / $8,500 / $11,000'],
    ['Prima FAMLI del empleado', '0.43% hasta $192,300'],
  ],
  rateNote:
    'Los tramos aplican al salario gravable de Colorado después de la asignación anual. La calculadora usa la tabla graduada de retención de 2027 y la prima FAMLI del empleado sobre salarios brutos.',
  withholdingHtml: `
    <p>Los empleados en Colorado usan el <strong>Formulario W-4</strong> federal y el <strong>Formulario DR 0004</strong> estatal. Si no presentas un DR 0004, el empleador usa la asignación estándar según tu estado civil del W-4, que es lo que asume esta calculadora.</p>
    <p>Colorado parte del salario gravable federal, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el impuesto de Colorado. FAMLI se calcula sobre salarios brutos y no se reduce por el 401(k).</p>
  `,
  retirementNote:
    'Colorado generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones reducen el salario gravable estatal y federal; el 401(k) no reduce FICA ni la prima FAMLI, que se calcula sobre salarios brutos.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Colorado de 2027, la asignación de $5,500 y la prima FAMLI del empleado de 0.43% sobre salarios hasta $192,300.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de Colorado para 2027?',
    answer:
      'Colorado tiene seis tramos en 2027: 3.7% hasta $25,000, 4.2% de $25,000 a $100,000, 4.4% de $100,000 a $500,000, 7.4% de $500,000 a $750,000, 7.9% de $750,000 a $1,000,000 y 8.4% sobre $1,000,000 de salario gravable. La asignación anual es de $5,500 para soltero, $8,500 para jefe de familia y $11,000 para casado en conjunto.',
  },
  faqLocal: {
    question: '¿Qué es FAMLI en Colorado y cuánto se descuenta en 2027?',
    answer:
      'FAMLI es el programa de licencia familiar y médica pagada de Colorado. La prima total de 2027 es de 0.86% de los salarios, compartida por partes iguales: el empleado paga 0.43% y el empleador 0.43%. La prima del empleado aplica hasta la base del Seguro Social de $192,300 y es una deducción después de impuestos.',
  },
  related: ['OR', 'CA', 'AZ'],
  sources: [
    { label: 'Colorado Department of Revenue: retención de impuestos', url: 'https://tax.colorado.gov/withholding' },
  ],
});

export const oregonEs = buildEsStatePage({
  stateKey: 'OR',
  stateName: 'Oregón',
  title: 'Calculadora de cheque de pago de Oregón 2027 – Tramos, licencia pagada y tránsito',
  description:
    'Calculadora gratuita de cheque de pago de Oregón para 2027. Estima tu sueldo neto después de los tramos estatales, la resta federal, Paid Leave Oregon, el impuesto de tránsito, impuesto federal y FICA.',
  heroLead:
    'Oregón combina tasas progresivas, una resta por impuesto federal, licencia pagada y un impuesto estatal de tránsito. Escribe tu sueldo y, si aplica, elige los impuestos locales del área de Portland.',
  heroFact: {
    value: '4.75%',
    label: 'Tasa estatal más baja de Oregón',
    note: 'Más la licencia pagada del 0.6%, el impuesto de tránsito del 0.1% y posibles impuestos locales de Portland.',
  },
  quickLead: 'Oregón usa tasas de 4.75% a 9.9%, resta impuesto federal y agrega licencia pagada y un impuesto estatal de tránsito.',
  taxSummary: 'impuesto federal, impuesto de Oregón, licencia pagada, impuesto de tránsito, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Oregón',
  localTaxLabel: 'impuestos locales del área de Portland',
  leaveLabel: 'licencia pagada y tránsito de Oregón',
  intro:
    'Un cheque de pago de 2027 en Oregón incluye impuesto federal, impuesto estatal de Oregón, FICA y dos deducciones estatales adicionales: la parte del empleado de Paid Leave Oregon y el impuesto estatal de tránsito. En el área de Portland también pueden aplicar impuestos locales.',
  stateCard:
    'Tasas progresivas de 4.75% a 9.9% sobre el ingreso gravable de Oregón, con deducción estándar de $3,000 (soltero) o $6,000 (casado en conjunto) y crédito personal de $272 o $544.',
  localCard:
    'Paid Leave Oregon (0.6% hasta $192,300) e impuesto estatal de tránsito (0.1%). Opcionalmente, impuesto Metro de Vivienda y Preescolar para Todos del condado de Multnomah.',
  localHtml: `
    <p>Oregón tiene dos deducciones estatales además del impuesto sobre la renta: <strong>Paid Leave Oregon</strong>, con una tasa del empleado de 0.6% sobre salarios hasta la base del Seguro Social de $192,300, y el <strong>impuesto estatal de tránsito</strong> de 0.1% sobre salarios brutos. Ambos son deducciones después de impuestos.</p>
    <p>Si vives o trabajas en el área de Portland, elige una opción en “Impuestos locales del área de Portland” de la calculadora. El impuesto Metro de Servicios de Vivienda y el impuesto Preescolar para Todos del condado de Multnomah aplican a ingresos altos según los umbrales estatales; la calculadora los estima sobre el ingreso gravable de Oregón.</p>
  `,
  rateIntro:
    'Oregón tiene cuatro tasas progresivas. La retención estatal resta primero una deducción estándar y permite restar hasta $9,000 del impuesto federal sobre la renta para salarios bajos y medios, además de un crédito personal.',
  rateRows: [
    ['Tasas de Oregón', '4.75%, 6.75%, 8.75% y 9.9%'],
    ['Deducción estándar estatal (soltero / casado en conjunto)', '$3,000 / $6,000'],
    ['Crédito personal (soltero / casado en conjunto)', '$272 / $544'],
    ['Resta por impuesto federal', 'Hasta $9,000 (se reduce en ingresos altos)'],
    ['Paid Leave Oregon (parte del empleado)', '0.6% hasta $192,300'],
    ['Impuesto estatal de tránsito', '0.1%'],
    ['Impuesto Metro / Preescolar para Todos', 'Solo ingresos altos en el área de Portland'],
  ],
  rateNote:
    'La calculadora resta el impuesto federal sobre la renta hasta el límite estatal, aplica el crédito personal y estima los impuestos locales del área de Portland sobre el ingreso gravable estatal. Son estimaciones, no asesoría fiscal.',
  withholdingHtml: `
    <p>Los empleados en Oregón completan el <strong>Formulario OR-W-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. Si no presentas un OR-W-4, tu empleador usa la retención estándar sin asignaciones.</p>
    <p>Oregón parte del salario gravable federal para el 401(k), el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones generalmente reducen el impuesto estatal. Paid Leave y el impuesto de tránsito se calculan sobre salarios brutos.</p>
  `,
  retirementNote:
    'Oregón generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones reducen el salario gravable estatal y federal; Paid Leave Oregon y el impuesto de tránsito se calculan sobre salarios brutos.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Oregón, la resta por impuesto federal, el crédito personal, Paid Leave Oregon (0.6%), el impuesto de tránsito (0.1%) y ningún impuesto local del área de Portland.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Oregón para 2027?',
    answer:
      'Oregón tiene tasas de 4.75% hasta $4,700, 6.75% de $4,700 a $11,750, 8.75% de $11,750 a $125,000 y 9.9% sobre $125,000 para solteros. La deducción estándar estatal es de $3,000 (soltero) o $6,000 (casado en conjunto) y el crédito personal es de $272 o $544.',
  },
  faqLocal: {
    question: '¿Qué deducciones adicionales tiene un cheque de pago en Oregón?',
    answer:
      'Además del impuesto sobre la renta, Oregón retiene Paid Leave Oregon (0.6% de los salarios hasta $192,300) y el impuesto estatal de tránsito (0.1%). En el área de Portland pueden aplicar impuestos locales adicionales para ingresos altos.',
  },
  related: ['WA', 'CA', 'CO'],
  sources: [
    { label: 'Oregon Department of Revenue: fórmulas de retención 2027', url: 'https://www.oregon.gov/dor/forms/FormsPubs/withholding-tax-formulas_206-436_2027.pdf' },
    { label: 'Oregon Department of Revenue: actualizaciones de nómina', url: 'https://www.oregon.gov/dor/programs/businesses/pages/payroll-updates.aspx' },
  ],
});

export const californiaEs = buildEsStatePage({
  stateKey: 'CA',
  stateName: 'California',
  title: 'Calculadora de cheque de pago de California 2027 – Impuestos y SDI',
  description:
    'Calculadora gratuita de cheque de pago de California para 2027. Estima tu sueldo neto después del impuesto federal, los tramos estatales de 1% a 13.3%, SDI del 1.4% y FICA.',
  heroLead:
    'California combina tasas de 1% a 13.3% con una deducción de SDI del 1.4% sobre todos los salarios, sin límite. Escribe tu sueldo para ver cuánto llega realmente a tu cuenta en 2027.',
  heroFact: {
    value: '1.4%',
    label: 'Tasa de SDI de California en 2027',
    note: 'Se retiene sobre todos los salarios, sin límite. Los tramos estatales van de 1% a 13.3%.',
  },
  quickLead: 'California cobra impuesto sobre la renta de 1% a 13.3% y retiene 1.4% de SDI en cada cheque, sin límite de salario.',
  taxSummary: 'impuesto federal, impuesto de California, SDI del 1.4%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de California',
  leaveLabel: 'SDI de California',
  intro:
    'Un cheque de pago de 2027 en California tiene cuatro capas principales: impuesto federal, impuesto estatal de California, SDI estatal y FICA. California no tiene impuesto municipal ni del condado sobre la renta de salarios, pero el SDI aplica a todos los dólares que ganas.',
  stateCard:
    'Tasas progresivas de 1% a 12.3%, más un recargo del 1% sobre ingreso gravable mayor a $1,000,000 (tasa máxima efectiva de 13.3%). Deducción estándar de $5,900 (soltero) o $11,800 (casado en conjunto) y crédito de exención de $158 o $316.',
  localCard:
    'Sin impuesto local sobre salarios. SDI (Seguro de Discapacidad Estatal) del 1.4% sobre todos los salarios en 2027, sin límite. Financia licencia por discapacidad y licencia familiar pagada.',
  localHtml: `
    <p>California no tiene impuestos de ciudades o condados sobre salarios. Sí retiene el <strong>SDI al 1.4% de todos los salarios en 2027</strong>, sin límite salarial: con $60,000 pagas $840 al año y con $100,000 pagas $1,400. El SDI es una deducción de nómina separada del impuesto sobre la renta y no se reduce por la deducción estándar. La licencia familiar pagada de California también se financia con el SDI.</p>
  `,
  rateIntro:
    'California usa nueve tasas de impuesto sobre la renta, de 1% a 12.3%, más un recargo del 1% de Servicios de Salud Mental sobre ingreso gravable mayor a $1,000,000. La retención de 2027 usa una deducción estándar de $5,900 para soltero o casado por separado y $11,800 para casado en conjunto o jefe de familia.',
  rateRows: [
    ['Tramo 1', '1% hasta $11,456'],
    ['Tramo 2', '2% de $11,456 a $27,157'],
    ['Tramo 3', '4% de $27,157 a $42,861'],
    ['Tramo 4', '6% de $42,861 a $59,498'],
    ['Tramo 5', '8% de $59,498 a $75,197'],
    ['Tramo 6', '9.3% de $75,197 a $384,109'],
    ['Tramo 7', '10.3% de $384,109 a $460,927'],
    ['Tramo 8', '11.3% de $460,927 a $768,213'],
    ['Tramo 9', '12.3% de $768,213 a $1,000,000'],
    ['Más de $1,000,000', '12.3% + 1% de recargo = 13.3%'],
    ['Deducción estándar (soltero / casado en conjunto)', '$5,900 / $11,800'],
    ['Crédito de exención personal', '$158 / $316'],
    ['SDI del empleado', '1.4% sin límite'],
  ],
  rateNote:
    'Los umbrales para casado en conjunto son el doble de los de soltero del 1% al 11.3%; el recargo del 1% aplica sobre ingreso gravable mayor a $1,000,000 para todos los estados civiles. Jefe de familia usa la tabla de casado en conjunto como estimación.',
  withholdingHtml: `
    <p>Los empleados en California usan el <strong>Formulario W-4</strong> federal y el <strong>Formulario DE 4</strong> estatal. Si no presentas un DE 4, tu empleador usa la retención predeterminada según tu estado civil federal. Las tablas de retención de California incluyen automáticamente la deducción estándar y el crédito de exención.</p>
    <p>California sigue el tratamiento federal del 401(k) tradicional, pero <strong>no permite deducir las aportaciones a HSA</strong> para el impuesto estatal. El seguro médico bajo un plan de la Sección 125 generalmente reduce el salario gravable de California; las aportaciones a HSA reducen el impuesto federal pero no el estatal. El SDI se calcula sobre salarios brutos.</p>
  `,
  retirementNote:
    'California permite que las aportaciones al 401(k) tradicional reduzcan el salario gravable federal y estatal, pero no el SDI ni FICA. California no sigue la deducción federal de HSA, así que las aportaciones a HSA reducen el impuesto federal pero no el impuesto de California.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de California de 2027, la deducción estándar de $5,900, el crédito de exención de $158 y el SDI del 1.4% sobre todos los salarios.',
  faqRate: {
    question: '¿Cuáles son los tramos del impuesto sobre la renta de California para 2027?',
    answer:
      'California tiene tasas de 1%, 2%, 4%, 6%, 8%, 9.3%, 10.3%, 11.3% y 12.3%, más un recargo del 1% sobre ingreso gravable mayor a $1,000,000 (tasa máxima de 13.3%). Para soltero, el tramo de 9.3% comienza en $75,197 de ingreso gravable y la deducción estándar es de $5,900.',
  },
  faqLocal: {
    question: '¿California tiene impuesto local sobre la renta o SDI?',
    answer:
      'California no tiene impuesto municipal ni del condado sobre salarios. Los empleados pagan SDI al 1.4% de todos los salarios en 2027, sin límite salarial. El SDI es una deducción separada del impuesto sobre la renta y financia beneficios de discapacidad y licencia familiar pagada.',
  },
  related: ['TX', 'NYC', 'WA'],
  sources: [
    { label: 'California EDD: tasas y retención (SDI 2027)', url: 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/' },
    { label: 'California EDD: tablas de retención 2027 (Método B)', url: 'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/27methb.pdf' },
  ],
});

export const newJerseyEs = buildEsStatePage({
  stateKey: 'NJ',
  stateName: 'Nueva Jersey',
  title: 'Calculadora de cheque de pago de Nueva Jersey 2027 – Impuestos, TDI, FLI y UI',
  description:
    'Calculadora gratuita de cheque de pago de Nueva Jersey para 2027. Estima tu sueldo neto después del impuesto estatal, TDI, FLI, UI, fondo laboral, impuesto federal y FICA.',
  heroLead:
    'Nueva Jersey combina un impuesto estatal progresivo con cuatro deducciones de nómina para trabajadores: TDI, FLI, UI y fondo laboral. Escribe tu sueldo para ver una estimación realista de tu pago neto de 2027.',
  heroFact: {
    value: '0.24%',
    label: 'Tasa de TDI y FLI para trabajadores en NJ',
    note: 'Cada una aplica hasta $177,100 de salarios en 2027. UI y WF/SWF también se descuentan.',
  },
  quickLead:
    'El impuesto sobre la renta de Nueva Jersey va de 1.4% a 10.75%, y los trabajadores también pagan TDI, FLI, UI y fondo laboral en 2027.',
  taxSummary: 'impuesto federal, impuesto de Nueva Jersey, TDI, FLI, UI, fondo laboral, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Nueva Jersey',
  leaveLabel: 'TDI, FLI, UI y WF/SWF de NJ',
  intro:
    'Un cheque de pago de 2027 en Nueva Jersey incluye retención federal, impuesto estatal progresivo y cuatro deducciones de nómina para trabajadores. Nueva Jersey no tiene impuesto local sobre salarios, así que las deducciones estatales son las mismas en todo el estado.',
  stateCard:
    'Tasas progresivas de 1.4% a 10.75% sobre el ingreso gravable de Nueva Jersey después de una deducción estándar de $1,000 (soltero), $1,500 (jefe de familia) o $2,000 (casado en conjunto).',
  localCard:
    'Sin impuesto local sobre salarios. Los trabajadores pagan 0.24% de TDI y 0.24% de FLI hasta $177,100, más 0.3825% de UI y 0.0425% de WF/SWF hasta $46,400 en 2027.',
  localHtml: `
    <p>Nueva Jersey no tiene impuesto municipal ni del condado sobre salarios, pero el estado retiene cuatro contribuciones de nómina para trabajadores además del impuesto sobre la renta. Las tasas de 2027 publicadas por el Departamento de Trabajo de Nueva Jersey son:</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Deducción del trabajador</th><th>Tasa 2027</th><th>Base salarial</th><th>Máximo anual</th></tr></thead>
      <tbody>
        <tr><td>Seguro de discapacidad temporal (TDI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
        <tr><td>Seguro de licencia familiar (FLI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
        <tr><td>Seguro de desempleo (UI)</td><td class="num">0.3825%</td><td class="num">$46,400</td><td class="num">$177.48</td></tr>
        <tr><td>Fondo de desarrollo laboral (WF/SWF)</td><td class="num">0.0425%</td><td class="num">$46,400</td><td class="num">$19.72</td></tr>
      </tbody>
    </table></div>
    <p class="note">Estas son las tasas del trabajador. Los empleadores pagan contribuciones adicionales de UI, TDI, WF/SWF y FLI. Con $60,000, las cuatro deducciones del trabajador suman aproximadamente $485.20 al año; al superar $177,100 dejan de aplicarse.</p>
  `,
  rateIntro:
    'Nueva Jersey usa tasas progresivas de 1.4% a 10.75%. La tabla siguiente aplica al ingreso gravable de Nueva Jersey después de la deducción estándar: $1,000 para soltero o casado por separado, $1,500 para jefe de familia y $2,000 para casado en conjunto.',
  rateRows: [
    ['Tramo 1', '1.4% hasta $20,000'],
    ['Tramo 2', '1.75% de $20,000 a $35,000 (soltero)'],
    ['Tramo 3', '3.5% de $35,000 a $40,000 (soltero)'],
    ['Tramo 4', '5.525% de $40,000 a $75,000 (soltero)'],
    ['Tramo 5', '6.37% de $75,000 a $500,000'],
    ['Tramo 6', '8.97% de $500,000 a $1,000,000'],
    ['Tramo 7', '10.75% sobre $1,000,000'],
    ['Deducción estándar (soltero / jefe de familia / casado en conjunto)', '$1,000 / $1,500 / $2,000'],
    ['TDI y FLI del trabajador', '0.24% cada uno hasta $177,100'],
    ['UI y WF/SWF del trabajador', '0.3825% y 0.0425% hasta $46,400'],
  ],
  rateNote:
    'Los umbrales para casado en conjunto son más amplios: 1.75% hasta $50,000, 2.45% hasta $70,000, 3.5% hasta $80,000, 5.525% hasta $150,000 y 6.37% hasta $500,000. Jefe de familia usa la tabla de soltero como estimación.',
  withholdingHtml: `
    <p>Los empleados en Nueva Jersey completan el <strong>Formulario NJ-W4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. El NJ-W4 selecciona tu estado civil fiscal y asignaciones o exención de retención.</p>
    <p>La deducción estándar de Nueva Jersey y las exenciones personales son menores que las federales, por lo que puede aparecer impuesto estatal incluso cuando tu ingreso gravable federal es bajo. La calculadora estima el impuesto de Nueva Jersey sobre el salario gravable federal después de 401(k) y deducciones de la Sección 125.</p>
  `,
  retirementNote:
    'Nueva Jersey generalmente permite que las aportaciones al 401(k) tradicional reduzcan el salario gravable estatal; esta calculadora aplica la misma aportación antes de impuestos para el impuesto federal y el de Nueva Jersey, pero no para TDI, FLI, UI ni WF/SWF. El seguro médico y HSA/FSA reducen el salario federal; verifica la guía estatal vigente para ajustes estatales.',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye los tramos de Nueva Jersey de 2027, la deducción estándar de $1,000, TDI 0.24% y FLI 0.24% hasta $177,100, y UI 0.3825% más WF/SWF 0.0425% hasta $46,400.',
  faqRate: {
    question: '¿Cuáles son las tasas del impuesto sobre la renta de Nueva Jersey para 2027?',
    answer:
      'Nueva Jersey tiene tasas de 1.4% a 10.75%. Para soltero: 1.4% hasta $20,000, 1.75% hasta $35,000, 3.5% hasta $40,000, 5.525% hasta $75,000, 6.37% hasta $500,000, 8.97% hasta $1,000,000 y 10.75% sobre $1,000,000. La deducción estándar es de $1,000 para soltero y $2,000 para casado en conjunto.',
  },
  faqLocal: {
    question: '¿Qué deducciones de nómina adicionales hay en Nueva Jersey en 2027?',
    answer:
      'Además del impuesto sobre la renta, los trabajadores de Nueva Jersey pagan TDI (0.24%) y FLI (0.24%) sobre salarios hasta $177,100, más UI (0.3825%) y WF/SWF (0.0425%) sobre salarios hasta $46,400. No hay impuesto local de ciudades o condados sobre salarios.',
  },
  related: ['NYC', 'PA', 'MA'],
  sources: [
    { label: 'Nueva Jersey Department of Labor: tasas de contribución del trabajador 2027', url: 'https://www.nj.gov/labor/ea/employer-services/rate-info/' },
    { label: 'Nueva Jersey Division of Taxation: tablas de tasas del impuesto sobre la renta', url: 'https://www.nj.gov/treasury/taxation/pdf/current/njtaxratesch.pdf' },
  ],
});

export const georgiaEs = buildEsStatePage({
  stateKey: 'GA',
  stateName: 'Georgia',
  title: 'Calculadora de cheque de pago de Georgia 2027 – Tasa fija del 4.99%',
  description:
    'Calculadora gratuita de cheque de pago de Georgia para 2027. Estima tu sueldo neto después del impuesto estatal fijo del 4.99%, la deducción estándar de $15,000, impuesto federal y FICA.',
  heroLead:
    'Georgia tiene una tasa fija de 4.99% y una deducción estándar más alta de $15,000 para solteros. Escribe tu sueldo para ver el impuesto de Georgia, el impuesto federal y FICA juntos.',
  heroFact: {
    value: '4.99%',
    label: 'Tasa fija del impuesto sobre la renta de Georgia',
    note: 'Una sola tasa para todos los niveles de ingreso, después de una deducción estándar de $15,000 para soltero o $30,000 en conjunto.',
  },
  quickLead: 'Georgia aplica una tasa fija de 4.99% en 2027 después de una deducción estándar de $15,000 para soltero ($30,000 para casado en conjunto).',
  taxSummary: 'impuesto federal, impuesto de Georgia del 4.99%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Georgia',
  intro:
    'Un cheque de pago de 2027 en Georgia tiene tres capas de impuestos: impuesto federal, impuesto estatal fijo de Georgia y FICA. Georgia no tiene impuesto local sobre salarios ni retención estatal por licencias.',
  stateCard:
    'Tasa fija de 4.99% sobre el ingreso gravable de Georgia después de la deducción estándar: $15,000 para soltero, jefe de familia o casado por separado, y $30,000 para casado en conjunto.',
  localCard: 'Sin impuesto municipal o del condado sobre salarios ni retención estatal por licencia pagada.',
  localHtml: `
    <p>Georgia no tiene impuesto local sobre salarios y no retiene una contribución estatal por licencia familiar o discapacidad. Georgia sí cobra impuestos a las ventas, a la propiedad y algunos impuestos especiales, pero no se descuentan de tu cheque.</p>
  `,
  rateIntro:
    'Georgia impone una tasa fija sobre el ingreso gravable individual. La guía del empleador de 2027 del Departamento de Ingresos de Georgia indica una tasa de 4.99% y deducciones estándar de $15,000 para soltero, jefe de familia y casado por separado, y $30,000 para casado en conjunto.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '4.99%'],
    ['Deducción estándar (soltero, jefe de familia, casado por separado)', '$15,000'],
    ['Deducción estándar (casado en conjunto)', '$30,000'],
    ['Exención por dependiente', '$5,000 por dependiente'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La calculadora aplica la deducción estándar según tu estado civil fiscal. Las exenciones por dependientes se reclaman en la declaración estatal y en el certificado de retención, no automáticamente aquí.',
  withholdingHtml: `
    <p>Los empleados en Georgia completan el <strong>Formulario G-4</strong> para la retención estatal y el <strong>Formulario W-4</strong> federal. El G-4 indica tu estado civil fiscal, exenciones y retención adicional. Si no presentas un G-4, el empleador retiene como soltero sin asignaciones.</p>
    <p>Georgia parte del salario gravable federal para la mayoría de los empleados, así que el 401(k) tradicional y el seguro médico de la Sección 125 generalmente reducen también el impuesto de Georgia. Esta calculadora usa la misma base gravable antes de impuestos para el impuesto federal y el estatal.</p>
  `,
  retirementNote:
    'Georgia generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones por nómina reducen el salario gravable de Georgia y el federal (el 401(k) no reduce FICA).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Georgia de 4.99% y la deducción estándar de $15,000 para 2027.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Georgia para 2027?',
    answer:
      'Georgia tiene una tasa fija de 4.99% para personas físicas en 2027. La deducción estándar es de $15,000 para soltero, jefe de familia y casado por separado, y de $30,000 para casado en conjunto.',
  },
  faqLocal: {
    question: '¿Georgia tiene impuestos locales o retención por licencia pagada?',
    answer:
      'No. Georgia no tiene impuesto municipal ni del condado sobre salarios y no retiene una contribución estatal por licencia familiar o discapacidad. Las principales retenciones del cheque son el impuesto federal, el impuesto de Georgia y FICA.',
  },
  related: ['FL', 'NC', 'TX'],
  sources: [
    { label: 'Georgia Department of Revenue: actualizaciones fiscales importantes', url: 'https://dor.georgia.gov/taxes/important-tax-updates' },
    { label: 'Georgia Department of Revenue: guía del empleador 2027', url: 'https://dor.georgia.gov/document/document/2027-employers-tax-guide/download' },
  ],
});

export const arizonaEs = buildEsStatePage({
  stateKey: 'AZ',
  stateName: 'Arizona',
  title: 'Calculadora de cheque de pago de Arizona 2027 – Tasa fija del 2.5%',
  description:
    'Calculadora gratuita de cheque de pago de Arizona para 2027. Estima tu sueldo neto después del impuesto estatal fijo del 2.5%, la deducción estándar de $16,600, impuesto federal y FICA.',
  heroLead:
    'Arizona mantiene una tasa fija de 2.5% y una deducción estándar que coincide con el monto federal de 2027. Escribe tu sueldo para ver el impuesto de Arizona, el impuesto federal y FICA juntos.',
  heroFact: {
    value: '2.5%',
    label: 'Tasa fija del impuesto sobre la renta de Arizona',
    note: 'Se aplica después de una deducción estándar de $16,600 para soltero o $33,200 en conjunto, igual que el monto federal de 2027.',
  },
  quickLead: 'Arizona aplica una tasa fija de 2.5% después de una deducción estándar que coincide con el monto federal de 2027: $16,600 para soltero y $33,200 para casado en conjunto.',
  taxSummary: 'impuesto federal, impuesto de Arizona del 2.5%, Seguro Social y Medicare',
  stateTaxLabel: 'impuesto de Arizona',
  intro:
    'Un cheque de pago de 2027 en Arizona tiene tres capas de retención: impuesto federal, impuesto estatal fijo de Arizona y FICA. Las ciudades de Arizona no cobran impuestos locales sobre salarios y el estado no retiene una contribución de licencia familiar.',
  stateCard:
    'Tasa fija de 2.5% sobre el ingreso gravable de Arizona después de la deducción estándar de 2027: $16,600 para soltero o casado por separado, $24,925 para jefe de familia y $33,200 para casado en conjunto.',
  localCard: 'Sin impuesto municipal o del condado sobre salarios ni retención estatal por licencia pagada.',
  localHtml: `
    <p>Arizona no tiene impuesto local sobre la renta de salarios. Algunas ciudades cobran impuestos a ventas, alquileres o licencias ocupacionales a negocios, pero ninguno se descuenta de los salarios de los empleados. Tu cheque de pago en Arizona no tiene una línea de impuesto local.</p>
  `,
  rateIntro:
    'Arizona reemplazó sus tramos progresivos por una tasa fija de 2.5% y la ha mantenido. La deducción estándar de Arizona está vinculada al monto federal bajo la ley estatal (A.R.S. §43-1041), así que en 2027 sigue las cifras federales ajustadas por inflación.',
  rateRows: [
    ['Tasa fija del impuesto sobre la renta', '2.5%'],
    ['Deducción estándar (soltero / casado por separado)', '$16,600'],
    ['Deducción estándar (jefe de familia)', '$24,925'],
    ['Deducción estándar (casado en conjunto)', '$33,200'],
    ['Crédito por dependiente (2027)', '$100 por dependiente menor de 17 años; $25 para otros'],
    ['Impuesto local sobre salarios', 'Ninguno'],
  ],
  rateNote:
    'La tasa fija aplica al ingreso gravable después de la deducción estándar o detallada. La calculadora usa la deducción estándar y no aplica créditos por dependientes.',
  withholdingHtml: `
    <p>Los empleados en Arizona completan el <strong>Formulario A-4</strong> para elegir un porcentaje de retención estatal o la elección estándar. Si no presentas un A-4, el empleador usa la retención predeterminada; el Formulario W-4 sigue controlando la retención federal. El A-4 permite elegir 0%, 0.8%, 1.3%, 2.0%, 2.7%, 3.6% u otro porcentaje, así que tu retención real puede diferir de esta estimación anual.</p>
    <p>Arizona parte del ingreso bruto ajustado federal con modificaciones limitadas, así que el 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA generalmente reducen el salario gravable de Arizona. Esta calculadora usa la misma base antes de impuestos que la federal.</p>
  `,
  retirementNote:
    'Arizona generalmente sigue el tratamiento federal del 401(k) tradicional, el seguro médico de la Sección 125 y HSA/FSA, así que estas deducciones de nómina reducen el salario gravable de Arizona y el federal (aunque el 401(k) no reduce FICA).',
  examplesNote:
    'Soltero, pagado cada dos semanas, sin deducciones antes de impuestos. Incluye la tasa fija de Arizona de 2.5% y las deducciones estándar de 2027: $16,600 para soltero, $24,925 para jefe de familia y $33,200 para casado en conjunto.',
  faqRate: {
    question: '¿Cuál es la tasa del impuesto sobre la renta de Arizona para 2027?',
    answer:
      'Arizona tiene una tasa fija de 2.5% para personas físicas en 2027. Se aplica después de la deducción estándar de Arizona, que coincide con el monto federal: $16,600 para soltero o casado por separado, $24,925 para jefe de familia y $33,200 para casado en conjunto.',
  },
  faqLocal: {
    question: '¿Arizona tiene impuestos locales sobre la renta?',
    answer:
      'No. Las ciudades y condados de Arizona no cobran impuestos sobre la renta de salarios. Los impuestos locales de Arizona son principalmente a ventas, propiedad, alquileres y negocios, y ninguno se descuenta del cheque de un empleado.',
  },
  related: ['CA', 'TX', 'CO'],
  sources: [
    { label: 'Arizona Department of Revenue: aspectos destacados del impuesto sobre la renta individual', url: 'https://azdor.gov/forms/individual-income-tax-highlights' },
    { label: 'Arizona Department of Revenue: instrucciones del Formulario 140ES 2027', url: 'https://azdor.gov/sites/default/files/document/FORMS_INDIVIDUAL_2027_140ES_i.pdf' },
  ],
});
