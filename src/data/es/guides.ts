import type { FaqItem, PageSection, SourceLink } from '../types';

export interface EsGuideData {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  heroLead: string;
  quickAnswer: string;
  sections: PageSection[];
  faqs: FaqItem[];
  sources: SourceLink[];
  related: { href: string; label: string; badge: string; blurb: string }[];
}

const FEDERAL_ES: SourceLink[] = [
  { label: 'Publicación 15-T del IRS (2027)', url: 'https://www.irs.gov/publications/p15t' },
  { label: 'Administración del Seguro Social: base de contribución 2027', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
  { label: 'Formulario W-4 del IRS (2027)', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
];

export const ES_GUIDES: EsGuideData[] = [
  {
    slug: 'tabla-de-salario-por-hora',
    path: '/es/guias/tabla-de-salario-por-hora/',
    title: 'Tabla de salario por hora 2027 – De $15 a $60 por hora al año',
    description:
      'Tabla de salario por hora para 2027: convierte $15, $20, $25, $30, $40 o $60 por hora en pago semanal, quincenal, mensual y anual, con ejemplos de sueldo neto.',
    h1: 'Tabla de salario por hora (2027)',
    kicker: 'Guía / Pago por hora',
    heroLead:
      '¿Cuánto es $25 por hora al año? Usa esta tabla de 2027 para convertir tarifas por hora comunes en pago semanal, quincenal, mensual y anual, y luego ver cuánto llega a tu cuenta después de impuestos.',
    quickAnswer:
      '<p><strong>A 40 horas por semana, $25 por hora son $52,000 al año</strong> ($4,333.33 al mes o $2,000 cada dos semanas). $15 por hora son $31,200; $20 son $41,600; $30 son $62,400 y $40 son $83,200. Después de impuestos, un trabajador soltero en Texas que gana $25 por hora recibe aproximadamente <strong>$44,030 al año</strong>.</p>',
    sections: [
      {
        id: 'tabla-salario-por-hora-2027',
        title: 'Tabla de salario por hora para 2027',
        html: `
          <p>Todas las cifras siguientes suponen una jornada completa de <strong>40 horas por semana durante 52 semanas</strong> —2,080 horas al año— y son sueldo bruto antes de impuestos y deducciones.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Tarifa por hora</th><th>Por semana</th><th>Cada 2 semanas</th><th>Por mes</th><th>Por año</th></tr></thead>
            <tbody>
              <tr><td>$15.00</td><td class="num">$600</td><td class="num">$1,200</td><td class="num">$2,600.00</td><td class="num">$31,200</td></tr>
              <tr><td>$18.00</td><td class="num">$720</td><td class="num">$1,440</td><td class="num">$3,120.00</td><td class="num">$37,440</td></tr>
              <tr><td>$20.00</td><td class="num">$800</td><td class="num">$1,600</td><td class="num">$3,466.67</td><td class="num">$41,600</td></tr>
              <tr><td>$25.00</td><td class="num">$1,000</td><td class="num">$2,000</td><td class="num">$4,333.33</td><td class="num">$52,000</td></tr>
              <tr><td>$30.00</td><td class="num">$1,200</td><td class="num">$2,400</td><td class="num">$5,200.00</td><td class="num">$62,400</td></tr>
              <tr><td>$35.00</td><td class="num">$1,400</td><td class="num">$2,800</td><td class="num">$6,066.67</td><td class="num">$72,800</td></tr>
              <tr><td>$40.00</td><td class="num">$1,600</td><td class="num">$3,200</td><td class="num">$6,933.33</td><td class="num">$83,200</td></tr>
              <tr><td>$50.00</td><td class="num">$2,000</td><td class="num">$4,000</td><td class="num">$8,666.67</td><td class="num">$104,000</td></tr>
              <tr><td>$60.00</td><td class="num">$2,400</td><td class="num">$4,800</td><td class="num">$10,400.00</td><td class="num">$124,800</td></tr>
            </tbody>
          </table></div>
          <p class="note">Solo sueldo bruto, antes de horas extra, impuestos, primas de salud o aportaciones al 401(k). El pago mensual es el anual dividido entre 12; el quincenal es el anual dividido entre 26.</p>
        `,
      },
      {
        id: 'como-convertir-por-hora-a-salario',
        title: 'Cómo convertir el pago por hora a salario anual',
        html: `
          <p>La fórmula es sencilla: <strong>tarifa por hora × horas por semana × semanas trabajadas al año</strong>. Para tiempo completo es tarifa × 40 × 52, o tarifa × 2,080. Si trabajas 30 horas por semana, usa 30 en lugar de 40. Si tomas dos semanas sin pago, usa 50 semanas.</p>
          <p>Para ir al revés —de salario anual a pago por hora— divide el salario anual entre 2,080. Un salario de $60,000 equivale a unos $28.85 por hora a tiempo completo. Usa nuestra <a href="/es/">calculadora de cheque de pago</a> para ver el sueldo neto estimado de tu estado, o cambia a “Por hora” en la calculadora para agregar horas extra.</p>
          <div class="callout"><div><p><strong>Salario vs. por hora:</strong> un trabajo por hora te paga por las horas trabajadas y normalmente paga 1.5 veces la tarifa después de 40 horas semanales. Un trabajo asalariado paga una cantidad fija al año y puede estar exento de horas extra. Compara el paquete completo, no solo el equivalente por hora.</p></div></div>
        `,
      },
      {
        id: 'pago-por-hora-despues-de-impuestos',
        title: 'Pago por hora después de impuestos: ejemplos de Texas para 2027',
        html: `
          <p>El sueldo bruto no es lo que llega a tu cuenta. Así queda un trabajador soltero sin deducciones antes de impuestos en <strong>Texas</strong>, que no tiene impuesto estatal sobre la renta, usando solo las reglas federales de 2027:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Tarifa por hora</th><th>Sueldo bruto anual</th><th>Impuesto federal + FICA</th><th>Sueldo neto anual</th><th>Cada 2 semanas</th></tr></thead>
            <tbody>
              <tr><td>$15.00</td><td class="num">$31,200</td><td class="num">$3,882.80</td><td class="num">$27,317.20</td><td class="num">$1,050.66</td></tr>
              <tr><td>$20.00</td><td class="num">$41,600</td><td class="num">$5,926.40</td><td class="num">$35,673.60</td><td class="num">$1,372.06</td></tr>
              <tr><td>$25.00</td><td class="num">$52,000</td><td class="num">$7,970.00</td><td class="num">$44,030.00</td><td class="num">$1,693.46</td></tr>
              <tr><td>$30.00</td><td class="num">$62,400</td><td class="num">$10,013.60</td><td class="num">$52,386.40</td><td class="num">$2,014.86</td></tr>
              <tr><td>$40.00</td><td class="num">$83,200</td><td class="num">$15,558.30</td><td class="num">$67,641.70</td><td class="num">$2,601.60</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, 40 horas por semana, 52 semanas, sin horas extra ni deducciones, reglas federales de 2027. En un estado con impuesto sobre la renta, el sueldo neto es menor.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto es $25 por hora al año?',
        answer:
          '$25 por hora a 40 horas por semana durante 52 semanas son $52,000 al año antes de impuestos, o $4,333.33 al mes y $2,000 cada dos semanas. Un trabajador soltero en Texas sin deducciones recibe unos $44,030 después del impuesto federal, Seguro Social y Medicare.',
      },
      {
        question: '¿Cuánto es $20 por hora al año?',
        answer:
          '$20 por hora a tiempo completo son $41,600 al año, o $3,466.67 al mes. En Texas, un trabajador soltero sin deducciones conserva aproximadamente $35,673.60 al año, o $1,372.06 cada dos semanas.',
      },
      {
        question: '¿Cómo convierto un salario anual a pago por hora?',
        answer:
          'Divide el salario anual entre 2,080 para una jornada completa. Un salario de $60,000 equivale a unos $28.85 por hora. Si tomas tiempo libre sin pago, divide entre las horas reales que trabajas.',
      },
      {
        question: '¿Las horas extra pagan más?',
        answer:
          'La mayoría de los trabajadores por hora cubiertos por la ley federal FLSA reciben 1.5 veces su tarifa regular por las horas trabajadas después de 40 en una semana. Cinco horas extra a $20 por hora agregan $150 antes de impuestos cada semana.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de cheque de pago de Texas', badge: 'TX', blurb: 'Calcula tu sueldo neto con impuesto federal y FICA.' },
      { href: '/es/calculadora-de-cheque-california/', label: 'Calculadora de California', badge: 'CA', blurb: 'Tramos estatales, SDI y pago neto 2027.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Seguro Social y Medicare explicados.' },
    ],
  },
  {
    slug: 'que-es-fica-en-mi-cheque-de-pago',
    path: '/es/guias/que-es-fica-en-mi-cheque-de-pago/',
    title: '¿Qué es FICA en mi cheque de pago? Tasas y ejemplos 2027',
    description:
      'FICA es el impuesto del Seguro Social y Medicare. Conoce las tasas de 2027, la base salarial de $192,300, la retención máxima y ejemplos de cuánto sale de tu cheque.',
    h1: '¿Qué es FICA en mi cheque de pago?',
    kicker: 'Guía / Impuestos de nómina',
    heroLead:
      'FICA es la línea de tu recibo que financia el Seguro Social y Medicare. Esto es lo que significa, cuánto cuesta en 2027 y por qué se retiene incluso en estados sin impuesto sobre la renta.',
    quickAnswer:
      '<p><strong>FICA son las siglas de la Ley Federal de Contribuciones al Seguro (Federal Insurance Contributions Act)</strong>: los impuestos del Seguro Social y Medicare que se retienen de tu pago. En 2027 la tasa del empleado es de <strong>7.65%</strong>: 6.2% para el Seguro Social sobre salarios hasta $192,300 y 1.45% para Medicare sin límite. Con un sueldo de $60,000, FICA se lleva aproximadamente <strong>$4,590</strong> al año.</p>',
    sections: [
      {
        id: 'que-significa-fica',
        title: '¿Qué significa FICA?',
        html: `
          <p>FICA significa <strong>Federal Insurance Contributions Act</strong>, la ley que autoriza los impuestos de nómina del Seguro Social y Medicare. En un recibo de pago, “FICA” suele combinar dos impuestos:</p>
          <ul>
            <li><strong>Seguro Social (OASDI):</strong> 6.2% de los salarios hasta un límite anual. Financia beneficios de jubilación, sobrevivientes y discapacidad.</li>
            <li><strong>Medicare (HI):</strong> 1.45% de todos los salarios, sin límite anual. Financia seguro hospitalario para personas mayores de 65 años y algunos trabajadores más jóvenes con discapacidad.</li>
          </ul>
          <p>La parte del empleado suma 6.2% + 1.45% = <strong>7.65%</strong>. Tu empleador debe pagar otro 7.65% igual, pero esa parte del empleador no se descuenta de tu sueldo. FICA es independiente del impuesto federal sobre la renta, que depende de tu W-4 y estado civil fiscal.</p>
        `,
      },
      {
        id: 'tasas-fica-2027',
        title: 'Tasas y límites de FICA para 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Impuesto</th><th>Tasa empleado</th><th>Tasa empleador</th><th>Límite salarial 2027</th><th>Máximo a pagar</th></tr></thead>
            <tbody>
              <tr><td>Seguro Social (OASDI)</td><td class="num">6.2%</td><td class="num">6.2%</td><td class="num">$192,300</td><td class="num">$11,922.60</td></tr>
              <tr><td>Medicare (HI)</td><td class="num">1.45%</td><td class="num">1.45%</td><td class="num">Sin límite</td><td class="num">Sin límite</td></tr>
              <tr><td>Medicare adicional</td><td class="num">0.9%</td><td class="num">Ninguna</td><td class="num">Salarios sobre $200,000</td><td class="num">Sin límite</td></tr>
            </tbody>
          </table></div>
          <p class="note">El impuesto adicional de Medicare aplica a salarios por encima de $200,000 de un solo empleador en 2027, sin importar el estado civil. El umbral de retención es de $200,000; la declaración anual reconcilia el impuesto con $200,000 para soltero y jefe de familia, $250,000 para casado en conjunto y $125,000 para casado por separado.</p>
          <p>Cuando tus salarios acumulados del Seguro Social llegan a <strong>$192,300</strong>, tu empleador deja de retener el 6.2% por el resto del año. Medicare continúa en cada cheque y el 0.9% adicional comienza cuando los salarios acumulados de Medicare superan $200,000 con un empleador.</p>
        `,
      },
      {
        id: 'ejemplos-fica',
        title: '¿Cuánto FICA sale de tu cheque de pago?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salario anual</th><th>Seguro Social</th><th>Medicare</th><th>FICA total</th><th>Porcentaje del pago</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,480.00</td><td class="num">$580.00</td><td class="num">$3,060.00</td><td class="num">7.65%</td></tr>
              <tr><td>$60,000</td><td class="num">$3,720.00</td><td class="num">$870.00</td><td class="num">$4,590.00</td><td class="num">7.65%</td></tr>
              <tr><td>$100,000</td><td class="num">$6,200.00</td><td class="num">$1,450.00</td><td class="num">$7,650.00</td><td class="num">7.65%</td></tr>
              <tr><td>$200,000</td><td class="num">$11,922.60</td><td class="num">$2,900.00</td><td class="num">$14,822.60</td><td class="num">7.41%</td></tr>
              <tr><td>$250,000</td><td class="num">$11,922.60</td><td class="num">$3,625.00</td><td class="num">$15,547.60</td><td class="num">6.22%</td></tr>
            </tbody>
          </table></div>
          <p class="note">Solo la parte del empleado, tasas de 2027. El ejemplo de $250,000 incluye $450 de impuesto adicional de Medicare sobre salarios por encima de $200,000. Tu empleador paga una cantidad igual de Seguro Social y Medicare regular, además de su propio FUTA y desempleo estatal.</p>
        `,
      },
      {
        id: 'fica-vs-impuesto-sobre-la-renta',
        title: 'FICA vs. impuesto federal sobre la renta — y cómo reducir FICA',
        html: `
          <p>El impuesto federal sobre la renta es progresivo: tu tasa depende del ingreso gravable después de la deducción estándar o detallada. FICA es separado y no se reduce por la deducción estándar. Un trabajador con salario bajo puede no deber impuesto federal sobre la renta y aun así pagar 7.65% de FICA.</p>
          <p>Algunas deducciones de nómina reducen FICA y otras no:</p>
          <ul class="check-list">
            <li><strong>Seguro médico, dental y de visión con un plan de la Sección 125:</strong> reducen el impuesto federal y FICA.</li>
            <li><strong>Aportaciones a HSA y FSA por nómina:</strong> reducen el impuesto federal y FICA.</li>
            <li><strong>401(k) tradicional:</strong> reduce el impuesto sobre la renta, pero <em>no</em> el Seguro Social ni Medicare.</li>
            <li><strong>Roth 401(k):</strong> no reduce ninguno hoy.</li>
          </ul>
          <p>Los trabajadores independientes pagan ambas mitades mediante el impuesto de trabajo por cuenta propia: 15.3% sobre el 92.35% de las ganancias netas. Lee nuestra <a href="/es/guias/que-es-oasdi-en-mi-cheque-de-pago/">guía de OASDI</a> para entender la parte del Seguro Social.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Qué es FICA en mi recibo de pago?',
        answer:
          'FICA es el impuesto combinado del Seguro Social y Medicare que se retiene de tus salarios bajo la Ley Federal de Contribuciones al Seguro. En 2027 los empleados pagan 6.2% de Seguro Social sobre salarios hasta $192,300 y 1.45% de Medicare sobre todos los salarios: 7.65% en total.',
      },
      {
        question: '¿Cuánto FICA se retiene de un salario de $60,000?',
        answer:
          'Un salario de $60,000 genera aproximadamente $4,590 de FICA del empleado en 2027: $3,720 de Seguro Social (6.2%) y $870 de Medicare (1.45%). Tu empleador paga otros $4,590, que no salen de tu sueldo.',
      },
      {
        question: '¿FICA es lo mismo que el impuesto federal sobre la renta?',
        answer:
          'No. FICA financia el Seguro Social y Medicare y es casi una tasa fija de 7.65% sobre los salarios. El impuesto federal sobre la renta es progresivo, depende de tu W-4 y estado civil fiscal, y se calcula después de la deducción estándar o detallada.',
      },
      {
        question: '¿Por qué pago FICA en Texas o Florida si no hay impuesto estatal?',
        answer:
          'FICA es un impuesto federal de nómina, no un impuesto estatal. Texas y Florida no tienen impuesto estatal sobre la renta, pero el Seguro Social y Medicare aplican en todo Estados Unidos.',
      },
    ],
    sources: [
      ...FEDERAL_ES,
      { label: 'IRS Tema 751: tasas de retención del Seguro Social y Medicare', url: 'https://www.irs.gov/taxtopics/tc751' },
      { label: 'IRS Tema 560: impuesto adicional de Medicare', url: 'https://www.irs.gov/taxtopics/tc560' },
    ],
    related: [
      { href: '/es/guias/que-es-oasdi-en-mi-cheque-de-pago/', label: '¿Qué es OASDI?', badge: 'GUÍA', blurb: 'La línea del Seguro Social explicada.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Mira FICA y el impuesto federal juntos.' },
      { href: '/es/guias/que-es-fit-en-mi-cheque-de-pago/', label: '¿Qué es FIT?', badge: 'GUÍA', blurb: 'El impuesto federal retenido explicado.' },
    ],
  },
  {
    slug: 'que-es-oasdi-en-mi-cheque-de-pago',
    path: '/es/guias/que-es-oasdi-en-mi-cheque-de-pago/',
    title: '¿Qué es OASDI en mi cheque de pago? Guía del Seguro Social 2027',
    description:
      'OASDI en tu recibo de pago es el impuesto del Seguro Social. Conoce qué significa, la tasa de 2027, la base de $192,300 y por qué algunos trabajadores no tienen la línea OASDI.',
    h1: '¿Qué es OASDI en mi cheque de pago?',
    kicker: 'Guía / Seguro Social',
    heroLead:
      'Si tu recibo muestra OASDI y no sabes qué significa, es la parte del Seguro Social dentro de FICA. Así funciona en 2027 y cuánto cuesta según tu salario.',
    quickAnswer:
      '<p><strong>OASDI significa Old-Age, Survivors, and Disability Insurance</strong> (Vejez, Sobrevivientes y Discapacidad): el nombre oficial del Seguro Social. Es el impuesto del 6.2% que se retiene de tus salarios hasta <strong>$192,300</strong> en 2027. El máximo que paga un empleado es <strong>$11,922.60</strong>, y tu empleador paga una cantidad igual.</p>',
    sections: [
      {
        id: 'que-significa-oasdi',
        title: '¿Qué significa OASDI?',
        html: `
          <p>OASDI es el programa del Seguro Social creado por la Ley del Seguro Social. Paga beneficios mensuales a trabajadores jubilados, sobrevivientes de trabajadores fallecidos y personas con discapacidad que califican. Los sistemas de nómina suelen etiquetar la retención como “OASDI”, “OLD AGE”, “SOC SEC” o “SS” según el proveedor.</p>
          <p>Tu 6.2% no va a una cuenta personal con tu nombre. Entra en los fondos fiduciarios del Seguro Social, que pagan los beneficios actuales. Tu beneficio futuro se basa en tu historial de ganancias cubiertas y el año en que reclamas, no en los dólares exactos retenidos.</p>
        `,
      },
      {
        id: 'tasa-oasdi-2027',
        title: 'Tasa y base salarial de OASDI para 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Detalle de OASDI</th><th>Cifra 2027</th></tr></thead>
            <tbody>
              <tr><td>Tasa del empleado</td><td class="num">6.2%</td></tr>
              <tr><td>Tasa del empleador</td><td class="num">6.2%</td></tr>
              <tr><td>Base salarial (máximo gravable)</td><td class="num">$192,300</td></tr>
              <tr><td>Impuesto máximo del empleado</td><td class="num">$11,922.60</td></tr>
              <tr><td>Impuesto máximo del empleador</td><td class="num">$11,922.60</td></tr>
            </tbody>
          </table></div>
          <p>Cada dólar de salarios del Seguro Social hasta $192,300 paga 6.2% del empleado. Los salarios por encima de ese monto no pagan Seguro Social por el resto del año, aunque Medicare continúa. La base salarial suele subir cada año con el índice de salarios promedio nacional.</p>
        `,
      },
      {
        id: 'ejemplos-oasdi',
        title: 'Ejemplos de retención de OASDI para 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salario anual</th><th>OASDI retenido</th><th>Tasa efectiva de OASDI</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,480.00</td><td class="num">6.20%</td></tr>
              <tr><td>$60,000</td><td class="num">$3,720.00</td><td class="num">6.20%</td></tr>
              <tr><td>$100,000</td><td class="num">$6,200.00</td><td class="num">6.20%</td></tr>
              <tr><td>$150,000</td><td class="num">$9,300.00</td><td class="num">6.20%</td></tr>
              <tr><td>$192,300</td><td class="num">$11,922.60</td><td class="num">6.20%</td></tr>
              <tr><td>$250,000</td><td class="num">$11,922.60</td><td class="num">4.77%</td></tr>
            </tbody>
          </table></div>
          <p class="note">Solo la parte del empleado. La retención del empleador es la misma. Un trabajador que gana $60,000 ve unos $143.08 de OASDI en cada cheque quincenal hasta alcanzar el límite anual.</p>
          <p>Cerca de la base salarial, el momento importa. Si ganas $250,000 al año, tus primeros meses tienen retención del 6.2% y luego la línea de OASDI baja a cero por el resto del año. Por eso un cheque de diciembre puede verse más grande que el de enero.</p>
        `,
      },
      {
        id: 'sin-oasdi-en-el-cheque',
        title: '¿Por qué no aparece OASDI en mi cheque?',
        html: `
          <p>Que falte la línea de OASDI no siempre es un error de nómina. Razones comunes:</p>
          <ul>
            <li><strong>Superaste la base salarial.</strong> Cuando los salarios acumulados del Seguro Social llegan a $192,300, la retención se detiene por el año y vuelve en enero.</li>
            <li><strong>Participas en otro sistema de jubilación.</strong> Muchos empleados de escuelas públicas de Texas pagan al Teacher Retirement System (TRS) en lugar del Seguro Social. Algunos planes de policías, bomberos y otros empleados públicos tampoco participan. Estos trabajadores pueden no tener OASDI pero sí pagar Medicare.</li>
            <li><strong>Estatus de estudiante o visa.</strong> Ciertos empleos de estudiantes y categorías de visa de no residentes están exentos del Seguro Social y Medicare si el trabajo y el estatus califican.</li>
            <li><strong>Exención religiosa u otra exención legal.</strong> Un pequeño número de empleados está legalmente exento de la cobertura del Seguro Social.</li>
          </ul>
          <p>Si ninguna de estas situaciones aplica y la línea de OASDI falta o el monto parece incorrecto, compara tus salarios acumulados del Seguro Social con tus recibos y pregunta a nómina. Para una estimación completa con OASDI, Medicare e impuesto sobre la renta, usa la <a href="/es/">calculadora de Texas</a> o lee la <a href="/es/guias/que-es-fica-en-mi-cheque-de-pago/">guía de FICA</a>.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Qué es OASDI en mi cheque de pago?',
        answer:
          'OASDI significa Old-Age, Survivors, and Disability Insurance. Es el impuesto del Seguro Social que se retiene de tus salarios: 6.2% hasta $192,300 en 2027, con un máximo de $11,922.60 para el empleado. Tu empleador paga otro 6.2% igual.',
      },
      {
        question: '¿OASDI es lo mismo que el Seguro Social?',
        answer:
          'Sí. OASDI es el nombre técnico del programa del Seguro Social; la línea de retención etiquetada OASDI es tu retención del Seguro Social. Financia beneficios de jubilación, sobrevivientes y discapacidad.',
      },
      {
        question: '¿Cuánto OASDI se retiene de un salario de $60,000?',
        answer:
          'Unos $3,720 al año, o 6.2% de $60,000. Si te pagan cada dos semanas, son aproximadamente $143.08 por cheque hasta acumular $192,300 en salarios.',
      },
      {
        question: '¿Por qué no veo OASDI en mi recibo?',
        answer:
          'Las razones más comunes son que ya alcanzaste la base salarial de $192,300 del año o que participas en un sistema de jubilación como TRS de Texas en lugar del Seguro Social. Algunas categorías de estudiantes y visas también están exentas.',
      },
    ],
    sources: [
      ...FEDERAL_ES,
      { label: 'SSA: base de contribución y beneficios (2027)', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
    ],
    related: [
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'FICA, Seguro Social y Medicare juntos.' },
      { href: '/es/guias/que-es-fit-en-mi-cheque-de-pago/', label: '¿Qué es FIT?', badge: 'GUÍA', blurb: 'La línea del impuesto federal explicada.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Estima tu pago neto de 2027.' },
    ],
  },
  {
    slug: 'que-es-fit-en-mi-cheque-de-pago',
    path: '/es/guias/que-es-fit-en-mi-cheque-de-pago/',
    title: '¿Qué es FIT en mi cheque de pago? Impuesto federal retenido (2027)',
    description:
      'FIT en un recibo de pago significa impuesto federal sobre la renta retenido. Aprende en qué se diferencia de FICA, cómo lo determina tu W-4 y tu estado civil fiscal y cómo cambiar la retención.',
    h1: '¿Qué es FIT en mi cheque de pago?',
    kicker: 'Guía / Impuesto sobre la renta',
    heroLead:
      'FIT es el impuesto federal sobre la renta que tu empleador retiene de cada cheque. No es FICA y no es tu factura final de impuestos: así se calcula en 2027 y cómo ajustarlo.',
    quickAnswer:
      '<p><strong>FIT significa impuesto federal sobre la renta</strong> (Federal Income Tax): el impuesto que se retiene de cada cheque. Para un trabajador soltero que gana $60,000 en 2027 sin deducciones antes de impuestos, FIT es de aproximadamente <strong>$4,952 al año</strong>, o $190.46 por cheque quincenal, usando las tablas estándar del W-4. FICA es separado.</p>',
    sections: [
      {
        id: 'que-significa-fit',
        title: '¿Qué significa FIT en un recibo de pago?',
        html: `
          <p>FIT, FITW o FWH significa <strong>impuesto federal sobre la renta retenido</strong>. Es la parte de tu impuesto federal que se paga durante el año. Tu empleador no elige un porcentaje al azar: usa el estado civil fiscal, la casilla del Paso 2, los créditos y la retención adicional de tu <strong>Formulario W-4</strong>, junto con las tablas del método porcentual de la Publicación 15-T del IRS.</p>
          <p>FIT es solo el impuesto federal sobre la renta. No incluye FICA (Seguro Social y Medicare), impuesto estatal sobre la renta (a menudo SIT) ni impuestos locales. Esas son líneas separadas de retención.</p>
        `,
      },
      {
        id: 'fit-vs-fica-vs-sit',
        title: 'FIT vs. FICA vs. SIT: ¿cuál es la diferencia?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Línea del recibo</th><th>Qué es</th><th>Tasa o regla 2027</th></tr></thead>
            <tbody>
              <tr><td>FIT / FITW</td><td>Impuesto federal sobre la renta retenido</td><td>Progresivo: tramos de 10% a 37%, según tu W-4 y tu pago.</td></tr>
              <tr><td>FICA (OASDI + MED)</td><td>Seguro Social y Medicare</td><td>6.2% hasta $192,300 más 1.45% de Medicare; 0.9% adicional sobre $200,000.</td></tr>
              <tr><td>SIT / SITW</td><td>Impuesto estatal sobre la renta retenido</td><td>Varía por estado; ninguno en Texas o Florida.</td></tr>
              <tr><td>Local / ciudad</td><td>Impuesto de ciudad, condado o distrito escolar</td><td>Varía; por ejemplo el impuesto de residente de NYC o el impuesto municipal de Ohio.</td></tr>
            </tbody>
          </table></div>
          <p>FIT es la línea que más puedes influir con un W-4. Los beneficios antes de impuestos, como un 401(k) tradicional, el seguro médico y HSA/FSA, también reducen FIT, aunque no todos reducen FICA.</p>
        `,
      },
      {
        id: 'como-se-calcula-fit',
        title: 'Cómo se calcula FIT con un salario de $60,000',
        html: `
          <p>Toma un trabajador soltero que gana $2,307.69 cada dos semanas sin deducciones antes de impuestos. Nómina anualiza el salario a $60,000, resta el ajuste de $8,600 integrado en las tablas del método porcentual de 2027 y aplica la tabla de soltero:</p>
          <ol class="steps">
            <li><strong>Salario anual:</strong> $60,000.</li>
            <li><strong>Salario anual ajustado:</strong> $60,000 − $8,600 = $51,400.</li>
            <li><strong>FIT anual:</strong> $1,280 + 12% × ($51,400 − $20,800) = <strong>$4,952</strong>.</li>
            <li><strong>Por cheque:</strong> $4,952 ÷ 26 = <strong>$190.46</strong>.</li>
          </ol>
          <p class="note">El ajuste de $8,600 es parte de la fórmula de retención del IRS, no la deducción estándar completa. En la declaración anual, la deducción estándar de 2027 para soltero es de $16,600.</p>
          <p>Los créditos del Paso 3 del W-4 reducen FIT dólar por dólar. Marcar el Paso 2 (varios empleos) cambia a una tabla con menos crédito integrado y retiene más. El Paso 4(c) agrega un monto fijo extra por cheque.</p>
        `,
      },
      {
        id: 'cambiar-retencion-fit',
        title: 'Cómo cambiar tu retención de FIT',
        html: `
          <p>Entrega a tu empleador un nuevo <strong>Formulario W-4</strong>. No lo envíes al IRS. Usa el Estimador de Retención del IRS para calcular las entradas correctas y luego actualiza los créditos del Paso 3, las deducciones del Paso 4(b) o la retención adicional del Paso 4(c).</p>
          <ul class="check-list">
            <li><strong>¿Recibes un reembolso grande cada año?</strong> Probablemente retienen demasiado. Baja la retención adicional o reclama los créditos a los que tienes derecho.</li>
            <li><strong>¿Debes impuestos en abril?</strong> Marca el Paso 2 si tienes dos empleos o tu pareja también trabaja, o pide retención adicional en el Paso 4(c).</li>
            <li><strong>¿Cambió tu vida?</strong> Matrimonio, divorcio, un hijo, un segundo empleo o un aumento grande son razones para revisar tu W-4.</li>
          </ul>
          <p>Usa nuestra <a href="/es/">calculadora de cheque de pago</a> para ver el impuesto federal, FICA y el pago neto juntos, o lee la <a href="/es/guias/que-es-fica-en-mi-cheque-de-pago/">guía de FICA</a> para la otra línea de tu recibo.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Qué es FIT en mi cheque de pago?',
        answer:
          'FIT es el impuesto federal sobre la renta retenido de tus salarios. Se basa en tu Formulario W-4, estado civil fiscal y tu pago, usando las tablas del método porcentual de la Publicación 15-T del IRS para 2027. Es separado de FICA y del impuesto estatal.',
      },
      {
        question: '¿Cuánto FIT se retiene de un salario de $60,000?',
        answer:
          'Para un trabajador soltero sin deducciones antes de impuestos y un W-4 estándar de 2027, el impuesto federal sobre la renta es de unos $4,952 al año, o $190.46 por cheque quincenal. Un 401(k) tradicional, primas de salud o aportaciones a HSA reducirían ese monto.',
      },
      {
        question: '¿FIT es lo mismo que FICA?',
        answer:
          'No. FIT es el impuesto federal sobre la renta basado en tu W-4 y los tramos de impuestos. FICA es el impuesto del Seguro Social y Medicare a una tasa de 7.65% para la mayoría de los trabajadores. Se calculan por separado y aparecen en líneas distintas del recibo.',
      },
      {
        question: '¿Puedo dejar de retener FIT?',
        answer:
          'Puedes reclamar exención de la retención del impuesto federal sobre la renta solo si no tuviste obligación fiscal federal el año pasado y no esperas tenerla este año, y debes comunicarlo por escrito a tu empleador en el Formulario W-4. La retención de FICA y del impuesto estatal sigue aplicando.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Mira FIT, FICA y tu pago neto de 2027.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Seguro Social y Medicare explicados.' },
      { href: '/es/guias/tabla-de-salario-por-hora/', label: 'Tabla de salario por hora', badge: 'GUÍA', blurb: 'Convierte tu tarifa por hora a sueldo anual.' },
    ],
  },
  {
    slug: 'cuantos-cheques-de-pago-en-un-ano',
    path: '/es/guias/cuantos-cheques-de-pago-en-un-ano/',
    title: '¿Cuántos cheques de pago hay en un año? Guía del calendario 2027',
    description:
      'Cuántos cheques de pago recibes en 2027: semanal 52 (53 si te pagan los viernes), quincenal 26 o 27, dos veces al mes 24 y mensual 12, con sueldo bruto y neto por cheque.',
    h1: '¿Cuántos cheques de pago hay en un año? (Guía 2027)',
    kicker: 'Guía / Frecuencia de pago',
    heroLead:
      'Tu frecuencia de pago decide cada cuánto te pagan y qué tan grande se ve cada cheque. Así funciona 2027, qué meses tienen tres pagos y cómo cambia cada cheque según el calendario.',
    quickAnswer:
      '<p><strong>El pago semanal da 52 cheques al año —53 en 2027 si te pagan cada viernes.</strong> El pago quincenal suele dar 26 (a veces 27), el pago dos veces al mes da 24 y el mensual da 12. Tu salario anual es el mismo, pero pagos más frecuentes significan cheques más pequeños: $60,000 son $1,153.85 semanales o $2,307.69 cada dos semanas en sueldo bruto.</p>',
    sections: [
      {
        id: 'tabla-cheques-por-ano',
        title: '¿Cuántos cheques de pago recibes en un año?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Frecuencia de pago</th><th>Cheques por año</th><th>Bruto por cheque con $60,000</th><th>Neto por cheque (TX, soltero)</th></tr></thead>
            <tbody>
              <tr><td>Semanal</td><td class="num">52 (53 en algunos años)</td><td class="num">$1,153.85</td><td class="num">$970.35</td></tr>
              <tr><td>Cada dos semanas (quincenal)</td><td class="num">26 (a veces 27)</td><td class="num">$2,307.69</td><td class="num">$1,940.69</td></tr>
              <tr><td>Dos veces al mes (semi-mensual)</td><td class="num">24</td><td class="num">$2,500.00</td><td class="num">$2,102.42</td></tr>
              <tr><td>Mensual</td><td class="num">12</td><td class="num">$5,000.00</td><td class="num">$4,204.83</td></tr>
            </tbody>
          </table></div>
          <p class="note">El sueldo bruto es el salario anual dividido entre los cheques del año. El neto es la estimación de Texas con solo impuestos federales para un trabajador soltero sin deducciones antes de impuestos, repartida de forma uniforme entre cheques (pago neto anual de $50,458).</p>
        `,
      },
      {
        id: 'calendario-2027',
        title: 'Calendario 2027: 53 viernes y 27 cheques quincenales',
        html: `
          <p>2027 comienza en viernes y termina en viernes, así que hay <strong>53 viernes</strong> en el año. Si te pagan cada viernes, eso suele significar 53 cheques semanales en lugar de 52. La mayoría de los años tiene 52 viernes; un año tiene 53 cuando empieza en viernes o es bisiesto y empieza en jueves o viernes.</p>
          <p>El pago quincenal es distinto porque sigue un ciclo de 14 días que no está atado al calendario. Un calendario quincenal da <strong>26 cheques</strong> en la mayoría de los años y <strong>27</strong> cuando el día extra cae en día de pago. Si 2027 tiene 26 o 27 cheques quincenales depende del primer día de pago de tu empleador.</p>
          <p>El pago dos veces al mes —normalmente el 15 y el último día del mes— siempre da 24 cheques. El pago mensual siempre da 12. Cuando un trabajador quincenal recibe un cheque número 27, se siente como un bono, pero el salario anual no cambia: cada cheque es simplemente un poco más pequeño que en un calendario semi-mensual.</p>
        `,
      },
      {
        id: 'quincenal-vs-dos-veces-al-mes',
        title: 'Quincenal vs. dos veces al mes: ¿cuál paga más por cheque?',
        html: `
          <p>Es fácil confundir “cada dos semanas” con “dos veces al mes”. Quincenal significa cada 14 días (26 cheques al año); semi-mensual significa dos veces al mes (24 cheques al año). Con un salario de $60,000, el cheque bruto quincenal es de $2,307.69, mientras que el semi-mensual es de $2,500.00: es más grande porque se paga dos veces menos al año.</p>
          <p>El pago quincenal tiene dos meses al año con tres días de pago en la mayoría de los años. Presupuestar con 24 cheques y tratar los dos extra como ahorro o pago de deudas es una estrategia común. El pago semi-mensual no tiene meses con cheque extra y coincide mejor con las facturas mensuales.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuántos cheques de pago hay en 2027?',
        answer:
          'Depende de la frecuencia: el pago semanal da 52 (o 53 si te pagan cada viernes en 2027), el quincenal da 26 o 27, el semi-mensual da 24 y el mensual da 12. Tu salario anual es el mismo sin importar la frecuencia.',
      },
      {
        question: '¿Quincenal significa 26 o 27 cheques?',
        answer:
          'Normalmente 26. En algunos años el ciclo de pago de 14 días coincide con 27 días de pago. Revisa el calendario de 2027 de tu empleador o tu oferta de trabajo para ver si hay un cheque extra.',
      },
      {
        question: '¿Es mejor el pago quincenal que el semi-mensual?',
        answer:
          'Ninguno cambia tu pago anual. El quincenal da cheques más pequeños y más frecuentes, y dos cheques “extra” en la mayoría de los años; el semi-mensual da 24 cheques más grandes que coinciden con las facturas mensuales. Elige según tu forma de presupuestar, no por el pago total.',
      },
      {
        question: '¿Cuánto es $60,000 al año por cheque?',
        answer:
          'Antes de impuestos: $1,153.85 semanal, $2,307.69 cada dos semanas, $2,500 semi-mensual o $5,000 mensual. Después del impuesto federal y FICA en Texas, un trabajador soltero recibe aproximadamente $970.35, $1,940.69, $2,102.42 o $4,204.83 respectivamente.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Cambia la frecuencia de pago y mira cada cheque.' },
      { href: '/es/guias/tabla-de-salario-por-hora/', label: 'Tabla de salario por hora', badge: 'GUÍA', blurb: 'Pago semanal, quincenal, mensual y anual.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Seguro Social y Medicare en tu recibo.' },
    ],
  },
  {
    slug: 'cuanto-impuesto-se-quita-de-mi-cheque-de-pago',
    path: '/es/guias/cuanto-impuesto-se-quita-de-mi-cheque-de-pago/',
    title: '¿Cuánto impuesto se quita de mi cheque de pago? Tasas efectivas 2027',
    description:
      'Mira cuánto impuesto se quita de un cheque de pago en 2027. Compara tasas efectivas de $40,000 a $100,000 en Texas y cómo cambian con impuestos estatales y locales.',
    h1: '¿Cuánto impuesto se quita de mi cheque de pago?',
    kicker: 'Guía / Tasas de impuestos',
    heroLead:
      'El porcentaje que se quita de tu cheque depende de tu salario, tu estado, tu estado civil fiscal y tus beneficios. Esto es lo que puede esperar un trabajador típico en 2027, con ejemplos claros.',
    quickAnswer:
      '<p><strong>Un trabajador soltero en Texas que gana $60,000 tiene aproximadamente 15.9% de retención sobre su sueldo bruto en 2027</strong> —unos $9,542— y recibe $50,458 al año. Eso incluye impuesto federal sobre la renta ($4,952) y Seguro Social y Medicare ($4,590); Texas no tiene impuesto estatal sobre la renta. En la ciudad de Nueva York, el mismo salario tiene una retención de aproximadamente 23.9% y deja $45,673.91.</p>',
    sections: [
      {
        id: 'tres-capas-de-retencion',
        title: 'Las tres capas de retención de un cheque de pago',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Impuesto federal sobre la renta</strong>Tramos progresivos de 10% a 37%. Tu empleador retiene según tu W-4 y las tablas de 2027 de la Publicación 15-T del IRS. Suele ser la parte más grande en ingresos medios.</div>
            <div class="check-card"><strong>FICA</strong>Seguro Social 6.2% hasta $192,300 más Medicare 1.45% sobre todos los salarios (y 0.9% adicional sobre $200,000). La mayoría de los trabajadores paga 7.65%.</div>
            <div class="check-card"><strong>Impuesto estatal y local</strong>Cero en Texas, Florida y Washington (aunque Washington retiene PFML y WA Cares). Iowa, Illinois y otros usan tasas fijas; Nueva York, Ohio, Míchigan, Colorado, Oregón, California, Nueva Jersey, Georgia, Arizona, Pensilvania, Carolina del Norte, Virginia, Massachusetts y Maryland tienen sus propias reglas y algunos agregan impuestos locales.</div>
            <div class="check-card"><strong>Tus deducciones</strong>El seguro médico, HSA/FSA y el 401(k) tradicional reducen el salario gravable antes de la retención. Las partidas después de impuestos, como el Roth 401(k), no lo reducen.</div>
          </div>
        `,
      },
      {
        id: 'tasa-efectiva-por-salario',
        title: 'Tasa efectiva de impuestos por salario en Texas (2027)',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salario</th><th>Impuesto federal</th><th>Seguro Social + Medicare</th><th>Impuesto total</th><th>Tasa efectiva</th><th>Sueldo neto anual</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$2,552.00</td><td class="num">$3,060.00</td><td class="num">$5,612.00</td><td class="num">14.0%</td><td class="num">$34,388.00</td></tr>
              <tr><td>$60,000</td><td class="num">$4,952.00</td><td class="num">$4,590.00</td><td class="num">$9,542.00</td><td class="num">15.9%</td><td class="num">$50,458.00</td></tr>
              <tr><td>$75,000</td><td class="num">$7,389.50</td><td class="num">$5,737.50</td><td class="num">$13,127.00</td><td class="num">17.5%</td><td class="num">$61,873.00</td></tr>
              <tr><td>$100,000</td><td class="num">$12,889.50</td><td class="num">$7,650.00</td><td class="num">$20,539.50</td><td class="num">20.5%</td><td class="num">$79,460.50</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, sin deducciones antes de impuestos, Texas (sin impuesto estatal sobre la renta), reglas de 2027. Tasa efectiva = impuesto total ÷ salario bruto. Tu tramo marginal es más alto que tu tasa efectiva.</p>
          <p>La tasa efectiva sube con el ingreso porque cada dólar adicional se grava a una tasa federal más alta y porque el Seguro Social toma una parte fija hasta la base salarial. No es porque la tasa más alta aplique a todos tus ingresos.</p>
        `,
      },
      {
        id: 'impuestos-estatales-con-60k',
        title: 'Cómo cambian los impuestos estatales y locales con $60,000',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Estado (soltero, 2027)</th><th>Estatal y local</th><th>Impuestos totales</th><th>Tasa efectiva</th><th>Sueldo neto anual</th></tr></thead>
            <tbody>
              <tr><td>Texas, Florida o Washington (con PFML/WA Cares)</td><td class="num">$0 – $857</td><td class="num">$9,542 – $10,399</td><td class="num">15.9% – 17.3%</td><td class="num">$49,601 – $50,458</td></tr>
              <tr><td>Arizona</td><td class="num">$1,085.00</td><td class="num">$10,627.00</td><td class="num">17.7%</td><td class="num">$49,373.00</td></tr>
              <tr><td>Ohio (solo estatal)</td><td class="num">$1,412.47</td><td class="num">$10,954.47</td><td class="num">18.3%</td><td class="num">$49,045.53</td></tr>
              <tr><td>Carolina del Norte</td><td class="num">$1,649.03</td><td class="num">$11,191.03</td><td class="num">18.7%</td><td class="num">$48,808.97</td></tr>
              <tr><td>Georgia</td><td class="num">$2,245.50</td><td class="num">$11,787.50</td><td class="num">19.6%</td><td class="num">$48,212.50</td></tr>
              <tr><td>Nueva Jersey (con TDI/FLI/UI)</td><td class="num">$2,252.45</td><td class="num">$11,794.45</td><td class="num">19.7%</td><td class="num">$48,205.55</td></tr>
              <tr><td>Míchigan (solo estatal)</td><td class="num">$2,290.75</td><td class="num">$11,832.75</td><td class="num">19.7%</td><td class="num">$48,167.25</td></tr>
              <tr><td>California (con SDI)</td><td class="num">$2,413.08</td><td class="num">$11,955.08</td><td class="num">19.9%</td><td class="num">$48,044.92</td></tr>
              <tr><td>Colorado (con FAMLI)</td><td class="num">$2,422.00</td><td class="num">$11,964.00</td><td class="num">19.9%</td><td class="num">$48,036.00</td></tr>
              <tr><td>Illinois</td><td class="num">$2,820.26</td><td class="num">$12,362.26</td><td class="num">20.6%</td><td class="num">$47,637.74</td></tr>
              <tr><td>Virginia</td><td class="num">$2,610.03</td><td class="num">$12,152.03</td><td class="num">20.3%</td><td class="num">$47,847.97</td></tr>
              <tr><td>Massachusetts (con PFML)</td><td class="num">$3,056.00</td><td class="num">$12,598.00</td><td class="num">21.0%</td><td class="num">$47,402.00</td></tr>
              <tr><td>Maryland (condado 3% + FAMLI)</td><td class="num">$4,348.25</td><td class="num">$13,890.25</td><td class="num">23.2%</td><td class="num">$46,109.75</td></tr>
              <tr><td>Oregón (estatal y licencia)</td><td class="num">$4,373.20</td><td class="num">$13,915.20</td><td class="num">23.2%</td><td class="num">$46,084.80</td></tr>
              <tr><td>Nueva York (NYC)</td><td class="num">$4,784.09</td><td class="num">$14,326.09</td><td class="num">23.9%</td><td class="num">$45,673.91</td></tr>
            </tbody>
          </table></div>
          <p class="note">La columna estatal y local incluye impuesto estatal sobre la renta y programas estatales de nómina (FAMLI de Colorado, Licencia Pagada de Oregón y su impuesto de tránsito, SDI de California, TDI/FLI/UI de Nueva Jersey, PFML y WA Cares de Washington, PFML de Massachusetts, FAMLI de Maryland y PFL/discapacidad de NY). Ohio, Míchigan y Pensilvania excluyen impuestos municipales; Maryland usa 3% de condado; NYC asume residencia en la ciudad. Cifras redondeadas.</p>
        `,
      },
      {
        id: 'cambiar-retencion',
        title: 'Cómo cambiar cuánto impuesto se quita',
        html: `
          <p>No puedes cambiar FICA, pero sí influir en la retención del impuesto sobre la renta y en el salario gravable:</p>
          <ul class="check-list">
            <li><strong>Beneficios antes de impuestos:</strong> 401(k) tradicional, primas de salud de la Sección 125 y HSA/FSA reducen el impuesto sobre la renta; salud y HSA/FSA también reducen FICA.</li>
            <li><strong>Formulario W-4:</strong> los créditos del Paso 3 reducen la retención; el Paso 4(c) agrega un monto extra; el Paso 2 aumenta la retención cuando hay dos empleos o dos ingresos en casa.</li>
            <li><strong>Revisa tu reembolso:</strong> un reembolso grande significa que retuvieron demasiado durante el año. Ajusta en lugar de esperar a abril.</li>
          </ul>
          <p>Usa las <a href="/es/">calculadoras por estado</a> para tu caso exacto y lee <a href="/es/guias/que-es-fit-en-mi-cheque-de-pago/">¿Qué es FIT?</a> para la línea federal. Tu declaración anual sigue siendo el cálculo final.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuánto impuesto se quita de un cheque de pago de $60,000?',
        answer:
          'Para un trabajador soltero sin deducciones antes de impuestos en Texas en 2027, aproximadamente $9,542 al año (15.9%): $4,952 de impuesto federal sobre la renta y $4,590 de FICA. Texas no tiene impuesto estatal sobre la renta. En la ciudad de Nueva York la retención total es de unos $14,326 (23.9%) por impuesto estatal, de la ciudad y de licencias.',
      },
      {
        question: '¿Qué porcentaje de mi cheque se va en impuestos?',
        answer:
          'Para un trabajador soltero en Texas sin deducciones, aproximadamente 14.0% con $40,000; 15.9% con $60,000; 17.5% con $75,000 y 20.5% con $100,000. Los impuestos estatales y locales pueden sumar varios puntos porcentuales.',
      },
      {
        question: '¿Por qué mi tasa efectiva es menor que mi tramo de impuestos?',
        answer:
          'Los tramos son marginales: solo el ingreso por encima de cada umbral paga la tasa más alta. La deducción estándar también protege parte del ingreso. Tu tasa efectiva es el impuesto total dividido entre el sueldo bruto, así que es menor que tu tramo máximo.',
      },
      {
        question: '¿Las aportaciones al 401(k) reducen los impuestos de mi cheque?',
        answer:
          'Las aportaciones al 401(k) tradicional reducen la retención del impuesto federal y de la mayoría de los estados, pero no el Seguro Social ni Medicare. Las primas de salud y HSA/FSA por nómina reducen tanto el impuesto sobre la renta como FICA.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de cheque de pago de Texas', badge: 'TX', blurb: 'Mira tu desglose de impuestos de 2027.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Seguro Social y Medicare explicados.' },
      { href: '/es/guias/texas-vs-florida-vs-nyc-comparacion/', label: 'Texas vs. Florida vs. NYC', badge: 'GUÍA', blurb: 'El mismo salario en tres lugares.' },
    ],
  },
  {
    slug: 'que-significa-ytd-en-mi-cheque-de-pago',
    path: '/es/guias/que-significa-ytd-en-mi-cheque-de-pago/',
    title: '¿Qué significa YTD en mi cheque de pago? Guía del recibo anual',
    description:
      'YTD significa año hasta la fecha. Conoce qué son el bruto YTD, el neto YTD y los impuestos YTD en tu recibo, por qué importan para el 401(k) y el Seguro Social y cómo detectar errores.',
    h1: '¿Qué significa YTD en mi cheque de pago?',
    kicker: 'Guía / Recibos de pago',
    heroLead:
      'YTD muestra cuánto has ganado y pagado en lo que va del año. Así se leen las columnas año hasta la fecha de tu recibo y por qué conviene revisarlas cada pocos meses.',
    quickAnswer:
      '<p><strong>YTD significa “year to date” (año hasta la fecha)</strong>: el total desde el 1 de enero hasta tu día de pago actual. En un recibo, el bruto YTD, el impuesto federal YTD, el Seguro Social YTD y el 401(k) YTD muestran qué tan cerca estás de los límites anuales y si tu retención va por buen camino. YTD se reinicia en cero el 1 de enero.</p>',
    sections: [
      {
        id: 'que-es-ytd',
        title: '¿Qué significa YTD en un recibo de pago?',
        html: `
          <p>Los recibos suelen mostrar dos columnas: <strong>período actual</strong> y <strong>año hasta la fecha (YTD)</strong>. La columna actual cubre solo el cheque que estás viendo. La columna YTD suma todos los cheques desde el 1 de enero hasta hoy.</p>
          <p>Si te pagan cada dos semanas y has recibido 13 cheques a principios de julio, tu bruto YTD es 13 × tu bruto por cheque (más bonos u horas extra). Tu impuesto federal sobre la renta YTD es la suma del FIT retenido en los 13 cheques.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Línea del recibo</th><th>Qué significa YTD</th></tr></thead>
            <tbody>
              <tr><td>Bruto YTD</td><td>Salarios totales antes de impuestos y deducciones desde el 1 de enero.</td></tr>
              <tr><td>Impuesto federal YTD (FIT)</td><td>Impuesto federal sobre la renta retenido este año.</td></tr>
              <tr><td>Seguro Social / Medicare YTD</td><td>FICA retenido; vigila el límite de $192,300 del Seguro Social en 2027.</td></tr>
              <tr><td>401(k) YTD</td><td>Tus aportaciones hasta ahora; compáralas con el límite de $25,500 del empleado.</td></tr>
              <tr><td>Neto YTD</td><td>Pago neto depositado en lo que va del año.</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'por-que-importa-ytd',
        title: 'Por qué importan las cifras YTD',
        html: `
          <ul class="check-list">
            <li><strong>Límite del Seguro Social:</strong> cuando los salarios del Seguro Social YTD superan $192,300 en 2027, el 6.2% deja de retenerse por el resto del año y tu cheque sube un poco.</li>
            <li><strong>Límite del 401(k):</strong> si aportas agresivamente, el 401(k) YTD muestra cuándo te acercas a $25,500 y tus aportaciones se detienen por el año.</li>
            <li><strong>Revisión de impuestos:</strong> compara el impuesto federal YTD con tu impuesto anual esperado. Si vas muy atrasado, aumenta el Paso 4(c) del W-4; si vas muy adelantado, reduce la retención.</li>
            <li><strong>Verificación de aumentos y bonos:</strong> el bruto YTD debe subir por el monto esperado después de un aumento. Un aumento faltante se detecta antes.</li>
            <li><strong>Exactitud del W-2:</strong> las cifras finales de diciembre se convierten en los números de tu W-2. Revisarlas antes evita sorpresas en enero.</li>
          </ul>
        `,
      },
      {
        id: 'errores-ytd',
        title: 'Revisar tus cifras YTD en busca de errores',
        html: `
          <p>Al menos una vez por trimestre, abre tu recibo y verifica que el bruto YTD sea igual a la suma de tus cheques, que el 401(k) YTD coincida con tus registros y que tu estado civil fiscal y los datos del W-4 sigan siendo correctos. Si cambiaste de dirección, te casaste, tuviste un hijo o empezaste un segundo empleo, revisa con especial atención las líneas de impuestos estatales y locales YTD.</p>
          <p>Si algo no cuadra, pregunta a nómina por escrito e incluye la fecha de pago y la línea que difiere. Causas comunes son el momento del descuento (una deducción mensual), un aumento de mitad de año registrado tarde o un W-4 antiguo. Usa nuestra <a href="/es/">calculadora de cheque de pago</a> para comparar el impuesto federal y FICA esperados con tu recibo.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Qué significa YTD en un recibo de pago?',
        answer:
          'YTD significa “year to date” (año hasta la fecha): el total desde el 1 de enero hasta el día de pago actual. El bruto YTD es el total de salarios antes de deducciones, el impuesto YTD es la retención acumulada y el neto YTD es el pago neto acumulado.',
      },
      {
        question: '¿Cuándo se reinicia YTD?',
        answer:
          'YTD se reinicia el 1 de enero de cada año calendario. Tu primer cheque del año nuevo empieza las cifras YTD en cero, incluso si el período de pago abarca finales de diciembre y principios de enero (nómina lo asigna por fecha de pago).',
      },
      {
        question: '¿Cuál es la diferencia entre bruto YTD y neto YTD?',
        answer:
          'El bruto YTD es todo lo que ganaste antes de impuestos y deducciones. El neto YTD es lo que realmente se depositó después de impuestos federales y estatales, FICA, seguro médico, 401(k) y otras deducciones. La diferencia es el total de deducciones YTD.',
      },
      {
        question: '¿Por qué mi Seguro Social YTD difiere del 6.2% del bruto YTD?',
        answer:
          'Algunos tipos de pago pueden no ser salarios del Seguro Social, o ya superaste la base de $192,300 de 2027. Las deducciones antes de impuestos de salud y HSA/FSA también reducen los salarios del Seguro Social. Si nada de esto aplica, pide a nómina que revise la línea.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Compara la retención esperada con tu recibo.' },
      { href: '/es/guias/cuantos-cheques-de-pago-en-un-ano/', label: '¿Cuántos cheques al año?', badge: 'GUÍA', blurb: 'Calendarios de pago y montos por cheque.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Límites de Seguro Social y Medicare.' },
    ],
  },
  {
    slug: 'texas-vs-florida-vs-nyc-comparacion',
    path: '/es/guias/texas-vs-florida-vs-nyc-comparacion/',
    title: 'Texas vs. Florida vs. NYC: comparación de cheque de pago 2027',
    description:
      'Compara el mismo salario en Texas, Florida y la ciudad de Nueva York para 2027. Mira el pago neto, los impuestos estatales y de la ciudad y el salario que necesita NYC para igualar a Texas.',
    h1: 'Texas vs. Florida vs. NYC: comparación de cheque de pago (2027)',
    kicker: 'Guía / Comparación de estados',
    heroLead:
      'El mismo salario no produce el mismo cheque en Texas, Florida y la ciudad de Nueva York. Mira las cifras lado a lado de 2027, los impuestos detrás de la diferencia y cuánto más tendrías que ganar en NYC para igualar.',
    quickAnswer:
      '<p><strong>Texas y Florida no tienen impuesto estatal sobre la renta, así que un salario de $60,000 deja a un trabajador soltero unos $50,458 en ambos estados.</strong> El mismo salario en la ciudad de Nueva York deja aproximadamente <strong>$45,673.91</strong> después del impuesto estatal de Nueva York, el impuesto de residente de NYC, licencia familiar pagada y discapacidad: unos $4,784 menos. Para igualar el pago neto de $60,000 en Texas, un trabajador en NYC necesitaría ganar aproximadamente $66,800.</p>',
    sections: [
      {
        id: 'tres-sistemas',
        title: 'Tres sistemas de cheque de pago comparados',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Texas</strong>Sin impuesto estatal sobre la renta personal ni impuesto local sobre salarios. Solo impuesto federal y FICA (7.65%). Los impuestos a la propiedad y al consumo aplican, pero no se retienen del cheque.</div>
            <div class="check-card"><strong>Florida</strong>Sin impuesto estatal sobre la renta, sin impuesto local sobre salarios y sin formulario estatal de retención. Solo impuesto federal y FICA: la misma matemática que Texas.</div>
            <div class="check-card"><strong>Ciudad de Nueva York</strong>Impuesto federal y FICA más impuesto estatal de Nueva York (3.8%–10.9% según el tramo), impuesto de residente de NYC (3.078%–3.876%), licencia familiar pagada (0.452%) y seguro de discapacidad (hasta $0.60/semana).</div>
            <div class="check-card"><strong>Viajeros</strong>Si vives fuera de los cinco condados y trabajas en Manhattan, pagas impuesto estatal de Nueva York pero no el impuesto de residente de NYC. Eso deja unos $1,891 más con $60,000.</div>
          </div>
        `,
      },
      {
        id: 'tabla-pago-neto',
        title: 'Mismo salario, distinto pago neto en 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salario (soltero, sin deducciones)</th><th>Pago neto Texas o Florida</th><th>Pago neto NYC</th><th>Impuestos y licencias NYC</th><th>Diferencia NYC vs. Texas</th></tr></thead>
            <tbody>
              <tr><td>$40,000</td><td class="num">$34,388.00</td><td class="num">$31,519.25</td><td class="num">$2,868.75</td><td class="num">−$2,868.75</td></tr>
              <tr><td>$60,000</td><td class="num">$50,458.00</td><td class="num">$45,673.91</td><td class="num">$4,784.09</td><td class="num">−$4,784.09</td></tr>
              <tr><td>$75,000</td><td class="num">$61,873.00</td><td class="num">$55,644.71</td><td class="num">$6,228.29</td><td class="num">−$6,228.29</td></tr>
              <tr><td>$100,000</td><td class="num">$79,460.50</td><td class="num">$70,768.65</td><td class="num">$8,691.85</td><td class="num">−$8,691.85</td></tr>
            </tbody>
          </table></div>
          <p class="note">Pago cada dos semanas, soltero, sin deducciones antes de impuestos, reglas de 2027. La columna de NYC incluye impuesto estatal de Nueva York, impuesto de residente de NYC, licencia familiar pagada y discapacidad. El impuesto federal y FICA son iguales en los tres lugares.</p>
          <p>La brecha crece más rápido que el salario porque el impuesto estatal de Nueva York sube por tramos y la ciudad agrega su propio impuesto sobre el mismo ingreso. Con $100,000, las capas de Nueva York cuestan unos $8,692 al año, o aproximadamente $334 por cheque quincenal.</p>
        `,
      },
      {
        id: 'salario-nyc-para-igualar-texas',
        title: '¿Cuánto salario necesita NYC para igualar el pago neto de Texas?',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Salario bruto en Texas o Florida</th><th>Pago neto Texas/FL</th><th>Salario bruto en NYC para un pago neto similar</th><th>Bruto adicional necesario</th></tr></thead>
            <tbody>
              <tr><td>$60,000</td><td class="num">$50,458</td><td class="num">≈ $66,800</td><td class="num">+$6,800 (11%)</td></tr>
              <tr><td>$100,000</td><td class="num">$79,460.50</td><td class="num">≈ $114,400</td><td class="num">+$14,400 (14%)</td></tr>
            </tbody>
          </table></div>
          <p class="note">Estimado con nuestra calculadora de pago neto deseado: soltero, pago quincenal, sin deducciones antes de impuestos, residente de NYC. Redondeado al siguiente $100 de salario.</p>
          <p>Ese salario adicional es lo que necesitarías solo para mantener el mismo ingreso después de impuestos. La vivienda, el transporte, el impuesto a las ventas y el costo de vida en la ciudad de Nueva York suelen requerir más salario todavía. Nuestra herramienta para <a href="/compare-paycheck-offers/">comparar ofertas</a> (en inglés) puede comparar dos ofertas directamente.</p>
        `,
      },
      {
        id: 'mas-alla-del-impuesto',
        title: 'Más allá del impuesto sobre la renta',
        html: `
          <p>El impuesto sobre la renta es solo una parte de la decisión. Texas y Florida dependen más de impuestos a la propiedad y al consumo, mientras Nueva York tiene su propia mezcla de impuestos sobre la renta, propiedad y ventas. La renta, el seguro de auto, los servicios, el transporte y el salario varían por ciudad.</p>
          <p><strong>El trabajo remoto importa.</strong> Si vives en Texas y trabajas remoto para un empleador de Nueva York, Nueva York podría intentar gravar tus salarios bajo su regla de conveniencia, mientras tu estado de residencia también podría reclamar impuestos. Confirma tu lugar de trabajo y estado de retención con nómina antes de aceptar una oferta remota entre estados.</p>
          <p>Si estás decidiendo entre ofertas, compara el presupuesto completo, no solo el pago neto. Usa las <a href="/es/">calculadoras de Texas</a>, <a href="/es/calculadora-de-cheque-florida/">Florida</a> y <a href="/es/calculadora-de-cheque-nyc/">NYC</a> con tus deducciones reales para una estimación más cercana.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Es mejor Texas o Florida para impuestos?',
        answer:
          'Ninguno de los dos grava salarios. Ambos estados no tienen impuesto personal sobre la renta ni impuesto local sobre salarios, así que un cheque en Texas y en Florida es igual antes de deducciones específicas. Los impuestos a la propiedad, las ventas y los seguros sí difieren y pueden importar más que el impuesto del cheque.',
      },
      {
        question: '¿Cuánto pago neto menos recibe NYC que Texas con $60,000?',
        answer:
          'Aproximadamente $4,784 menos para un trabajador soltero sin deducciones antes de impuestos en 2027: $45,673.91 en NYC frente a $50,458 en Texas. La diferencia se debe al impuesto estatal de Nueva York, el impuesto de residente de NYC, la licencia familiar pagada y el seguro de discapacidad.',
      },
      {
        question: '¿Cuánto salario necesito en NYC para igualar $60,000 en Texas?',
        answer:
          'Alrededor de $66,800 al año para un residente soltero de NYC sin deducciones, aproximadamente 11% más que $60,000. Para un salario de $100,000 en Texas, el bruto equivalente en NYC es de unos $114,400.',
      },
      {
        question: '¿Los viajeros pagan el impuesto de la ciudad de Nueva York?',
        answer:
          'No. Quienes viven fuera de los cinco condados y viajan a Manhattan pagan impuesto estatal de Nueva York pero no el impuesto de residente de la ciudad. Con $60,000, evitar el impuesto de la ciudad deja aproximadamente $1,891 más que un residente de NYC.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Sin impuesto estatal: mira tu pago neto 2027.' },
      { href: '/es/calculadora-de-cheque-florida/', label: 'Calculadora de Florida', badge: 'FL', blurb: 'Solo impuesto federal y FICA.' },
      { href: '/es/calculadora-de-cheque-nyc/', label: 'Calculadora de NYC', badge: 'NYC', blurb: 'Estado, ciudad, licencia y discapacidad juntos.' },
    ],
  },
];

export function getEsGuide(slug: string): EsGuideData | undefined {
  return ES_GUIDES.find((guide) => guide.slug === slug);
}
