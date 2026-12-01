import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química general»: Estequiometría, Leyes de conservación de la materia y
// energía, y Cinética y equilibrio químico (ficha 4.2.1, págs. 6 y 7). Masas atómicas redondeadas:
// H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, Ca = 40. Cada cálculo se revisó dos veces.

export const LECCIONES_ESTEQUIOMETRIA: Record<string, TemaAbierto> = {
  'qui-estequiometria': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 12, 4: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La masa molecular (o masa molar, en gramos por mol) es la suma de las masas atómicas de todos los átomos de la fórmula. Un mol de cualquier sustancia tiene 6,022 × 10²³ partículas (número de Avogadro) y pesa, en gramos, su masa molar.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos para calcularla, en orden',
          puntos: [
            'Contar los átomos: cuántos hay de cada elemento en la fórmula, incluidos los de los paréntesis.',
            'Multiplicar: cada cantidad por la masa atómica de su elemento.',
            'Sumar: todos los productos; el resultado va en g/mol.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Masas molares que conviene saber',
          columnas: ['Cálculo', 'Masa molar'],
          filas: [
            {aspecto: 'Agua (H₂O)', a: '2(1) + 16', b: '18 g/mol'},
            {aspecto: 'Dióxido de carbono (CO₂)', a: '12 + 2(16)', b: '44 g/mol'},
            {aspecto: 'Carbonato de calcio (CaCO₃)', a: '40 + 12 + 3(16)', b: '100 g/mol'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La masa molar del ácido sulfúrico',
          situacion: '¿Cuál es la masa molar del H₂SO₄? (H = 1, S = 32, O = 16)',
          explicacion: 'Átomos: 2 de hidrógeno, 1 de azufre y 4 de oxígeno. Productos: 2 × 1 = 2; 1 × 32 = 32; 4 × 16 = 64. Suma: 2 + 32 + 64 = 98 g/mol.',
        },
        {tipo: 'clave', texto: 'Masa molar = suma de las masas atómicas de la fórmula, en g/mol. moles = gramos ÷ masa molar. 1 mol = 6,022 × 10²³ partículas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La composición porcentual dice qué parte de la masa de un compuesto corresponde a cada elemento. Se calcula con la masa molar: % de un elemento = (masa del elemento en la fórmula ÷ masa molar) × 100. Todos los porcentajes suman 100 %.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos, en orden',
          puntos: [
            'Masa molar: calcular la del compuesto completo.',
            'Aporte del elemento: multiplicar su masa atómica por cuántos átomos tiene.',
            'Porcentaje: dividir ese aporte entre la masa molar y multiplicar por 100.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos ejemplos resueltos',
          columnas: ['Agua (H₂O, 18 g/mol)', 'Carbonato de calcio (CaCO₃, 100 g/mol)'],
          filas: [
            {aspecto: 'Primer elemento', a: 'H: 2 ÷ 18 × 100 = 11,1 %', b: 'Ca: 40 ÷ 100 × 100 = 40 %'},
            {aspecto: 'Resto', a: 'O: 16 ÷ 18 × 100 = 88,9 %', b: 'C: 12 %; O: 48 %'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El carbono del dióxido de carbono',
          situacion: '¿Qué porcentaje de la masa del CO₂ es carbono? (C = 12, O = 16)',
          explicacion: 'Masa molar: 12 + 2 × 16 = 44 g/mol. Aporte del carbono: 12 g. Porcentaje: 12 ÷ 44 × 100 = 27,3 % de carbono; el oxígeno es el 72,7 %.',
        },
        {tipo: 'clave', texto: '% del elemento = (masa del elemento en la fórmula ÷ masa molar) × 100. Los porcentajes de todos los elementos suman 100 %.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Una ecuación igualada dice en qué proporción de moles reaccionan las sustancias: en 2H₂ + O₂ → 2H₂O, 2 moles de hidrógeno reaccionan con 1 de oxígeno y forman 2 de agua. Con esa proporción y las masas molares se resuelven todas las relaciones.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos de un cálculo estequiométrico, en orden',
          puntos: [
            'Igualar: comprobar que la ecuación esté igualada.',
            'Pasar a moles: dividir los gramos del dato entre su masa molar.',
            'Proporción: multiplicar por la relación de coeficientes de la ecuación.',
            'Convertir: pasar los moles buscados a gramos o a litros.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Para convertir los moles',
          columnas: ['Masa', 'Volumen de un gas'],
          filas: [
            {aspecto: 'Fórmula', a: 'gramos = moles × masa molar', b: 'litros = moles × 22,4 L (a 0 °C y 1 atm)'},
            {aspecto: 'Ejemplo con 0,5 mol de CO₂', a: '0,5 × 44 = 22 g', b: '0,5 × 22,4 = 11,2 L'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El CO₂ de la piedra caliza',
          situacion: 'Al calentar 50 g de CaCO₃ ocurre CaCO₃ → CaO + CO₂. ¿Cuántos gramos de CO₂ se forman? (CaCO₃ = 100 g/mol; CO₂ = 44 g/mol)',
          explicacion: 'Moles del dato: 50 g ÷ 100 g/mol = 0,5 mol de CaCO₃. Proporción: 1 mol de CaCO₃ da 1 mol de CO₂, así que se forman 0,5 mol de CO₂. Masa: 0,5 mol × 44 g/mol = 22 g de CO₂.',
        },
        {tipo: 'clave', texto: 'Gramos → moles (÷ masa molar) → proporción de coeficientes → moles → gramos (× masa molar) o litros (× 22,4 L a 0 °C y 1 atm).'},
      ],
      4: [
        {tipo: 'texto', texto: 'Lavoisier demostró que en una reacción química la masa total no cambia: la masa de los reactivos es igual a la de los productos. Por eso las ecuaciones se igualan: debe haber el mismo número de átomos de cada elemento a cada lado.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo igualar por tanteo, en orden',
          puntos: [
            'Empezar por los metales: igualar primero los átomos de metal.',
            'Seguir con los no metales: luego los demás, salvo el hidrógeno y el oxígeno.',
            'Igualar el hidrógeno: ajustar el coeficiente que lo contiene.',
            'Terminar con el oxígeno: y revisar que todos los átomos cuadren.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ecuaciones igualadas',
          columnas: ['Sin igualar', 'Igualada'],
          filas: [
            {aspecto: 'Formación del óxido de hierro', a: 'Fe + O₂ → Fe₂O₃', b: '4Fe + 3O₂ → 2Fe₂O₃'},
            {aspecto: 'Combustión del metano', a: 'CH₄ + O₂ → CO₂ + H₂O', b: 'CH₄ + 2O₂ → CO₂ + 2H₂O'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La combustión del propano',
          situacion: 'Iguala la ecuación de la combustión del gas de cocina: C₃H₈ + O₂ → CO₂ + H₂O.',
          explicacion: 'Carbono: hay 3 a la izquierda, así que van 3 CO₂. Hidrógeno: hay 8, así que van 4 H₂O. Oxígeno: a la derecha hay 3 × 2 + 4 × 1 = 10 átomos, así que van 5 O₂. Ecuación: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.',
        },
        {tipo: 'clave', texto: 'Ley de conservación de la masa: masa de reactivos = masa de productos. Igualar: metales, no metales, hidrógeno y al final oxígeno. Solo se cambian coeficientes, nunca subíndices.'},
      ],
    },
  },

  'qui-conservacion': {
    abierto: true,
    minutos: {1: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La energía no se crea ni se destruye, solo se transforma. En una reacción química, la energía de los enlaces que se rompen y se forman se intercambia con el entorno, casi siempre como calor. La variación de entalpía (ΔH) mide ese calor.'},
        {
          tipo: 'comparacion',
          titulo: 'Exotérmicas y endotérmicas',
          columnas: ['Exotérmicas', 'Endotérmicas'],
          filas: [
            {aspecto: 'Calor', a: 'Liberan calor al entorno.', b: 'Absorben calor del entorno.'},
            {aspecto: 'ΔH', a: 'Negativo.', b: 'Positivo.'},
            {aspecto: 'Energía de los productos', a: 'Menor que la de los reactivos.', b: 'Mayor que la de los reactivos.'},
            {aspecto: 'Ejemplos', a: 'Combustión, respiración y neutralización.', b: 'Fotosíntesis y descomposición del CaCO₃.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Entalpía de reacción (ΔH): el calor intercambiado a presión constante.',
            'Energía de activación: la energía mínima que necesitan los reactivos para reaccionar.',
            'Combustión del metano: CH₄ + 2O₂ → CO₂ + 2H₂O libera unos 890 kJ por mol.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las compresas frías y calientes',
          situacion: 'Una compresa fría instantánea tiene nitrato de amonio que, al romper la bolsa interna, se disuelve en agua. La compresa se enfría. Otra, con cloruro de calcio, se calienta. ¿Qué pasa en cada una?',
          explicacion: 'La disolución del nitrato de amonio es endotérmica: absorbe calor del entorno y por eso la compresa se enfría. La del cloruro de calcio es exotérmica: libera calor. En las dos se cumple la conservación de la energía: el calor solo pasa de un lugar a otro.',
        },
        {tipo: 'clave', texto: 'Exotérmica: libera calor, ΔH negativo. Endotérmica: absorbe calor, ΔH positivo. La energía total se conserva: solo se transforma.'},
      ],
    },
  },

  'qui-cinetica': {
    abierto: true,
    minutos: {1: 12, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En la práctica, los reactivos casi nunca están en la proporción exacta de la ecuación. El reactivo limitante es el que se acaba primero: decide cuánto producto se forma. El otro es el reactivo en exceso: parte de él sobra.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos para hallar el limitante, en orden',
          puntos: [
            'Pasar a moles: convertir los gramos de cada reactivo a moles.',
            'Comparar: calcular cuánto necesitaría uno para gastar todo el otro.',
            'Decidir: el que alcanza para menos producto es el limitante.',
            'Calcular: el producto se calcula siempre con el limitante.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Limitante y en exceso',
          columnas: ['Reactivo limitante', 'Reactivo en exceso'],
          filas: [
            {aspecto: 'Al terminar', a: 'Se consume por completo.', b: 'Sobra una parte.'},
            {aspecto: 'Producto', a: 'Determina cuánto se forma.', b: 'No lo determina.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El amoníaco',
          situacion: 'Para N₂ + 3H₂ → 2NH₃ se mezclan 2 mol de N₂ y 3 mol de H₂. ¿Cuál es el reactivo limitante, cuánto NH₃ se forma y cuánto sobra?',
          explicacion: 'Lo que se necesita: para gastar 2 mol de N₂ harían falta 2 × 3 = 6 mol de H₂, y solo hay 3. Limitante: el H₂. Producto: 3 mol de H₂ × (2 mol de NH₃ ÷ 3 mol de H₂) = 2 mol de NH₃. Sobra: se gasta 1 mol de N₂, así que sobra 1 mol.',
        },
        {tipo: 'clave', texto: 'El limitante se acaba primero y con él se calcula el producto. El reactivo en exceso sobra. Siempre se comparan moles, no gramos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El rendimiento teórico es la cantidad de producto que se calcula con el reactivo limitante. En el laboratorio casi siempre se obtiene menos, por pérdidas, reacciones secundarias o porque la reacción no se completa. El porcentaje de rendimiento compara lo obtenido con lo esperado.'},
        {
          tipo: 'puntos',
          titulo: 'Los tres rendimientos',
          puntos: [
            'Rendimiento teórico: el producto calculado con la ecuación y el limitante.',
            'Rendimiento real: el producto que de verdad se obtiene.',
            'Porcentaje de rendimiento: (rendimiento real ÷ rendimiento teórico) × 100.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Teórico y real',
          columnas: ['Rendimiento teórico', 'Rendimiento real'],
          filas: [
            {aspecto: 'De dónde sale', a: 'Del cálculo estequiométrico.', b: 'De pesar el producto obtenido.'},
            {aspecto: 'Comparado con el otro', a: 'Es el máximo posible.', b: 'Casi siempre es menor.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El rendimiento de una descomposición',
          situacion: 'Al descomponer 100 g de CaCO₃ deberían formarse 44 g de CO₂, pero se recogen 33 g. ¿Cuál es el porcentaje de rendimiento?',
          explicacion: 'Teórico: 44 g de CO₂. Real: 33 g. Porcentaje: 33 ÷ 44 × 100 = 75 %.',
        },
        {tipo: 'clave', texto: '% de rendimiento = (real ÷ teórico) × 100. El teórico se calcula con el reactivo limitante.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const ES = 'qui-estequiometria';
const CO = 'qui-conservacion';
const CI = 'qui-cinetica';

export const PREGUNTAS_ESTEQUIOMETRIA: Pregunta[] = [
  // ── Masa molecular
  q('qui-es-01', `${ES}-1`, D, 1, 'La masa molar del H₂SO₄ es ____. (H = 1, S = 32, O = 16)', ['98 g/mol', '49 g/mol', '96 g/mol', '82 g/mol'], 0, [
    'Correcto: 2(1) + 32 + 4(16) = 98 g/mol.',
    'Es la mitad: se olvidó multiplicar algún átomo.',
    'Faltan los 2 g de los hidrógenos.',
    'Sería contar solo 3 oxígenos.',
  ], {formato: 'completamiento'}),
  q('qui-es-02', `${ES}-1`, PP, 1, 'La masa molar del CaCO₃ es ____. (Ca = 40, C = 12, O = 16)', ['100 g/mol', '68 g/mol', '84 g/mol', '116 g/mol'], 0, [
    'Correcto: 40 + 12 + 3(16) = 100 g/mol.',
    'Sería contar un solo oxígeno.',
    'Sería contar solo 2 oxígenos.',
    'Sería contar 4 oxígenos.',
  ], {formato: 'completamiento'}),
  q('qui-es-03', `${ES}-1`, PP, 2, 'La masa molar de la glucosa (C₆H₁₂O₆) es ____. (C = 12, H = 1, O = 16)', ['180 g/mol', '29 g/mol', '168 g/mol', '192 g/mol'], 0, [
    'Correcto: 6(12) + 12(1) + 6(16) = 72 + 12 + 96 = 180 g/mol.',
    'Sería sumar una vez cada masa atómica, sin los subíndices.',
    'Faltan los 12 g de los hidrógenos.',
    'Sobran 12 g: se contó un carbono de más.',
  ], {formato: 'completamiento'}),
  q('qui-es-04', `${ES}-1`, PP, 1, '¿Cuántos moles hay en 36 g de agua? (H₂O = 18 g/mol)', ['2 mol', '0,5 mol', '18 mol', '648 mol'], 0, [
    'Correcto: 36 g ÷ 18 g/mol = 2 mol.',
    'Sería dividir 18 entre 36.',
    '18 es la masa molar, no los moles.',
    'Sería multiplicar en lugar de dividir.',
  ]),

  // ── Composición porcentual
  q('qui-es-05', `${ES}-2`, D, 2, 'El porcentaje de carbono en el CO₂ es ____. (C = 12, O = 16)', ['27,3 %', '12 %', '72,7 %', '50 %'], 0, [
    'Correcto: 12 ÷ 44 × 100 = 27,3 %.',
    '12 es la masa del carbono, no su porcentaje.',
    '72,7 % es el oxígeno.',
    'No es la mitad: el oxígeno pesa más.',
  ], {formato: 'completamiento'}),
  q('qui-es-06', `${ES}-2`, PP, 2, 'El porcentaje de hidrógeno en el agua (H₂O) es ____. (H = 1, O = 16)', ['11,1 %', '2 %', '66,7 %', '88,9 %'], 0, [
    'Correcto: 2 ÷ 18 × 100 = 11,1 %.',
    '2 es la masa de los hidrógenos, no su porcentaje.',
    'Sería contar átomos (2 de 3), no masas.',
    '88,9 % es el oxígeno.',
  ], {formato: 'completamiento'}),
  q('qui-es-07', `${ES}-2`, PP, 1, 'El porcentaje de calcio en el CaCO₃ (100 g/mol) es ____. (Ca = 40)', ['40 %', '20 %', '60 %', '12 %'], 0, [
    'Correcto: 40 ÷ 100 × 100 = 40 %.',
    'Sería contar el calcio como 1 de 5 átomos.',
    '60 % es la suma del carbono y el oxígeno.',
    '12 % es el carbono.',
  ], {formato: 'completamiento'}),
  q('qui-es-08', `${ES}-2`, PP, 2, 'El porcentaje de sodio en el NaCl es ____. (Na = 23, Cl = 35,5)', ['39,3 %', '23 %', '60,7 %', '50 %'], 0, [
    'Correcto: 23 ÷ 58,5 × 100 = 39,3 %.',
    '23 es la masa del sodio, no su porcentaje.',
    '60,7 % es el cloro.',
    'No es la mitad: el cloro pesa más que el sodio.',
  ], {formato: 'completamiento'}),

  // ── Cálculos estequiométricos
  q('qui-es-09', `${ES}-3`, D, 2, 'En N₂ + 3H₂ → 2NH₃, con 6 mol de H₂ se forman ____ mol de NH₃.', ['4', '2', '6', '12'], 0, [
    'Correcto: 6 mol de H₂ × (2 ÷ 3) = 4 mol de NH₃.',
    'Serían los moles que salen de 3 mol de H₂.',
    'La proporción no es 1 a 1.',
    'Sería multiplicar por 2 sin dividir entre 3.',
  ], {formato: 'completamiento'}),
  q('qui-es-10', `${ES}-3`, PP, 3, 'Al calentar 50 g de CaCO₃ ocurre CaCO₃ → CaO + CO₂. Se forman ____ g de CO₂. (CaCO₃ = 100 g/mol; CO₂ = 44 g/mol)', ['22', '44', '50', '11'], 0, [
    'Correcto: 0,5 mol de CaCO₃ dan 0,5 mol de CO₂, y 0,5 × 44 = 22 g.',
    'Serían los gramos que salen de 100 g de CaCO₃.',
    'La masa no pasa entera al CO₂: parte queda en el CaO.',
    'Sería la mitad de lo correcto.',
  ], {formato: 'completamiento'}),
  q('qui-es-11', `${ES}-3`, PP, 2, 'En 2H₂ + O₂ → 2H₂O, a partir de 4 g de H₂ se forman ____ g de agua. (H₂ = 2 g/mol; H₂O = 18 g/mol)', ['36', '18', '4', '72'], 0, [
    'Correcto: 4 g ÷ 2 = 2 mol de H₂, que dan 2 mol de agua: 2 × 18 = 36 g.',
    'Sería un solo mol de agua.',
    'La masa del agua incluye también el oxígeno.',
    'Sería el doble de lo correcto.',
  ], {formato: 'completamiento'}),
  q('qui-es-12', `${ES}-3`, PP, 2, 'A 0 °C y 1 atm, ¿qué volumen ocupan 0,5 mol de CO₂?', ['11,2 L', '22,4 L', '44,8 L', '5,6 L'], 0, [
    'Correcto: 0,5 mol × 22,4 L/mol = 11,2 L.',
    '22,4 L es el volumen de 1 mol.',
    'Sería el volumen de 2 mol.',
    'Sería el volumen de 0,25 mol.',
  ]),

  // ── Igualación de ecuaciones
  q('qui-es-13', `${ES}-4`, PP, 2, 'Los coeficientes que igualan Fe + O₂ → Fe₂O₃ son, en orden, ____.', ['4, 3 y 2', '2, 3 y 1', '1, 1 y 1', '4, 6 y 2'], 0, [
    'Correcto: 4Fe + 3O₂ → 2Fe₂O₃: 4 hierros y 6 oxígenos a cada lado.',
    'Con 2, 3 y 1 quedan 6 oxígenos a la izquierda y 3 a la derecha.',
    'Así no cuadran ni el hierro ni el oxígeno.',
    'Con 6 O₂ habría 12 oxígenos a la izquierda y 6 a la derecha.',
  ], {formato: 'completamiento'}),
  q('qui-es-14', `${ES}-4`, PP, 2, 'Para igualar C₃H₈ + __O₂ → 3CO₂ + 4H₂O, el coeficiente del O₂ es ____.', ['5', '3', '7', '10'], 0, [
    'Correcto: a la derecha hay 3 × 2 + 4 × 1 = 10 oxígenos, es decir, 5 O₂.',
    'Con 3 O₂ habría solo 6 oxígenos.',
    'Con 7 O₂ habría 14 oxígenos.',
    '10 son los átomos de oxígeno, no las moléculas de O₂.',
  ], {formato: 'completamiento'}),
  q('qui-es-15', `${ES}-4`, PP, 1, 'La ley de conservación de la masa, de Lavoisier, dice que en una reacción química ____.', ['la masa de los reactivos es igual a la de los productos', 'la masa de los productos siempre es mayor', 'se crean átomos nuevos', 'la masa se transforma en energía'], 0, [
    'Correcto: por eso las ecuaciones deben igualarse.',
    'La masa total no aumenta ni disminuye.',
    'Los átomos solo se reorganizan.',
    'En las reacciones químicas la masa se conserva.',
  ], {formato: 'completamiento'}),

  // ── Conservación de la energía
  q('qui-co-01', `${CO}-1`, D, 1, 'Una reacción que libera calor al entorno es ____.', ['exotérmica', 'endotérmica', 'reversible', 'de descomposición'], 0, [
    'Correcto: como una combustión.',
    'La endotérmica absorbe calor.',
    'Reversible se refiere a que ocurre en los dos sentidos.',
    'Una descomposición puede absorber o liberar calor.',
  ], {formato: 'completamiento'}),
  q('qui-co-02', `${CO}-1`, D, 2, '¿Cuáles son reacciones endotérmicas?', ['1 y 3', '1 y 2', '2 y 4', '3 y 4'], 0, [
    'Correcto: la fotosíntesis y la descomposición térmica del CaCO₃ absorben energía.',
    'La combustión de la gasolina libera calor.',
    'La combustión y la neutralización son exotérmicas.',
    'La neutralización libera calor.',
  ], {formato: 'seleccion', elementos: ['Fotosíntesis', 'Combustión de la gasolina', 'Descomposición térmica del CaCO₃', 'Neutralización de HCl con NaOH'], solucion: [0, 2]}),
  q('qui-co-03', `${CO}-1`, D, 2, 'En una reacción exotérmica, la variación de entalpía (ΔH) es ____.', ['negativa', 'positiva', 'cero', 'igual a la energía de activación'], 0, [
    'Correcto: el sistema pierde energía hacia el entorno.',
    'ΔH positiva corresponde a una reacción endotérmica.',
    'Si fuera cero no habría intercambio de calor.',
    'La energía de activación es otra magnitud.',
  ], {formato: 'completamiento'}),
  q('qui-co-04', `${CO}-1`, PP, 2, 'En una reacción exotérmica, los productos tienen ____ energía que los reactivos.', ['menos', 'más', 'la misma', 'el doble de'], 0, [
    'Correcto: la diferencia es el calor que se libera.',
    'Más energía en los productos indica una reacción endotérmica.',
    'Si fuera la misma, no se liberaría calor.',
    'No hay una relación fija del doble.',
  ], {formato: 'completamiento'}),
  q('qui-co-05', `${CO}-1`, PP, 1, 'La ley de conservación de la energía dice que la energía ____.', ['no se crea ni se destruye: se transforma', 'se crea en las reacciones exotérmicas', 'se destruye en las endotérmicas', 'solo existe como calor'], 0, [
    'Correcto: pasa de una forma a otra o de un cuerpo a otro.',
    'En las exotérmicas la energía química pasa a calor; no se crea.',
    'En las endotérmicas el calor pasa a energía química; no se destruye.',
    'También hay energía química, eléctrica, luminosa y otras.',
  ], {formato: 'completamiento'}),
  q('qui-co-06', `${CO}-1`, PP, 2, 'Una compresa fría instantánea se enfría porque, al disolverse el nitrato de amonio, ____.', ['el proceso absorbe calor del entorno', 'el proceso libera calor', 'se forma hielo', 'se destruye energía'], 0, [
    'Correcto: es un proceso endotérmico.',
    'Si liberara calor, la compresa se calentaría.',
    'No se forma hielo: baja la temperatura.',
    'La energía no se destruye: pasa de la piel a la compresa.',
  ], {formato: 'completamiento'}),
  q('qui-co-07', `${CO}-1`, PP, 2, 'Para CaCO₃ → CaO + CO₂, ΔH = +178 kJ. Esto significa que la reacción ____.', ['absorbe 178 kJ: es endotérmica', 'libera 178 kJ: es exotérmica', 'no intercambia calor', 'es una combustión'], 0, [
    'Correcto: el signo positivo indica que el sistema gana energía.',
    'Liberar calor se indica con ΔH negativa.',
    'Sí intercambia 178 kJ de calor.',
    'No interviene el oxígeno: es una descomposición.',
  ], {formato: 'completamiento'}),
  q('qui-co-08', `${CO}-1`, PP, 3, 'La combustión de 1 mol de metano (16 g) libera unos 890 kJ. ¿Cuánta energía liberan 32 g de metano?', ['1 780 kJ', '890 kJ', '445 kJ', '28 480 kJ'], 0, [
    'Correcto: 32 g son 2 mol, y 2 × 890 = 1 780 kJ.',
    'Esa es la energía de 1 mol, es decir, de 16 g.',
    'Sería la energía de medio mol.',
    'Sería multiplicar por los gramos en lugar de los moles.',
  ]),
  q('qui-co-09', `${CO}-1`, PP, 1, 'En la fotosíntesis, la energía que absorben las plantas para formar glucosa proviene de ____.', ['la luz del sol', 'el calor del suelo', 'la respiración celular', 'el oxígeno del aire'], 0, [
    'Correcto: la energía luminosa se transforma en energía química.',
    'La fuente de energía es la luz, no el suelo.',
    'La respiración libera energía; no la aporta a la fotosíntesis.',
    'El oxígeno es un producto de la fotosíntesis.',
  ], {formato: 'completamiento'}),
  q('qui-co-10', `${CO}-1`, PP, 1, 'Al mezclar HCl con NaOH el recipiente se calienta. La neutralización es una reacción ____.', ['exotérmica', 'endotérmica', 'nuclear', 'de descomposición'], 0, [
    'Correcto: libera calor al formarse sal y agua.',
    'Si fuera endotérmica, el recipiente se enfriaría.',
    'No cambian los núcleos de los átomos.',
    'Dos sustancias forman otras dos: no es una descomposición.',
  ], {formato: 'completamiento'}),

  // ── Reactivo limitante
  q('qui-ci-01', `${CI}-1`, D, 1, 'El reactivo limitante es el que ____.', ['se acaba primero y determina cuánto producto se forma', 'sobra al final de la reacción', 'tiene mayor masa', 'acelera la reacción sin gastarse'], 0, [
    'Correcto: cuando se acaba, la reacción se detiene.',
    'El que sobra es el reactivo en exceso.',
    'No depende de la masa sino de los moles y la proporción.',
    'Eso describe a un catalizador.',
  ], {formato: 'completamiento'}),
  q('qui-ci-02', `${CI}-1`, D, 2, 'Para N₂ + 3H₂ → 2NH₃ se mezclan 2 mol de N₂ y 3 mol de H₂. El reactivo limitante es ____.', ['el H₂', 'el N₂', 'el NH₃', 'ninguno'], 0, [
    'Correcto: para gastar 2 mol de N₂ harían falta 6 mol de H₂ y solo hay 3.',
    'El N₂ está en exceso: sobra 1 mol.',
    'El NH₃ es el producto.',
    'Las cantidades no están en la proporción exacta.',
  ], {formato: 'completamiento'}),
  q('qui-ci-03', `${CI}-1`, PP, 2, 'En la mezcla anterior (2 mol de N₂ y 3 mol de H₂) se forman ____ mol de NH₃.', ['2', '4', '3', '6'], 0, [
    'Correcto: 3 mol de H₂ × (2 ÷ 3) = 2 mol de NH₃.',
    'Serían los moles si todo el N₂ reaccionara, pero no alcanza el H₂.',
    'La proporción entre H₂ y NH₃ no es 1 a 1.',
    'No hay ninguna operación correcta que dé 6.',
  ], {formato: 'completamiento'}),
  q('qui-ci-04', `${CI}-1`, PP, 2, 'En esa misma mezcla, ¿cuántos moles de N₂ sobran?', ['1 mol', '2 mol', '0,5 mol', 'Ninguno'], 0, [
    'Correcto: 3 mol de H₂ gastan 1 mol de N₂, y de 2 sobra 1.',
    'Se gasta una parte del N₂.',
    'Se gasta 1 mol completo, no 1,5.',
    'El N₂ es el reactivo en exceso.',
  ]),
  q('qui-ci-05', `${CI}-1`, PP, 3, 'Para 2H₂ + O₂ → 2H₂O se mezclan 4 g de H₂ y 48 g de O₂. El reactivo limitante es ____. (H₂ = 2 g/mol; O₂ = 32 g/mol)', ['el H₂', 'el O₂', 'el H₂O', 'ninguno'], 0, [
    'Correcto: 2 mol de H₂ necesitan 1 mol de O₂, y hay 1,5 mol.',
    'El O₂ está en exceso: sobran 0,5 mol.',
    'El agua es el producto.',
    'No están en la proporción exacta de 2 a 1.',
  ], {formato: 'completamiento'}),
  q('qui-ci-06', `${CI}-1`, PP, 2, 'En la mezcla anterior (4 g de H₂ y 48 g de O₂) se forman ____ g de agua. (H₂O = 18 g/mol)', ['36', '52', '54', '18'], 0, [
    'Correcto: el limitante, 2 mol de H₂, da 2 mol de agua: 36 g.',
    'Sería sumar las masas de los reactivos, pero sobra oxígeno.',
    'Serían 3 mol de agua: no alcanza el hidrógeno.',
    'Sería un solo mol de agua.',
  ], {formato: 'completamiento'}),

  // ── Rendimiento
  q('qui-ci-07', `${CI}-2`, D, 2, 'Se esperaban 36 g de producto y se obtuvieron 27 g. El porcentaje de rendimiento es ____.', ['75 %', '133 %', '25 %', '27 %'], 0, [
    'Correcto: 27 ÷ 36 × 100 = 75 %.',
    'Sería dividir el teórico entre el real.',
    '25 % es lo que se perdió.',
    '27 son los gramos obtenidos, no el porcentaje.',
  ], {formato: 'completamiento'}),
  q('qui-ci-08', `${CI}-2`, PP, 2, 'Al descomponer 100 g de CaCO₃ deberían formarse 44 g de CO₂, pero se recogen 33 g. El rendimiento es ____.', ['75 %', '33 %', '44 %', '133 %'], 0, [
    'Correcto: 33 ÷ 44 × 100 = 75 %.',
    '33 son los gramos obtenidos.',
    '44 son los gramos esperados.',
    'Sería dividir el teórico entre el real.',
  ], {formato: 'completamiento'}),
  q('qui-ci-09', `${CI}-2`, PP, 1, 'El rendimiento real suele ser menor que el teórico porque ____.', ['hay pérdidas, reacciones secundarias o la reacción no se completa', 'la masa se destruye', 'el reactivo limitante sobra', 'la ecuación siempre está mal igualada'], 0, [
    'Correcto: por eso el rendimiento casi nunca llega al 100 %.',
    'La masa se conserva en las reacciones químicas.',
    'El limitante, por definición, se acaba.',
    'Con la ecuación bien igualada sigue habiendo pérdidas.',
  ], {formato: 'completamiento'}),
  q('qui-ci-10', `${CI}-2`, PP, 2, 'Una reacción tiene un rendimiento del 80 % y su rendimiento teórico es de 50 g. Se obtienen ____ g.', ['40', '62,5', '30', '80'], 0, [
    'Correcto: 50 × 0,80 = 40 g.',
    'Sería dividir 50 entre 0,80.',
    'Sería tomar el 60 %.',
    '80 es el porcentaje, no los gramos.',
  ], {formato: 'completamiento'}),
];
