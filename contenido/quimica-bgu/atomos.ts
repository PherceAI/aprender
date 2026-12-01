import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química general»: Los átomos y la tabla periódica, Enlaces químicos y
// Reacciones químicas (ficha 4.2.1, pág. 6). Lo revisa el docente experto.

export const LECCIONES_ATOMOS: Record<string, TemaAbierto> = {
  'qui-atomos': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 9, 4: 10, 5: 9, 6: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La idea de átomo cambió a medida que los experimentos mostraban algo nuevo. Cada modelo explicó lo que el anterior no podía, hasta llegar al modelo actual, que describe los electrones como nubes de probabilidad.'},
        {
          tipo: 'puntos',
          titulo: 'Los modelos atómicos, en orden',
          puntos: [
            'Dalton (1808): átomos indivisibles, como esferas macizas; los de un elemento son iguales.',
            'Thomson (1904): esfera positiva con electrones incrustados, como un budín con pasas.',
            'Rutherford (1911): núcleo pequeño, denso y positivo, con electrones girando alrededor.',
            'Bohr (1913): electrones en órbitas de energía definida; al saltar de una a otra absorben o emiten luz.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Thomson y Rutherford',
          columnas: ['Thomson', 'Rutherford'],
          filas: [
            {aspecto: 'Carga positiva', a: 'Repartida en todo el átomo.', b: 'Concentrada en un núcleo pequeño.'},
            {aspecto: 'Electrones', a: 'Incrustados en la masa positiva.', b: 'Girando alrededor del núcleo.'},
            {aspecto: 'Experimento', a: 'Rayos catódicos: descubrió el electrón.', b: 'Partículas alfa contra una lámina de oro.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La lámina de oro',
          situacion: 'Rutherford lanzó partículas alfa, que tienen carga positiva, contra una lámina de oro muy fina. Casi todas la atravesaron sin desviarse, pero unas pocas rebotaron. ¿Qué concluyó?',
          explicacion: 'Que casi todo el átomo es espacio vacío, porque la mayoría de partículas pasó derecho. Que hay un núcleo muy pequeño, denso y positivo, que repele a las pocas partículas que chocan con él. Así reemplazó el modelo de Thomson por el modelo nuclear.',
        },
        {tipo: 'clave', texto: 'Dalton: esferas indivisibles. Thomson: budín con pasas (descubre el electrón). Rutherford: núcleo positivo y espacio vacío. Bohr: niveles de energía.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los números cuánticos describen dónde es más probable encontrar a un electrón y cómo es su estado. Cada electrón de un átomo tiene una combinación única de los cuatro (principio de exclusión de Pauli).'},
        {
          tipo: 'puntos',
          titulo: 'Los cuatro números cuánticos',
          puntos: [
            'Principal (n): el nivel de energía y el tamaño del orbital; vale 1, 2, 3…',
            'Secundario (l): el subnivel y la forma del orbital; va de 0 a n − 1 (0 = s, 1 = p, 2 = d, 3 = f).',
            'Magnético (m): la orientación del orbital; va de −l a +l.',
            'Espín (s): el giro del electrón; vale +1/2 o −1/2.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los subniveles',
          columnas: ['Orbitales', 'Electrones como máximo'],
          filas: [
            {aspecto: 's (l = 0)', a: '1', b: '2'},
            {aspecto: 'p (l = 1)', a: '3', b: '6'},
            {aspecto: 'd (l = 2)', a: '5', b: '10'},
            {aspecto: 'f (l = 3)', a: '7', b: '14'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El último electrón del sodio',
          situacion: 'La configuración del sodio termina en 3s¹. ¿Cuáles son los números cuánticos de ese último electrón?',
          explicacion: 'Nivel: el electrón está en 3s, así que n = 3. Subnivel: s corresponde a l = 0. Orientación: con l = 0 hay un solo orbital, así que m = 0. Espín: es el primer electrón del orbital; por convención, s = +1/2.',
        },
        {tipo: 'clave', texto: 'n: nivel. l: subnivel (s, p, d, f). m: orientación. s: espín (+1/2 o −1/2). Cada nivel admite como máximo 2n² electrones.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La tabla periódica ordena los elementos por su número atómico (Z). Las filas son los períodos: indican cuántos niveles de energía tiene el átomo. Las columnas son los grupos: sus elementos tienen los mismos electrones de valencia y por eso se comportan parecido.'},
        {
          tipo: 'puntos',
          titulo: 'Las zonas de la tabla',
          puntos: [
            'Metales: a la izquierda y al centro; tienden a perder electrones.',
            'No metales: a la derecha; tienden a ganar o compartir electrones.',
            'Metaloides: en la línea en escalera; propiedades intermedias, como el silicio.',
            'Gases nobles: el grupo 18; tienen su última capa llena y casi no reaccionan.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Valencia y octeto',
          puntos: [
            'Electrones de valencia: los de la última capa; en los grupos 1, 2 y 13 al 18 son 1, 2 y 3 a 8.',
            'Regla del octeto: los átomos ganan, pierden o comparten electrones para quedar con 8 en su última capa.',
            'Excepción del hidrógeno: le basta con 2 electrones, como el helio.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El sodio y el cloro',
          situacion: 'El sodio (grupo 1) y el cloro (grupo 17) reaccionan con violencia y forman sal de mesa. ¿Por qué se unen?',
          explicacion: 'El sodio tiene 1 electrón de valencia y el cloro, 7. El sodio pierde su electrón y queda como Na⁺, con 8 en su nueva última capa. El cloro lo gana y queda como Cl⁻, con 8. Los dos cumplen la regla del octeto y, por sus cargas opuestas, se atraen.',
        },
        {tipo: 'clave', texto: 'Período = número de niveles. Grupo = mismos electrones de valencia. Regla del octeto: 8 electrones en la última capa (el hidrógeno, 2).'},
      ],
      4: [
        {tipo: 'texto', texto: 'La configuración electrónica muestra cómo se reparten los electrones en los niveles y subniveles. Se llenan de menor a mayor energía, siguiendo la regla de las diagonales (o «de la lluvia»).'},
        {
          tipo: 'puntos',
          titulo: 'Las reglas para llenar los orbitales',
          puntos: [
            'Principio de Aufbau: los electrones ocupan primero los subniveles de menor energía.',
            'Principio de exclusión de Pauli: un orbital tiene como máximo dos electrones, con espín opuesto.',
            'Regla de Hund: en orbitales de igual energía, los electrones se reparten primero de uno en uno.',
            'Regla de las diagonales: da el orden de energía, 1s 2s 2p 3s 3p 4s 3d 4p 5s…',
            'Capacidad de los subniveles: s, 2 electrones; p, 6; d, 10; y f, 14.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Configuración completa y abreviada',
          columnas: ['Completa', 'Electrones de valencia y abreviada'],
          filas: [
            {aspecto: 'Sodio (Z = 11)', a: '1s² 2s² 2p⁶ 3s¹', b: '1, en [Ne] 3s¹'},
            {aspecto: 'Cloro (Z = 17)', a: '1s² 2s² 2p⁶ 3s² 3p⁵', b: '7, en [Ne] 3s² 3p⁵'},
            {aspecto: 'Calcio (Z = 20)', a: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²', b: '2, en [Ar] 4s²'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La configuración del hierro',
          situacion: 'El hierro tiene número atómico 26. ¿Cuál es su configuración electrónica completa y abreviada?',
          explicacion: 'Orden: se llena 1s, 2s, 2p, 3s, 3p, 4s y 3d. Reparto: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶, que suma 2 + 2 + 6 + 2 + 6 + 2 + 6 = 26. Abreviada: [Ar] 4s² 3d⁶, porque el argón ya reúne los primeros 18 electrones.',
        },
        {tipo: 'clave', texto: 'Orden: 1s 2s 2p 3s 3p 4s 3d 4p 5s… La abreviada empieza con el gas noble anterior entre corchetes. Los electrones del último nivel son los de valencia.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Las propiedades periódicas cambian de forma predecible en la tabla. La clave es la atracción del núcleo sobre los electrones: en un período aumenta de izquierda a derecha, porque hay más protones; en un grupo disminuye hacia abajo, porque hay más niveles.'},
        {
          tipo: 'puntos',
          titulo: 'Las propiedades periódicas',
          puntos: [
            'Radio atómico: el tamaño del átomo; aumenta hacia abajo y hacia la izquierda.',
            'Energía de ionización: la energía para quitarle un electrón; aumenta hacia arriba y a la derecha.',
            'Afinidad electrónica: la energía que se libera al ganar un electrón; en general aumenta hacia arriba y a la derecha.',
            'Electronegatividad: la fuerza con que atrae los electrones de un enlace; aumenta hacia arriba y a la derecha.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los extremos de la tabla',
          columnas: ['Abajo a la izquierda', 'Arriba a la derecha'],
          filas: [
            {aspecto: 'Radio atómico', a: 'El mayor, como el cesio.', b: 'El menor.'},
            {aspecto: 'Electronegatividad', a: 'La menor.', b: 'La mayor: el flúor.'},
            {aspecto: 'Carácter', a: 'Muy metálico.', b: 'Muy no metálico.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Sodio, magnesio y cloro',
          situacion: 'El sodio, el magnesio y el cloro están en el tercer período. ¿Cuál tiene mayor radio y cuál mayor energía de ionización?',
          explicacion: 'De izquierda a derecha aumentan los protones del núcleo y atraen más a los electrones del mismo nivel. Por eso el radio disminuye: el sodio es el más grande. Y cuesta más quitar un electrón: el cloro tiene la mayor energía de ionización.',
        },
        {tipo: 'clave', texto: 'El radio aumenta hacia abajo y a la izquierda. La energía de ionización, la afinidad y la electronegatividad aumentan hacia arriba y a la derecha. El flúor es el más electronegativo.'},
      ],
      6: [
        {tipo: 'texto', texto: 'Por sus propiedades físicas, los elementos se agrupan en metales y no metales, con los metaloides en medio. Esas propiedades explican para qué se usa cada material.'},
        {
          tipo: 'comparacion',
          titulo: 'Metales y no metales',
          columnas: ['Metales', 'No metales'],
          filas: [
            {aspecto: 'Brillo', a: 'Tienen brillo metálico (lustre).', b: 'Son opacos.'},
            {aspecto: 'Conductividad', a: 'Buenos conductores del calor y la electricidad.', b: 'Malos conductores, salvo el grafito.'},
            {aspecto: 'Maleabilidad y ductilidad', a: 'Se laminan y se estiran en hilos.', b: 'Son frágiles si son sólidos.'},
            {aspecto: 'Estado a temperatura ambiente', a: 'Sólidos, salvo el mercurio.', b: 'Sólidos, gases o líquido, como el bromo.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las propiedades físicas',
          puntos: [
            'Maleabilidad: se puede laminar en hojas, como el aluminio.',
            'Ductilidad: se puede estirar en hilos, como el cobre.',
            'Densidad: la masa por unidad de volumen; los metales suelen ser densos.',
            'Punto de fusión: la temperatura a la que se funde; alto en la mayoría de los metales.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los cables eléctricos',
          situacion: '¿Por qué los cables eléctricos se hacen de cobre y se recubren de plástico?',
          explicacion: 'El cobre es un metal: conduce muy bien la electricidad y es dúctil, así que se estira en hilos. El plástico, formado por no metales, casi no conduce. Por eso el cobre lleva la corriente y el plástico protege a las personas.',
        },
        {tipo: 'clave', texto: 'Metales: brillo, buenos conductores, maleables y dúctiles. No metales: opacos, malos conductores y frágiles. Mercurio: metal líquido; bromo: no metal líquido.'},
      ],
    },
  },

  'qui-enlaces': {
    abierto: true,
    minutos: {1: 10, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los átomos se unen para llegar a una configuración más estable, casi siempre con 8 electrones en su última capa. La diferencia de electronegatividad entre ellos decide si se transfieren electrones o si se comparten.'},
        {
          tipo: 'puntos',
          titulo: 'Los tipos de enlace',
          puntos: [
            'Iónico: un metal cede electrones a un no metal y los iones se atraen; como el NaCl.',
            'Covalente: dos no metales comparten pares de electrones; como el H₂O y el CH₄.',
            'Covalente polar: los electrones se comparten de forma desigual; como en el HCl.',
            'Covalente apolar: se comparten por igual, entre átomos iguales; como en el O₂.',
            'Metálico: cationes metálicos rodeados por un «mar» de electrones libres; como el cobre.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Compuestos iónicos y covalentes',
          columnas: ['Iónicos', 'Covalentes'],
          filas: [
            {aspecto: 'Cómo se forman', a: 'Transferencia de electrones.', b: 'Electrones compartidos.'},
            {aspecto: 'Punto de fusión', a: 'Alto: forman redes cristalinas.', b: 'Por lo general bajo.'},
            {aspecto: 'Conductividad', a: 'Conducen disueltos o fundidos.', b: 'Casi no conducen.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La sal disuelta conduce',
          situacion: 'La sal de mesa sólida no conduce la electricidad, pero disuelta en agua sí. ¿Por qué?',
          explicacion: 'La sal es un compuesto iónico: Na⁺ y Cl⁻ unidos en una red cristalina. En el sólido los iones no se mueven. Al disolverse, los iones quedan libres y pueden llevar la corriente.',
        },
        {tipo: 'clave', texto: 'Iónico: metal y no metal, se transfieren electrones. Covalente: no metales que comparten electrones (polar o apolar). Metálico: mar de electrones.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las fuerzas intermoleculares unen a las moléculas entre sí. Son mucho más débiles que los enlaces, pero deciden propiedades como el punto de ebullición, el estado físico y la solubilidad.'},
        {
          tipo: 'puntos',
          titulo: 'Las fuerzas intermoleculares',
          puntos: [
            'Puentes de hidrógeno: un hidrógeno unido a F, O o N atrae a otro átomo muy electronegativo; los más fuertes.',
            'Dipolo-dipolo: atracción entre moléculas polares, como las de HCl.',
            'Fuerzas de London: dipolos momentáneos en todas las moléculas; las únicas en las apolares, como el metano.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Agua y metano',
          columnas: ['Agua (H₂O)', 'Metano (CH₄)'],
          filas: [
            {aspecto: 'Polaridad', a: 'Polar.', b: 'Apolar.'},
            {aspecto: 'Fuerza principal', a: 'Puentes de hidrógeno.', b: 'Fuerzas de London.'},
            {aspecto: 'Estado a temperatura ambiente', a: 'Líquido (hierve a 100 °C).', b: 'Gas (hierve a unos −162 °C).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El hielo que flota',
          situacion: 'Casi todas las sustancias son más densas en estado sólido, pero el hielo flota en el agua. ¿Por qué?',
          explicacion: 'Al congelarse, las moléculas de agua se ordenan en una red unida por puentes de hidrógeno. Esa red deja espacios vacíos entre las moléculas. Por eso el hielo ocupa más volumen, es menos denso y flota.',
        },
        {tipo: 'clave', texto: 'Puentes de hidrógeno (H con F, O o N) > dipolo-dipolo > London, en moléculas de tamaño parecido. Las fuerzas de London están en todas las moléculas.'},
      ],
    },
  },

  'qui-reacciones': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En una reacción química los reactivos se transforman en productos: se rompen enlaces y se forman otros, pero los átomos se conservan. Clasificar una reacción ayuda a predecir sus productos.'},
        {
          tipo: 'puntos',
          titulo: 'Los tipos de reacciones',
          puntos: [
            'Síntesis: dos o más sustancias forman una sola; 2H₂ + O₂ → 2H₂O.',
            'Descomposición: una sustancia se separa en otras; CaCO₃ → CaO + CO₂.',
            'Desplazamiento simple: un elemento reemplaza a otro; Zn + 2HCl → ZnCl₂ + H₂.',
            'Doble desplazamiento: dos compuestos intercambian iones; AgNO₃ + NaCl → AgCl + NaNO₃.',
            'Combustión: una sustancia reacciona con oxígeno; CH₄ + 2O₂ → CO₂ + 2H₂O.',
            'Neutralización: un ácido y una base forman sal y agua; HCl + NaOH → NaCl + H₂O.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Oxidación y reducción',
          columnas: ['Oxidación', 'Reducción'],
          filas: [
            {aspecto: 'Electrones', a: 'Se pierden.', b: 'Se ganan.'},
            {aspecto: 'Número de oxidación', a: 'Aumenta.', b: 'Disminuye.'},
            {aspecto: 'La especie que lo sufre', a: 'Es el agente reductor.', b: 'Es el agente oxidante.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Reversibles e irreversibles',
          puntos: [
            'Irreversible: se completa en un solo sentido (→), como una combustión.',
            'Reversible: ocurre en los dos sentidos (⇌) y llega a un equilibrio, como N₂ + 3H₂ ⇌ 2NH₃.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El clavo en sulfato de cobre',
          situacion: 'Se sumerge un clavo de hierro en una solución azul de sulfato de cobre. Al rato el clavo se cubre de una capa rojiza y la solución pierde color. ¿Qué pasó?',
          explicacion: 'Ocurrió un desplazamiento simple: Fe + CuSO₄ → FeSO₄ + Cu. El hierro, más activo, desplazó al cobre de la sal. El hierro se oxidó (de 0 a +2) y el cobre se redujo (de +2 a 0): la capa rojiza es cobre metálico.',
        },
        {tipo: 'clave', texto: 'Síntesis: A + B → AB. Descomposición: AB → A + B. Desplazamiento simple: A + BC → AC + B. Doble: AB + CD → AD + CB. Oxidación: pierde electrones; reducción: gana.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AT = 'qui-atomos';
const EN = 'qui-enlaces';
const RE = 'qui-reacciones';

export const PREGUNTAS_ATOMOS: Pregunta[] = [
  // ── Modelos atómicos
  q('qui-at-01', `${AT}-1`, D, 1, '¿Qué modelo propuso un núcleo pequeño, denso y con carga positiva?', ['El de Rutherford', 'El de Dalton', 'El de Thomson', 'El de Bohr'], 0, [
    'Correcto: lo dedujo con el experimento de la lámina de oro.',
    'Dalton imaginó átomos como esferas macizas e indivisibles.',
    'Thomson repartía la carga positiva en todo el átomo.',
    'Bohr partió del núcleo de Rutherford y agregó los niveles de energía.',
  ]),
  q('qui-at-02', `${AT}-1`, PP, 1, 'El modelo de Thomson describe el átomo como ____.', ['una esfera positiva con electrones incrustados', 'un núcleo con electrones en órbitas', 'una esfera maciza e indivisible', 'una nube de probabilidad'], 0, [
    'Correcto: se le llamó el modelo del budín con pasas.',
    'Eso describe el modelo de Rutherford o el de Bohr.',
    'Eso describe el modelo de Dalton.',
    'Eso corresponde al modelo cuántico actual.',
  ], {formato: 'completamiento'}),
  q('qui-at-03', `${AT}-1`, PP, 2, 'Ordena los modelos atómicos del más antiguo al más reciente.', ['2, 4, 3, 1', '2, 3, 4, 1', '4, 2, 3, 1', '2, 4, 1, 3'], 0, [
    'Correcto: Dalton, Thomson, Rutherford y Bohr.',
    'Thomson va antes que Rutherford.',
    'Dalton es el más antiguo.',
    'Bohr es el más reciente de los cuatro.',
  ], {formato: 'ordenamiento', elementos: ['Bohr', 'Dalton', 'Rutherford', 'Thomson'], solucion: [1, 3, 2, 0]}),
  q('qui-at-04', `${AT}-1`, PP, 2, 'Relaciona a cada científico con su aporte.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: Dalton-esferas indivisibles, Thomson-descubre el electrón, Rutherford-núcleo, Bohr-niveles de energía.',
    'Dalton propuso esferas indivisibles; Thomson descubrió el electrón.',
    'Rutherford descubrió el núcleo; Bohr propuso los niveles.',
    'Thomson descubrió el electrón, no los niveles de energía.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Dalton', 'Thomson', 'Rutherford', 'Bohr'], derecha: ['Descubrió el electrón', 'Niveles de energía definidos', 'Átomos como esferas indivisibles', 'Núcleo pequeño y positivo']}, solucion: [2, 0, 3, 1]}),

  // ── Números cuánticos
  q('qui-at-05', `${AT}-2`, PP, 1, 'El número cuántico que indica el nivel de energía de un electrón es el ____.', ['principal (n)', 'secundario (l)', 'magnético (m)', 'de espín (s)'], 0, [
    'Correcto: vale 1, 2, 3… y también indica el tamaño del orbital.',
    'El secundario indica el subnivel y la forma del orbital.',
    'El magnético indica la orientación del orbital.',
    'El de espín indica el giro del electrón.',
  ], {formato: 'completamiento'}),
  q('qui-at-06', `${AT}-2`, PP, 2, 'Si el número cuántico secundario vale l = 1, el electrón está en un subnivel ____.', ['p', 's', 'd', 'f'], 0, [
    'Correcto: 0 es s, 1 es p, 2 es d y 3 es f.',
    'El subnivel s corresponde a l = 0.',
    'El subnivel d corresponde a l = 2.',
    'El subnivel f corresponde a l = 3.',
  ], {formato: 'completamiento'}),
  q('qui-at-07', `${AT}-2`, PP, 2, '¿Cuántos electrones caben como máximo en el nivel n = 3?', ['18', '8', '9', '32'], 0, [
    'Correcto: el máximo es 2n², es decir, 2 × 3² = 18.',
    '8 son los electrones del octeto, no el máximo del nivel 3.',
    '9 son los orbitales del nivel 3; cada uno admite 2 electrones.',
    '32 es el máximo del nivel 4.',
  ]),

  // ── Tabla periódica, octeto y valencia
  q('qui-at-08', `${AT}-3`, PP, 1, 'Los elementos de un mismo grupo de la tabla periódica tienen el mismo número de ____.', ['electrones de valencia', 'neutrones', 'niveles de energía', 'protones'], 0, [
    'Correcto: por eso se comportan de forma parecida.',
    'Los neutrones varían incluso entre átomos del mismo elemento.',
    'El número de niveles es igual en un mismo período, no en un grupo.',
    'Cada elemento tiene un número distinto de protones.',
  ], {formato: 'completamiento'}),
  q('qui-at-09', `${AT}-3`, PP, 1, '¿Cuántos electrones de valencia tiene el cloro, del grupo 17?', ['7', '17', '1', '8'], 0, [
    'Correcto: por eso tiende a ganar un electrón y formar Cl⁻.',
    '17 es su número atómico, el total de electrones.',
    'Uno de valencia tienen los elementos del grupo 1.',
    'Ocho de valencia tienen los gases nobles, salvo el helio.',
  ]),
  q('qui-at-10', `${AT}-3`, PP, 1, '¿Cuáles son gases nobles?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: helio, neón y argón, del grupo 18.',
    'El nitrógeno es un no metal del grupo 15.',
    'El nitrógeno no es un gas noble.',
    'El nitrógeno no es gas noble y faltan el neón y el argón.',
  ], {formato: 'seleccion', elementos: ['Helio', 'Neón', 'Nitrógeno', 'Argón'], solucion: [0, 1, 3]}),

  // ── Configuración electrónica
  q('qui-at-11', `${AT}-4`, D, 2, 'La configuración electrónica del sodio (Z = 11) es ____.', ['1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁶ 3s²', '1s² 2s² 2p⁷', '1s² 2s² 2p⁵ 3s²'], 0, [
    'Correcto: suma 11 electrones y deja 1 de valencia.',
    'Esa suma 12 electrones: es la del magnesio.',
    'El subnivel p admite como máximo 6 electrones.',
    'Antes de pasar a 3s debe llenarse 2p con 6 electrones.',
  ], {formato: 'completamiento'}),
  q('qui-at-12', `${AT}-4`, PP, 2, 'La configuración abreviada del calcio (Z = 20) es ____.', ['[Ar] 4s²', '[Ne] 3s²', '[Ar] 3d²', '[Kr] 4s²'], 0, [
    'Correcto: el argón aporta 18 electrones y faltan 2 en 4s.',
    'Esa es la del magnesio (Z = 12).',
    'Después del argón se llena 4s antes que 3d.',
    'El kriptón tiene 36 electrones: más que el calcio.',
  ], {formato: 'completamiento'}),
  q('qui-at-13', `${AT}-4`, PP, 2, 'Ordena estos subniveles según se van llenando.', ['3, 2, 1, 4', '3, 1, 2, 4', '2, 3, 1, 4', '3, 2, 4, 1'], 0, [
    'Correcto: 3p, 4s, 3d y 4p.',
    'El 4s se llena antes que el 3d.',
    'El 3p se llena antes que el 4s.',
    'El 3d se llena antes que el 4p.',
  ], {formato: 'ordenamiento', elementos: ['3d', '4s', '3p', '4p'], solucion: [2, 1, 0, 3]}),
  q('qui-at-14', `${AT}-4`, PP, 1, 'El oxígeno tiene la configuración 1s² 2s² 2p⁴. ¿Cuántos electrones de valencia tiene?', ['6', '4', '8', '2'], 0, [
    'Correcto: los del último nivel, 2s² 2p⁴, suman 6.',
    'Cuatro son solo los del subnivel 2p.',
    'Ocho es el total de electrones del oxígeno.',
    'Dos son los del primer nivel, que no es el último.',
  ]),

  // ── Propiedades periódicas
  q('qui-at-15', `${AT}-5`, D, 1, '¿Cuál es el elemento más electronegativo?', ['El flúor', 'El oxígeno', 'El cesio', 'El hidrógeno'], 0, [
    'Correcto: está arriba a la derecha, sin contar los gases nobles.',
    'El oxígeno es muy electronegativo, pero menos que el flúor.',
    'El cesio es de los menos electronegativos.',
    'El hidrógeno tiene una electronegatividad intermedia.',
  ]),
  q('qui-at-16', `${AT}-5`, PP, 2, 'En un período, de izquierda a derecha, el radio atómico ____.', ['disminuye', 'aumenta', 'no cambia', 'aumenta y luego se duplica'], 0, [
    'Correcto: hay más protones que atraen a los electrones del mismo nivel.',
    'Aumenta hacia abajo en un grupo, no a la derecha en un período.',
    'Sí cambia, porque cambia la carga del núcleo.',
    'No sigue ese patrón.',
  ], {formato: 'completamiento'}),
  q('qui-at-17', `${AT}-5`, PP, 2, 'Relaciona cada propiedad con su definición.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: radio-tamaño, ionización-quitar un electrón, afinidad-ganar un electrón, electronegatividad-atraer electrones de un enlace.',
    'El radio es el tamaño; la energía de ionización, la de quitar un electrón.',
    'La afinidad es la energía al ganar un electrón; la electronegatividad, la atracción en un enlace.',
    'La energía de ionización no es la atracción en un enlace.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Radio atómico', 'Energía de ionización', 'Afinidad electrónica', 'Electronegatividad'], derecha: ['Energía para quitarle un electrón', 'Fuerza con que atrae los electrones de un enlace', 'Tamaño del átomo', 'Energía que libera al ganar un electrón']}, solucion: [2, 0, 3, 1]}),
  q('qui-at-18', `${AT}-5`, PP, 2, '¿Cuál de estos elementos del grupo 1 tiene el mayor radio atómico?', ['Potasio', 'Sodio', 'Litio', 'Hidrógeno'], 0, [
    'Correcto: es el que está más abajo y tiene más niveles de energía.',
    'El sodio está arriba del potasio: tiene un nivel menos.',
    'El litio está más arriba todavía.',
    'El hidrógeno es el átomo más pequeño.',
  ]),

  // ── Metales y no metales
  q('qui-at-19', `${AT}-6`, PP, 1, '¿Cuáles son propiedades de los metales?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: brillo, conductividad eléctrica y maleabilidad.',
    'La fragilidad es propia de los no metales sólidos.',
    'Los metales no son frágiles.',
    'La fragilidad no es de los metales y faltan otras propiedades.',
  ], {formato: 'seleccion', elementos: ['Tienen brillo', 'Conducen la electricidad', 'Son frágiles', 'Son maleables'], solucion: [0, 1, 3]}),
  q('qui-at-20', `${AT}-6`, PP, 2, 'El único no metal que es líquido a temperatura ambiente es el ____.', ['bromo', 'mercurio', 'cloro', 'yodo'], 0, [
    'Correcto: es un líquido rojizo y volátil.',
    'El mercurio es líquido, pero es un metal.',
    'El cloro es un gas.',
    'El yodo es un sólido.',
  ], {formato: 'completamiento'}),
  q('qui-at-21', `${AT}-6`, PP, 1, 'Un material opaco, frágil y que casi no conduce la electricidad es, muy probablemente, un ____.', ['no metal', 'metal', 'metal alcalino', 'conductor metálico'], 0, [
    'Correcto: esas son propiedades típicas de los no metales sólidos.',
    'Los metales son brillantes, maleables y buenos conductores.',
    'Los alcalinos son metales: brillantes y conductores.',
    'Un conductor metálico sí conduce la electricidad.',
  ], {formato: 'completamiento'}),

  // ── Tipos de enlace
  q('qui-en-01', `${EN}-1`, D, 1, 'El enlace que une al sodio con el cloro en la sal de mesa (NaCl) es ____.', ['iónico', 'covalente apolar', 'metálico', 'un puente de hidrógeno'], 0, [
    'Correcto: el sodio cede un electrón al cloro y los iones se atraen.',
    'El covalente apolar se da entre átomos iguales que comparten electrones.',
    'El metálico une átomos de metales entre sí.',
    'El puente de hidrógeno es una fuerza entre moléculas, no un enlace iónico.',
  ], {formato: 'completamiento'}),
  q('qui-en-02', `${EN}-1`, D, 2, 'Relaciona cada sustancia con su tipo de enlace.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: NaCl-iónico, H₂O-covalente polar, cobre-metálico, O₂-covalente apolar.',
    'El NaCl es iónico; el agua, covalente polar.',
    'El cobre es metálico; el O₂, covalente apolar.',
    'El agua no tiene enlace metálico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['NaCl', 'H₂O', 'Cobre', 'O₂'], derecha: ['Covalente polar', 'Covalente apolar', 'Iónico', 'Metálico']}, solucion: [2, 0, 3, 1]}),
  q('qui-en-03', `${EN}-1`, PP, 1, 'En el enlace covalente, los átomos ____.', ['comparten pares de electrones', 'transfieren electrones', 'pierden todos sus electrones', 'forman un mar de electrones libres'], 0, [
    'Correcto: ocurre entre no metales.',
    'La transferencia es propia del enlace iónico.',
    'Ningún enlace hace perder todos los electrones.',
    'El mar de electrones es del enlace metálico.',
  ], {formato: 'completamiento'}),
  q('qui-en-04', `${EN}-1`, PP, 2, 'Los metales conducen la electricidad porque ____.', ['sus electrones de valencia se mueven libremente', 'tienen muchos neutrones', 'forman moléculas polares', 'sus átomos están separados por espacios vacíos'], 0, [
    'Correcto: forman un mar de electrones que fluye cuando hay voltaje.',
    'Los neutrones no tienen carga y no conducen corriente.',
    'Los metales no forman moléculas polares.',
    'Los átomos metálicos están muy juntos en una red.',
  ], {formato: 'completamiento'}),
  q('qui-en-05', `${EN}-1`, PP, 2, '¿Cuáles son propiedades de los compuestos iónicos?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: puntos de fusión altos, conducen disueltos y forman redes cristalinas.',
    'Los compuestos iónicos son sólidos, no gases, a temperatura ambiente.',
    'No son gases a temperatura ambiente.',
    'No son gases y faltan otras propiedades.',
  ], {formato: 'seleccion', elementos: ['Tienen puntos de fusión altos', 'Conducen la electricidad disueltos en agua', 'Son gases a temperatura ambiente', 'Forman redes cristalinas'], solucion: [0, 1, 3]}),
  q('qui-en-06', `${EN}-1`, PP, 1, 'El enlace iónico se forma, por lo general, entre ____.', ['un metal y un no metal', 'dos no metales iguales', 'dos gases nobles', 'dos metales'], 0, [
    'Correcto: el metal cede electrones y el no metal los gana.',
    'Dos no metales iguales forman un enlace covalente apolar.',
    'Los gases nobles casi no forman enlaces.',
    'Dos metales forman un enlace metálico.',
  ], {formato: 'completamiento'}),

  // ── Fuerzas intermoleculares
  q('qui-en-07', `${EN}-2`, D, 2, 'Los puentes de hidrógeno se forman cuando el hidrógeno está unido a ____.', ['flúor, oxígeno o nitrógeno', 'carbono', 'un metal', 'otro hidrógeno'], 0, [
    'Correcto: son átomos pequeños y muy electronegativos.',
    'El enlace C–H es casi apolar: no forma puentes de hidrógeno.',
    'Con un metal el hidrógeno forma hidruros, no puentes de hidrógeno.',
    'En el H₂ los electrones se comparten por igual.',
  ], {formato: 'completamiento'}),
  q('qui-en-08', `${EN}-2`, PP, 2, 'Las fuerzas intermoleculares presentes en todas las moléculas, incluso en las apolares, son las ____.', ['fuerzas de dispersión de London', 'fuerzas dipolo-dipolo', 'puentes de hidrógeno', 'fuerzas iónicas'], 0, [
    'Correcto: se deben a dipolos momentáneos y crecen con el tamaño de la molécula.',
    'Las dipolo-dipolo solo existen entre moléculas polares.',
    'Los puentes de hidrógeno necesitan H unido a F, O o N.',
    'Las fuerzas iónicas son propias de los compuestos iónicos.',
  ], {formato: 'completamiento'}),
  q('qui-en-09', `${EN}-2`, PP, 2, 'El agua hierve a 100 °C, una temperatura muy alta para una molécula tan pequeña, porque ____.', ['sus moléculas se unen por puentes de hidrógeno', 'es un compuesto iónico', 'tiene enlace metálico', 'sus moléculas son apolares'], 0, [
    'Correcto: hace falta más energía para separar sus moléculas.',
    'El agua es covalente, no iónica.',
    'El agua no tiene enlace metálico.',
    'El agua es polar.',
  ], {formato: 'completamiento'}),
  q('qui-en-10', `${EN}-2`, PP, 2, 'Relaciona cada fuerza con un ejemplo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: puente de hidrógeno-agua, dipolo-dipolo-HCl, London-metano.',
    'Entre moléculas de agua hay puentes de hidrógeno.',
    'El HCl es polar: dipolo-dipolo.',
    'El metano es apolar: solo fuerzas de London.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Puente de hidrógeno', 'Dipolo-dipolo', 'Fuerzas de London'], derecha: ['Entre moléculas de HCl', 'Entre moléculas de metano', 'Entre moléculas de agua']}, solucion: [2, 0, 1]}),

  // ── Tipos de reacciones
  q('qui-re-01', `${RE}-1`, D, 1, 'La reacción 2H₂ + O₂ → 2H₂O es de ____.', ['síntesis', 'descomposición', 'desplazamiento simple', 'doble desplazamiento'], 0, [
    'Correcto: dos sustancias forman una sola.',
    'En la descomposición una sustancia se separa en otras.',
    'En el desplazamiento simple un elemento reemplaza a otro en un compuesto.',
    'En el doble desplazamiento dos compuestos intercambian iones.',
  ], {formato: 'completamiento'}),
  q('qui-re-02', `${RE}-1`, D, 2, 'Relaciona cada reacción con su tipo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: descomposición, desplazamiento simple, doble desplazamiento y neutralización.',
    'El CaCO₃ se descompone; el zinc desplaza al hidrógeno.',
    'AgNO₃ con NaCl intercambian iones; HCl con NaOH se neutralizan.',
    'El zinc con HCl es un desplazamiento simple.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['CaCO₃ → CaO + CO₂', 'Zn + 2HCl → ZnCl₂ + H₂', 'AgNO₃ + NaCl → AgCl + NaNO₃', 'HCl + NaOH → NaCl + H₂O'], derecha: ['Desplazamiento simple', 'Neutralización', 'Descomposición', 'Doble desplazamiento']}, solucion: [2, 0, 3, 1]}),
  q('qui-re-03', `${RE}-1`, D, 1, 'La oxidación es ____.', ['la pérdida de electrones', 'la ganancia de electrones', 'la pérdida de protones', 'la ganancia de neutrones'], 0, [
    'Correcto: el número de oxidación aumenta.',
    'La ganancia de electrones es la reducción.',
    'Las reacciones químicas no cambian los protones.',
    'Las reacciones químicas no cambian los neutrones.',
  ], {formato: 'completamiento'}),
  q('qui-re-04', `${RE}-1`, PP, 1, 'La combustión completa de un hidrocarburo como el metano produce ____.', ['dióxido de carbono y agua', 'monóxido de carbono e hidrógeno', 'carbono y oxígeno', 'metano y agua'], 0, [
    'Correcto: CH₄ + 2O₂ → CO₂ + 2H₂O.',
    'El monóxido se forma cuando falta oxígeno: es incompleta.',
    'El carbono y el oxígeno se combinan; no quedan separados.',
    'El metano es el reactivo que se consume.',
  ], {formato: 'completamiento'}),
  q('qui-re-05', `${RE}-1`, PP, 2, 'Una reacción reversible se representa con ____ y llega a un equilibrio.', ['una doble flecha (⇌)', 'una sola flecha (→)', 'un signo igual (=)', 'una flecha hacia arriba (↑)'], 0, [
    'Correcto: ocurre en los dos sentidos a la vez.',
    'La flecha simple indica una reacción irreversible.',
    'El signo igual no se usa para indicar la reversibilidad.',
    'La flecha hacia arriba indica que se desprende un gas.',
  ], {formato: 'completamiento'}),
  q('qui-re-06', `${RE}-1`, PP, 3, 'En la reacción Zn + Cu²⁺ → Zn²⁺ + Cu, la especie que se reduce es ____.', ['el Cu²⁺', 'el Zn', 'el Zn²⁺', 'el Cu'], 0, [
    'Correcto: gana 2 electrones y pasa de +2 a 0.',
    'El zinc pierde electrones: se oxida.',
    'El Zn²⁺ es el producto de la oxidación.',
    'El Cu es el producto de la reducción, no la especie que se reduce.',
  ], {formato: 'completamiento'}),
  q('qui-re-07', `${RE}-1`, PP, 2, '¿Cuáles son reacciones de descomposición?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: en las tres una sola sustancia forma varias.',
    'La formación del agua es una síntesis.',
    'La 2 es una síntesis, no una descomposición.',
    'La 2 es síntesis y faltan las otras descomposiciones.',
  ], {formato: 'seleccion', elementos: ['2H₂O₂ → 2H₂O + O₂', '2H₂ + O₂ → 2H₂O', 'CaCO₃ → CaO + CO₂', '2KClO₃ → 2KCl + 3O₂'], solucion: [0, 2, 3]}),
  q('qui-re-08', `${RE}-1`, PP, 1, 'La reacción entre un ácido y una base produce ____.', ['sal y agua', 'hidrógeno y oxígeno', 'un óxido y agua', 'un metal y un gas'], 0, [
    'Correcto: es la neutralización.',
    'Eso se obtiene al descomponer el agua.',
    'Un óxido no es el producto de una neutralización.',
    'Eso ocurre en algunos desplazamientos simples.',
  ], {formato: 'completamiento'}),
  q('qui-re-09', `${RE}-1`, PP, 2, 'Si una sustancia aumenta su número de oxidación durante una reacción, entonces ____.', ['se oxida, porque pierde electrones', 'se reduce, porque gana electrones', 'no participa en la reacción', 'gana protones'], 0, [
    'Correcto: además actúa como agente reductor.',
    'Al reducirse el número de oxidación disminuye.',
    'Si cambia su número de oxidación, participa.',
    'Las reacciones químicas no cambian los protones.',
  ], {formato: 'completamiento'}),
  q('qui-re-10', `${RE}-1`, PP, 2, '¿Qué tipo de reacción es Fe + CuSO₄ → FeSO₄ + Cu?', ['Desplazamiento simple', 'Síntesis', 'Doble desplazamiento', 'Combustión'], 0, [
    'Correcto: el hierro reemplaza al cobre en la sal.',
    'No se forma un solo producto a partir de varios.',
    'Solo un elemento cambia de lugar; no se intercambian dos iones.',
    'No interviene el oxígeno.',
  ]),
];
