import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química inorgánica»: Compuestos inorgánicos (ficha 4.2.1, pág. 7):
// binarios, ternarios y cuaternarios, con su fórmula, su nombre y su reacción de formación.

export const LECCIONES_INORGANICA: Record<string, TemaAbierto> = {
  'qui-inorganicos': {
    abierto: true,
    minutos: {1: 12, 2: 12, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los compuestos binarios tienen dos elementos. Se nombran con la nomenclatura tradicional (sufijos -oso e -ico), la de Stock (el número de oxidación en romanos) o la sistemática (prefijos mono-, di-, tri-). Para escribir la fórmula se cruzan los números de oxidación.'},
        {
          tipo: 'puntos',
          titulo: 'Las familias de compuestos binarios',
          puntos: [
            'Óxido básico: un metal con oxígeno, como el CaO (óxido de calcio).',
            'Óxido ácido o anhídrido: un no metal con oxígeno, como el CO₂ (dióxido de carbono).',
            'Hidruro metálico: un metal con hidrógeno, como el NaH (hidruro de sodio).',
            'Hidruro no metálico: un no metal con hidrógeno, como el HCl o el NH₃ (amoníaco).',
            'Sal binaria: un metal con un no metal, como el NaCl (cloruro de sodio).',
            'Peróxido: lleva el grupo O₂²⁻, como el H₂O₂ (agua oxigenada) o el Na₂O₂.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Óxidos básicos y óxidos ácidos',
          columnas: ['Óxidos básicos', 'Óxidos ácidos'],
          filas: [
            {aspecto: 'Formados por', a: 'Un metal y oxígeno.', b: 'Un no metal y oxígeno.'},
            {aspecto: 'Con agua forman', a: 'Hidróxidos.', b: 'Oxácidos.'},
            {aspecto: 'Ejemplos', a: 'Na₂O, CaO y Fe₂O₃.', b: 'CO₂, SO₃ y N₂O₅.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La fórmula del óxido de hierro (III)',
          situacion: '¿Cuál es la fórmula del óxido de hierro (III) y cuál es su reacción de formación?',
          explicacion: 'Números de oxidación: hierro +3 y oxígeno −2. Cruce: el 3 del hierro pasa como subíndice al oxígeno y el 2 del oxígeno pasa al hierro, así que la fórmula es Fe₂O₃. Reacción de formación: 4Fe + 3O₂ → 2Fe₂O₃. Nombre tradicional: óxido férrico.',
        },
        {tipo: 'clave', texto: 'Óxido básico = metal + O; óxido ácido = no metal + O; hidruro = elemento + H; sal binaria = metal + no metal; peróxido = grupo O₂²⁻. Para la fórmula se cruzan los números de oxidación.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los compuestos ternarios tienen tres elementos. Los más comunes salen de los óxidos: un óxido básico con agua da un hidróxido, un óxido ácido con agua da un oxácido, y un oxácido con un hidróxido forman una oxisal y agua.'},
        {
          tipo: 'puntos',
          titulo: 'Las familias de compuestos ternarios',
          puntos: [
            'Hidróxido: un metal con el grupo OH⁻, como el NaOH (hidróxido de sodio).',
            'Oxácido: hidrógeno, un no metal y oxígeno, como el H₂SO₄ (ácido sulfúrico).',
            'Oxisal neutra: un metal, un no metal y oxígeno, como el Na₂SO₄ (sulfato de sodio).',
            'Sal halógena ácida: un metal, hidrógeno y un no metal sin oxígeno, como el NaHS.',
            'Sal halógena doble: dos metales y un no metal sin oxígeno, como el KNaS.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Cómo se forman',
          columnas: ['Reacción general', 'Ejemplo'],
          filas: [
            {aspecto: 'Hidróxido', a: 'Óxido básico + agua', b: 'CaO + H₂O → Ca(OH)₂'},
            {aspecto: 'Oxácido', a: 'Óxido ácido + agua', b: 'SO₃ + H₂O → H₂SO₄'},
            {aspecto: 'Oxisal', a: 'Oxácido + hidróxido → oxisal + agua', b: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El nombre de una oxisal',
          situacion: '¿Cómo se llama el CaCO₃ y de qué ácido viene?',
          explicacion: 'Ácido de origen: el H₂CO₃, ácido carbónico. Cambio de sufijo: el -ico del ácido pasa a -ato en la sal (y el -oso pasa a -ito). Nombre: carbonato de calcio, el componente de la piedra caliza y del mármol.',
        },
        {tipo: 'clave', texto: 'Óxido básico + agua → hidróxido. Óxido ácido + agua → oxácido. Oxácido + hidróxido → oxisal + agua. En las oxisales, -ico pasa a -ato y -oso pasa a -ito.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los compuestos cuaternarios tienen cuatro elementos distintos. Casi todos son sales que salen de neutralizar solo una parte de un ácido o de una base: si conservan hidrógeno del ácido son sales ácidas; si conservan el OH⁻ de la base, sales básicas; y si llevan dos metales, sales dobles.'},
        {
          tipo: 'puntos',
          titulo: 'Las familias de compuestos cuaternarios',
          puntos: [
            'Oxisal ácida: un metal, hidrógeno, un no metal y oxígeno, como el NaHCO₃ (bicarbonato de sodio).',
            'Sal halógena básica: un metal, el grupo OH⁻ y un no metal sin oxígeno, como el Mg(OH)Cl.',
            'Oxisal doble: dos metales, un no metal y oxígeno, como el KNaSO₄ (sulfato de potasio y sodio).',
            'Oxisal básica: un metal, el grupo OH⁻, un no metal y oxígeno, como el Cu₂(OH)₂CO₃.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Sal ácida y sal básica',
          columnas: ['Sal ácida', 'Sal básica'],
          filas: [
            {aspecto: 'Qué conserva', a: 'Hidrógeno del ácido.', b: 'Grupos OH⁻ de la base.'},
            {aspecto: 'De dónde sale', a: 'De neutralizar solo una parte del ácido.', b: 'De neutralizar solo una parte de la base.'},
            {aspecto: 'Ejemplo', a: 'NaHCO₃, bicarbonato de sodio.', b: 'Mg(OH)Cl, hidroxicloruro de magnesio.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El bicarbonato de la cocina',
          situacion: 'El polvo de hornear contiene NaHCO₃. ¿Por qué es un compuesto cuaternario y cómo se llama?',
          explicacion: 'Elementos: sodio, hidrógeno, carbono y oxígeno, cuatro distintos. Origen: el ácido carbónico (H₂CO₃) cambió solo uno de sus dos hidrógenos por sodio, así que es una sal ácida. Nombres: bicarbonato de sodio, carbonato ácido de sodio o hidrogenocarbonato de sodio.',
        },
        {tipo: 'clave', texto: 'Cuaternarios: cuatro elementos. Sal ácida: conserva H del ácido (NaHCO₃). Sal básica: conserva OH⁻ de la base (Mg(OH)Cl). Sal doble: dos metales (KNaSO₄).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const IN = 'qui-inorganicos';

export const PREGUNTAS_INORGANICA: Pregunta[] = [
  // ── Binarios
  q('qui-in-01', `${IN}-1`, D, 1, 'El CaO es un ____.', ['óxido básico', 'óxido ácido', 'hidruro metálico', 'peróxido'], 0, [
    'Correcto: el calcio es un metal unido al oxígeno.',
    'Los óxidos ácidos llevan un no metal, como el CO₂.',
    'Los hidruros llevan hidrógeno, no oxígeno.',
    'Los peróxidos tienen el grupo O₂²⁻; aquí hay un solo oxígeno.',
  ], {formato: 'completamiento'}),
  q('qui-in-02', `${IN}-1`, PP, 2, 'Une cada compuesto con su familia.', ['1b, 2d, 3a, 4c', '1b, 2a, 3d, 4c', '1d, 2b, 3a, 4c', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: CO₂-óxido ácido, NaH-hidruro metálico, NaCl-sal binaria, H₂O₂-peróxido.',
    'El NaH no es una sal binaria: lleva hidrógeno, es un hidruro.',
    'El CO₂ no es un hidruro: es un no metal con oxígeno.',
    'El CO₂ no es un peróxido: es un óxido ácido.',
  ], {
    formato: 'emparejamiento',
    elementos: {izquierda: ['CO₂', 'NaH', 'NaCl', 'H₂O₂'], derecha: ['Sal binaria', 'Óxido ácido', 'Peróxido', 'Hidruro metálico']},
    solucion: [1, 3, 0, 2],
  }),
  q('qui-in-03', `${IN}-1`, PP, 2, 'La fórmula del óxido de hierro (III) es ____.', ['Fe₂O₃', 'FeO', 'Fe₃O₂', 'FeO₃'], 0, [
    'Correcto: Fe³⁺ y O²⁻ se cruzan: Fe₂O₃.',
    'El FeO es el óxido de hierro (II).',
    'Se cruzaron al revés los números de oxidación.',
    'Sería un hierro con tres oxígenos: las cargas no se compensan.',
  ], {formato: 'completamiento'}),
  q('qui-in-04', `${IN}-1`, PP, 2, 'El nombre de Stock del FeCl₂ es ____.', ['cloruro de hierro (II)', 'cloruro de hierro (III)', 'cloruro férrico', 'dicloruro de hierro (III)'], 0, [
    'Correcto: dos cloros con −1 cada uno: el hierro tiene +2.',
    'Con hierro +3 la fórmula sería FeCl₃.',
    'Férrico corresponde al +3; el FeCl₂ es el cloruro ferroso.',
    'Mezcla dos nomenclaturas y el número de oxidación es incorrecto.',
  ], {formato: 'completamiento'}),

  // ── Ternarios
  q('qui-in-05', `${IN}-2`, D, 1, 'El óxido de calcio reacciona con agua y forma ____.', ['hidróxido de calcio, Ca(OH)₂', 'ácido cálcico', 'carbonato de calcio', 'hidruro de calcio'], 0, [
    'Correcto: óxido básico + agua → hidróxido.',
    'Los ácidos salen de los óxidos de no metales.',
    'El carbonato necesita carbono y más oxígeno.',
    'El hidruro es metal + hidrógeno, sin oxígeno.',
  ], {formato: 'completamiento'}),
  q('qui-in-06', `${IN}-2`, PP, 1, 'El nombre del H₂SO₄ es ____.', ['ácido sulfúrico', 'ácido sulfuroso', 'ácido sulfhídrico', 'sulfito de hidrógeno'], 0, [
    'Correcto: el azufre está con su mayor número de oxidación (+6).',
    'El ácido sulfuroso es el H₂SO₃.',
    'El ácido sulfhídrico es el H₂S, sin oxígeno.',
    'El sulfito viene del H₂SO₃, no del H₂SO₄.',
  ], {formato: 'completamiento'}),
  q('qui-in-07', `${IN}-2`, PP, 2, 'La sal de sodio que forma el ácido nítrico (HNO₃) se llama ____.', ['nitrato de sodio', 'nitrito de sodio', 'nitruro de sodio', 'nítrico de sodio'], 0, [
    'Correcto: el -ico del ácido pasa a -ato: NaNO₃.',
    'El nitrito viene del ácido nitroso (HNO₂).',
    'El nitruro es una sal binaria, sin oxígeno (Na₃N).',
    'El sufijo -ico se cambia por -ato en la sal.',
  ], {formato: 'completamiento'}),
  q('qui-in-08', `${IN}-2`, PP, 2, '¿Cuáles son compuestos ternarios?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: NaOH, H₂SO₄ y KNO₃ tienen tres elementos cada uno.',
    'El HCl tiene solo dos elementos: es binario.',
    'El HCl es binario.',
    'El HCl es binario y faltan el H₂SO₄ y el KNO₃.',
  ], {formato: 'seleccion', elementos: ['NaOH', 'HCl', 'H₂SO₄', 'KNO₃'], solucion: [0, 2, 3]}),

  // ── Cuaternarios
  q('qui-in-09', `${IN}-3`, D, 2, 'El NaHCO₃ (bicarbonato de sodio) es ____.', ['una oxisal ácida', 'una oxisal neutra', 'un hidróxido', 'una sal halógena básica'], 0, [
    'Correcto: conserva un hidrógeno del ácido carbónico.',
    'Una oxisal neutra no conserva hidrógeno, como el Na₂CO₃.',
    'Un hidróxido tiene el grupo OH⁻ y no lleva carbono.',
    'Una sal halógena no lleva oxígeno en el anión.',
  ], {formato: 'completamiento'}),
  q('qui-in-10', `${IN}-3`, PP, 1, 'Una sal doble se reconoce porque tiene ____.', ['dos metales distintos', 'dos no metales distintos', 'dos átomos de oxígeno', 'hidrógeno y oxígeno'], 0, [
    'Correcto: como el KNaSO₄, con potasio y sodio.',
    'Lo que define a la sal doble son los dos metales.',
    'El número de oxígenos no la define.',
    'Eso describe a una sal ácida o básica, no a una doble.',
  ], {formato: 'completamiento'}),
  q('qui-in-11', `${IN}-3`, PP, 2, '¿Cuáles son compuestos cuaternarios?', ['1, 3 y 4', '1, 2 y 3', '2 y 4', '1 y 3'], 0, [
    'Correcto: NaHCO₃, Mg(OH)Cl y KNaSO₄ tienen cuatro elementos distintos.',
    'El Na₂SO₄ tiene tres elementos: es ternario.',
    'El Na₂SO₄ es ternario y faltan el NaHCO₃ y el Mg(OH)Cl.',
    'Falta el KNaSO₄: sodio, potasio, azufre y oxígeno.',
  ], {formato: 'seleccion', elementos: ['NaHCO₃', 'Na₂SO₄', 'Mg(OH)Cl', 'KNaSO₄'], solucion: [0, 2, 3]}),
  q('qui-in-12', `${IN}-3`, PP, 2, 'El KHSO₄ se llama ____.', ['sulfato ácido de potasio', 'sulfato de potasio', 'sulfito ácido de potasio', 'sulfuro ácido de potasio'], 0, [
    'Correcto: es una oxisal ácida del ácido sulfúrico (también, bisulfato de potasio).',
    'El sulfato de potasio es el K₂SO₄, sin hidrógeno.',
    'El sulfito viene del ácido sulfuroso (H₂SO₃).',
    'El sulfuro no lleva oxígeno (KHS).',
  ], {formato: 'completamiento'}),
  q('qui-in-13', `${IN}-3`, PP, 2, 'Una sal básica, como el Mg(OH)Cl, se forma cuando ____.', ['se neutraliza solo una parte de los OH⁻ de la base', 'se neutraliza solo una parte de los H del ácido', 'reaccionan dos metales', 'un óxido reacciona con agua'], 0, [
    'Correcto: le queda un grupo OH⁻ de la base.',
    'Eso forma una sal ácida, como el NaHCO₃.',
    'Dos metales en una sal forman una sal doble.',
    'Un óxido con agua forma un hidróxido o un oxácido.',
  ], {formato: 'completamiento'}),
];
