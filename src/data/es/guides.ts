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
  {
    slug: 'w2-vs-1099-impuestos',
    path: '/es/guias/w2-vs-1099-impuestos/',
    title: 'W-2 vs 1099: diferencias de impuestos y pago neto (2027)',
    description:
      '¿Empleado W-2 o contratista independiente 1099? Compara retención, impuesto de trabajo independiente, beneficios, deducciones y cuánto bruto necesitas en 2027.',
    h1: 'W-2 vs 1099: ¿cuál es la diferencia?',
    kicker: 'Guía / Tipo de trabajador',
    heroLead:
      'Un empleo W-2 y un contrato 1099 pueden parecer similares, pero la retención, los impuestos y los beneficios son muy distintos. Así funciona cada uno en 2027.',
    quickAnswer:
      '<p><strong>Con un W-2, tu empleador retiene el impuesto sobre la renta y la mitad de FICA, y puede ofrecer beneficios, horas extra y seguro de desempleo.</strong> Con un 1099 eres trabajador independiente: nadie retiene, pagas el impuesto de trabajo independiente del 15.3% sobre el 92.35% de la ganancia neta y sueles hacer pagos trimestrales. Como regla general, una tarifa 1099 necesita ser entre 15% y 25% más alta que un salario W-2 equivalente para cubrir el impuesto adicional, beneficios y días sin pago.</p>',
    sections: [
      {
        id: 'tabla-w2-vs-1099',
        title: 'W-2 vs 1099 de un vistazo',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Característica</th><th>Empleado W-2</th><th>Contratista 1099</th></tr></thead>
            <tbody>
              <tr><td>Quién retiene impuestos</td><td>El empleador retiene impuesto federal y estatal</td><td>Nadie retiene; tú haces pagos trimestrales estimados</td></tr>
              <tr><td>Seguro Social y Medicare</td><td>El empleado paga 7.65%; el empleador paga otro 7.65%</td><td>Pagas ambas mitades: 15.3% sobre el 92.35% de la ganancia neta</td></tr>
              <tr><td>Gastos del negocio</td><td>Generalmente no deducibles en tu declaración personal</td><td>Los gastos ordinarios y necesarios reducen la ganancia neta</td></tr>
              <tr><td>Beneficios</td><td>El empleador puede ofrecer seguro médico, aportación al 401(k), licencia pagada</td><td>Tú organizas y pagas tus propios beneficios</td></tr>
              <tr><td>Horas extra y desempleo</td><td>Generalmente aplican FLSA y el seguro de desempleo</td><td>Generalmente no; eres un negocio independiente</td></tr>
            </tbody>
          </table></div>
          <p class="note">La clasificación depende de la relación de trabajo real, no solo del formulario que elija el empleador. Una clasificación incorrecta puede generar responsabilidades fiscales y salariales para el empleador.</p>
        `,
      },
      {
        id: 'ejemplo-costo-w2-1099',
        title: 'Qué paga un salario de $60,000 vs. $60,000 en 1099',
        html: `
          <p>Toma el mismo bruto de $60,000 para un trabajador soltero en Texas. Un empleado W-2 paga $4,590 de FICA (7.65%) y el empleador paga otros $4,590. Un trabajador 1099 con $60,000 de ganancia neta paga $8,477.73 de impuesto de trabajo independiente (15.3% × 92.35% × $60,000), aunque la mitad ($4,238.87) es deducible para el impuesto federal sobre la renta.</p>
          <p>El trabajador 1099 tampoco recibe aportación del empleador al 401(k), prima médica pagada ni vacaciones pagadas. En cambio, puede deducir oficina en casa, equipo, kilometraje y otros gastos ordinarios del negocio, y puede calificar para la deducción del 20% por ingreso calificado de negocio (QBI) si cumple otras reglas.</p>
          <div class="callout"><div><p><strong>Convertir un salario a tarifa de contratista:</strong> empieza con el pago neto anual que necesitas, suma impuestos (incluida la mitad adicional del empleador), seguro médico y retiro, agrega tiempo libre sin pago y divide entre horas facturables realistas —a menudo 1,400–1,600 en lugar de 2,080— para obtener la tarifa por hora.</p></div></div>
          <p>Estima tus impuestos 1099 con nuestra <a href="/es/calculadora-de-impuestos-1099/">calculadora de impuestos 1099</a> o compara un cheque W-2 en la <a href="/es/">calculadora de Texas</a>.</p>
        `,
      },
      {
        id: 'consejos-w2-1099',
        title: 'Reglas prácticas para trabajadores W-2 y 1099',
        html: `
          <ul class="check-list">
            <li><strong>Los 1099 deben apartar impuestos:</strong> una meta común es guardar 25%–35% de cada pago, según estado e ingreso. Si esperas deber $1,000 o más, el IRS generalmente exige pagos estimados trimestrales (15 de abril, 15 de junio, 15 de septiembre y 15 de enero).</li>
            <li><strong>Revisa tu clasificación:</strong> si un empleador controla tus horas, horario, herramientas y forma de trabajar, podrías ser empleado legalmente. El IRS y las agencias laborales estatales tienen pruebas; puedes presentar el Formulario SS-8 para una determinación.</li>
            <li><strong>Mantén registros del negocio:</strong> una cuenta bancaria separada y un libro simple facilitan gastos, pagos trimestrales y la declaración.</li>
            <li><strong>Trabajadores W-2 deben revisar la retención:</strong> un segundo empleo o el ingreso de tu pareja puede causar retención insuficiente. Ajusta con el Paso 2 o 4(c) del W-4.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Es mejor 1099 que W-2 para impuestos?',
        answer:
          'No automáticamente. Un 1099 permite deducir gastos del negocio y aportar a un SEP o Solo 401(k), pero pagas el 15.3% completo del impuesto de trabajo independiente, pierdes beneficios del empleador y debes manejar impuestos trimestrales. Compara la compensación total, no solo el bruto.',
      },
      {
        question: '¿Cuánto más debe ser una tarifa 1099 que un salario W-2?',
        answer:
          'Un punto de partida común es 15%–25% más para cubrir la mitad adicional de FICA, beneficios, días sin pago y administración. El número exacto depende del seguro médico, la aportación al retiro, la licencia pagada y las deducciones que puedas reclamar.',
      },
      {
        question: '¿Un trabajador 1099 paga Seguro Social y Medicare?',
        answer:
          'Sí. Los trabajadores independientes pagan un impuesto de trabajo independiente del 15.3% sobre el 92.35% de la ganancia neta: 12.4% de Seguro Social hasta la base de $192,300 en 2027 y 2.9% de Medicare sin límite. La mitad del impuesto es deducible para el impuesto federal sobre la renta.',
      },
      {
        question: '¿Puedo tener un empleo W-2 e ingresos 1099 al mismo tiempo?',
        answer:
          'Sí. Muchas personas tienen un empleo W-2 e ingresos independientes o adicionales reportados en 1099-NEC o 1099-K. Escribe tus salarios W-2 en la calculadora 1099 para que la base del Seguro Social, Medicare y los tramos federales se apliquen al ingreso combinado.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/calculadora-de-impuestos-1099/', label: 'Calculadora de impuestos 1099', badge: '1099', blurb: 'Impuesto de trabajo independiente y pagos trimestrales.' },
      { href: '/es/comparar-ofertas-de-trabajo/', label: 'Comparar ofertas', badge: 'OFERTAS', blurb: 'Compara dos salarios y estados.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Estima un cheque W-2 después de impuestos.' },
    ],
  },
  {
    slug: 'impuestos-sobre-finiquito',
    path: '/es/guias/impuestos-sobre-finiquito/',
    title: 'Impuestos sobre finiquito: cómo se grava en 2027',
    description:
      'Cómo se grava el finiquito en 2027: retención federal suplementaria del 22%, FICA, impuesto estatal, gross-up y cómo estimar cuánto conservas.',
    h1: '¿Cómo se grava un finiquito?',
    kicker: 'Guía / Finiquitos e impuestos',
    heroLead:
      'El finiquito suele gravarse como un bono, no como salario regular. Así aplican la regla federal del 22%, FICA e impuesto estatal en 2027 y cómo estimar tu pago neto.',
    quickAnswer:
      '<p><strong>El pago de finiquito generalmente se trata como salario suplementario.</strong> Si tu empleador lo paga por separado del salario regular, suele retener una tasa federal fija del <strong>22%</strong> hasta $1 millón (37% por encima de $1 millón), más 6.2% de Seguro Social hasta la base salarial, 1.45% de Medicare e impuesto estatal o local. El 22% es solo retención: tu impuesto real se liquida en la declaración anual.</p>',
    sections: [
      {
        id: 'retencion-finiquito-2027',
        title: 'Cómo funciona la retención del finiquito en 2027',
        html: `
          <div class="check-grid">
            <div class="check-card"><strong>Impuesto federal sobre la renta</strong>22% fijo sobre un finiquito pagado por separado hasta $1 millón; 37% sobre la parte que exceda $1 millón. Si el empleador lo combina con el salario regular, pueden aplicar las tablas normales.</div>
            <div class="check-card"><strong>Seguro Social</strong>6.2% hasta que los salarios acumulados lleguen a $192,300. Si ya superaste la base salarial, no se retiene más Seguro Social del finiquito.</div>
            <div class="check-card"><strong>Medicare</strong>1.45% sobre todo el finiquito, más 0.9% de Medicare adicional sobre salarios de más de $200,000 de un empleador.</div>
            <div class="check-card"><strong>Estatal y local</strong>La mayoría de los estados grava el finiquito como ingreso ordinario, con tasas suplementarias o tablas normales. Las páginas estatales describen las reglas modeladas.</div>
          </div>
        `,
      },
      {
        id: 'ejemplo-finiquito-10000',
        title: 'Ejemplo: finiquito de $10,000 en Texas',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Concepto</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td>Pago de finiquito</td><td class="num">$10,000.00</td></tr>
              <tr><td>Impuesto federal retenido (22%)</td><td class="num">−$2,200.00</td></tr>
              <tr><td>Seguro Social (6.2%)</td><td class="num">−$620.00</td></tr>
              <tr><td>Medicare (1.45%)</td><td class="num">−$145.00</td></tr>
              <tr><td>Impuesto estatal de Texas</td><td class="num">$0.00</td></tr>
              <tr class="total"><td>Finiquito neto estimado</td><td class="num">$7,035.00</td></tr>
            </tbody>
          </table></div>
          <p class="note">Asume un trabajador soltero con $60,000 de salarios acumulados (por debajo de la base del Seguro Social) y sin deducciones antes de impuestos. En un estado con impuesto sobre la renta, también se retienen montos estatales y locales.</p>
          <p>Usa la <a href="/es/calculadora-de-finiquito/">calculadora de finiquito</a> para cambiar el monto, los salarios acumulados y el estado.</p>
        `,
      },
      {
        id: 'impuesto-final-finiquito',
        title: 'Por qué tu impuesto final puede diferir del 22%',
        html: `
          <p>La tasa fija del 22% busca aproximar a un contribuyente de tramo medio, pero tu tasa marginal federal real puede ser 12%, 22%, 24%, 32% o más según tu ingreso total del año.</p>
          <ul class="check-list">
            <li><strong>Si estás en el tramo del 12%:</strong> pueden retener demasiado y recibirás parte como reembolso al declarar.</li>
            <li><strong>Si estás en el 24% o más:</strong> el 22% puede ser poco y podrías deber impuestos en abril.</li>
            <li><strong>Si no tienes nuevo empleo este año:</strong> un ingreso total menor puede llevarte a un tramo más bajo y aumentar el reembolso.</li>
            <li><strong>Impuesto pagado por el empleador (gross-up):</strong> si cubre tu retención, el pago adicional también es salario gravable y aumenta la retención.</li>
          </ul>
          <p>El finiquito también puede afectar umbrales como elegibilidad de Roth IRA, créditos de prima de ACA o pago de préstamos estudiantiles. Para paquetes grandes, consulta a un profesional fiscal.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿El finiquito se grava al 22%?',
        answer:
          'Normalmente sí para retención federal si el finiquito se paga por separado del salario regular: 22% fijo hasta $1 millón y 37% por encima de $1 millón. Es retención de salario suplementario, no un tramo final de impuesto; tu declaración anual determina el impuesto real.',
      },
      {
        question: '¿Al finiquito le quitan Seguro Social y Medicare?',
        answer:
          'Sí, el finiquito son salarios para FICA. El Seguro Social del 6.2% aplica hasta que los salarios acumulados lleguen a $192,300 en 2027, y Medicare del 1.45% aplica a todo, más 0.9% de Medicare adicional sobre salarios de más de $200,000 de un empleador.',
      },
      {
        question: '¿El finiquito paga impuestos en Texas?',
        answer:
          'Texas no tiene impuesto estatal sobre la renta, así que no se retiene impuesto estatal de Texas sobre el finiquito. El impuesto federal sobre la renta y FICA siguen aplicando. En estados con impuesto sobre la renta, el finiquito suele ser gravable como ingreso ordinario.',
      },
      {
        question: '¿Puedo evitar impuestos sobre el finiquito?',
        answer:
          'Generalmente no hay forma de hacer el finiquito libre de impuestos en el año en que se recibe, aunque aportar a cuentas de retiro o usar deducciones antes de impuestos de otros salarios puede reducir el ingreso gravable. Algunos acuerdos diferidos tienen reglas especiales; consulta a un profesional.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/calculadora-de-finiquito/', label: 'Calculadora de finiquito', badge: 'FINIQUITO', blurb: 'Estima retención federal, FICA y pago neto.' },
      { href: '/es/calculadora-de-bonos/', label: 'Calculadora de bonos', badge: 'BONO', blurb: 'Las mismas reglas suplementarias del 22%.' },
      { href: '/es/guias/que-es-fit-en-mi-cheque-de-pago/', label: '¿Qué es FIT?', badge: 'GUÍA', blurb: 'Cómo se fija la retención federal.' },
    ],
  },
  {
    slug: 'como-leer-un-recibo-de-pago',
    path: '/es/guias/como-leer-un-recibo-de-pago/',
    title: 'Cómo leer un recibo de pago: glosario 2027 de cada línea',
    description:
      'Aprende a leer un recibo de pago en 2027: sueldo bruto, neto, FIT, FICA, OASDI, SIT, YTD, deducciones antes y después de impuestos, período vs fecha de pago.',
    h1: 'Cómo leer un recibo de pago (glosario 2027)',
    kicker: 'Guía / Recibos de pago',
    heroLead:
      'Los recibos están llenos de siglas y totales año hasta la fecha. Este glosario explica cada línea común —de sueldo bruto y FIT a OASDI, SIT y YTD— para que revises tu cheque con confianza.',
    quickAnswer:
      '<p><strong>Tu recibo muestra el sueldo bruto, las retenciones, las deducciones y el pago neto del período actual y del año hasta la fecha (YTD).</strong> Siglas comunes: <strong>FIT</strong> = impuesto federal sobre la renta retenido, <strong>FICA</strong> = Seguro Social y Medicare, <strong>OASDI</strong> = Seguro Social, <strong>SIT</strong> = impuesto estatal sobre la renta y <strong>YTD</strong> = año hasta la fecha. Sueldo bruto menos impuestos y deducciones es igual al pago neto.</p>',
    sections: [
      {
        id: 'glosario-recibo-pago',
        title: 'Términos del recibo explicados',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Etiqueta en tu recibo</th><th>Qué significa</th></tr></thead>
            <tbody>
              <tr><td>Sueldo bruto</td><td>Pago antes de impuestos o deducciones. Por hora: horas regulares × tarifa más horas extra/tiempo doble.</td></tr>
              <tr><td>Pago neto</td><td>Pago que recibes después de todos los impuestos y deducciones; lo que se deposita.</td></tr>
              <tr><td>FIT / FITW</td><td>Impuesto federal sobre la renta retenido, según tu Formulario W-4.</td></tr>
              <tr><td>FICA</td><td>Impuesto combinado de Seguro Social y Medicare; los empleados pagan 7.65% sobre la mayoría de salarios.</td></tr>
              <tr><td>OASDI / SOC SEC</td><td>Parte del Seguro Social de FICA: 6.2% hasta la base anual ($192,300 en 2027).</td></tr>
              <tr><td>MED / Medicare</td><td>Parte de Medicare de FICA: 1.45% de todos los salarios, más 0.9% sobre $200,000.</td></tr>
              <tr><td>SIT / SITW</td><td>Impuesto estatal sobre la renta retenido; no existe en estados sin impuesto sobre la renta como Texas y Florida (Washington tiene PFML/WA Cares).</td></tr>
              <tr><td>Local / ciudad</td><td>Impuesto de ciudad, condado o distrito escolar, como el de residente de NYC o el municipal de Ohio.</td></tr>
              <tr><td>YTD</td><td>Año hasta la fecha: totales acumulados desde el 1 de enero.</td></tr>
              <tr><td>Período vs. fecha de pago</td><td>Fechas trabajadas frente a la fecha en que te pagaron. Un pago en el año nuevo reinicia YTD aunque el período haya empezado en diciembre.</td></tr>
              <tr><td>Deducciones antes de impuestos</td><td>Se restan antes del impuesto sobre la renta: 401(k) tradicional, primas de salud y HSA/FSA (salud y HSA/FSA también reducen FICA).</td></tr>
              <tr><td>Deducciones después de impuestos</td><td>Se restan después de impuestos: Roth 401(k), embargos o cuotas sindicales.</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'revisar-errores-recibo',
        title: 'Cómo revisar tu recibo en busca de errores',
        html: `
          <ol class="steps">
            <li><strong>Revisa horas y tarifa:</strong> compara horas regulares y extra con tus registros. Las horas extra deben pagarse a 1.5× después de 40 horas semanales para trabajadores cubiertos.</li>
            <li><strong>Revisa el sueldo bruto:</strong> por hora = horas regulares × tarifa + horas extra × 1.5 × tarifa. Asalariado = salario anual ÷ períodos de pago; quincenal 26 cheques, semi-mensual 24, mensual 12.</li>
            <li><strong>Revisa retención federal y estatal:</strong> compara FIT con nuestra <a href="/es/calculadora-de-retencion-w4/">calculadora de retención W-4</a> y el impuesto estatal con la calculadora de tu estado.</li>
            <li><strong>Revisa FICA:</strong> normalmente 6.2% de Seguro Social hasta $192,300 acumulados y 1.45% de Medicare sobre todos los salarios. Salud y HSA/FSA antes de impuestos reducen la base de FICA.</li>
            <li><strong>Revisa YTD:</strong> el pago actual debe sumarse al YTD anterior. Compara el 401(k) YTD con el límite de $25,500 para 2027.</li>
            <li><strong>Revisa el pago neto:</strong> bruto menos impuestos, deducciones y reembolsos debe ser igual al neto.</li>
          </ol>
          <p>Si algo no coincide, pregunta a nómina por escrito e incluye la fecha de pago y el concepto. Guarda los recibos hasta verificar tu W-2.</p>
        `,
      },
      {
        id: 'recibo-y-w2',
        title: 'Cómo se conectan el recibo y tu W-2',
        html: `
          <p>Tu último recibo del año y tu Formulario W-2 deben coincidir en general: Casilla 1 salarios gravables federales (bruto menos 401(k) tradicional, salud y HSA/FSA), Casilla 3 salarios del Seguro Social, Casilla 5 salarios de Medicare y Casilla 2 impuesto federal retenido. Las casillas estatales reflejan salarios e impuestos estatales.</p>
          <p>Las diferencias pueden venir de ingreso imputado, pago por enfermedad de terceros, gastos de mudanza o beneficios adicionales. Si la Casilla 1 no coincide con tu YTD gravable final, pregunta a nómina antes de declarar.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuáles son las líneas principales de un recibo de pago?',
        answer:
          'Sueldo bruto, impuestos retenidos (FIT federal, FICA/OASDI/Medicare, SIT estatal e impuesto local), deducciones antes y después de impuestos, pago neto y totales año hasta la fecha. Los empleadores deben mostrar suficiente detalle para verificar pago y horas según las leyes estatales.',
      },
      {
        question: '¿Qué significa FICA en mi recibo de pago?',
        answer:
          'FICA es la Ley Federal de Contribuciones al Seguro: Seguro Social (6.2% hasta la base salarial) y Medicare (1.45%) retenidos de tus salarios. Tu empleador paga una cantidad igual que no aparece como deducción de tu pago.',
      },
      {
        question: '¿Por qué mi retención federal no coincide con mi tramo de impuestos?',
        answer:
          'La retención se calcula por cheque con tablas anualizadas y tus datos del W-4, mientras que tu tramo de impuestos aplica solo a la parte superior del ingreso gravable. Bonos, horas extra y horas irregulares pueden hacer que la retención de un cheque parezca más alta o más baja de lo normal.',
      },
      {
        question: '¿Qué significa YTD en un recibo de pago?',
        answer:
          'YTD significa año hasta la fecha: montos acumulados desde el 1 de enero hasta la fecha de pago actual. Se reinicia cada enero y sirve para revisar la base del Seguro Social, los límites del 401(k) y el impuesto anual esperado.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/guias/que-significa-ytd-en-mi-cheque-de-pago/', label: '¿Qué significa YTD?', badge: 'GUÍA', blurb: 'Totales año hasta la fecha y límites anuales.' },
      { href: '/es/guias/que-es-fica-en-mi-cheque-de-pago/', label: '¿Qué es FICA?', badge: 'GUÍA', blurb: 'Seguro Social y Medicare explicados.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Compara la retención esperada con tu recibo.' },
    ],
  },
  {
    slug: 'limites-401k-2027',
    path: '/es/guias/limites-401k-2027/',
    title: 'Límites de aportación al 401(k) 2027 y aportación del empleador',
    description:
      'Límite de aportación del empleado al 401(k) de $25,500 en 2027, reglas de la aportación del empleador, 401(k) tradicional vs Roth, vesting y efecto en el pago neto.',
    h1: 'Límites de aportación al 401(k) 2027',
    kicker: 'Guía / Retiro',
    heroLead:
      'El límite del empleado para 401(k) en 2027 es de $25,500. Así funciona el límite, cómo encaja la aportación del empleador y cómo elegir un porcentaje sin dañar tu pago neto.',
    quickAnswer:
      '<p><strong>Para 2027, el límite de aportaciones electivas del empleado al 401(k) es de $25,500.</strong> Las aportaciones adicionales para mayores de 50 años son aparte y aparecen en el Aviso 2026-66 del IRS. La aportación del empleador no cuenta para el límite de $25,500. Una aportación tradicional del 5% sobre un salario de $60,000 es de $3,000 y ahorra unos $360 de impuesto federal en Texas, pero baja el pago neto a unos $47,818.</p>',
    sections: [
      {
        id: 'tabla-limites-401k-2027',
        title: 'Límites del 401(k) en 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Límite</th><th>Monto 2027</th></tr></thead>
            <tbody>
              <tr><td>Aportaciones electivas del empleado (tradicional + Roth combinadas)</td><td class="num">$25,500</td></tr>
              <tr><td>Aportaciones adicionales para 50+</td><td>Límite aparte — consulta el Aviso 2026-66 del IRS</td></tr>
              <tr><td>Aportación del empleador</td><td>No cuenta para el límite de $25,500; el límite total del plan es mayor</td></tr>
              <tr><td>HSA solo titular / familiar (cuenta aparte)</td><td class="num">$4,500 / $9,000</td></tr>
            </tbody>
          </table></div>
          <p class="note">El límite del empleado es por persona, sumando todos los planes 401(k), 403(b) y la mayoría de 457(b). La aportación del empleador suele tener su propio calendario de vesting. Consulta el Aviso 2026-66 del IRS y la Publicación 15.</p>
        `,
      },
      {
        id: 'aportacion-empleador',
        title: 'Cómo funciona la aportación del empleador',
        html: `
          <p>La aportación del empleador es compensación adicional que entra a tu cuenta cuando aportas. Fórmulas comunes incluyen 100% de los primeros 3% y 50% del siguiente 2%, o una aportación del 50% hasta el 6% del salario. La aportación suele tener un calendario de vesting, por ejemplo 20% por año durante cinco años.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Salario</th><th>Tu aportación del 5%</th><th>Ejemplo de aportación: 100% primeros 3% + 50% siguiente 2%</th></tr></thead>
            <tbody>
              <tr><td>$60,000</td><td class="num">$3,000</td><td class="num">$2,400</td></tr>
              <tr><td>$100,000</td><td class="num">$5,000</td><td class="num">$4,000</td></tr>
            </tbody>
          </table></div>
          <p>Si tu presupuesto lo permite, aporta al menos lo necesario para capturar toda la aportación del empleador: rechazarla es dejar parte de tu compensación sobre la mesa.</p>
        `,
      },
      {
        id: 'tradicional-vs-roth-401k',
        title: '401(k) tradicional vs Roth y pago neto',
        html: `
          <p><strong>401(k) tradicional:</strong> las aportaciones reducen el impuesto federal y de la mayoría de los estados ahora; los retiros en la jubilación se gravan como ingreso ordinario. La aportación no reduce el Seguro Social ni Medicare. <strong>Roth 401(k):</strong> las aportaciones son después de impuestos, crecen libres de impuestos y los retiros calificados son libres de impuestos; no hay beneficio fiscal actual.</p>
          <p>Con un salario de $60,000 en Texas, una aportación tradicional del 5% ($3,000) ahorra unos $360 de impuesto federal en un tramo marginal del 12% y reduce el pago neto de $50,458 a $47,818. Una aportación del 10% ($6,000) ahorra unos $720 y deja $45,178. Usa nuestra <a href="/es/calculadora-de-401k/">calculadora de 401(k)</a> para probar tu porcentaje y estado.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuál es el límite de aportación al 401(k) para 2027?',
        answer:
          'El límite de aportaciones electivas del empleado para 2027 es de $25,500 para aportaciones tradicionales y Roth combinadas. Las aportaciones adicionales para mayores de 50 años son aparte y aparecen en el Aviso 2026-66 del IRS. La aportación del empleador no cuenta para ese límite.',
      },
      {
        question: '¿La aportación del empleador cuenta para el límite?',
        answer:
          'No. La aportación del empleador o de reparto de utilidades es separada del límite de $25,500 del empleado y está sujeta a un límite total del plan más alto. La aportación puede estar sujeta a un calendario de vesting.',
      },
      {
        question: '¿Un 401(k) reduce el pago neto dólar por dólar?',
        answer:
          'No exactamente. La aportación reduce el pago neto por el monto aportado menos el impuesto sobre la renta que ahorras. En Texas, una aportación de $3,000 en un tramo federal del 12% reduce el pago neto unos $2,640 porque ahorras $360 de impuesto federal.',
      },
      {
        question: '¿Puedo aportar a un 401(k) y a una IRA el mismo año?',
        answer:
          'Sí, si cumples las reglas de elegibilidad de la IRA. El límite del 401(k) y el de la IRA son separados. Sin embargo, las fases de elegibilidad de Roth IRA dependen de tu ingreso bruto ajustado modificado, que incluye tu salario antes de la aportación al 401(k).',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/calculadora-de-401k/', label: 'Calculadora de 401(k)', badge: '401(K)', blurb: 'Prueba un porcentaje y mira el impacto en tu pago neto.' },
      { href: '/es/guias/hsa-vs-fsa-2027/', label: 'HSA vs FSA 2027', badge: 'GUÍA', blurb: 'Compara límites y ahorros fiscales de salud.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Agrega un porcentaje de 401(k) a tu cheque.' },
    ],
  },
  {
    slug: 'reglas-horas-extra-2027',
    path: '/es/guias/reglas-horas-extra-2027/',
    title: 'Reglas de horas extra 2027: FLSA, tiempo y medio y estados',
    description:
      'Quién califica para horas extra en 2027, cómo se calcula el tiempo y medio, qué bonos cuentan en la tarifa regular y reglas estatales de horas extra diarias.',
    h1: 'Reglas de horas extra en 2027',
    kicker: 'Guía / Horas extra',
    heroLead:
      'Las reglas de horas extra parecen simples —1.5 veces el pago después de 40 horas— pero los detalles deciden tu cheque. Así funcionan las reglas federales y estatales en 2027 y cómo calcular lo que deberías ganar.',
    quickAnswer:
      '<p><strong>Según la FLSA federal, la mayoría de los empleados por hora gana 1.5 veces su tarifa regular por las horas trabajadas más de 40 en una semana de trabajo.</strong> La tarifa regular incluye bonos no discrecionales y diferenciales de turno, no solo la tarifa por hora. Los asalariados pueden estar exentos según el nivel salarial y las funciones del puesto. Algunos estados exigen horas extra diarias o tiempo doble en ciertos turnos.</p>',
    sections: [
      {
        id: 'bases-horas-extra-flsa',
        title: 'Fundamentos federales de las horas extra',
        html: `
          <ul class="check-list">
            <li><strong>Semana de trabajo:</strong> las horas extra se cuentan por semana fija de 168 horas, normalmente de lunes a domingo. No se promedian dos semanas. Un día largo no cuenta como hora extra federal salvo que la semana supere 40 horas.</li>
            <li><strong>Empleados cubiertos:</strong> la mayoría de los trabajadores por hora están cubiertos por la FLSA. Los empleados ejecutivos, administrativos, profesionales y de ventas externas pueden estar exentos si cumplen las pruebas de salario y funciones.</li>
            <li><strong>Tarifa regular:</strong> divide la compensación total que no es de horas extra en la semana entre las horas trabajadas, incluidos bonos no discrecionales, comisiones y diferenciales.</li>
            <li><strong>Tiempo y medio:</strong> pago de horas extra = tarifa regular × 1.5 × horas extra. La prima es el 0.5× adicional sobre el pago regular de esas horas.</li>
          </ul>
        `,
      },
      {
        id: 'ejemplo-calculo-horas-extra',
        title: 'Ejemplo de cálculo de horas extra',
        html: `
          <p>Un empleado gana $25 por hora y trabaja 45 horas en una semana: 40 regulares más 5 extra. El pago bruto es (40 × $25) + (5 × $37.50) = $1,000 + $187.50 = $1,187.50 por la semana.</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Supuesto anual (52 semanas)</th><th>Sin horas extra</th><th>Con 5 horas extra semanales</th></tr></thead>
            <tbody>
              <tr><td>Pago regular</td><td class="num">$52,000</td><td class="num">$52,000</td></tr>
              <tr><td>Pago de horas extra</td><td class="num">$0</td><td class="num">$9,750</td></tr>
              <tr><td>Bruto total</td><td class="num">$52,000</td><td class="num">$61,750</td></tr>
              <tr><td>Pago neto estimado (TX, soltero)</td><td class="num">$44,030</td><td class="num">$51,864.12</td></tr>
            </tbody>
          </table></div>
          <p class="note">Soltero, sin deducciones antes de impuestos, Texas (sin impuesto estatal sobre salarios), reglas federales de 2027. Usa la <a href="/es/calculadora-de-horas-extra/">calculadora de horas extra</a> para tu estado, tarifa, horas dobles y semanas trabajadas.</p>
        `,
      },
      {
        id: 'reglas-estatales-horas-extra',
        title: 'Reglas estatales y especiales',
        html: `
          <p>La ley federal es un piso, no un techo. Los estados y empleadores pueden exigir más:</p>
          <ul class="check-list">
            <li><strong>Horas extra diarias:</strong> algunos estados, incluido California, exigen 1.5× después de 8 horas en un día y 2× después de 12; otros tienen reglas diarias para industrias específicas.</li>
            <li><strong>Reglas del séptimo día:</strong> algunos estados exigen pago adicional por trabajar siete días seguidos.</li>
            <li><strong>Enfermería y salud:</strong> algunos estados limitan las horas extra obligatorias o exigen reglas de turnos alternativos.</li>
            <li><strong>Asalariados no exentos:</strong> los trabajadores asalariados que no están exentos deben recibir horas extra según su tarifa regular.</li>
          </ul>
          <p>Las horas extra se gravan como salario ordinario; pueden elevar la retención de un cheque, pero la declaración anual reconcilia el impuesto. Esta guía es información general, no asesoría legal; consulta tu agencia laboral estatal o a un profesional calificado.</p>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cómo se calcula el tiempo y medio?',
        answer:
          'Multiplica tu tarifa regular por hora por 1.5 y luego por las horas extra. A $25 por hora: $25 × 1.5 = $37.50 por hora extra. Si tu tarifa regular incluye un diferencial de turno, súmalo primero.',
      },
      {
        question: '¿Los empleados asalariados reciben horas extra?',
        answer:
          'Solo si no están exentos. La exención generalmente requiere cumplir un umbral salarial y las pruebas de funciones ejecutivas, administrativas o profesionales. Los asalariados que no califican deben recibir horas extra después de 40 horas semanales.',
      },
      {
        question: '¿Un bono aumenta el pago de horas extra?',
        answer:
          'Los bonos no discrecionales (como bonos de producción o asistencia prometidos de antemano) suelen incluirse en la tarifa regular, lo que puede aumentar las horas extra de esa semana. Los bonos discrecionales generalmente pueden excluirse.',
      },
      {
        question: '¿Las horas extra se gravan diferente?',
        answer:
          'No. Las horas extra se gravan como salario ordinario para el impuesto federal, estatal y FICA. Un cheque más grande puede tener mayor retención en ese período, pero tu declaración anual reconcilia el ingreso y el impuesto total.',
      },
    ],
    sources: [
      ...FEDERAL_ES,
      { label: 'Departamento de Trabajo de EE. UU.: horas extra bajo la FLSA', url: 'https://www.dol.gov/agencies/whd/overtime' },
    ],
    related: [
      { href: '/es/calculadora-de-horas-extra/', label: 'Calculadora de horas extra', badge: 'EXTRA', blurb: 'Calcula 1.5× y 2× con pago neto.' },
      { href: '/es/calculadora-de-salario-por-hora/', label: 'Calculadora de salario por hora', badge: 'HORA', blurb: 'Convierte una tarifa por hora en pago anual.' },
      { href: '/es/guias/tabla-de-salario-por-hora/', label: 'Tabla de salario por hora', badge: 'GUÍA', blurb: 'Tarifas por hora comunes por semana, mes y año.' },
    ],
  },
  {
    slug: 'hsa-vs-fsa-2027',
    path: '/es/guias/hsa-vs-fsa-2027/',
    title: 'HSA vs FSA 2027: límites, ahorro fiscal y cómo elegir',
    description:
      'Compara HSA y FSA en 2027: límites ($4,500/$9,000 HSA y $3,500 FSA), ahorro en impuesto sobre la renta y FICA, acumulación, elegibilidad y conformidad estatal.',
    h1: 'HSA vs. FSA en 2027',
    kicker: 'Guía / Cuentas de salud',
    heroLead:
      'HSA y FSA reducen tus impuestos, pero funcionan distinto. Compara límites de 2027, ahorro fiscal, reglas de acumulación y elegibilidad para elegir la cuenta adecuada para tu plan de salud.',
    quickAnswer:
      '<p><strong>Para 2027, los límites de HSA son $4,500 solo titular y $9,000 familiar; el límite de FSA de salud es $3,500.</strong> Ambos reducen el impuesto federal sobre la renta y FICA cuando se financian por nómina, más impuesto estatal en la mayoría de los estados. El HSA requiere un plan de salud de deducible alto, se acumula y puede invertirse; el FSA lo ofrece el empleador, suele ser “úsalo o piérdelo” y no requiere HDHP. Un HSA de $4,500 ahorra unos $884 en impuestos a un trabajador soltero en Texas que gana $60,000.</p>',
    sections: [
      {
        id: 'tabla-hsa-vs-fsa-2027',
        title: 'HSA vs. FSA en 2027',
        html: `
          <div class="table-wrap"><table>
            <thead><tr><th>Característica</th><th>HSA (2027)</th><th>FSA de salud (2027)</th></tr></thead>
            <tbody>
              <tr><td>Límite de aportación</td><td class="num">$4,500 solo titular / $9,000 familiar</td><td class="num">$3,500 por empleado</td></tr>
              <tr><td>Requiere plan de deducible alto</td><td>Sí</td><td>No</td></tr>
              <tr><td>Dueño de la cuenta</td><td>Tú — te acompaña si cambias de empleo</td><td>Plan del empleador — suele terminar al salir</td></tr>
              <tr><td>Fondos no usados</td><td>Se acumulan indefinidamente y pueden invertirse</td><td>Úsalo o piérdelo con acumulación o gracia limitada si se ofrece</td></tr>
              <tr><td>Ahorro en renta y FICA</td><td>Sí por nómina</td><td>Sí por nómina</td></tr>
              <tr><td>Conformidad estatal</td><td>Mayoría de estados; California y Nueva Jersey no siguen la deducción</td><td>Mayoría sigue el trato federal; confirma tu estado</td></tr>
              <tr><td>Aportación adicional (55+)</td><td>Permitida — consulta guía del IRS</td><td>No aplica</td></tr>
            </tbody>
          </table></div>
        `,
      },
      {
        id: 'ejemplo-ahorro-hsa-fsa',
        title: 'Cuánto ahorra un HSA o FSA en impuestos',
        html: `
          <p>Las aportaciones por nómina mediante un plan de la Sección 125 reducen el impuesto sobre la renta y FICA. Aquí un trabajador soltero en Texas que gana $60,000 en 2027:</p>
          <div class="table-wrap"><table>
            <thead><tr><th>Aportación</th><th>Federal ahorrado</th><th>FICA ahorrado</th><th>Ahorro total</th><th>Costo neto</th></tr></thead>
            <tbody>
              <tr><td>$2,000 HSA</td><td class="num">$240</td><td class="num">$153</td><td class="num">$393</td><td class="num">$1,607</td></tr>
              <tr><td>$4,500 HSA (límite)</td><td class="num">$540</td><td class="num">$344.25</td><td class="num">$884.25</td><td class="num">$3,615.75</td></tr>
              <tr><td>$3,500 FSA (límite)</td><td class="num">$420</td><td class="num">$267.75</td><td class="num">$687.75</td><td class="num">$2,812.25</td></tr>
            </tbody>
          </table></div>
          <p class="note">Asume que no hay otras deducciones antes de impuestos, un tramo marginal federal del 12% y Texas (sin impuesto estatal sobre salarios). Tramos más altos ahorran más impuesto federal; estados con impuesto sobre la renta agregan ahorro estatal.</p>
          <p>Usa la <a href="/es/calculadora-de-ahorro-hsa-fsa/">calculadora de ahorro HSA/FSA</a> con tu salario, aportación y estado.</p>
        `,
      },
      {
        id: 'elegir-hsa-fsa-2027',
        title: 'Cómo elegir',
        html: `
          <ul class="check-list">
            <li><strong>Elige HSA si</strong> tienes un plan de salud de deducible alto que califica, quieres invertir para gastos médicos futuros o valoras que la cuenta te acompañe al cambiar de empleo.</li>
            <li><strong>Elige FSA si</strong> no tienes HDHP, tienes gastos médicos predecibles o quieres deducciones por nómina disponibles de inmediato para gastos elegibles.</li>
            <li><strong>Usa ambos con cuidado:</strong> un FSA de salud de propósito general descalifica las aportaciones a HSA. Un FSA de propósito limitado (dental, visión, preventivo) puede combinarse con un HSA, y el FSA de cuidado de dependientes es aparte.</li>
            <li><strong>Hazlo por nómina siempre que puedas:</strong> las aportaciones por nómina también evitan el impuesto del Seguro Social y Medicare, mientras que una deducción en la declaración solo ahorra impuesto sobre la renta.</li>
          </ul>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Cuáles son los límites de HSA y FSA para 2027?',
        answer:
          'Para 2027, el límite de HSA es de $4,500 para cobertura solo titular y $9,000 para cobertura familiar, más aportaciones adicionales para mayores de 55 años. El límite de reducción salarial del FSA de salud es de $3,500 por empleado.',
      },
      {
        question: '¿HSA y FSA reducen el impuesto del Seguro Social?',
        answer:
          'Sí, cuando las aportaciones se hacen mediante una deducción de nómina de la Sección 125. Reducen el impuesto federal sobre la renta y FICA. Eso baja tus salarios del Seguro Social del año, lo que puede afectar ligeramente beneficios futuros, pero aumenta el pago neto actual.',
      },
      {
        question: '¿Puedo tener HSA y FSA al mismo tiempo?',
        answer:
          'No puedes aportar a un HSA mientras estés cubierto por un FSA de salud de propósito general. Puedes combinar un HSA con un FSA de propósito limitado para dental y visión o con un FSA de cuidado de dependientes, que tiene reglas y límites separados.',
      },
      {
        question: '¿California permite deducir el HSA?',
        answer:
          'No. California no sigue las reglas federales del HSA, así que las aportaciones a HSA no reducen el salario gravable de California aunque sí reducen el impuesto federal y FICA. Nueva Jersey tampoco suele seguir la deducción. El ahorro estatal en otros estados depende de su conformidad.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/calculadora-de-ahorro-hsa-fsa/', label: 'Calculadora de ahorro HSA/FSA', badge: 'HSA/FSA', blurb: 'Estima ahorro en renta y FICA.' },
      { href: '/es/guias/limites-401k-2027/', label: 'Límites de 401(k) 2027', badge: 'GUÍA', blurb: 'Límites de retiro y aportación del empleador.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Mira tu pago neto con beneficios antes de impuestos.' },
    ],
  },
  {
    slug: 'reembolso-o-deuda-de-impuestos',
    path: '/es/guias/reembolso-o-deuda-de-impuestos/',
    title: '¿Reembolso o deuda de impuestos en 2027? Cómo ajustar tu W-4',
    description:
      'Por qué recibes reembolso o debes impuestos, cómo funciona la retención durante el año, reglas de safe harbor y cómo ajustar los pasos 2, 3 y 4 del W-4 para 2027.',
    h1: '¿Reembolso o deuda de impuestos? Cómo ajustar tu W-4',
    kicker: 'Guía / Planificación fiscal',
    heroLead:
      'Un reembolso grande significa que prestaste dinero al gobierno sin intereses; un saldo a pagar inesperado puede traer multas. Así funciona la retención, por qué ocurre el desajuste y cómo ajustar tu W-4 de 2027.',
    quickAnswer:
      '<p><strong>Un reembolso significa que retuvieron demasiado impuesto durante el año; un saldo a pagar significa que retuvieron muy poco.</strong> El IRS generalmente espera que hayas pagado al menos el 90% de tu impuesto de 2027 o el 100% de tu impuesto de 2026 (110% si tu ingreso bruto ajustado de 2026 superó $150,000) mediante retención y pagos estimados para evitar multa por pago insuficiente. Corrige la diferencia con el Formulario W-4: marca el Paso 2 si tienes dos empleos, reclama créditos en el Paso 3, agrega retención extra en el Paso 4(c) o ajusta otros ingresos/deducciones en los pasos 4(a)–(b).</p>',
    sections: [
      {
        id: 'por-que-reembolso-o-deuda',
        title: 'Por qué recibes reembolso o debes',
        html: `
          <p>La retención es una estimación de pago sobre la marcha. Tu empleador calcula la retención federal con tu W-4 y el salario de cada cheque; tu impuesto real depende del ingreso anual total, estado civil fiscal, deducciones y créditos. Desajustes comunes en 2027:</p>
          <ul class="check-list">
            <li><strong>Dos empleos o pareja que trabaja:</strong> cada empleo retiene como si fuera tu único ingreso, así que la retención combinada queda baja salvo que marques el Paso 2.</li>
            <li><strong>Ingresos adicionales o 1099:</strong> no hay retención sobre trabajo independiente, gigs o inversiones; pueden requerirse pagos estimados.</li>
            <li><strong>Cambios de vida:</strong> matrimonio, divorcio, un hijo o un cambio de empleo de tu pareja modifican créditos y tramos a mitad de año.</li>
            <li><strong>Bonos u horas extra:</strong> la retención suplementaria del 22% puede retener de más o de menos según tu tramo.</li>
            <li><strong>Créditos y deducciones:</strong> el crédito tributario por hijos, créditos educativos o deducciones detalladas reducen el impuesto pero no la retención salvo que los pongas en el W-4.</li>
          </ul>
        `,
      },
      {
        id: 'safe-harbor-y-multas',
        title: 'Reglas de safe harbor y multas por pago insuficiente',
        html: `
          <p>Puedes deber impuestos en abril sin multa si cumples un safe harbor mediante retención y pagos estimados oportunos. Para la mayoría de contribuyentes eso significa pagar al menos el <strong>90% del impuesto del año actual</strong> o el <strong>100% del impuesto del año anterior</strong>. Si tu ingreso bruto ajustado del año anterior superó $150,000 (o $75,000 para casado por separado), el safe harbor del año anterior sube al <strong>110%</strong>.</p>
          <p>La multa se calcula sobre el monto pagado de menos durante el período en que estuvo impago, así que ponerte al día antes cuesta menos. La retención se considera pagada de forma uniforme durante el año, mientras que los pagos estimados se acreditan cuando se hacen. Aplican reglas especiales para agricultores, pescadores y algunos contribuyentes de ingresos altos.</p>
          <p class="note">Estas son reglas generales de planificación para 2027, no asesoría fiscal. Usa el Formulario 2210 del IRS o consulta a un profesional si podrías deber una multa.</p>
        `,
      },
      {
        id: 'ajustar-w4-pasos',
        title: 'Cómo ajustar tu retención paso a paso',
        html: `
          <ol class="steps">
            <li><strong>Estima tu impuesto de 2027:</strong> proyecta el ingreso total de todos los empleos, resta la deducción estándar o detallada, aplica créditos y compara con la retención esperada. Nuestra <a href="/es/calculadora-de-retencion-w4/">calculadora de retención W-4</a> puede ayudarte con la retención federal.</li>
            <li><strong>¿Dos ingresos? Marca el Paso 2:</strong> si tienes dos empleos o una pareja que trabaja, usa el Estimador de Retención del IRS y marca el Paso 2 (o usa la hoja de varios empleos del W-4) para que cada empleo retenga lo suficiente.</li>
            <li><strong>Créditos en el Paso 3:</strong> escribe el monto total en dólares de los créditos que esperas —por ejemplo, crédito por hijos o créditos educativos—, no un número de asignaciones. Los créditos reducen la retención dólar por dólar.</li>
            <li><strong>Ajusta otros ingresos o deducciones en 4(a)/(b):</strong> escribe ingresos que no vienen del empleo, como intereses, dividendos o ganancias 1099, en 4(a), y deducciones que esperas reclamar más allá de la estándar en 4(b).</li>
            <li><strong>Usa el Paso 4(c) para afinar:</strong> pide a tu empleador un monto fijo extra por cheque. Divide el faltante proyectado entre los cheques que quedan en el año.</li>
            <li><strong>Revisa después de unos cheques:</strong> compara el YTD retenido con tu estimación y ajusta si hace falta. Entrega un W-4 nuevo a tu empleador; nunca lo envíes al IRS.</li>
          </ol>
        `,
      },
    ],
    faqs: [
      {
        question: '¿Por qué debo impuestos en lugar de recibir reembolso?',
        answer:
          'Normalmente porque retuvieron muy poco durante el año: dos empleos o una pareja que trabaja sin marcar el Paso 2, ingresos adicionales sin pagos estimados, un cambio de vida a mitad de año o créditos/deducciones que no pusiste en tu W-4. Un saldo grande también puede generar multa por pago insuficiente.',
      },
      {
        question: '¿Cuál es la regla de safe harbor para multas por pago insuficiente?',
        answer:
          'Para la mayoría de contribuyentes, no hay multa si la retención y los pagos estimados oportunos cubren al menos el 90% del impuesto del año actual o el 100% del impuesto del año anterior. Si el AGI del año anterior superó $150,000 ($75,000 casado por separado), el safe harbor del año anterior es 110%.',
      },
      {
        question: '¿Cómo dejo de recibir un reembolso grande?',
        answer:
          'Aumenta tu pago neto durante el año reduciendo la retención excesiva: reclama los créditos a los que tienes derecho en el Paso 3 del W-4, reduce la retención extra del Paso 4(c) y usa el Estimador de Retención del IRS o nuestra calculadora W-4 para revisar el resultado. Recuerda que el reembolso es solo la devolución de tu propio dinero retenido de más.',
      },
      {
        question: '¿Necesito presentar un W-4 nuevo cada año?',
        answer:
          'No. Un W-4 sigue vigente hasta que entregas uno nuevo a tu empleador. Deberías revisarlo después de matrimonio, divorcio, un hijo, un nuevo empleo, un aumento, un cambio de empleo de tu pareja o un cambio grande en otros ingresos o deducciones.',
      },
    ],
    sources: FEDERAL_ES,
    related: [
      { href: '/es/calculadora-de-retencion-w4/', label: 'Calculadora de retención W-4', badge: 'W-4', blurb: 'Mira la retención federal por cheque.' },
      { href: '/es/guias/que-es-fit-en-mi-cheque-de-pago/', label: '¿Qué es FIT?', badge: 'GUÍA', blurb: 'El impuesto federal retenido explicado.' },
      { href: '/es/', label: 'Calculadora de Texas', badge: 'TX', blurb: 'Estima tu pago neto de 2027.' },
    ],
  },
];

export function getEsGuide(slug: string): EsGuideData | undefined {
  return ES_GUIDES.find((guide) => guide.slug === slug);
}
