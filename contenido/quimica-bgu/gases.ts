import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química general»: Gases (ficha 4.2.1, pág. 7).
// R = 0,082 atm·L/(mol·K); condiciones normales: 0 °C (273 K) y 1 atm. Cada cálculo se revisó dos veces.

export const LECCIONES_GASES: Record<string, TemaAbierto> = {
  'qui-gases': {
    abierto: true,
    minutos: {1: 8, 2: 12, 3: 10, 4: 9, 5: 10, 6: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En un gas las partículas están muy separadas y se mueven rápido y al azar (teoría cinética). Por eso un gas no tiene forma ni volumen propios. Su estado se describe con cuatro variables: presión, volumen, temperatura y cantidad de gas.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro propiedades de los gases',
          puntos: [
            'Compresibilidad: su volumen disminuye mucho al aumentar la presión, porque las partículas están muy separadas.',
            'Expansibilidad: ocupan todo el volumen del recipiente que los contiene.',
            'Difusión: se mezclan solos con otros gases hasta repartirse por igual.',
            'Resistencia: se oponen al movimiento de los cuerpos que los atraviesan, como el aire frena un paracaídas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las variables de un gas',
          columnas: ['Unidad común', 'Equivalencia'],
          filas: [
            {aspecto: 'Presión (P)', a: 'Atmósfera (atm)', b: '1 atm = 760 mmHg = 101,3 kPa'},
            {aspecto: 'Volumen (V)', a: 'Litro (L)', b: '1 L = 1000 mL'},
            {aspecto: 'Temperatura (T)', a: 'Kelvin (K)', b: 'K = °C + 273'},
            {aspecto: 'Cantidad (n)', a: 'Mol', b: '1 mol = 6,022 × 10²³ partículas'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El olor del perfume',
          situacion: 'Alguien abre un frasco de perfume en una esquina del aula y, al rato, el olor llega al otro lado aunque no haya corriente de aire. ¿Qué propiedad lo explica?',
          explicacion: 'Propiedad: es la difusión. Por qué: las partículas del perfume, ya en estado gaseoso, se mueven al azar y se mezclan con el aire hasta repartirse por todo el salón.',
        },
        {tipo: 'clave', texto: 'Los gases se comprimen, se expanden hasta llenar el recipiente, se difunden y ofrecen resistencia. En los cálculos la temperatura siempre va en kelvin: K = °C + 273.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Si una de las variables se mantiene fija, las otras dos cambian de forma predecible. En estas leyes la cantidad de gas no cambia y la temperatura siempre va en kelvin: con grados Celsius los resultados salen mal.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo cambia cada par de variables',
          puntos: [
            'Boyle-Mariotte: a temperatura constante, si la presión sube, el volumen baja (relación inversa).',
            'Charles: a presión constante, si la temperatura sube, el volumen sube (relación directa).',
            'Gay-Lussac: a volumen constante, si la temperatura sube, la presión sube (relación directa).',
            'Ley combinada: relaciona la presión, el volumen y la temperatura a la vez.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las fórmulas',
          columnas: ['Qué se mantiene fijo', 'Fórmula'],
          filas: [
            {aspecto: 'Boyle-Mariotte', a: 'La temperatura', b: 'P₁V₁ = P₂V₂'},
            {aspecto: 'Charles', a: 'La presión', b: 'V₁/T₁ = V₂/T₂'},
            {aspecto: 'Gay-Lussac', a: 'El volumen', b: 'P₁/T₁ = P₂/T₂'},
            {aspecto: 'Combinada', a: 'Solo la cantidad de gas', b: 'P₁V₁/T₁ = P₂V₂/T₂'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una jeringa tapada',
          situacion: 'Un gas ocupa 6 L a 1 atm. Si a la misma temperatura la presión sube a 3 atm, ¿qué volumen ocupa?',
          explicacion: 'Ley: la temperatura no cambia, así que se usa Boyle: P₁V₁ = P₂V₂. Cálculo: 1 atm × 6 L = 3 atm × V₂, así que V₂ = 6 ÷ 3 = 2 L. Comprobación: la presión se triplicó y el volumen quedó en un tercio.',
        },
        {tipo: 'clave', texto: 'Boyle: P₁V₁ = P₂V₂ (T fija). Charles: V₁/T₁ = V₂/T₂ (P fija). Gay-Lussac: P₁/T₁ = P₂/T₂ (V fijo). Combinada: P₁V₁/T₁ = P₂V₂/T₂. Temperatura siempre en kelvin.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Un gas ideal cumple la ecuación PV = nRT, donde R = 0,082 atm·L/(mol·K). Los gases reales se parecen al ideal cuando la presión es baja y la temperatura alta. En condiciones normales (0 °C y 1 atm), 1 mol de cualquier gas ocupa 22,4 L.'},
        {
          tipo: 'puntos',
          titulo: 'Las variables de la ecuación',
          puntos: [
            'P: la presión, en atmósferas.',
            'V: el volumen, en litros.',
            'n: la cantidad de gas, en moles.',
            'T: la temperatura absoluta, en kelvin.',
            'R: la constante de los gases, 0,082 atm·L/(mol·K).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Gas ideal y gas real',
          columnas: ['Gas ideal', 'Gas real'],
          filas: [
            {aspecto: 'Volumen de las partículas', a: 'Despreciable.', b: 'Pequeño, pero existe.'},
            {aspecto: 'Atracción entre partículas', a: 'Ninguna.', b: 'Débil; importa a presión alta.'},
            {aspecto: 'La ecuación PV = nRT', a: 'La cumple siempre.', b: 'La cumple solo de forma aproximada.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El volumen de un globo',
          situacion: 'Un globo con 2 mol de helio está a 27 °C y 1 atm. ¿Qué volumen ocupa?',
          explicacion: 'Temperatura: 27 + 273 = 300 K. Despeje: V = nRT ÷ P. Cálculo: V = 2 × 0,082 × 300 ÷ 1 = 49,2 L.',
        },
        {tipo: 'clave', texto: 'PV = nRT con R = 0,082 atm·L/(mol·K), P en atm, V en L, n en mol y T en K. En condiciones normales, 1 mol de cualquier gas ocupa 22,4 L.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Avogadro propuso que volúmenes iguales de gases distintos, a la misma presión y temperatura, contienen el mismo número de moléculas. Por eso, a presión y temperatura constantes, el volumen es directamente proporcional a los moles: V₁/n₁ = V₂/n₂.'},
        {
          tipo: 'puntos',
          titulo: 'Lo que dice la ley',
          puntos: [
            'Volúmenes iguales: a igual presión y temperatura, tienen el mismo número de moléculas.',
            'Proporción directa: si se duplican los moles, se duplica el volumen.',
            'Volumen molar: en condiciones normales, 1 mol de cualquier gas ocupa 22,4 L.',
            'Número de Avogadro: un mol tiene 6,022 × 10²³ partículas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Con 22,4 L por mol (condiciones normales)',
          columnas: ['Número de moles', 'Volumen'],
          filas: [
            {aspecto: 'Oxígeno (O₂)', a: '1 mol', b: '22,4 L'},
            {aspecto: 'Nitrógeno (N₂)', a: '2 mol', b: '44,8 L'},
            {aspecto: 'Dióxido de carbono (CO₂)', a: '0,5 mol', b: '11,2 L'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Más gas en el globo',
          situacion: 'Un globo con 2 mol de gas ocupa 50 L. A la misma presión y temperatura se le agregan 3 mol más. ¿Qué volumen ocupa?',
          explicacion: 'Moles finales: 2 + 3 = 5 mol. Ley: V₁/n₁ = V₂/n₂, así que 50 ÷ 2 = V₂ ÷ 5. Cálculo: V₂ = 25 × 5 = 125 L.',
        },
        {tipo: 'clave', texto: 'A igual presión y temperatura, volúmenes iguales de gases tienen el mismo número de moléculas. V₁/n₁ = V₂/n₂. En condiciones normales, 1 mol ocupa 22,4 L.'},
      ],
      5: [
        {tipo: 'texto', texto: 'En una mezcla de gases que no reaccionan entre sí, cada gas ejerce su propia presión, como si estuviera solo en el recipiente: su presión parcial. Dalton demostró que la presión total de la mezcla es la suma de las presiones parciales.'},
        {
          tipo: 'puntos',
          titulo: 'Las ideas de la ley',
          puntos: [
            'Presión parcial: la que ejercería un gas si ocupara solo todo el recipiente.',
            'Presión total: la suma de las presiones parciales, P total = P₁ + P₂ + P₃ + …',
            'Fracción molar: los moles de un gas divididos entre los moles totales.',
            'Cálculo de cada presión: presión parcial = fracción molar × presión total.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'El aire al nivel del mar (1 atm)',
          columnas: ['Qué parte del aire es', 'Presión parcial'],
          filas: [
            {aspecto: 'Nitrógeno', a: 'El 78 %', b: '0,78 atm'},
            {aspecto: 'Oxígeno', a: 'El 21 %', b: '0,21 atm'},
            {aspecto: 'Argón y otros', a: 'El 1 %', b: '0,01 atm'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una mezcla de dos gases',
          situacion: 'Un recipiente tiene 2 mol de N₂ y 3 mol de O₂ a una presión total de 10 atm. ¿Cuál es la presión parcial de cada gas?',
          explicacion: 'Moles totales: 2 + 3 = 5 mol. Fracciones molares: N₂ = 2 ÷ 5 = 0,4 y O₂ = 3 ÷ 5 = 0,6. Presiones parciales: N₂ = 0,4 × 10 = 4 atm y O₂ = 0,6 × 10 = 6 atm. Comprobación: 4 + 6 = 10 atm.',
        },
        {tipo: 'clave', texto: 'P total = suma de las presiones parciales. Presión parcial = fracción molar × P total. Las fracciones molares suman 1.'},
      ],
      6: [
        {tipo: 'texto', texto: 'Graham encontró que la velocidad con que un gas se difunde o escapa por un orificio es inversamente proporcional a la raíz cuadrada de su masa molar: los gases livianos se mueven más rápido. Para dos gases: v₁/v₂ = √(M₂/M₁).'},
        {
          tipo: 'puntos',
          titulo: 'Las ideas de la ley',
          puntos: [
            'Difusión: un gas se mezcla con otro y se reparte por todo el espacio.',
            'Efusión: un gas escapa por un orificio muy pequeño.',
            'Gas liviano: menor masa molar, mayor velocidad.',
            'Gas pesado: mayor masa molar, menor velocidad.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Hidrógeno y oxígeno',
          columnas: ['Hidrógeno (H₂)', 'Oxígeno (O₂)'],
          filas: [
            {aspecto: 'Masa molar', a: '2 g/mol.', b: '32 g/mol.'},
            {aspecto: 'Velocidad de difusión', a: 'Cuatro veces mayor.', b: 'La cuarta parte de la del H₂.'},
            {aspecto: 'Un globo inflado con él', a: 'Se desinfla primero.', b: 'Se desinfla después.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El anillo blanco',
          situacion: 'Por los extremos de un tubo de 1 m se meten algodones con NH₃ (17 g/mol) y con HCl (36,5 g/mol). Donde los gases se encuentran se forma un anillo blanco de NH₄Cl. ¿Dónde aparece?',
          explicacion: 'Razón de velocidades: v(NH₃) ÷ v(HCl) = √(36,5 ÷ 17) ≈ 1,47. Interpretación: el NH₃ avanza casi una vez y media más rápido. Resultado: el anillo se forma más cerca del extremo del HCl, a unos 60 cm del NH₃.',
        },
        {tipo: 'clave', texto: 'v₁/v₂ = √(M₂/M₁): el gas de menor masa molar se difunde más rápido. El H₂ se difunde 4 veces más rápido que el O₂.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const GA = 'qui-gases';

export const PREGUNTAS_GASES: Pregunta[] = [
  // ── Propiedades
  q('qui-ga-01', `${GA}-1`, D, 1, 'La propiedad que explica que el olor de un perfume llegue a todo el salón sin corrientes de aire es la ____.', ['difusión', 'compresibilidad', 'resistencia', 'viscosidad'], 0, [
    'Correcto: las partículas del perfume se mezclan solas con el aire.',
    'La compresibilidad es reducir el volumen con presión.',
    'La resistencia es frenar a los cuerpos que se mueven en el gas.',
    'La viscosidad no es una de las propiedades de los gases que se estudian aquí.',
  ], {formato: 'completamiento'}),
  q('qui-ga-02', `${GA}-1`, PP, 1, 'Al empujar el émbolo de una jeringa tapada, el aire de adentro ocupa menos volumen. Esta propiedad es la ____.', ['compresibilidad', 'difusión', 'expansibilidad', 'resistencia'], 0, [
    'Correcto: las partículas están separadas y se pueden acercar.',
    'La difusión es mezclarse con otro gas.',
    'La expansibilidad es lo contrario: ocupar más volumen.',
    'La resistencia es frenar a los cuerpos que se mueven en el gas.',
  ], {formato: 'completamiento'}),
  q('qui-ga-03', `${GA}-1`, PP, 2, 'Une cada propiedad de los gases con lo que describe.', ['1b, 2d, 3a, 4c', '1a, 2d, 3b, 4c', '1b, 2c, 3a, 4d', '1d, 2b, 3a, 4c'], 0, [
    'Correcto: compresibilidad-reduce su volumen, expansibilidad-llena el recipiente, difusión-se mezcla, resistencia-frena.',
    'La compresibilidad no es mezclarse: es reducir el volumen.',
    'La expansibilidad es ocupar todo el recipiente, no frenar cuerpos.',
    'La compresibilidad no es llenar el recipiente: eso es la expansibilidad.',
  ], {
    formato: 'emparejamiento',
    elementos: {
      izquierda: ['Compresibilidad', 'Expansibilidad', 'Difusión', 'Resistencia'],
      derecha: ['Se mezcla con otro gas hasta repartirse por igual', 'Reduce su volumen al aumentar la presión', 'Frena el movimiento de los cuerpos que lo atraviesan', 'Ocupa todo el volumen del recipiente'],
    },
    solucion: [1, 3, 0, 2],
  }),
  q('qui-ga-04', `${GA}-1`, PP, 1, 'Para usar las leyes de los gases, 27 °C equivalen a ____.', ['300 K', '246 K', '27 K', '−246 K'], 0, [
    'Correcto: K = °C + 273 = 27 + 273 = 300 K.',
    'Sería restar 27 a 273.',
    'Los grados Celsius y los kelvin no son iguales.',
    'La escala kelvin no tiene valores negativos.',
  ], {formato: 'completamiento'}),

  // ── Boyle, Charles y Gay-Lussac
  q('qui-ga-05', `${GA}-2`, D, 2, 'Un gas ocupa 6 L a 1 atm. A temperatura constante, si la presión sube a 3 atm, su volumen pasa a ser ____.', ['2 L', '18 L', '3 L', '6 L'], 0, [
    'Correcto: P₁V₁ = P₂V₂ → 1 × 6 = 3 × V₂ → V₂ = 2 L.',
    'Sería multiplicar: a más presión, menos volumen.',
    'Sería el volumen si la presión solo se duplicara.',
    'Al cambiar la presión, el volumen también cambia.',
  ], {formato: 'completamiento'}),
  q('qui-ga-06', `${GA}-2`, PP, 2, 'Un gas ocupa 2 L a 27 °C. A presión constante se calienta hasta 327 °C. Su nuevo volumen es ____.', ['4 L', '24,2 L', '1 L', '2 L'], 0, [
    'Correcto: T₁ = 300 K y T₂ = 600 K; la temperatura se duplica, así que V₂ = 2 × 600 ÷ 300 = 4 L.',
    'Sería usar grados Celsius en lugar de kelvin.',
    'A presión constante, al calentar el volumen aumenta.',
    'Al subir la temperatura, el volumen cambia.',
  ], {formato: 'completamiento'}),
  q('qui-ga-07', `${GA}-2`, PP, 2, 'Un tanque rígido tiene gas a 2 atm y 300 K. Si se calienta hasta 450 K, la presión llega a ____.', ['3 atm', '1,33 atm', '900 atm', '2 atm'], 0, [
    'Correcto: P₁/T₁ = P₂/T₂ → P₂ = 2 × 450 ÷ 300 = 3 atm.',
    'Sería invertir las temperaturas: al calentar, la presión sube.',
    'Sería multiplicar 2 × 450 sin dividir entre 300.',
    'En un recipiente rígido, al calentar la presión aumenta.',
  ], {formato: 'completamiento'}),
  q('qui-ga-08', `${GA}-2`, PP, 3, 'Un gas ocupa 10 L a 1 atm y 273 K. Si pasa a 2 atm y 546 K, su volumen es ____.', ['10 L', '20 L', '5 L', '40 L'], 0, [
    'Correcto: V₂ = 1 × 10 × 546 ÷ (273 × 2) = 10 L; el efecto de la presión y el de la temperatura se compensan.',
    'Sería tomar en cuenta solo el aumento de temperatura.',
    'Sería tomar en cuenta solo el aumento de presión.',
    'Sería multiplicar por los dos cambios en lugar de dividir por la presión.',
  ], {formato: 'completamiento'}),

  // ── Gases ideales
  q('qui-ga-09', `${GA}-3`, D, 2, '¿Qué volumen ocupan 2 mol de helio a 27 °C y 1 atm? (R = 0,082 atm·L/(mol·K))', ['49,2 L', '4,43 L', '44,8 L', '24,6 L'], 0, [
    'Correcto: V = nRT ÷ P = 2 × 0,082 × 300 ÷ 1 = 49,2 L.',
    'Sería usar 27 °C sin pasarlos a kelvin.',
    'Sería el volumen a 0 °C (2 × 22,4 L), pero el gas está a 27 °C.',
    'Sería el volumen de un solo mol.',
  ]),
  q('qui-ga-10', `${GA}-3`, PP, 1, 'En condiciones normales (0 °C y 1 atm), 1 mol de cualquier gas ideal ocupa ____.', ['22,4 L', '1 L', '24,5 L', '0,082 L'], 0, [
    'Correcto: es el volumen molar en condiciones normales.',
    'Un mol de gas ocupa mucho más que 1 L.',
    'Es el volumen a 25 °C, no a 0 °C.',
    '0,082 es el valor de la constante R.',
  ], {formato: 'completamiento'}),
  q('qui-ga-11', `${GA}-3`, PP, 3, 'Un recipiente de 8,2 L tiene 0,5 mol de gas a 400 K. Su presión es ____. (R = 0,082 atm·L/(mol·K))', ['2 atm', '0,5 atm', '16,4 atm', '4 atm'], 0, [
    'Correcto: P = nRT ÷ V = 0,5 × 0,082 × 400 ÷ 8,2 = 16,4 ÷ 8,2 = 2 atm.',
    'Sería dividir el volumen entre nRT.',
    'Falta dividir entre el volumen.',
    'Sería usar 1 mol en lugar de 0,5.',
  ], {formato: 'completamiento'}),
  q('qui-ga-12', `${GA}-3`, PP, 2, 'Un gas real se comporta casi como un gas ideal cuando ____.', ['la presión es baja y la temperatura alta', 'la presión es alta y la temperatura baja', 'está a punto de licuarse', 'sus partículas se atraen con fuerza'], 0, [
    'Correcto: las partículas quedan lejos y se atraen muy poco.',
    'Así las partículas se acercan y se atraen: se aleja del ideal.',
    'Cerca de licuarse, las atracciones son importantes.',
    'En el gas ideal no hay atracción entre partículas.',
  ], {formato: 'completamiento'}),

  // ── Avogadro
  q('qui-ga-13', `${GA}-4`, D, 2, 'Un globo con 2 mol de gas ocupa 50 L. A la misma presión y temperatura se le agregan 3 mol más. Ahora ocupa ____.', ['125 L', '75 L', '20 L', '83,3 L'], 0, [
    'Correcto: V₁/n₁ = V₂/n₂ → 50 ÷ 2 = V₂ ÷ 5 → V₂ = 125 L.',
    'Sería usar 3 mol en lugar de los 5 mol finales.',
    'Sería invertir la proporción: más moles dan más volumen.',
    'Sería dividir entre 3 en lugar de entre 2.',
  ], {formato: 'completamiento'}),
  q('qui-ga-14', `${GA}-4`, PP, 1, '¿Cuántos moles hay en 44,8 L de un gas en condiciones normales?', ['2 mol', '1 mol', '44,8 mol', '0,5 mol'], 0, [
    'Correcto: 44,8 L ÷ 22,4 L/mol = 2 mol.',
    '1 mol ocupa 22,4 L, la mitad.',
    'Los litros no son moles.',
    'Sería dividir 22,4 entre 44,8.',
  ]),
  q('qui-ga-15', `${GA}-4`, PP, 1, 'Según Avogadro, 1 L de hidrógeno y 1 L de oxígeno, a la misma presión y temperatura, tienen ____.', ['el mismo número de moléculas', 'la misma masa', 'distinto número de moléculas', 'la misma densidad'], 0, [
    'Correcto: volúmenes iguales, en las mismas condiciones, tienen igual número de moléculas.',
    'El oxígeno es 16 veces más pesado: 1 L de O₂ pesa más.',
    'Tienen el mismo número de moléculas.',
    'Con igual número de moléculas y distinta masa molar, la densidad es distinta.',
  ], {formato: 'completamiento'}),
  q('qui-ga-16', `${GA}-4`, PP, 2, 'En N₂ + 3H₂ → 2NH₃, con todos los gases a la misma presión y temperatura, 1 L de N₂ reacciona con ____ de H₂.', ['3 L', '1 L', '2 L', '6 L'], 0, [
    'Correcto: los volúmenes siguen la proporción de los coeficientes, 1 a 3.',
    'La proporción no es 1 a 1.',
    '2 L es el amoníaco que se forma.',
    'Sería el doble de lo que dice la ecuación.',
  ], {formato: 'completamiento'}),

  // ── Dalton
  q('qui-ga-17', `${GA}-5`, D, 2, 'Una mezcla tiene 2 mol de N₂ y 3 mol de O₂ a 10 atm. La presión parcial del O₂ es ____.', ['6 atm', '4 atm', '3 atm', '10 atm'], 0, [
    'Correcto: fracción molar 3 ÷ 5 = 0,6, y 0,6 × 10 = 6 atm.',
    '4 atm es la presión parcial del N₂.',
    'Sería confundir los moles con la presión.',
    '10 atm es la presión total.',
  ], {formato: 'completamiento'}),
  q('qui-ga-18', `${GA}-5`, PP, 1, 'Un recipiente tiene helio a 0,5 atm, neón a 0,3 atm y argón a 0,2 atm. La presión total es ____.', ['1 atm', '0,5 atm', '0,03 atm', '0,33 atm'], 0, [
    'Correcto: 0,5 + 0,3 + 0,2 = 1 atm.',
    '0,5 atm es solo la del helio.',
    'Sería multiplicar las presiones en lugar de sumarlas.',
    'Sería el promedio, no la suma.',
  ], {formato: 'completamiento'}),
  q('qui-ga-19', `${GA}-5`, PP, 1, 'En el aire a 1 atm, el 21 % de las moléculas son de oxígeno. Su presión parcial es ____.', ['0,21 atm', '21 atm', '0,79 atm', '1 atm'], 0, [
    'Correcto: 0,21 × 1 atm = 0,21 atm.',
    'Falta pasar el porcentaje a fracción.',
    '0,79 atm corresponde al resto de los gases.',
    '1 atm es la presión total del aire.',
  ], {formato: 'completamiento'}),
  q('qui-ga-20', `${GA}-5`, PP, 3, 'Se recoge oxígeno sobre agua a 750 mmHg; la presión del vapor de agua es de 20 mmHg. La presión del oxígeno seco es ____.', ['730 mmHg', '770 mmHg', '750 mmHg', '20 mmHg'], 0, [
    'Correcto: P total = P oxígeno + P vapor, así que 750 − 20 = 730 mmHg.',
    'Sería sumar el vapor en lugar de restarlo.',
    'Esa es la presión de la mezcla con vapor de agua.',
    'Esa es la presión del vapor de agua.',
  ], {formato: 'completamiento'}),

  // ── Graham
  q('qui-ga-21', `${GA}-6`, D, 2, 'Según la ley de Graham, el hidrógeno (2 g/mol) se difunde ____ que el oxígeno (32 g/mol).', ['4 veces más rápido', '16 veces más rápido', '4 veces más lento', 'igual de rápido'], 0, [
    'Correcto: √(32 ÷ 2) = √16 = 4.',
    'Falta sacar la raíz cuadrada.',
    'El gas más liviano es el más rápido.',
    'Sus masas molares son distintas, así que sus velocidades también.',
  ], {formato: 'completamiento'}),
  q('qui-ga-22', `${GA}-6`, PP, 1, '¿Cuál de estos gases se difunde más rápido?', ['Helio (4 g/mol)', 'Nitrógeno (28 g/mol)', 'Oxígeno (32 g/mol)', 'Dióxido de carbono (44 g/mol)'], 0, [
    'Correcto: es el de menor masa molar.',
    'Es más pesado que el helio.',
    'Es más pesado que el helio y que el nitrógeno.',
    'Es el más pesado de los cuatro: el más lento.',
  ]),
  q('qui-ga-23', `${GA}-6`, PP, 3, 'Un gas desconocido se difunde a la mitad de la velocidad del oxígeno (32 g/mol). Su masa molar es ____.', ['128 g/mol', '64 g/mol', '16 g/mol', '8 g/mol'], 0, [
    'Correcto: 1/2 = √(32 ÷ M) → 1/4 = 32 ÷ M → M = 128 g/mol.',
    'Sería olvidar elevar al cuadrado.',
    'Sería dividir 32 entre 2: un gas más lento es más pesado, no más liviano.',
    'Sería dividir 32 entre 4: un gas más lento es más pesado, no más liviano.',
  ], {formato: 'completamiento'}),
  q('qui-ga-24', `${GA}-6`, PP, 2, 'Un globo de helio se desinfla antes que uno de aire del mismo tamaño porque el helio ____.', ['tiene menor masa molar y escapa más rápido por los poros', 'es más pesado que el aire', 'reacciona con el látex', 'tiene mayor masa molar'], 0, [
    'Correcto: es la ley de Graham aplicada a la efusión.',
    'El helio es más liviano que el aire.',
    'El helio es un gas noble: casi no reacciona.',
    'Su masa molar (4 g/mol) es menor que la del aire (unos 29 g/mol).',
  ], {formato: 'completamiento'}),
];
