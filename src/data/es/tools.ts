import type { FaqItem, PageSection, SourceLink } from '../types';

export interface EsToolData {
  slug: string;
  tool: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  heroLead: string;
  heroFact: { value: string; label: string; note: string };
  quickAnswer: string;
  sections: PageSection[];
  faqs: FaqItem[];
  sources: SourceLink[];
  related: { href: string; label: string; badge: string; blurb: string }[];
}

export const ES_TOOL_NAV = [
  { path: '/es/calculadora-de-bonos/', label: 'Impuesto de bonos', badge: 'BONO' },
  { path: '/es/comparar-ofertas-de-trabajo/', label: 'Comparar ofertas', badge: 'OFERTAS' },
  { path: '/es/calculadora-de-pago-neto-deseado/', label: 'Pago neto deseado', badge: 'META' },
  { path: '/es/calculadora-de-salario-por-hora/', label: 'Salario por hora', badge: 'HORA' },
  { path: '/es/calculadora-de-aumento-de-sueldo/', label: 'Aumento de sueldo', badge: 'AUMENTO' },
  { path: '/es/calculadora-de-impuestos-1099/', label: 'Impuestos 1099', badge: '1099' },
  { path: '/es/calculadora-de-costo-de-empleador/', label: 'Costo de empleador', badge: 'EMPLEADOR' },
  { path: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)' },
];

