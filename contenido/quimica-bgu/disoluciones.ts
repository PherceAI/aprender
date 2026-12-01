import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química general»: Química de sistemas dispersos y Reacciones ácido-base
// (ficha 4.2.1, pág. 6). Cada cálculo se revisó dos veces. Lo revisa el docente experto.

export const LECCIONES_DISOLUCIONES: Record<string, TemaAbierto> = {
  'qui-dispersos': {
    abierto: true,
    minutos: {1: 9, 2: 11, 3: 12},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un sistema disperso es una mezcla en la que una sustancia (la fase dispersa) está repartida en otra (la fase dispersante). Según el tamaño de las partículas dispersas, se clasifica en solución, coloide o suspensión. En una solución, la sustancia que se disuelve es el soluto y la que disuelve, el solvente.'},
        {
          tipo: 'puntos',
          titulo: 'Del tamaño de partícula más pequeño al más grande, en orden',
          puntos: [
            'Soluciones: partículas menores de 1 nm; mezcla homogénea y transparente.',
            'Coloides: partículas de 1 a 1 000 nm; no se sedimentan y dispersan la luz.',
            'Suspensiones: partículas mayores de 1 000 nm; se sedimentan y se separan por filtración.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Coloides y soluciones',
          columnas: ['Coloides', 'Soluciones'],
          filas: [
            {aspecto: 'Efecto Tyndall', a: 'Sí: dispersan un haz de luz.', b: 'No: la luz pasa sin desviarse.'},
            {aspecto: 'Aspecto', a: 'A veces turbio, como la leche.', b: 'Transparente.'},
            {aspecto: 'Ejemplos', a: 'Leche, gelatina, mayonesa y niebla.', b: 'Agua con azúcar, suero oral y aire.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La luz en la neblina',
          situacion: 'Una noche de neblina, los faros de un carro dibujan haces de luz en el aire. En un vaso de agua con azúcar eso no pasa. ¿Por qué?',
          explicacion: 'La neblina es un coloide: gotitas de agua dispersas en el aire, lo bastante grandes para desviar la luz. Es el efecto Tyndall. En una solución, como el agua con azúcar, las partículas son tan pequeñas que la luz pasa sin desviarse.',
        },
        {tipo: 'clave', texto: 'Solución < 1 nm (transparente). Coloide de 1 a 1 000 nm (efecto Tyndall, no sedimenta). Suspensión > 1 000 nm (sedimenta y se filtra).'},
      ],
      2: [
        {tipo: 'texto', texto: 'La concentración dice cuánto soluto hay en una cantidad de solución. Las unidades físicas usan masas y volúmenes; no hace falta conocer la fórmula del soluto. La masa de la solución es siempre la del soluto más la del solvente.'},
        {
          tipo: 'puntos',
          titulo: 'Las unidades físicas',
          puntos: [
            '% m/m: gramos de soluto por cada 100 g de solución; (masa de soluto ÷ masa de solución) × 100.',
            '% m/v: gramos de soluto por cada 100 mL de solución; (g de soluto ÷ mL de solución) × 100.',
            '% v/v: mililitros de soluto por cada 100 mL de solución; (mL de soluto ÷ mL de solución) × 100.',
            'ppm: miligramos de soluto por litro de solución; para cantidades muy pequeñas, como el flúor del agua.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos formas de expresar lo mismo',
          columnas: ['% m/v', 'ppm'],
          filas: [
            {aspecto: 'Para qué se usa', a: 'Sueros y soluciones de laboratorio.', b: 'Contaminantes y sustancias en muy poca cantidad.'},
            {aspecto: 'Unidad', a: 'Gramos por 100 mL.', b: 'Miligramos por litro.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Sal en agua',
          situacion: 'Se disuelven 20 g de sal en 180 g de agua. ¿Cuál es el porcentaje en masa (% m/m) de la solución?',
          explicacion: 'Masa de la solución: 20 g + 180 g = 200 g. Fórmula: % m/m = (masa de soluto ÷ masa de solución) × 100. Cálculo: (20 ÷ 200) × 100 = 10 %. Significa que en cada 100 g de solución hay 10 g de sal.',
        },
        {tipo: 'clave', texto: 'Masa de solución = soluto + solvente. % m/m, % m/v y % v/v se multiplican por 100. ppm = mg de soluto por litro de solución.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las unidades químicas cuentan el soluto en moles: así se puede saber cuántas partículas reaccionan. Para pasar de gramos a moles se divide entre la masa molar: moles = gramos ÷ masa molar.'},
        {
          tipo: 'puntos',
          titulo: 'Las unidades químicas',
          puntos: [
            'Molaridad (M): moles de soluto por litro de solución.',
            'Molalidad (m): moles de soluto por kilogramo de solvente.',
            'Normalidad (N): equivalentes de soluto por litro de solución; en ácidos y bases, N = M × número de H⁺ u OH⁻.',
            'Fracción molar (X): moles de un componente ÷ moles totales; no tiene unidades y todas suman 1.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Molaridad y molalidad',
          columnas: ['Molaridad', 'Molalidad'],
          filas: [
            {aspecto: 'Divide los moles entre', a: 'Los litros de solución.', b: 'Los kilogramos de solvente.'},
            {aspecto: 'Cambia con la temperatura', a: 'Sí, porque el volumen cambia.', b: 'No, porque la masa no cambia.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una solución de soda cáustica',
          situacion: 'Se disuelven 20 g de NaOH (masa molar 40 g/mol) en agua hasta completar 500 mL de solución. ¿Cuál es su molaridad?',
          explicacion: 'Moles: 20 g ÷ 40 g/mol = 0,5 mol. Volumen: 500 mL = 0,5 L. Molaridad: 0,5 mol ÷ 0,5 L = 1 M. Como el NaOH libera un OH⁻, su normalidad también es 1 N.',
        },
        {tipo: 'clave', texto: 'M = mol ÷ L de solución. m = mol ÷ kg de solvente. N = M × número de H⁺ u OH⁻ (el H₂SO₄ 1 M es 2 N). X = mol del componente ÷ mol totales.'},
      ],
    },
  },

  'qui-acido-base': {
    abierto: true,
    minutos: {1: 10, 2: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Según Arrhenius, un ácido libera iones H⁺ en el agua y una base libera iones OH⁻. Brønsted y Lowry ampliaron la idea: un ácido dona un protón (H⁺) y una base lo acepta. Cuando un ácido dona su protón, lo que queda es su base conjugada.'},
        {
          tipo: 'comparacion',
          titulo: 'Ácidos y bases',
          columnas: ['Ácidos', 'Bases'],
          filas: [
            {aspecto: 'Según Arrhenius', a: 'Liberan H⁺ en el agua.', b: 'Liberan OH⁻ en el agua.'},
            {aspecto: 'Según Brønsted-Lowry', a: 'Donan protones.', b: 'Aceptan protones.'},
            {aspecto: 'pH', a: 'Menor que 7.', b: 'Mayor que 7.'},
            {aspecto: 'Ejemplos', a: 'HCl, vinagre y limón.', b: 'NaOH, amoníaco y jabón.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Disociación y pares conjugados',
          puntos: [
            'Ácido o base fuerte: se disocia por completo, como el HCl, el HNO₃ y el NaOH.',
            'Ácido o base débil: se disocia solo en parte, como el ácido acético y el amoníaco.',
            'Base conjugada: lo que queda del ácido al donar un H⁺; la del HCl es el Cl⁻.',
            'Ácido conjugado: lo que forma la base al aceptar un H⁺; el del NH₃ es el NH₄⁺.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El amoníaco en el agua',
          situacion: 'En la reacción NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, ¿quién es el ácido, quién la base y cuáles son los pares conjugados?',
          explicacion: 'El agua dona un H⁺: es el ácido, y queda como OH⁻, su base conjugada. El NH₃ acepta ese H⁺: es la base, y queda como NH₄⁺, su ácido conjugado. Pares conjugados: NH₄⁺/NH₃ y H₂O/OH⁻.',
        },
        {tipo: 'clave', texto: 'Brønsted-Lowry: ácido dona H⁺, base acepta H⁺. Cada par conjugado se diferencia en un solo H⁺: HCl/Cl⁻, NH₄⁺/NH₃, H₃O⁺/H₂O.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El pH mide la acidez de una solución a partir de la concentración de iones hidrógeno: pH = −log [H⁺]. El pOH hace lo mismo con los iones hidróxido: pOH = −log [OH⁻]. A 25 °C, pH + pOH = 14.'},
        {
          tipo: 'puntos',
          titulo: 'La escala de pH, en orden',
          puntos: [
            'pH menor que 7: solución ácida, como el jugo de limón.',
            'pH igual a 7: solución neutra, como el agua pura.',
            'pH mayor que 7: solución básica, como el agua con jabón.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Reglas para calcular',
          puntos: [
            'Si [H⁺] = 1 × 10⁻ⁿ M, entonces pH = n.',
            'Para un ácido fuerte con un H⁺, [H⁺] es igual a su molaridad.',
            'Para una base fuerte con un OH⁻, [OH⁻] es igual a su molaridad.',
            'Cada unidad de pH significa diez veces más o menos iones H⁺.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El pH de un ácido fuerte',
          situacion: 'Se tiene una solución de HCl 0,01 M. ¿Cuál es su pH y cuál su pOH?',
          explicacion: 'Concentración: el HCl es fuerte y se disocia por completo, así que [H⁺] = 0,01 = 1 × 10⁻² M. pH: −log (1 × 10⁻²) = 2. pOH: 14 − 2 = 12.',
        },
        {tipo: 'clave', texto: 'pH = −log [H⁺]; pOH = −log [OH⁻]; pH + pOH = 14. Ácido < 7, neutro = 7, básico > 7. Bajar una unidad de pH es diez veces más ácido.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const DI = 'qui-dispersos';
const AB = 'qui-acido-base';

export const PREGUNTAS_DISOLUCIONES: Pregunta[] = [
  // ── Clasificación de los sistemas dispersos
  q('qui-di-01', `${DI}-1`, D, 1, 'Una mezcla turbia cuyas partículas se van al fondo si se deja en reposo y se separan con un filtro es una ____.', ['suspensión', 'solución', 'coloide', 'sustancia pura'], 0, [
    'Correcto: sus partículas son mayores de 1 000 nm.',
    'En una solución las partículas no se sedimentan ni se filtran.',
    'Los coloides no se sedimentan.',
    'Una sustancia pura no es una mezcla.',
  ], {formato: 'completamiento'}),
  q('qui-di-02', `${DI}-1`, PP, 1, 'La dispersión de un haz de luz al atravesar un coloide se llama ____.', ['efecto Tyndall', 'sedimentación', 'ósmosis', 'difusión'], 0, [
    'Correcto: por eso se ven los haces de luz en la neblina.',
    'La sedimentación es la caída de partículas al fondo.',
    'La ósmosis es el paso del agua a través de una membrana.',
    'La difusión es el movimiento de partículas de más a menos concentración.',
  ], {formato: 'completamiento'}),
  q('qui-di-03', `${DI}-1`, PP, 2, 'Ordena los sistemas dispersos del tamaño de partícula menor al mayor.', ['2, 3, 1', '1, 2, 3', '3, 2, 1', '2, 1, 3'], 0, [
    'Correcto: solución, coloide y suspensión.',
    'La solución tiene las partículas más pequeñas.',
    'Las partículas de la suspensión son las más grandes.',
    'El coloide está entre la solución y la suspensión.',
  ], {formato: 'ordenamiento', elementos: ['Suspensión', 'Solución', 'Coloide'], solucion: [1, 2, 0]}),
  q('qui-di-04', `${DI}-1`, PP, 2, '¿Cuáles son coloides?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: leche, gelatina y niebla dispersan la luz y no se sedimentan.',
    'El agua con azúcar es una solución.',
    'El agua con azúcar no es un coloide.',
    'El agua con azúcar es solución y faltan la gelatina y la niebla.',
  ], {formato: 'seleccion', elementos: ['Leche', 'Gelatina', 'Agua con azúcar', 'Niebla'], solucion: [0, 1, 3]}),

  // ── Concentración física
  q('qui-di-05', `${DI}-2`, D, 2, 'Se disuelven 15 g de azúcar en 85 g de agua. La concentración es ____ % m/m.', ['15', '17,6', '85', '0,15'], 0, [
    'Correcto: la solución pesa 100 g, y (15 ÷ 100) × 100 = 15 %.',
    'Sería dividir entre la masa del agua, no de la solución.',
    '85 % es la proporción de agua.',
    'Falta multiplicar por 100.',
  ], {formato: 'completamiento'}),
  q('qui-di-06', `${DI}-2`, PP, 2, 'Se mezclan 25 mL de alcohol con agua hasta completar 250 mL de solución. La concentración es ____ % v/v.', ['10', '25', '11,1', '1'], 0, [
    'Correcto: (25 ÷ 250) × 100 = 10 %.',
    '25 son los mililitros de alcohol, no el porcentaje.',
    'Sería dividir entre 225 mL de agua, pero se divide entre la solución.',
    'Sería dividir entre 2 500.',
  ], {formato: 'completamiento'}),
  q('qui-di-07', `${DI}-2`, PP, 2, 'El suero fisiológico tiene 0,9 % m/v de NaCl. ¿Cuántos gramos de NaCl hay en 500 mL de suero?', ['4,5 g', '0,45 g', '45 g', '9 g'], 0, [
    'Correcto: 0,9 g por cada 100 mL; en 500 mL hay 0,9 × 5 = 4,5 g.',
    'Sería para 50 mL.',
    'Sería para 5 000 mL.',
    'Sería para 1 000 mL.',
  ]),
  q('qui-di-08', `${DI}-2`, PP, 2, 'Se encuentran 2 mg de flúor en 4 L de agua. La concentración es ____ ppm.', ['0,5', '2', '8', '0,002'], 0, [
    'Correcto: 2 mg ÷ 4 L = 0,5 mg/L = 0,5 ppm.',
    'Faltó dividir entre los litros.',
    'Sería multiplicar en lugar de dividir.',
    'Sería pasar los mg a gramos, pero las ppm usan miligramos por litro.',
  ], {formato: 'completamiento'}),

  // ── Concentración química
  q('qui-di-09', `${DI}-3`, D, 2, 'Se disuelven 0,25 mol de NaCl en agua hasta completar 500 mL de solución. La molaridad es ____.', ['0,5 M', '0,25 M', '0,125 M', '2 M'], 0, [
    'Correcto: 0,25 mol ÷ 0,5 L = 0,5 M.',
    'Faltó dividir entre el volumen en litros.',
    'Sería multiplicar por 0,5 en lugar de dividir.',
    'Sería dividir el volumen entre los moles.',
  ], {formato: 'completamiento'}),
  q('qui-di-10', `${DI}-3`, PP, 2, 'Se disuelve 1 mol de glucosa en 2 kg de agua. La molalidad es ____.', ['0,5 m', '2 m', '1 m', '0,2 m'], 0, [
    'Correcto: 1 mol ÷ 2 kg de solvente = 0,5 m.',
    'Sería dividir los kilogramos entre los moles.',
    'Faltó dividir entre la masa del solvente.',
    'No hay ninguna operación que dé ese valor.',
  ], {formato: 'completamiento'}),
  q('qui-di-11', `${DI}-3`, PP, 3, 'Una solución de H₂SO₄ 1 M tiene una normalidad de ____.', ['2 N', '1 N', '0,5 N', '4 N'], 0, [
    'Correcto: cada molécula aporta 2 H⁺, así que N = 1 × 2 = 2 N.',
    'Sería para un ácido con un solo H⁺, como el HCl.',
    'La normalidad no es menor que la molaridad en un ácido.',
    'El ácido sulfúrico tiene 2 H⁺, no 4.',
  ], {formato: 'completamiento'}),
  q('qui-di-12', `${DI}-3`, PP, 2, 'Una solución tiene 1 mol de soluto y 4 mol de solvente. La fracción molar del soluto es ____.', ['0,2', '0,25', '0,8', '4'], 0, [
    'Correcto: 1 ÷ (1 + 4) = 0,2.',
    'Sería dividir solo entre los moles del solvente.',
    '0,8 es la fracción molar del solvente.',
    'La fracción molar nunca es mayor que 1.',
  ], {formato: 'completamiento'}),

  // ── Ácidos, bases y pares conjugados
  q('qui-ab-01', `${AB}-1`, D, 1, 'Según Brønsted-Lowry, un ácido es una sustancia que ____.', ['dona protones (H⁺)', 'acepta protones (H⁺)', 'libera iones OH⁻', 'acepta electrones'], 0, [
    'Correcto: y la base es la que los acepta.',
    'Eso es una base de Brønsted-Lowry.',
    'Eso es una base de Arrhenius.',
    'Esa es otra definición, la de Lewis.',
  ], {formato: 'completamiento'}),
  q('qui-ab-02', `${AB}-1`, D, 2, 'En la reacción HCl + H₂O → H₃O⁺ + Cl⁻, la base conjugada del HCl es ____.', ['el Cl⁻', 'el H₂O', 'el H₃O⁺', 'el H⁺'], 0, [
    'Correcto: es lo que queda del HCl al donar su H⁺.',
    'El agua es la base que acepta el protón.',
    'El H₃O⁺ es el ácido conjugado del agua.',
    'El H⁺ es el protón que se transfiere.',
  ], {formato: 'completamiento'}),
  q('qui-ab-03', `${AB}-1`, PP, 2, 'Relaciona cada especie con su par conjugado.', ['1c, 2a, 3b', '1a, 2c, 3b', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: HCl/Cl⁻, NH₃/NH₄⁺ y H₂O/OH⁻.',
    'El conjugado del HCl es el Cl⁻.',
    'El conjugado del agua, como ácido, es el OH⁻.',
    'El conjugado del NH₃ es el NH₄⁺.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['HCl', 'NH₃', 'H₂O (al donar un H⁺)'], derecha: ['NH₄⁺', 'OH⁻', 'Cl⁻']}, solucion: [2, 0, 1]}),
  q('qui-ab-04', `${AB}-1`, PP, 2, 'Un ácido fuerte, como el HCl, se caracteriza porque en agua ____.', ['se disocia por completo', 'se disocia solo en parte', 'no se disocia', 'libera iones OH⁻'], 0, [
    'Correcto: todo el HCl se convierte en H₃O⁺ y Cl⁻.',
    'Eso es propio de los ácidos débiles, como el acético.',
    'Si no se disociara, no sería ácido en agua.',
    'Liberar OH⁻ es propio de las bases.',
  ], {formato: 'completamiento'}),
  q('qui-ab-05', `${AB}-1`, PP, 2, '¿Cuáles son ácidos débiles o bases débiles?', ['2 y 4', '1 y 3', '1, 2 y 4', '3 y 4'], 0, [
    'Correcto: el ácido acético y el amoníaco se disocian solo en parte.',
    'El HCl y el NaOH son fuertes: se disocian por completo.',
    'El HCl es un ácido fuerte.',
    'El NaOH es una base fuerte.',
  ], {formato: 'seleccion', elementos: ['Ácido clorhídrico (HCl)', 'Ácido acético (vinagre)', 'Hidróxido de sodio (NaOH)', 'Amoníaco (NH₃)'], solucion: [1, 3]}),
  q('qui-ab-06', `${AB}-1`, PP, 2, 'En la reacción NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, el agua actúa como ____.', ['ácido, porque dona un protón', 'base, porque acepta un protón', 'base, porque libera OH⁻', 'sal'], 0, [
    'Correcto: dona un H⁺ al amoníaco y queda como OH⁻.',
    'El que acepta el protón es el NH₃.',
    'El OH⁻ es lo que queda del agua tras donar el protón.',
    'El agua no es una sal.',
  ], {formato: 'completamiento'}),

  // ── pH y pOH
  q('qui-ab-07', `${AB}-2`, D, 1, 'Una solución con [H⁺] = 1 × 10⁻⁵ M tiene un pH de ____.', ['5', '9', '−5', '10'], 0, [
    'Correcto: pH = −log (1 × 10⁻⁵) = 5; es ácida.',
    '9 sería su pOH.',
    'El pH de una solución acuosa común no es negativo.',
    'No hay ninguna operación que dé ese valor.',
  ], {formato: 'completamiento'}),
  q('qui-ab-08', `${AB}-2`, PP, 3, 'Una solución de NaOH 0,001 M tiene un pH de ____.', ['11', '3', '7', '14'], 0, [
    'Correcto: [OH⁻] = 10⁻³ M, así que pOH = 3 y pH = 14 − 3 = 11.',
    '3 es el pOH, no el pH.',
    '7 es el pH neutro; el NaOH es una base.',
    'Sería para una concentración de 1 M.',
  ], {formato: 'completamiento'}),
  q('qui-ab-09', `${AB}-2`, PP, 2, 'Una solución de pH 4 tiene, en comparación con otra de pH 6, ____.', ['100 veces más iones H⁺', '2 veces más iones H⁺', '100 veces menos iones H⁺', 'la misma cantidad de iones H⁺'], 0, [
    'Correcto: dos unidades de diferencia son 10 × 10 = 100 veces.',
    'La escala es logarítmica: cada unidad multiplica por 10.',
    'A menor pH, más iones H⁺, no menos.',
    'Distinto pH significa distinta concentración de H⁺.',
  ], {formato: 'completamiento'}),
  q('qui-ab-10', `${AB}-2`, PP, 1, 'Si el pH de una solución es 3, su pOH es ____.', ['11', '3', '7', '17'], 0, [
    'Correcto: pOH = 14 − 3 = 11.',
    'El pOH solo es igual al pH en una solución neutra.',
    '7 corresponde a una solución neutra.',
    'Sería sumar en lugar de restar de 14.',
  ], {formato: 'completamiento'}),
];
