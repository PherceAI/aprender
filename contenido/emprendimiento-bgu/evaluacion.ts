import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Evaluación del proyecto de emprendimiento» (ficha 4.2.1,
// pág. 8). Cada cálculo se revisó dos veces.

export const LECCIONES_EVALUACION: Record<string, TemaAbierto> = {
  'emp-viabilidad': {
    abierto: true,
    minutos: {1: 12, 2: 10, 3: 10, 4: 10, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Antes de invertir hay que saber si el proyecto vale la pena. La evaluación financiera compara la inversión con el dinero que el proyecto generará, sabiendo que un dólar de hoy vale más que uno del futuro.'},
        {
          tipo: 'puntos',
          titulo: 'Los indicadores',
          puntos: [
            'VAN: el valor actual neto; los flujos futuros traídos a hoy menos la inversión.',
            'TIR: la tasa interna de retorno; la tasa a la que el VAN vale cero.',
            'Período de recuperación: el tiempo que tarda en volver la inversión.',
            'Relación beneficio-costo: lo que se recibe por cada dólar invertido.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Cómo se decide',
          columnas: ['Se acepta el proyecto', 'Se rechaza el proyecto'],
          filas: [
            {aspecto: 'VAN', a: 'Mayor que cero.', b: 'Menor que cero.'},
            {aspecto: 'TIR', a: 'Mayor que la tasa exigida.', b: 'Menor que la tasa exigida.'},
            {aspecto: 'Relación beneficio-costo', a: 'Mayor que 1.', b: 'Menor que 1.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El VAN de un proyecto de un año',
          situacion: 'Un proyecto pide invertir $1 000 hoy y devolverá $1 200 dentro de un año. Si se exige una rentabilidad del 10 %, ¿conviene?',
          explicacion: 'Valor de hoy del flujo: 1 200 ÷ 1,10 = $1 090,91. VAN: 1 090,91 − 1 000 = $90,91. Decisión: el VAN es mayor que cero, así que conviene. TIR: 20 %, porque 1 000 × 1,20 = 1 200, y supera el 10 % exigido.',
        },
        {tipo: 'clave', texto: 'VAN = flujos futuros traídos a hoy − inversión; si es mayor que 0, se acepta. TIR: la tasa que hace el VAN igual a 0; se acepta si supera la tasa exigida. También: período de recuperación y relación beneficio-costo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El pronóstico de ventas (forecast) estima cuánto venderá el emprendimiento en los próximos meses o años. Es la base del plan: de él dependen la producción, las compras, el personal y el flujo de caja.'},
        {
          tipo: 'puntos',
          titulo: 'Métodos de pronóstico',
          puntos: [
            'Datos históricos: proyectar a partir de las ventas pasadas.',
            'Promedio móvil: usar el promedio de los últimos períodos.',
            'Tasa de crecimiento: aumentar las ventas en un porcentaje cada período.',
            'Opinión de expertos: estimaciones de quienes conocen el mercado.',
            'Investigación de mercado: estimar a partir de encuestas a posibles clientes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Métodos cuantitativos y cualitativos',
          columnas: ['Cuantitativos', 'Cualitativos'],
          filas: [
            {aspecto: 'Se basan en', a: 'Datos numéricos del pasado.', b: 'Opiniones y juicios.'},
            {aspecto: 'Cuándo sirven', a: 'Cuando hay historial de ventas.', b: 'Cuando el negocio es nuevo.'},
            {aspecto: 'Ejemplo', a: 'El promedio móvil.', b: 'La opinión de los vendedores.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Proyectar con una tasa de crecimiento',
          situacion: 'Una tienda vendió $10 000 este año y espera crecer un 10 % cada año. ¿Cuánto venderá en los próximos 2 años?',
          explicacion: 'Año 1: 10 000 × 1,10 = $11 000. Año 2: 11 000 × 1,10 = $12 100. Cuidado: es una estimación; hay que compararla cada mes con las ventas reales.',
        },
        {tipo: 'clave', texto: 'Pronóstico de ventas: estima las ventas futuras y guía la producción, las compras y el flujo de caja. Métodos cuantitativos (históricos, promedio móvil, tasa de crecimiento) y cualitativos (expertos, encuestas).'},
      ],
      3: [
        {tipo: 'texto', texto: 'El flujo de caja (cashflow) registra el dinero que entra y sale del emprendimiento en cada período. Muestra si habrá efectivo suficiente para pagar a tiempo, algo que la utilidad no siempre muestra.'},
        {
          tipo: 'puntos',
          titulo: 'Partes del flujo de caja',
          puntos: [
            'Saldo inicial: el dinero con que empieza el período.',
            'Entradas: los cobros por ventas, los préstamos recibidos y los aportes.',
            'Salidas: los pagos de insumos, sueldos, arriendo, impuestos y cuotas.',
            'Saldo final: el saldo inicial más las entradas menos las salidas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Flujo de caja y estado de resultados',
          columnas: ['Flujo de caja', 'Estado de resultados'],
          filas: [
            {aspecto: 'Registra', a: 'El dinero cuando entra o sale.', b: 'Los ingresos y gastos cuando ocurren.'},
            {aspecto: 'Una venta a crédito', a: 'Cuenta cuando se cobra.', b: 'Cuenta cuando se vende.'},
            {aspecto: 'Pregunta que responde', a: '¿Alcanza el dinero para pagar?', b: '¿El negocio gana o pierde?'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El flujo de un mes',
          situacion: 'Un taller empieza el mes con $500. Cobra $3 000 por ventas y paga $1 200 de materiales, $1 400 de sueldos y $600 de una cuota del préstamo. ¿Con cuánto termina el mes?',
          explicacion: 'Entradas: $3 000. Salidas: 1 200 + 1 400 + 600 = $3 200. Flujo del mes: 3 000 − 3 200 = −$200. Saldo final: 500 − 200 = $300. Alerta: el mes gastó más de lo que cobró; si se repite, faltará dinero.',
        },
        {tipo: 'clave', texto: 'Flujo de caja: saldo inicial + entradas − salidas = saldo final. Registra el dinero cuando entra o sale y muestra si alcanzará para pagar a tiempo.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El margen de contribución es lo que cada producto aporta, después de cubrir su costo variable, para pagar los costos fijos y dejar utilidad. Ayuda a decidir qué productos conviene impulsar.'},
        {
          tipo: 'puntos',
          titulo: 'Las fórmulas',
          puntos: [
            'Margen unitario: el precio menos el costo variable unitario.',
            'Margen total: el margen unitario por las unidades vendidas.',
            'Razón de contribución: el margen unitario dividido para el precio, en porcentaje.',
            'Utilidad: el margen de contribución total menos los costos fijos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos productos de una cafetería',
          columnas: ['Café', 'Sánduche'],
          filas: [
            {aspecto: 'Precio', a: '$2.', b: '$4.'},
            {aspecto: 'Costo variable', a: '$0,60.', b: '$2,40.'},
            {aspecto: 'Margen de contribución', a: '$1,40, el 70 % del precio.', b: '$1,60, el 40 % del precio.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cuánto deja una heladería',
          situacion: 'Una heladería vende 500 helados al mes a $2. Cada uno le cuesta $0,80 y sus costos fijos son $400. ¿Cuál es el margen de contribución y la utilidad?',
          explicacion: 'Margen unitario: 2 − 0,80 = $1,20. Margen total: 1,20 × 500 = $600. Utilidad: 600 − 400 = $200. Razón de contribución: 1,20 ÷ 2 = 60 %.',
        },
        {tipo: 'clave', texto: 'Margen de contribución = precio − costo variable. Margen total = margen unitario × unidades. Utilidad = margen total − costos fijos. Conviene impulsar los productos con mayor margen.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Todo proyecto tiene riesgos: cosas que pueden salir mal y afectar sus resultados. Evaluarlos permite prepararse. Se pueden analizar de forma cualitativa, describiéndolos, o cuantitativa, midiéndolos con números.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de riesgo',
          puntos: [
            'De mercado: que las ventas sean menores a lo esperado.',
            'Financiero: que suban las tasas o falte dinero para pagar.',
            'Operativo: fallas en la producción, los proveedores o el personal.',
            'Legal: cambios en las leyes o falta de permisos.',
            'Externo: desastres naturales, crisis o pandemias.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Evaluación cualitativa y cuantitativa',
          columnas: ['Cualitativa', 'Cuantitativa'],
          filas: [
            {aspecto: 'Cómo mide', a: 'Con categorías: bajo, medio o alto.', b: 'Con números y probabilidades.'},
            {aspecto: 'Herramienta', a: 'La matriz de probabilidad e impacto.', b: 'El análisis de sensibilidad y de escenarios.'},
            {aspecto: 'Ventaja', a: 'Es rápida y sencilla.', b: 'Es más precisa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Análisis de sensibilidad',
          situacion: 'Un proyecto tiene un VAN de $5 000 si vende 1 000 unidades. Si las ventas bajan un 20 %, el VAN cae a −$1 000. ¿Qué indica?',
          explicacion: 'Sensibilidad: el proyecto depende mucho de las ventas. Riesgo: con una caída del 20 % deja de ser rentable. Medidas: asegurar clientes antes de invertir, empezar más pequeño o tener un plan B.',
        },
        {tipo: 'clave', texto: 'Riesgos: de mercado, financiero, operativo, legal y externo. Evaluación cualitativa (matriz de probabilidad e impacto) y cuantitativa (sensibilidad y escenarios). Ante cada riesgo: prevenir, reducir o tener un plan B.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const VI = 'emp-viabilidad';

export const PREGUNTAS_EVALUACION: Pregunta[] = [
  // ── VAN y TIR
  q('emp-vi-01', `${VI}-1`, D, 1, 'Según el VAN, un proyecto se acepta cuando el VAN es ____.', ['mayor que cero', 'menor que cero', 'igual a la inversión', 'negativo'], 0, [
    'Correcto: genera más de lo que exige el inversionista.',
    'Con VAN negativo se pierde valor.',
    'No es el criterio.',
    'Negativo significa que no conviene.',
  ], {formato: 'completamiento'}),
  q('emp-vi-02', `${VI}-1`, PP, 2, 'La TIR es ____.', ['la tasa a la que el VAN vale cero', 'la tasa de inflación', 'el tiempo de recuperación', 'la utilidad neta'], 0, [
    'Correcto: es la rentabilidad propia del proyecto.',
    'La inflación es otro indicador.',
    'Ese es el período de recuperación.',
    'La utilidad es otro concepto.',
  ], {formato: 'completamiento'}),
  q('emp-vi-03', `${VI}-1`, PP, 3, 'Un proyecto invierte $1 000 hoy y devolverá $1 200 en un año. Con una tasa exigida del 10 %, su VAN es aproximadamente ____.', ['$90,91', '$200', '$1 090,91', '−$90,91'], 0, [
    'Correcto: 1 200 ÷ 1,10 − 1 000 = $90,91.',
    'Falta traer el flujo a valor de hoy.',
    'Falta restar la inversión.',
    'El VAN es positivo.',
  ], {formato: 'completamiento'}),
  q('emp-vi-04', `${VI}-1`, PP, 2, 'Un proyecto con una TIR del 18 % frente a una tasa exigida del 12 % ____.', ['conviene, porque su TIR supera la tasa exigida', 'no conviene', 'es indiferente', 'tiene un VAN negativo'], 0, [
    'Correcto: rinde más de lo que se exige.',
    'La TIR es mayor que la tasa exigida.',
    'Supera la tasa exigida.',
    'Con TIR mayor que la tasa, el VAN es positivo.',
  ], {formato: 'completamiento'}),

  // ── Pronóstico
  q('emp-vi-05', `${VI}-2`, D, 1, 'El pronóstico de ventas es importante porque ____.', ['de él dependen la producción, las compras y el flujo de caja', 'reemplaza a la contabilidad', 'fija los impuestos', 'define el organigrama'], 0, [
    'Correcto: es la base del plan.',
    'No reemplaza los registros contables.',
    'Los impuestos los fija la ley.',
    'El organigrama es la estructura del negocio.',
  ], {formato: 'completamiento'}),
  q('emp-vi-06', `${VI}-2`, PP, 2, 'Una tienda vendió $10 000 y espera crecer un 10 % cada año. En dos años venderá ____.', ['$12 100', '$12 000', '$11 000', '$20 000'], 0, [
    'Correcto: 10 000 × 1,1 × 1,1 = $12 100.',
    'Sería sumar 10 % del primer año dos veces.',
    'Es lo del primer año.',
    'Sería duplicar las ventas.',
  ], {formato: 'completamiento'}),
  q('emp-vi-07', `${VI}-2`, PP, 1, 'Para un negocio nuevo, sin historial de ventas, conviene un método de pronóstico ____.', ['cualitativo, como la opinión de expertos o las encuestas', 'basado solo en datos históricos', 'de promedio móvil', 'que repita las ventas del año pasado'], 0, [
    'Correcto: no hay datos pasados.',
    'No hay datos históricos.',
    'Necesita ventas anteriores.',
    'No hubo año pasado.',
  ], {formato: 'completamiento'}),
  q('emp-vi-08', `${VI}-2`, PP, 1, 'Con ventas de $900, $1 000 y $1 100 en los últimos tres meses, el promedio móvil pronostica ____.', ['$1 000', '$3 000', '$1 100', '$900'], 0, [
    'Correcto: (900 + 1 000 + 1 100) ÷ 3 = $1 000.',
    'Es la suma, falta dividir para 3.',
    'Es solo el último mes.',
    'Es solo el primer mes.',
  ], {formato: 'completamiento'}),

  // ── Flujo de caja
  q('emp-vi-09', `${VI}-3`, D, 1, 'En el flujo de caja, el saldo final es ____.', ['saldo inicial + entradas − salidas', 'entradas − costos fijos', 'utilidad neta + impuestos', 'activo − pasivo'], 0, [
    'Correcto: es el dinero con que termina el período.',
    'Faltan el saldo inicial y las demás salidas.',
    'No es el flujo de caja.',
    'Eso es el patrimonio.',
  ], {formato: 'completamiento'}),
  q('emp-vi-10', `${VI}-3`, PP, 2, 'Un taller empieza con $500, cobra $3 000 y paga $3 200. Su saldo final es ____.', ['$300', '$700', '−$200', '$3 700'], 0, [
    'Correcto: 500 + 3 000 − 3 200 = $300.',
    'Sería sumar los $200 en lugar de restarlos.',
    'Es el flujo del mes, sin el saldo inicial.',
    'Sería no restar las salidas.',
  ], {formato: 'completamiento'}),
  q('emp-vi-11', `${VI}-3`, PP, 1, 'En el flujo de caja, una venta a crédito se registra ____.', ['cuando se cobra', 'cuando se vende', 'nunca', 'el año siguiente'], 0, [
    'Correcto: el flujo registra el dinero que entra.',
    'Así la registra el estado de resultados.',
    'Sí se registra, al cobrarla.',
    'Se registra en el período en que se cobra.',
  ], {formato: 'completamiento'}),
  q('emp-vi-12', `${VI}-3`, PP, 1, '¿Cuáles son salidas en un flujo de caja?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: sueldos, cuota del préstamo e insumos.',
    'El cobro de una venta es una entrada.',
    'El cobro de una venta es una entrada.',
    'El cobro de una venta es una entrada.',
  ], {formato: 'seleccion', elementos: ['El pago de sueldos', 'El cobro de una venta', 'La cuota de un préstamo', 'El pago de insumos'], solucion: [0, 2, 3]}),

  // ── Margen de contribución
  q('emp-vi-13', `${VI}-4`, PP, 1, 'Un helado se vende a $2 y su costo variable es $0,80. Su margen de contribución unitario es ____.', ['$1,20', '$2,80', '$0,80', '$1,60'], 0, [
    'Correcto: 2 − 0,80 = $1,20.',
    'Sería sumar en lugar de restar.',
    'Es el costo variable.',
    'No corresponde a la resta.',
  ], {formato: 'completamiento'}),
  q('emp-vi-14', `${VI}-4`, PP, 2, 'Si se venden 500 helados con un margen de $1,20 y los costos fijos son $400, la utilidad es ____.', ['$200', '$600', '$1 000', '$400'], 0, [
    'Correcto: 1,20 × 500 − 400 = $200.',
    'Es el margen total, falta restar los costos fijos.',
    'Son las ventas totales.',
    'Son los costos fijos.',
  ], {formato: 'completamiento'}),
  q('emp-vi-15', `${VI}-4`, PP, 2, 'Un café de $2 con un costo variable de $0,60 tiene una razón de contribución de ____.', ['70 %', '30 %', '60 %', '140 %'], 0, [
    'Correcto: 1,40 ÷ 2 = 0,70.',
    'Es la proporción del costo variable.',
    'No corresponde al cálculo.',
    'Sería dividir para $1.',
  ], {formato: 'completamiento'}),

  // ── Riesgos
  q('emp-vi-16', `${VI}-5`, PP, 1, 'Que suban las tasas de interés y falte dinero para pagar es un riesgo ____.', ['financiero', 'de mercado', 'legal', 'operativo'], 0, [
    'Correcto: afecta al dinero del proyecto.',
    'El de mercado es vender menos.',
    'El legal trata de leyes y permisos.',
    'El operativo trata de la producción.',
  ], {formato: 'completamiento'}),
  q('emp-vi-17', `${VI}-5`, PP, 1, 'La matriz de probabilidad e impacto es una herramienta de evaluación ____ del riesgo.', ['cualitativa', 'cuantitativa', 'contable', 'tributaria'], 0, [
    'Correcto: clasifica los riesgos en bajo, medio o alto.',
    'La cuantitativa usa números, como la sensibilidad.',
    'No es contable.',
    'No es tributaria.',
  ], {formato: 'completamiento'}),
  q('emp-vi-18', `${VI}-5`, PP, 2, 'Si el VAN de un proyecto pasa de $5 000 a −$1 000 cuando las ventas bajan un 20 %, el proyecto ____.', ['es muy sensible a las ventas', 'no tiene riesgos', 'siempre será rentable', 'no depende de las ventas'], 0, [
    'Correcto: una caída moderada lo vuelve no rentable.',
    'Muestra un riesgo claro.',
    'Puede dejar de ser rentable.',
    'Depende mucho de ellas.',
  ], {formato: 'completamiento'}),
];