const FEDERAL: SourceLink[] = [
  { label: 'Publicación 15-T del IRS (2027)', url: 'https://www.irs.gov/publications/p15t' },
  { label: 'Publicación 15 del IRS (2027): guía del empleador', url: 'https://www.irs.gov/pub/irs-pdf/p15.pdf' },
  { label: 'Administración del Seguro Social: base de contribución 2027', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
  { label: 'Formulario W-4 del IRS (2027)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
  { label: 'Aviso 2026-66 del IRS: límites de planes de retiro 2027', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
];

export const ES_TOOLS: EsToolData[] = [
  {
    slug: 'calculadora-de-bonos',
    tool: 'bonus-tax-calculator',
    path: '/es/calculadora-de-bonos/',
    title: 'Calculadora de impuesto de bonos 2027 – Cuánto queda de tu bono',
    description:
      'Calcula cuánto queda de tu bono de 2027 después de la tasa federal suplementaria del 22%, Seguro Social, Medicare, impuestos estatales y locales.',
    h1: 'Calculadora de impuesto de bonos',
    kicker: 'Mesa de bonos',
    heroLead:
      'Un bono puede verse más pequeño de lo esperado cuando llega la retención. Escribe el monto y tu estado para ver el valor neto estimado de tu bono de 2027, línea por línea.',
    heroFact: {
      value: '22%',
      label: 'Tasa federal suplementaria fija',
      note: 'La mayoría de los empleadores retiene 22% de impuesto federal sobre un bono pagado por separado, más FICA e impuesto estatal.',
    },
    quickAnswer:
      '<p><strong>Un bono de $10,000 en Texas deja aproximadamente $7,035</strong> después de la retención federal del 22% ($2,200) y FICA del 7.65% ($765) si tus salarios del año están por debajo de la base del Seguro Social. En un estado con impuesto sobre la renta, también se descuenta el monto estatal y local. La tasa del 22% es una retención, no un impuesto final sobre el bono: tu declaración anual reconcilia el total.</p>',
    sections: [
      {
        id: 'como-funciona-impuesto-bonos',
        title: 'Cómo funciona el impuesto de bonos en 2027',
        html: `
          <p>Los bonos son <strong>salarios suplementarios</strong> y los empleadores suelen retenerlos de dos maneras. Si el bono se paga por separado de tu cheque regular, la mayoría de los sistemas de nómina usan la tasa federal fija del <strong>22%</strong> del bono. Si el bono se suma a tu salario regular, el empleador puede usar las tablas normales del método porcentual, que retienen más o menos según tu sueldo.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Retención federal</strong>22% fijo sobre un bono pagado por separado. Cuando los salarios suplementarios del año superan $1 millón, la tasa obligatoria sobre el exceso es 37%.</div>
            <div class="check-card"><strong>Seguro Social y Medicare</strong>Los bonos son salarios para FICA. Espera 6.2% de Seguro Social hasta que el pago acumulado del año llegue a $192,300, más 1.45% de Medicare y 0.9% de Medicare adicional sobre $200,000.</div>
            <div class="check-card"><strong>Impuesto estatal y local</strong>La mayoría de los estados gravan los bonos como salario ordinario. Algunos retienen a una tasa suplementaria fija; otros suman el bono al pago regular y usan sus tablas normales.</div>
            <div class="check-card"><strong>No es un impuesto separado</strong>No existe un “tramo de impuesto de bonos” federal especial. El 22% es un pago anticipado. Tu impuesto anual depende del ingreso total, así que un bono puede generar un reembolso o un saldo a pagar.</div>
          </div>
        `,
      },
      {
        id: 'ejemplos-bonos-2027',
        title: 'Ejemplos de bono neto para 2027',
        html: `
          <p>Esto es lo que vale un bono pagado por separado para un trabajador soltero en Texas, suponiendo que los salarios acumulados del año siguen por debajo de la base del Seguro Social:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Bono bruto</th><th>Federal (22%)</th><th>FICA (7.65%)</th><th>Impuesto estatal</th><th>Neto estimado</th></tr></thead>
            <tbody>
              <tr><td>$1,000</td><td class="num">$220.00</td><td class="num">$76.50</td><td class="num">$0.00</td><td class="num">$703.50</td></tr>
              <tr><td>$5,000</td><td class="num">$1,100.00</td><td class="num">$382.50</td><td class="num">$0.00</td><td class="num">$3,517.50</td></tr>
              <tr><td>$10,000</td><td class="num">$2,200.00</td><td class="num">$765.00</td><td class="num">$0.00</td><td class="num">$7,035.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, sin impuesto estatal sobre la renta, salarios acumulados por debajo de $192,300. Elige tu estado en la calculadora para una estimación con impuesto estatal y local.</p>
          <p>Dos situaciones cambian rápido la respuesta. Al final del año, si tus salarios acumulados ya superaron <strong>$192,300</strong>, la retención del Seguro Social sobre el bono baja a cero y conservas más. Los ingresos altos con salarios de Medicare acumulados superiores a $200,000 también pagan el 0.9% adicional de Medicare.</p>
        `,
      },
      {
        id: 'bonos-vs-salario',
        title: 'Bono vs. salario: por qué la retención parece alta',
        html: `
          <p>Una tasa federal del 22% más 7.65% de FICA ya quita 29.65% de un bono antes de cualquier impuesto estatal. Si vives en la ciudad de Nueva York, la retención estatal y de la ciudad puede llevar el total por encima del 40%. Puede parecer un castigo, pero el 22% fijo está diseñado para aproximar tu tasa federal marginal.</p>
          <p>Si tu tramo federal máximo es 12%, tu empleador puede retener demasiado de un bono pagado por separado y recibirás la diferencia como reembolso. Si tu tramo es 32% o más, el 22% puede ser poco y podrías deber impuestos en abril. Puedes pedir a nómina una retención adicional o ajustar el Paso 4(c) de tu W-4.</p>
          <div class="callout"><div><p><strong>Aumentos, bonos y 401(k):</strong> una aportación al 401(k) tradicional es un porcentaje de tu pago regular, normalmente no de un bono pagado por separado, salvo que tu plan diga lo contrario. Un bono también puede pagarse antes de que empiece la aportación o después de alcanzar el límite anual.</p></div></div>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto queda de un bono de $5,000 después de impuestos?',
        answer:
          'En Texas, un bono de $5,000 pagado por separado a un trabajador soltero con salarios acumulados por debajo de $192,300 deja aproximadamente $3,517.50 después de la retención federal del 22% ($1,100) y FICA del 7.65% ($382.50). El impuesto estatal lo reduce aún más en estados que gravan salarios.',
      },
      {
        question: '¿Por qué me retienen 22% de mi bono?',
        answer:
          'El IRS permite a los empleadores retener una tasa federal fija del 22% sobre salarios suplementarios como un bono pagado por separado. Es un método de retención, no un tramo de impuesto especial. Tu impuesto federal real sobre el bono depende de tu ingreso anual total y se liquida en tu declaración.',
      },
      {
        question: '¿Un bono se grava a una tasa más alta que mi salario?',
        answer:
          'La retención puede parecer más alta porque el 22% es una tasa fija, pero no existe una tasa federal especial de bonos. En la declaración, el bono se suma al ingreso ordinario. Si tu tasa marginal es menor al 22%, podrías recuperar parte; si es mayor, podrías deber.',
      },
      {
        question: '¿El bono cuenta para la base del Seguro Social?',
        answer:
          'Sí. Los bonos son salarios para FICA y cuentan para la base de $192,300 del Seguro Social y para el umbral de Medicare adicional de $200,000. Una vez alcanzado el límite del Seguro Social, el resto del bono no paga 6.2%.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/calculadora-de-aumento-de-sueldo/', label: 'Calculadora de aumento de sueldo', badge: 'AUMENTO', blurb: 'Mira cuánto llega de un aumento después de impuestos.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Calcula tu cheque regular de 2027.' },
      { href: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)', blurb: 'Ahorro de impuestos y efecto en tu pago neto.' },
    ],
  },
  {
    slug: 'comparar-ofertas-de-trabajo',
    tool: 'compare-paycheck-offers',
    path: '/es/comparar-ofertas-de-trabajo/',
    title: 'Comparar ofertas de trabajo 2027 – Sueldo neto lado a lado',
    description:
      'Compara dos ofertas de trabajo o dos estados después de impuestos federales, estatales, locales y de nómina. Descubre qué oferta paga más de sueldo neto en 2027.',
    h1: 'Comparar ofertas de trabajo',
    kicker: 'Mesa de ofertas',
    heroLead:
      'Un salario más alto no siempre significa más dinero en tu cuenta. Compara dos ofertas lado a lado con impuestos federales, estatales, locales y de nómina de 2027.',
    heroFact: {
      value: '$2,710.79',
      label: 'Más de pago neto al año con $70,000 en Texas frente a $75,000 en NYC',
      note: 'Mismo estado civil fiscal, pago quincenal, sin deducciones antes de impuestos.',
    },
    quickAnswer:
      '<p><strong>Una oferta de $70,000 en Texas deja aproximadamente $2,710.79 más al año que una de $75,000 en la ciudad de Nueva York</strong> para un trabajador soltero, pagado cada dos semanas, sin deducciones antes de impuestos. La oferta de Texas paga $7,710.79 menos de impuestos totales ($58,355.50 de pago neto frente a $55,644.71). Compara siempre el pago neto, no solo el salario bruto.</p>',
    sections: [
      {
        id: 'como-comparar-ofertas',
        title: 'Cómo comparar dos ofertas de trabajo',
        html: `
          <p>Para comparar ofertas de forma justa, usa la misma frecuencia de pago, estado civil fiscal y supuestos de deducciones para ambas. Escribe el salario bruto anual y elige el estado de cada oferta en la calculadora.</p>
          <ol class="steps">
            <li><strong>Oferta A y Oferta B:</strong> escribe el salario bruto anual de cada una y elige su estado o ciudad.</li>
            <li><strong>Mismo estado civil fiscal y frecuencia de pago:</strong> la comparación solo es válida si ambas usan los mismos supuestos.</li>
            <li><strong>Lee la diferencia de pago neto anual:</strong> es la cantidad que realmente llega a tu bolsillo después de impuestos federales, estatales, locales, licencias y FICA.</li>
            <li><strong>Revisa la tabla línea por línea:</strong> compara salario bruto, impuesto federal, FICA y estado/local para entender de dónde sale la diferencia.</li>
          </ol>
          <div class="callout"><div><p><strong>Asunciones de la calculadora:</strong> ambas ofertas usan el mismo estado civil fiscal y frecuencia de pago, sin deducciones antes de impuestos ni bonos. Las ofertas en “Nueva York (NYC)” asumen residencia en la ciudad. El costo de vida, los beneficios, el seguro médico y el transporte no se incluyen.</p></div></div>
        `,
      },
      {
        id: 'ejemplo-texas-vs-nyc',
        title: 'Ejemplo: $70,000 en Texas vs. $75,000 en NYC',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Concepto</th><th>Oferta A · Texas</th><th>Oferta B · NYC</th></tr></thead>
            <tbody>
              <tr><td>Salario bruto</td><td class="num">$70,000</td><td class="num">$75,000</td></tr>
              <tr><td>Impuesto federal sobre la renta</td><td class="num">−$6,289.50</td><td class="num">−$7,389.50</td></tr>
              <tr><td>FICA</td><td class="num">−$5,355.00</td><td class="num">−$5,737.50</td></tr>
              <tr><td>Estatal, local y licencias</td><td class="num">$0.00</td><td class="num">−$6,228.29</td></tr>
              <tr class="is-total"><td>Pago neto anual</td><td class="num">$58,355.50</td><td class="num">$55,644.71</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, pago cada dos semanas, sin deducciones antes de impuestos, reglas de 2027. NYC incluye impuesto estatal de Nueva York, impuesto de residente de NYC, licencia familiar pagada y seguro de discapacidad. Redondeo de centavos.</p>
          <p>Aunque la Oferta B paga $5,000 más de salario bruto, la Oferta A deja <strong>$2,710.79 más de pago neto al año</strong> —unos $104.26 más por cheque quincenal—. Si la oferta de NYC incluyera un salario más alto, el resultado cambiaría.</p>
        `,
      },
      {
        id: 'que-no-incluye',
        title: 'Qué más considerar además del cheque',
        html: `
          <ul class="check-list">
            <li><strong>Costo de vida:</strong> la vivienda, el transporte y los alimentos suelen costar mucho más en NYC que en Texas o Florida.</li>
            <li><strong>Beneficios:</strong> seguro médico, aportación del empleador al 401(k), bonos, días libres y seguro de vida cambian el valor total de la oferta.</li>
            <li><strong>Trabajo remoto y estado de residencia:</strong> si trabajas remoto para una empresa de otro estado, confirma qué estado retendrá impuestos.</li>
            <li><strong>Deducciones antes de impuestos:</strong> agrega tu 401(k), HSA/FSA o primas de salud en la calculadora principal de cada estado para una comparación más exacta.</li>
          </ul>
          <p>Para ver el detalle completo de cada estado, usa las <a href="/es/">calculadoras de cheque de pago</a> o lee la guía <a href="/es/guias/texas-vs-florida-vs-nyc-comparacion/">Texas vs. Florida vs. NYC</a>.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cómo comparo dos ofertas de trabajo después de impuestos?',
        answer:
          'Escribe el salario bruto anual y el estado de cada oferta en la calculadora, usando el mismo estado civil fiscal y frecuencia de pago. La herramienta calcula el pago neto anual de cada una y muestra la diferencia después de impuestos federales, estatales, locales, licencias y FICA.',
      },
      {
        question: '¿Por qué una oferta de $70,000 en Texas supera a $75,000 en NYC?',
        answer:
          'Porque la ciudad de Nueva York retiene impuesto estatal de Nueva York, impuesto de residente de NYC, licencia familiar pagada y seguro de discapacidad, además del impuesto federal y FICA. Con $70,000 en Texas y $75,000 en NYC para un soltero, Texas deja aproximadamente $2,710.79 más de pago neto al año.',
      },
      {
        question: '¿La calculadora incluye bonos o 401(k)?',
        answer:
          'No. La comparación usa el salario bruto anual sin deducciones antes de impuestos ni bonos. Si las ofertas tienen 401(k), seguro médico o bonos distintos, agrégalos en la calculadora de cada estado o ajusta el salario bruto para aproximar el efecto.',
      },
      {
        question: '¿Puedo comparar dos ciudades del mismo estado?',
        answer:
          'La calculadora compara estados y NYC. Algunos estados con impuestos municipales, como Ohio, Míchigan, Pensilvania, Maryland o el área de Portland en Oregón, tienen campos locales adicionales en su calculadora de estado, pero la herramienta de comparación usa las opciones predeterminadas del estado.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/guias/texas-vs-florida-vs-nyc-comparacion/', label: 'Texas vs. Florida vs. NYC', badge: 'GUÍA', blurb: 'Comparación completa con salarios equivalentes.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Detalle completo de tu pago neto.' },
      { href: '/es/calculadora-de-cheque-nyc/', label: 'Calculadora de NYC', badge: 'NYC', blurb: 'Impuesto estatal, de ciudad y licencias.' },
    ],
  },
  {
    slug: 'calculadora-de-pago-neto-deseado',
    tool: 'target-take-home-pay-calculator',
    path: '/es/calculadora-de-pago-neto-deseado/',
    title: 'Calculadora de pago neto deseado 2027 – ¿Cuánto salario bruto necesito?',
    description:
      'Escribe el pago neto que quieres recibir por cheque y calcula el salario bruto anual necesario para alcanzarlo después de impuestos federales, estatales y FICA en 2027.',
    h1: 'Calculadora de pago neto deseado',
    kicker: 'Mesa de objetivo neto',
    heroLead:
      '¿Quieres recibir una cantidad específica en tu cuenta cada día de pago? Escribe ese monto neto y la herramienta calcula el salario bruto que necesitas para lograrlo bajo reglas de 2027.',
    heroFact: {
      value: '$62,000',
      label: 'Salario bruto necesario para $2,000 netos cada dos semanas en Texas',
      note: 'Soltero, sin deducciones antes de impuestos, reglas de 2027. Redondeado al siguiente $100 de salario.',
    },
    quickAnswer:
      '<p><strong>Para recibir $2,000 netos cada dos semanas en Texas necesitas un salario bruto de aproximadamente $62,000 al año</strong>, suponiendo que eres soltero y no tienes deducciones antes de impuestos. Con $62,000, el pago neto estimado es de unos $2,002.50 por cheque, ligeramente por encima de tu meta. En un estado con impuesto sobre la renta, necesitarías más salario bruto.</p>',
    sections: [
      {
        id: 'como-funciona',
        title: 'Cómo funciona la calculadora de pago neto deseado',
        html: `
          <p>La mayoría de las calculadoras convierten salario bruto en pago neto. Esta hace lo contrario: empieza con el <strong>pago neto que quieres recibir</strong> y busca el salario bruto anual que lo produce después de impuestos federales, FICA, impuesto estatal, local y contribuciones de licencia.</p>
          <ol class="steps">
            <li><strong>Escribe el pago neto deseado por cheque:</strong> por ejemplo, $2,000 cada dos semanas.</li>
            <li><strong>Elige la frecuencia de pago:</strong> semanal, cada dos semanas, dos veces al mes o mensual.</li>
            <li><strong>Elige tu estado y estado civil fiscal:</strong> cada estado tiene reglas distintas de impuestos y deducciones de nómina.</li>
            <li><strong>Lee el salario bruto necesario:</strong> la herramienta redondea hacia arriba al siguiente $100 de salario y muestra el desglose anual.</li>
          </ol>
        `,
      },
      {
        id: 'ejemplos-meta-neta',
        title: 'Ejemplos de salario bruto para un pago neto deseado',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Meta de pago neto</th><th>Frecuencia</th><th>Salario bruto anual necesario en Texas (soltero)</th></tr></thead>
            <tbody>
              <tr><td>$2,000 por cheque</td><td>Cada dos semanas</td><td class="num">≈ $62,000</td></tr>
              <tr><td>$1,500 por cheque</td><td>Cada dos semanas</td><td class="num">≈ $45,800</td></tr>
              <tr><td>$3,000 por cheque</td><td>Cada dos semanas</td><td class="num">≈ $98,000</td></tr>
              <tr><td>$5,000 por mes</td><td>Mensual</td><td class="num">≈ $72,400</td></tr>
            </tbody>
          </table></div>
          <p class="note">Estimaciones redondeadas al siguiente $100 de salario para un trabajador soltero sin deducciones antes de impuestos en Texas, con reglas de 2027. Tu resultado exacto depende de tu estado, estado civil fiscal y deducciones.</p>
          <p>En estados con impuesto sobre la renta, el salario bruto necesario es mayor. Con $2,000 netos cada dos semanas, un trabajador soltero en la ciudad de Nueva York necesitaría aproximadamente $69,000 de salario bruto, y en California alrededor de $65,500.</p>
        `,
      },
      {
        id: 'cuando-usar',
        title: 'Cuándo usar esta calculadora',
        html: `
          <ul class="check-list">
            <li><strong>Negociar una oferta:</strong> si necesitas un pago neto mínimo para cubrir tu presupuesto, sabrás qué salario bruto pedir.</li>
            <li><strong>Cambio de estado o ciudad:</strong> estima cuánto salario necesitas en un lugar con más impuestos para mantener tu mismo pago neto.</li>
            <li><strong>Meta de ahorro:</strong> calcula el bruto necesario para recibir una cantidad concreta después de impuestos.</li>
            <li><strong>Planificación de aumento:</strong> compara tu salario actual con el bruto necesario para tu meta neta.</li>
          </ul>
          <p>Si prefieres partir de tu salario actual, usa la <a href="/es/">calculadora de cheque de pago</a> o la <a href="/es/calculadora-de-aumento-de-sueldo/">calculadora de aumento de sueldo</a>.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto salario bruto necesito para recibir $2,000 netos cada dos semanas?',
        answer:
              'En Texas, para un trabajador soltero sin deducciones antes de impuestos, necesitas aproximadamente $62,000 de salario bruto anual en 2027. En un estado con impuesto sobre la renta, como Nueva York, necesitarías más (alrededor de $69,000 en NYC).',
      },
      {
        question: '¿Cómo se calcula el salario bruto a partir del pago neto?',
        answer:
          'La herramienta prueba salarios brutos y calcula el pago neto con el motor de impuestos de 2027 hasta que el neto alcanza tu objetivo. El resultado se redondea hacia arriba al siguiente $100 de salario. Los impuestos se calculan sobre montos anuales, sin deducciones antes de impuestos.',
      },
      {
        question: '¿La calculadora incluye deducciones antes de impuestos?',
        answer:
          'No. La estimación supone que no tienes 401(k), HSA/FSA ni primas de salud antes de impuestos. Si vas a tener esas deducciones, necesitarás un salario bruto mayor; puedes verificarlo en la calculadora de tu estado.',
      },
      {
        question: '¿Por qué el resultado se redondea al siguiente $100?',
        answer:
          'La herramienta redondea el salario bruto hacia arriba para asegurarse de que el pago neto estimado alcance tu meta, ya que los salarios suelen negociarse en cifras redondas. La diferencia exacta puede ser de unos pocos dólares.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Verifica tu pago neto con deducciones reales.' },
      { href: '/es/comparar-ofertas-de-trabajo/', label: 'Comparar ofertas', badge: 'OFERTAS', blurb: 'Compara dos salarios y estados.' },
      { href: '/es/calculadora-de-salario-por-hora/', label: 'Salario por hora', badge: 'HORA', blurb: 'Convierte una tarifa por hora a salario anual.' },
    ],
  },
  {
    slug: 'calculadora-de-salario-por-hora',
    tool: 'hourly-to-salary-calculator',
    path: '/es/calculadora-de-salario-por-hora/',
    title: 'Calculadora de salario por hora 2027 – Semanal, quincenal, mensual y anual',
    description:
      'Convierte una tarifa por hora en salario semanal, quincenal, mensual y anual para 2027. Agrega horas extra y mira el pago neto estimado después de impuestos.',
    h1: 'Calculadora de salario por hora',
    kicker: 'Mesa de pago por hora',
    heroLead:
      'Convierte tu tarifa por hora en pago semanal, quincenal, mensual y anual. Agrega horas extra y elige tu estado para ver cuánto queda después de impuestos en 2027.',
    heroFact: {
      value: '$52,000',
      label: '$25 por hora a 40 horas por semana durante 52 semanas',
      note: 'En Texas, un trabajador soltero sin deducciones conserva aproximadamente $44,030 al año.',
    },
    quickAnswer:
      '<p><strong>A $25 por hora, 40 horas por semana y 52 semanas al año, tu salario bruto es de $52,000</strong> ($1,000 por semana, $2,000 cada dos semanas o $4,333.33 al mes). Un trabajador soltero en Texas sin deducciones antes de impuestos recibe aproximadamente <strong>$44,030 netos al año</strong>, o $1,693.46 cada dos semanas, después del impuesto federal, Seguro Social y Medicare.</p>',
    sections: [
      {
        id: 'formula-salario-por-hora',
        title: 'Fórmula para convertir pago por hora a salario anual',
        html: `
          <p>La fórmula es: <strong>tarifa por hora × horas por semana × semanas trabajadas al año</strong>. Para tiempo completo: tarifa × 40 × 52 = tarifa × 2,080.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Semanal</strong>Tarifa × horas por semana. A $25 y 40 horas: $1,000 brutos por semana.</div>
            <div class="check-card"><strong>Cada dos semanas</strong>Pago semanal × 2. A $25 y 40 horas: $2,000 cada dos semanas (26 cheques al año).</div>
            <div class="check-card"><strong>Mensual</strong>Salario anual ÷ 12. $52,000 al año son $4,333.33 al mes.</div>
            <div class="check-card"><strong>Anual</strong>Tarifa × 2,080. A $25 por hora: $52,000 al año antes de impuestos.</div>
          </div>
        `,
      },
      {
        id: 'tabla-tarifas-hora',
        title: 'Tabla de tarifas por hora a salario anual',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Tarifa por hora</th><th>Por semana</th><th>Cada 2 semanas</th><th>Por mes</th><th>Por año</th></tr></thead>
            <tbody>
              <tr><td>$15.00</td><td class="num">$600</td><td class="num">$1,200</td><td class="num">$2,600</td><td class="num">$31,200</td></tr>
              <tr><td>$20.00</td><td class="num">$800</td><td class="num">$1,600</td><td class="num">$3,466.67</td><td class="num">$41,600</td></tr>
              <tr><td>$25.00</td><td class="num">$1,000</td><td class="num">$2,000</td><td class="num">$4,333.33</td><td class="num">$52,000</td></tr>
              <tr><td>$30.00</td><td class="num">$1,200</td><td class="num">$2,400</td><td class="num">$5,200</td><td class="num">$62,400</td></tr>
              <tr><td>$40.00</td><td class="num">$1,600</td><td class="num">$3,200</td><td class="num">$6,933.33</td><td class="num">$83,200</td></tr>
              <tr><td>$50.00</td><td class="num">$2,000</td><td class="num">$4,000</td><td class="num">$8,666.67</td><td class="num">$104,000</td></tr>
            </tbody>
          </table></div>
          <p class="note">Sueldo bruto a 40 horas semanales y 52 semanas. No incluye horas extra ni deducciones. Para una tabla más completa, lee la <a href="/es/guias/tabla-de-salario-por-hora/">tabla de salario por hora 2027</a>.</p>
        `,
      },
      {
        id: 'horas-extra-y-neto',
        title: 'Horas extra y pago neto después de impuestos',
        html: `
          <p>La mayoría de los trabajadores por hora cubiertos por la ley federal FLSA reciben <strong>1.5 veces su tarifa regular</strong> por horas trabajadas más de 40 en una semana. Si agregas horas extra en la calculadora, se suman al sueldo bruto y a la retención como salario ordinario.</p>
          <p>El pago neto depende de tu estado, estado civil fiscal y deducciones. La calculadora usa pago quincenal, sin deducciones antes de impuestos, y las reglas de 2027 de tu estado.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto son $25 por hora al año?',
        answer:
          'A 40 horas por semana y 52 semanas, $25 por hora son $52,000 al año antes de impuestos, o $2,000 cada dos semanas. En Texas, un trabajador soltero sin deducciones recibe aproximadamente $44,030 netos al año.',
      },
      {
        question: '¿Cómo convierto mi salario anual a tarifa por hora?',
        answer:
          'Divide el salario anual entre 2,080 para una jornada completa de 40 horas por semana durante 52 semanas. Por ejemplo, $60,000 al año equivale a unos $28.85 por hora. Si trabajas menos horas o tomas semanas sin pago, usa tus horas reales.',
      },
      {
        question: '¿Las horas extra se pagan a 1.5 veces?',
        answer:
          'La mayoría de los empleados por hora cubiertos por la ley federal FLSA reciben 1.5 veces su tarifa regular por las horas que superan 40 en una semana de trabajo. Pueden existir reglas estatales más favorables; confirma con tu empleador.',
      },
      {
        question: '¿Cuánto queda de $15 por hora después de impuestos?',
        answer:
          'A 40 horas por semana, $15 por hora son $31,200 brutos al año. En Texas, un trabajador soltero sin deducciones conserva aproximadamente $27,317.20 netos al año, o $1,050.66 cada dos semanas, después del impuesto federal, Seguro Social y Medicare.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/guias/tabla-de-salario-por-hora/', label: 'Tabla de salario por hora', badge: 'GUÍA', blurb: 'De $15 a $60 por hora al año.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Agrega deducciones y W-4 a tu pago neto.' },
      { href: '/es/calculadora-de-aumento-de-sueldo/', label: 'Aumento de sueldo', badge: 'AUMENTO', blurb: 'Mira cuánto más recibes después de impuestos.' },
    ],
  },
  {
    slug: 'calculadora-de-aumento-de-sueldo',
    tool: 'pay-raise-calculator',
    path: '/es/calculadora-de-aumento-de-sueldo/',
    title: 'Calculadora de aumento de sueldo 2027 – Cuánto más recibes después de impuestos',
    description:
      'Calcula un aumento de sueldo de 2027 como porcentaje o monto en dólares y mira cuánto más de pago neto recibes al año y por cheque después de impuestos.',
    h1: 'Calculadora de aumento de sueldo',
    kicker: 'Mesa de aumentos',
    heroLead:
      'Un aumento de 10% no se convierte en 10% más en tu cuenta: los impuestos se llevan una parte. Calcula el aumento como porcentaje o en dólares y mira cuánto llega realmente a tu pago neto.',
    heroFact: {
      value: '+$4,821',
      label: 'Más de pago neto al año con un aumento del 10% sobre $60,000 en Texas',
      note: 'Soltero, pago quincenal, sin deducciones antes de impuestos. El nuevo salario es $66,000.',
    },
    quickAnswer:
      '<p><strong>Un aumento del 10% sobre $60,000 en Texas suma $6,000 de salario bruto y deja aproximadamente $4,821 más de pago neto al año</strong> —unos $185.43 más por cheque quincenal— para un trabajador soltero sin deducciones antes de impuestos. El nuevo salario es de $66,000. Te quedas con alrededor del 80% del aumento después de impuestos federales y FICA; Texas no tiene impuesto estatal sobre la renta.</p>',
    sections: [
      {
        id: 'como-calcular-aumento',
        title: 'Cómo se calcula el valor neto de un aumento',
        html: `
          <p>Un aumento cambia tu salario bruto y tu retención. La calculadora compara tu situación antes y después del aumento con el mismo estado civil fiscal, estado y frecuencia de pago.</p>
          <ol class="steps">
            <li><strong>Escribe tu salario anual actual</strong> y elige si el aumento es un porcentaje o un monto en dólares.</li>
            <li><strong>Escribe el aumento:</strong> por ejemplo 10% o $6,000 al año.</li>
            <li><strong>Elige tu estado, frecuencia de pago y estado civil fiscal.</strong></li>
            <li><strong>Revisa el aumento de pago neto:</strong> la calculadora muestra cuánto más recibes al año y por cheque, además de tu nuevo salario.</li>
          </ol>
          <p>El aumento neto es menor que el bruto porque el salario adicional se grava a tu tasa marginal federal, estatal y de FICA. La parte que se queda contigo depende de tu estado y nivel de ingreso.</p>
        `,
      },
      {
        id: 'ejemplos-aumentos',
        title: 'Ejemplos de aumentos sobre $60,000 en Texas',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Aumento</th><th>Nuevo salario</th><th>Aumento bruto anual</th><th>Más pago neto al año</th><th>Más por cheque (quincenal)</th></tr></thead>
            <tbody>
              <tr><td>5%</td><td class="num">$63,000</td><td class="num">$3,000</td><td class="num">$2,410.50</td><td class="num">$92.71</td></tr>
              <tr><td>7%</td><td class="num">$64,200</td><td class="num">$4,200</td><td class="num">$3,374.70</td><td class="num">$129.80</td></tr>
              <tr><td>10%</td><td class="num">$66,000</td><td class="num">$6,000</td><td class="num">$4,821.00</td><td class="num">$185.43</td></tr>
              <tr><td>15%</td><td class="num">$69,000</td><td class="num">$9,000</td><td class="num">$7,194.00</td><td class="num">$276.69</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, pago cada dos semanas, sin deducciones antes de impuestos, Texas (sin impuesto estatal sobre la renta), reglas de 2027. Redondeo al centavo.</p>
        `,
      },
      {
        id: 'aumento-nunca-baja-neto',
        title: '¿Un aumento puede reducir mi pago neto?',
        html: `
          <p>No. Un aumento nunca reduce tu pago neto. Solo la parte adicional de tu salario se grava a una tasa marginal más alta; el resto de tu ingreso sigue pagando impuestos a las mismas tasas. En la calculadora siempre verás un aumento neto positivo.</p>
          <p>Dicho eso, el porcentaje del aumento que conservas puede variar. En ingresos más altos, una parte mayor del aumento se grava a tasas federales más altas y, en algunos estados, la retención estatal también sube de tramo. Aun así, cada dólar adicional de salario bruto deja más dinero en tu bolsillo.</p>
          <div class="callout"><div><p><strong>Negociación:</strong> si quieres un aumento neto específico, usa la <a href="/es/calculadora-de-pago-neto-deseado/">calculadora de pago neto deseado</a> para estimar el salario bruto necesario.</p></div></div>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto queda de un aumento del 10% sobre $60,000?',
        answer:
          'En Texas, un aumento del 10% sobre $60,000 suma $6,000 brutos y deja aproximadamente $4,821 más de pago neto al año, o unos $185.43 más por cheque quincenal, para un trabajador soltero sin deducciones antes de impuestos. El nuevo salario es de $66,000.',
      },
      {
        question: '¿Un aumento de sueldo se grava a una tasa más alta?',
        answer:
          'Solo la parte del aumento que cae en un tramo superior se grava a esa tasa más alta. Tu salario anterior sigue pagando las mismas tasas. Por eso el aumento neto es menor que el bruto, pero nunca negativo.',
      },
      {
        question: '¿Cómo pido un aumento en dólares en lugar de porcentaje?',
        answer:
          'En la calculadora elige “Monto en dólares” y escribe el aumento anual que quieres, por ejemplo $5,000. La herramienta muestra el nuevo salario, el aumento bruto y el aumento neto anual y por cheque.',
      },
      {
        question: '¿El aumento cambia la retención de mi bono o de mi 401(k)?',
        answer:
          'Un aumento eleva tu salario regular y puede cambiar la retención de impuestos y el límite del 401(k) si aportas un porcentaje. La calculadora de aumento usa el mismo estado civil fiscal, estado y sin deducciones antes de impuestos antes y después del aumento.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/calculadora-de-pago-neto-deseado/', label: 'Pago neto deseado', badge: 'META', blurb: 'Calcula el bruto necesario para tu meta neta.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Verifica tu nuevo pago neto con deducciones.' },
      { href: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)', blurb: 'Efecto de tu aportación en el pago neto.' },
    ],
  },
  {
    slug: 'calculadora-de-impuestos-1099',
    tool: '1099-tax-calculator',
    path: '/es/calculadora-de-impuestos-1099/',
    title: 'Calculadora de impuestos 1099 2027 – Trabajo independiente y pagos trimestrales',
    description:
      'Calcula el impuesto de trabajo independiente, el impuesto federal y estatal sobre la renta y el pago trimestral estimado para ingresos 1099 en 2027.',
    h1: 'Calculadora de impuestos 1099',
    kicker: 'Mesa 1099',
    heroLead:
      'Si trabajas por tu cuenta, nadie retiene impuestos de tu pago. Escribe tu ganancia neta para estimar el impuesto de trabajo independiente, el impuesto sobre la renta y cuánto apartar cada trimestre en 2027.',
    heroFact: {
      value: '$6,369.33',
      label: 'Pago trimestral estimado con $100,000 de ganancia neta en Texas',
      note: 'Impuesto total anual de aproximadamente $25,477.30; ganancia después de impuestos de $74,522.70.',
    },
    quickAnswer:
      '<p><strong>Con $100,000 de ganancia neta de trabajo independiente en Texas, el impuesto total estimado de 2027 es de aproximadamente $25,477.30</strong>, o unos <strong>$6,369.33 por trimestre</strong>. Eso incluye el impuesto de trabajo independiente (Seguro Social y Medicare) y el impuesto federal sobre la renta; Texas no tiene impuesto estatal sobre la renta. La ganancia después de impuestos es de unos $74,522.70.</p>',
    sections: [
      {
        id: 'como-funciona-1099',
        title: 'Cómo funcionan los impuestos 1099 en 2027',
        html: `
          <p>Los trabajadores independientes pagan dos tipos principales de impuesto federal:</p>
          <div class="check-grid">
            <div class="check-card"><strong>Impuesto de trabajo independiente</strong>15.3% sobre el 92.35% de la ganancia neta: 12.4% de Seguro Social (hasta la base de $192,300) y 2.9% de Medicare. Puedes deducir la mitad de este impuesto en tu declaración federal.</div>
            <div class="check-card"><strong>Impuesto federal sobre la renta</strong>Tramos progresivos de 10% a 37% sobre la ganancia neta después de la deducción estándar y la mitad del impuesto de trabajo independiente.</div>
            <div class="check-card"><strong>Impuesto estatal y local</strong>Depende del estado donde vives o trabajas. La calculadora aplica las reglas estatales de 2027 de tu selección.</div>
            <div class="check-card"><strong>Pagos trimestrales</strong>Si esperas deber $1,000 o más al año, el IRS requiere pagos estimados trimestrales, normalmente el 15 de abril, 15 de junio, 15 de septiembre y 15 de enero.</div>
          </div>
        `,
      },
      {
        id: 'ejemplos-1099',
        title: 'Ejemplos de impuestos 1099 para 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Ganancia neta</th><th>Impuesto de trabajo independiente</th><th>Impuesto federal sobre la renta</th><th>Impuesto total (Texas)</th><th>Después de impuestos</th></tr></thead>
            <tbody>
              <tr><td>$50,000</td><td class="num">$7,064.78</td><td class="num">$3,328.11</td><td class="num">$10,392.89</td><td class="num">$39,607.11</td></tr>
              <tr><td>$75,000</td><td class="num">$10,597.16</td><td class="num">$6,236.31</td><td class="num">$16,833.47</td><td class="num">$58,166.53</td></tr>
              <tr><td>$100,000</td><td class="num">$14,129.55</td><td class="num">$11,347.75</td><td class="num">$25,477.30</td><td class="num">$74,522.70</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, sin otros salarios W-2, sin deducciones detalladas ni créditos, sin deducción QBI, Texas (sin impuesto estatal sobre la renta), reglas de 2027. Los montos pueden variar según tu situación y deducciones.</p>
          <p>En un estado con impuesto sobre la renta, el impuesto total es mayor. Por ejemplo, en la ciudad de Nueva York, una ganancia neta de $100,000 tiene un impuesto total estimado de aproximadamente $33,686.14 y un pago trimestral de unos $8,421.54.</p>
        `,
      },
      {
        id: 'planificar-impuestos-1099',
        title: 'Cómo planificar y apartar impuestos',
        html: `
          <ul class="check-list">
            <li><strong>Aparta un porcentaje de cada pago:</strong> una regla común es guardar entre 25% y 35% de cada depósito para impuestos, según tu estado e ingreso.</li>
            <li><strong>Paga trimestralmente:</strong> usa el monto trimestral de la calculadora como guía y verifica si necesitas el Formulario 1040-ES.</li>
            <li><strong>Registra tus gastos del negocio:</strong> solo se grava la ganancia neta después de gastos ordinarios y necesarios del negocio.</li>
            <li><strong>Considera deducciones de retiro:</strong> un SEP IRA o Solo 401(k) puede reducir el ingreso gravable; consulta a un profesional.</li>
            <li><strong>Revisa tu estado:</strong> algunos estados no permiten deducciones federales completas o cobran impuestos locales adicionales.</li>
          </ul>
          <div class="callout"><div><p><strong>No es asesoría fiscal:</strong> esta calculadora ofrece una estimación educativa. Las reglas de trabajo independiente, deducciones y créditos pueden cambiar mucho tu resultado real. Consulta a un contador o profesional fiscal.</p></div></div>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto impuesto paga un trabajador independiente con $100,000 en 2027?',
        answer:
          'En Texas, un trabajador soltero con $100,000 de ganancia neta y sin otros ingresos tiene un impuesto total estimado de aproximadamente $25,477.30 en 2027, incluyendo impuesto de trabajo independiente e impuesto federal sobre la renta. El pago trimestral estimado es de unos $6,369.33.',
      },
      {
        question: '¿Qué es el impuesto de trabajo independiente?',
        answer:
          'Es el impuesto de Seguro Social y Medicare para trabajadores por cuenta propia: 15.3% sobre el 92.35% de la ganancia neta. Cubre la parte del empleado y del empleador. Puedes deducir la mitad de este impuesto en tu declaración federal.',
      },
      {
        question: '¿Cuándo se pagan los impuestos trimestrales?',
        answer:
          'Los pagos estimados del IRS suelen vencer el 15 de abril, 15 de junio, 15 de septiembre y 15 de enero del año siguiente. Si esperas deber $1,000 o más al presentar tu declaración, debes hacer pagos trimestrales para evitar multas.',
      },
      {
        question: '¿La calculadora incluye deducción QBI o créditos?',
        answer:
          'No. La estimación usa la deducción estándar, la mitad del impuesto de trabajo independiente y las reglas estatales de 2027, sin deducción QBI, deducciones detalladas, créditos ni otros ingresos salvo los salarios W-2 que agregues. Un profesional puede calcular una estimación más precisa.',
      },
    ],
    sources: [
      ...FEDERAL,
      { label: 'IRS: impuestos de trabajo independiente', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes' },
      { label: 'IRS: pagos de impuestos estimados', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes' },
    ],
    related: [
      { href: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)', blurb: 'Ahorro de impuestos con aportaciones al retiro.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Compara un cheque W-2 con el pago 1099.' },
      { href: '/es/calculadora-de-pago-neto-deseado/', label: 'Pago neto deseado', badge: 'META', blurb: 'Calcula el bruto necesario para tu meta neta.' },
    ],
  },
  {
    slug: 'calculadora-de-costo-de-empleador',
    tool: 'employer-payroll-tax-calculator',
    path: '/es/calculadora-de-costo-de-empleador/',
    title: 'Calculadora de costo de empleador 2027 – Sueldo más impuestos de nómina',
    description:
      'Calcula el costo real de un empleado en 2027: salario más Seguro Social, Medicare, FUTA y desempleo estatal (SUI).',
    h1: 'Calculadora de costo de empleador',
    kicker: 'Mesa de empleadores',
    heroLead:
      'El costo de un empleado es más que su salario. Escribe el sueldo y la tasa estatal de desempleo para ver el Seguro Social, Medicare, FUTA y SUI que el empleador paga además del sueldo.',
    heroFact: {
      value: '$81,022.50',
      label: 'Costo anual total de un empleado con $75,000 de salario',
      note: 'Incluye Seguro Social y Medicare del empleador, FUTA y SUI de ejemplo al 2.7% sobre $9,000.',
    },
    quickAnswer:
      '<p><strong>Un empleado con $75,000 de salario cuesta aproximadamente $81,022.50 al año</strong> cuando el empleador paga Seguro Social y Medicare (7.65%), FUTA federal (0.6% sobre los primeros $7,000) y SUI estatal de ejemplo (2.7% sobre $9,000). Eso son unos $6,022.50 en impuestos de nómina del empleador, aproximadamente 8.0% de recargo sobre el salario.</p>',
    sections: [
      {
        id: 'impuestos-empleador',
        title: 'Qué impuestos de nómina paga el empleador en 2027',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Seguro Social del empleador</strong>6.2% de los salarios hasta $192,300, igual que la parte del empleado.</div>
            <div class="check-card"><strong>Medicare del empleador</strong>1.45% de todos los salarios, sin límite. No hay parte del empleador del Medicare adicional.</div>
            <div class="check-card"><strong>FUTA federal</strong>6.0% sobre los primeros $7,000 de salarios, con crédito estatal completo de hasta 5.4%, para una tasa neta típica de 0.6% ($42 por empleado).</div>
            <div class="check-card"><strong>SUI estatal</strong>Tasa y base salarial dependen del estado y del historial de experiencia de la empresa. La calculadora usa 2.7% sobre $9,000 como ejemplo editable.</div>
          </div>
        `,
      },
      {
        id: 'ejemplo-costo-empleador',
        title: 'Ejemplo de costo anual de un empleado',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Costo anual</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td>Salario bruto</td><td class="num">$75,000.00</td></tr>
              <tr><td>Seguro Social del empleador (6.2%)</td><td class="num">$4,650.00</td></tr>
              <tr><td>Medicare del empleador (1.45%)</td><td class="num">$1,087.50</td></tr>
              <tr><td>FUTA (0.6% sobre los primeros $7,000)</td><td class="num">$42.00</td></tr>
              <tr><td>Desempleo estatal (SUI 2.7% sobre $9,000)</td><td class="num">$243.00</td></tr>
              <tr class="is-total"><td>Costo total del empleador</td><td class="num">$81,022.50</td></tr>
            </tbody>
          </table></div>
          <p class="note">Ejemplo con tasa SUI de 2.7% sobre una base de $9,000 y FUTA con crédito estatal completo. No incluye compensación laboral, seguro médico, aportaciones al retiro ni otros beneficios.</p>
          <p>Los costos mensuales y trimestrales se muestran en la calculadora. Para presupuestar, recuerda que el SUI suele aplicarse solo a los primeros miles de dólares de cada empleado, mientras que el Seguro Social y Medicare continúan hasta sus propios límites.</p>
        `,
      },
      {
        id: 'costos-adicionales-empleador',
        title: 'Costos que no incluye la calculadora',
        html: `
          <ul class="check-list">
            <li><strong>Compensación laboral:</strong> varía por estado e industria y suele ser un porcentaje de la nómina.</li>
            <li><strong>Beneficios de salud:</strong> la parte del empleador del seguro médico puede ser un gasto importante.</li>
            <li><strong>Aportación al retiro:</strong> si el empleador iguala aportaciones del 401(k), ese monto se suma al costo.</li>
            <li><strong>Seguro de vida e incapacidad:</strong> beneficios opcionales o requeridos según el estado.</li>
            <li><strong>Costos administrativos:</strong> software de nómina, tiempo de recursos humanos y cumplimiento.</li>
          </ul>
          <p>Para estimar el pago neto que recibe el empleado, usa la <a href="/es/">calculadora de cheque de pago</a> de su estado.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto cuesta un empleado con $75,000 de salario en 2027?',
        answer:
          'Con una tasa SUI de ejemplo de 2.7% sobre $9,000 y FUTA con crédito estatal completo, un empleado de $75,000 cuesta aproximadamente $81,022.50 al año: $75,000 de salario más $4,650 de Seguro Social, $1,087.50 de Medicare, $42 de FUTA y $243 de SUI.',
      },
      {
        question: '¿Qué es FUTA y cuánto paga el empleador?',
        answer:
          'FUTA es el impuesto federal de desempleo. La tasa bruta es 6.0% sobre los primeros $7,000 de salarios por empleado, pero la mayoría de los empleadores reciben un crédito estatal de hasta 5.4%, lo que deja una tasa neta típica de 0.6% o $42 por empleado al año. Algunos estados con préstamos federales pueden tener una reducción de crédito.',
      },
      {
        question: '¿Qué tasa de SUI debo usar?',
        answer:
          'La tasa de SUI depende del estado, la industria y el historial de desempleo de tu empresa. La calculadora usa 2.7% sobre $9,000 como ejemplo genérico; reemplázala con la tasa y base salarial de tu aviso estatal para una estimación realista.',
      },
      {
        question: '¿El empleador paga Seguro Social y Medicare además del salario?',
        answer:
          'Sí. El empleador paga 6.2% de Seguro Social hasta $192,300 y 1.45% de Medicare sobre todos los salarios, además de retener las partes del empleado de su cheque. Esa contribución del empleador es un costo adicional para la empresa.',
      },
    ],
    sources: [
      ...FEDERAL,
      { label: 'IRS: Formulario 940 y FUTA', url: 'https://www.irs.gov/forms-pubs/about-form-940' },
    ],
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Mira el pago neto del empleado.' },
      { href: '/es/calculadora-de-impuestos-1099/', label: 'Impuestos 1099', badge: '1099', blurb: 'Compara el costo de un contratista independiente.' },
      { href: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)', blurb: 'Ahorro de impuestos y pago neto.' },
    ],
  },
  {
    slug: 'calculadora-de-401k',
    tool: '401k-calculator',
    path: '/es/calculadora-de-401k/',
    title: 'Calculadora de 401(k) 2027 – Ahorro de impuestos y pago neto',
    description:
      'Calcula cuánto baja tu pago neto con una aportación al 401(k) tradicional y cuánto ahorras en impuestos en 2027.',
    h1: 'Calculadora de 401(k)',
    kicker: 'Mesa de retiro',
    heroLead:
      'Aportar a un 401(k) tradicional reduce tu impuesto sobre la renta, pero también reduce tu cheque. Escribe tu porcentaje de aportación para ver el ahorro de impuestos y el cambio en tu pago neto de 2027.',
    heroFact: {
      value: '$360',
      label: 'Impuesto ahorrado con una aportación del 5% sobre $60,000 en Texas',
      note: 'Aportación anual de $3,000. El pago neto baja de $50,458 a $47,818 al año.',
    },
    quickAnswer:
      '<p><strong>Una aportación del 5% a un 401(k) tradicional sobre un salario de $60,000 en Texas son $3,000 al año</strong> ($115.38 por cheque quincenal). El ahorro estimado de impuesto federal sobre la renta es de aproximadamente <strong>$360 al año</strong>. Tu pago neto baja de $50,458 a $47,818 al año —una reducción de $2,640— porque $3,000 van a tu retiro y $360 se quedan contigo como menor retención. Texas no tiene impuesto estatal sobre la renta.</p>',
    sections: [
      {
        id: 'como-funciona-401k',
        title: 'Cómo funciona una aportación al 401(k) en tu cheque',
        html: `
          <p>Una aportación al <strong>401(k) tradicional</strong> se toma de tu salario antes del impuesto federal sobre la renta (y de la mayoría de los impuestos estatales). Eso reduce tu salario gravable y el impuesto que se retiene en cada cheque. No reduce el Seguro Social ni Medicare.</p>
          <div class="check-grid">
            <div class="check-card"><strong>Límite 2027</strong>El límite de aportación del empleado es de $25,500. Las aportaciones adicionales para mayores de 50 años son aparte y no se modelan aquí.</div>
            <div class="check-card"><strong>Ahorro de impuestos</strong>Tu ahorro es la aportación multiplicada por tu tasa marginal de impuesto sobre la renta. En un tramo federal del 12%, $3,000 ahorran $360.</div>
            <div class="check-card"><strong>Pago neto</strong>Tu cheque baja por la aportación menos el impuesto que ya no se retiene. El dinero aportado sigue siendo tuyo, pero queda invertido para el retiro.</div>
            <div class="check-card"><strong>Roth vs. tradicional</strong>Roth 401(k) se aporta después de impuestos: no reduce la retención de hoy.</div>
          </div>
        `,
      },
      {
        id: 'ejemplos-401k',
        title: 'Ejemplos de aportación al 401(k) sobre $60,000',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Aportación</th><th>Monto anual</th><th>Impuesto ahorrado (Texas)</th><th>Pago neto antes</th><th>Pago neto después</th></tr></thead>
            <tbody>
              <tr><td>3%</td><td class="num">$1,800</td><td class="num">$216</td><td class="num">$50,458</td><td class="num">$48,874</td></tr>
              <tr><td>5%</td><td class="num">$3,000</td><td class="num">$360</td><td class="num">$50,458</td><td class="num">$47,818</td></tr>
              <tr><td>10%</td><td class="num">$6,000</td><td class="num">$720</td><td class="num">$50,458</td><td class="num">$45,178</td></tr>
              <tr><td>15%</td><td class="num">$9,000</td><td class="num">$1,080</td><td class="num">$50,458</td><td class="num">$42,538</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, pago cada dos semanas, sin otras deducciones, Texas (sin impuesto estatal sobre la renta), reglas de 2027. El ahorro de impuestos se calcula con el motor de 2027 y puede variar según tu estado y tramo.</p>
        `,
      },
      {
        id: 'elegir-porcentaje-401k',
        title: 'Cómo elegir tu porcentaje de aportación',
        html: `
          <ul class="check-list">
            <li><strong>Primero captura la aportación del empleador:</strong> si tu empleador iguala hasta cierto porcentaje, aportar al menos ese porcentaje es dinero gratis.</li>
            <li><strong>Revisa tu presupuesto:</strong> usa el pago neto después de la aportación para saber cuánto puedes aportar sin afectar tus gastos.</li>
            <li><strong>Vigila el límite anual:</strong> si aportas mucho, tus aportaciones se detendrán al llegar a $25,500 en 2027.</li>
            <li><strong>Estados sin conformidad:</strong> Pensilvania no permite deducir el 401(k) para su impuesto estatal; California no permite deducir HSA. Revisa la página de tu estado.</li>
          </ul>
          <p>Para ver el efecto combinado con otras deducciones, usa la <a href="/es/">calculadora de cheque de pago</a> de tu estado y abre “Deducciones y datos del W-4”.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto ahorro en impuestos con 5% en el 401(k) sobre $60,000?',
        answer:
          'En Texas, un trabajador soltero con $60,000 que aporta 5% al 401(k) tradicional aporta $3,000 al año y ahorra aproximadamente $360 de impuesto federal sobre la renta. Texas no tiene impuesto estatal sobre la renta. Tu pago neto baja de $50,458 a $47,818 al año.',
      },
      {
        question: '¿El 401(k) reduce el Seguro Social y Medicare?',
        answer:
          'No. Las aportaciones al 401(k) tradicional reducen el impuesto federal sobre la renta y el de la mayoría de los estados, pero no reducen FICA (Seguro Social y Medicare). Las primas de salud de la Sección 125 y HSA/FSA sí reducen FICA.',
      },
      {
        question: '¿Cuál es el límite de aportación al 401(k) en 2027?',
        answer:
          'El límite de aportación del empleado para 2027 es de $25,500. Las aportaciones adicionales para mayores de 50 años son aparte. La calculadora limita la aportación a $25,500 si tu porcentaje supera el límite.',
      },
      {
        question: '¿La aportación del empleador cuenta en mi pago neto?',
        answer:
          'No. La calculadora solo modela tu aportación como empleado. La aportación del empleador es dinero adicional que tu empresa deposita en tu cuenta de retiro y no sale de tu cheque ni se incluye en el pago neto mostrado.',
      },
    ],
    sources: FEDERAL,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Agrega tu 401(k) y otras deducciones al cheque.' },
      { href: '/es/calculadora-de-aumento-de-sueldo/', label: 'Aumento de sueldo', badge: 'AUMENTO', blurb: 'Cuánto más recibes después de impuestos.' },
      { href: '/es/calculadora-de-impuestos-1099/', label: 'Impuestos 1099', badge: '1099', blurb: 'Alternativa de retiro para independientes.' },
    ],
  },
];

export function getEsTool(slug: string): EsToolData | undefined {
  return ES_TOOLS.find((tool) => tool.slug === slug);
}
