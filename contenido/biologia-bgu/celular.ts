import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Biología celular»: Organelos celulares y Procesos metabólicos celulares
// (ficha 4.2.1, págs. 6 y 7). Lo revisa el docente experto.

export const LECCIONES_CELULAR: Record<string, TemaAbierto> = {
  'bio-organelos': {
    abierto: true,
    minutos: {1: 10, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La célula eucariota está dividida en compartimentos rodeados de membrana, los organelos. Cada uno cumple una tarea, como los departamentos de una fábrica: unos guardan las instrucciones, otros fabrican, empacan, reciclan o producen energía.'},
        {
          tipo: 'puntos',
          titulo: 'Organelos y su función',
          puntos: [
            'Núcleo: guarda el ADN y dirige la actividad de la célula.',
            'Ribosomas: fabrican las proteínas.',
            'Retículo endoplasmático rugoso: tiene ribosomas y procesa proteínas.',
            'Retículo endoplasmático liso: fabrica lípidos y ayuda a eliminar tóxicos.',
            'Aparato de Golgi: modifica, empaca y distribuye las proteínas en vesículas.',
            'Mitocondrias: hacen la respiración celular y producen la mayor parte del ATP.',
            'Lisosomas: digieren sustancias y organelos viejos con sus enzimas.',
            'Cloroplastos: hacen la fotosíntesis; solo en plantas y algas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Célula animal y vegetal',
          columnas: ['Célula animal', 'Célula vegetal'],
          filas: [
            {aspecto: 'Pared celular', a: 'No tiene.', b: 'Sí, de celulosa.'},
            {aspecto: 'Cloroplastos', a: 'No tiene.', b: 'Sí.'},
            {aspecto: 'Vacuolas', a: 'Pequeñas y varias.', b: 'Una grande y central.'},
            {aspecto: 'Centriolos', a: 'Sí.', b: 'No.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las células que exportan',
          situacion: 'Las células del páncreas que fabrican insulina y enzimas digestivas tienen muchísimo retículo endoplasmático rugoso y un aparato de Golgi muy grande. ¿Por qué?',
          explicacion: 'La insulina y las enzimas son proteínas que la célula envía hacia afuera. Los ribosomas del retículo rugoso las fabrican. El aparato de Golgi las modifica y las empaca en vesículas que salen de la célula.',
        },
        {tipo: 'clave', texto: 'Mitocondria: energía (ATP). Ribosoma: proteínas. Golgi: empaca y distribuye. Lisosoma: digiere. La célula vegetal suma pared de celulosa, cloroplastos y una vacuola central.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La membrana plasmática es una bicapa de fosfolípidos con proteínas incrustadas que se mueven en ella, como un mosaico fluido. Es semipermeable: deja pasar algunas sustancias y otras no. Las sustancias la atraviesan de dos formas: sin gastar energía o gastándola.'},
        {
          tipo: 'comparacion',
          titulo: 'Transporte pasivo y activo',
          columnas: ['Pasivo', 'Activo'],
          filas: [
            {aspecto: 'Energía', a: 'No gasta ATP.', b: 'Gasta ATP.'},
            {aspecto: 'Dirección', a: 'A favor del gradiente: de más a menos concentración.', b: 'En contra del gradiente: de menos a más concentración.'},
            {aspecto: 'Ejemplos', a: 'Difusión, ósmosis y difusión facilitada.', b: 'Bomba de sodio y potasio, endocitosis y exocitosis.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Tipos de transporte',
          puntos: [
            'Difusión simple: moléculas pequeñas, como el oxígeno, pasan directo por la bicapa.',
            'Difusión facilitada: la glucosa entra por proteínas transportadoras, sin gastar energía.',
            'Ósmosis: el agua pasa hacia donde hay más solutos.',
            'Bomba de sodio y potasio: saca 3 sodios y mete 2 potasios gastando ATP.',
            'Endocitosis: la membrana envuelve partículas y las mete en la célula.',
            'Exocitosis: vesículas se funden con la membrana y sueltan su contenido afuera.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Un glóbulo rojo en distintas soluciones',
          puntos: [
            'Isotónica: igual concentración de solutos; la célula no cambia.',
            'Hipotónica: menos solutos afuera; entra agua y la célula se hincha o revienta.',
            'Hipertónica: más solutos afuera; sale agua y la célula se arruga.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La lechuga con sal',
          situacion: 'Una ensalada de lechuga con sal se pone lacia y suelta agua en pocos minutos. ¿Qué tipo de transporte ocurre?',
          explicacion: 'La sal crea un medio hipertónico fuera de las células. Por ósmosis, el agua sale de las células hacia donde hay más solutos. Las células pierden turgencia y la lechuga se marchita: es transporte pasivo, sin gasto de energía.',
        },
        {tipo: 'clave', texto: 'Pasivo: a favor del gradiente y sin ATP (difusión, ósmosis). Activo: en contra del gradiente y con ATP (bomba de sodio y potasio, endocitosis, exocitosis).'},
      ],
    },
  },

  'bio-metabolismo': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El metabolismo es el conjunto de reacciones químicas de una célula. Unas rompen moléculas y liberan energía; otras construyen moléculas y la consumen. El ATP funciona como la moneda de energía que pasa de unas reacciones a otras. Los organismos autótrofos fabrican su materia orgánica; los heterótrofos la toman de otros seres vivos.'},
        {
          tipo: 'comparacion',
          titulo: 'Catabolismo y anabolismo',
          columnas: ['Catabolismo', 'Anabolismo'],
          filas: [
            {aspecto: 'Qué hace', a: 'Rompe moléculas grandes en pequeñas.', b: 'Construye moléculas grandes a partir de pequeñas.'},
            {aspecto: 'Energía', a: 'La libera y se guarda como ATP.', b: 'La consume.'},
            {aspecto: 'Ejemplos', a: 'Respiración celular y digestión.', b: 'Fotosíntesis y síntesis de proteínas.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las etapas de la respiración celular, en orden',
          puntos: [
            'Glucólisis: en el citoplasma, la glucosa se parte en dos piruvatos y da 2 ATP.',
            'Ciclo de Krebs: en la mitocondria se libera CO₂ y se cargan transportadores de electrones.',
            'Cadena respiratoria: en las crestas mitocondriales, el oxígeno recibe los electrones, se forma agua y la mayor parte del ATP.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Otros tipos de metabolismo',
          puntos: [
            'Fermentación láctica: sin oxígeno, el piruvato se convierte en ácido láctico; en músculos y en el yogur.',
            'Fermentación alcohólica: sin oxígeno, las levaduras producen etanol y CO₂.',
            'Fotosíntesis: usa la luz para formar glucosa con CO₂ y agua.',
            'Quimiosíntesis: bacterias que usan la energía de sustancias inorgánicas para fabricar materia orgánica.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las piernas que arden',
          situacion: 'Durante una carrera muy intensa, un estudiante siente ardor y fatiga en las piernas. ¿Qué pasa en sus músculos?',
          explicacion: 'El oxígeno no alcanza para que las células musculares completen la respiración aeróbica. Hacen fermentación láctica: convierten el piruvato en ácido láctico y obtienen solo 2 ATP por glucosa. Al descansar llega más oxígeno y vuelven a la respiración aeróbica, que rinde mucho más.',
        },
        {tipo: 'clave', texto: 'Respiración celular: glucólisis (citoplasma), ciclo de Krebs y cadena respiratoria (mitocondria); el oxígeno es el aceptor final de electrones. La fermentación ocurre sin oxígeno y solo da 2 ATP por glucosa.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const OR = 'bio-organelos';
const ME = 'bio-metabolismo';

export const PREGUNTAS_CELULAR: Pregunta[] = [
  // ── Organelos
  q('bio-or-01', `${OR}-1`, D, 1, '¿Qué organelo produce la mayor parte del ATP de la célula?', ['La mitocondria', 'El ribosoma', 'El aparato de Golgi', 'El lisosoma'], 0, [
    'Correcto: ahí ocurre la respiración celular aeróbica.',
    'El ribosoma fabrica proteínas.',
    'El aparato de Golgi empaca y distribuye proteínas.',
    'El lisosoma digiere sustancias.',
  ]),
  q('bio-or-02', `${OR}-1`, D, 2, 'Relaciona cada organelo con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: ribosoma-proteínas, Golgi-empaca, lisosoma-digiere, retículo liso-lípidos.',
    'El ribosoma fabrica proteínas; el Golgi las empaca.',
    'El lisosoma digiere; el retículo liso fabrica lípidos.',
    'El Golgi empaca; no digiere.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ribosoma', 'Aparato de Golgi', 'Lisosoma', 'Retículo endoplasmático liso'], derecha: ['Empaca y distribuye proteínas', 'Fabrica lípidos', 'Fabrica proteínas', 'Digiere sustancias con enzimas']}, solucion: [2, 0, 3, 1]}),
  q('bio-or-03', `${OR}-1`, PP, 1, '¿Qué estructuras tiene la célula vegetal y no la animal?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: pared de celulosa, cloroplastos y una vacuola central grande.',
    'Las mitocondrias están en las dos células.',
    'Las mitocondrias no son exclusivas de la vegetal.',
    'Las mitocondrias están en ambas y falta el cloroplasto.',
  ], {formato: 'seleccion', elementos: ['Pared celular', 'Cloroplastos', 'Mitocondrias', 'Vacuola central grande'], solucion: [0, 1, 3]}),
  q('bio-or-04', `${OR}-1`, PP, 2, 'Una célula que exporta muchas proteínas tiene muy desarrollados ____.', ['el retículo endoplasmático rugoso y el aparato de Golgi', 'los lisosomas y las vacuolas', 'los cloroplastos', 'el retículo endoplasmático liso y los centriolos'], 0, [
    'Correcto: uno fabrica las proteínas y el otro las empaca para enviarlas.',
    'Los lisosomas digieren; no exportan proteínas.',
    'Los cloroplastos hacen la fotosíntesis.',
    'El retículo liso fabrica lípidos; los centriolos organizan el huso.',
  ], {formato: 'completamiento'}),
  q('bio-or-05', `${OR}-1`, PP, 1, 'Los lisosomas ____.', ['digieren sustancias y organelos viejos con enzimas', 'fabrican proteínas', 'hacen la fotosíntesis', 'guardan el ADN'], 0, [
    'Correcto: son el sistema de reciclaje de la célula.',
    'Eso hacen los ribosomas.',
    'Eso hacen los cloroplastos.',
    'Eso hace el núcleo.',
  ], {formato: 'completamiento'}),
  q('bio-or-06', `${OR}-1`, PP, 3, 'Ordena el camino de una proteína que la célula envía al exterior.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: ribosoma del retículo rugoso, vesícula, aparato de Golgi y exocitosis.',
    'La proteína se fabrica primero en el ribosoma.',
    'Una vesícula la lleva al Golgi antes de que este la empaque.',
    'La salida por la membrana es el último paso.',
  ], {formato: 'ordenamiento', elementos: ['Aparato de Golgi', 'Ribosoma del retículo rugoso', 'Exocitosis por la membrana', 'Vesícula de transporte'], solucion: [1, 3, 0, 2]}),

  // ── Transporte celular
  q('bio-or-07', `${OR}-2`, D, 1, 'El transporte que mueve sustancias en contra de su gradiente y gasta ATP es el ____.', ['transporte activo', 'transporte pasivo', 'la difusión simple', 'la ósmosis'], 0, [
    'Correcto: como la bomba de sodio y potasio.',
    'El pasivo va a favor del gradiente y no gasta energía.',
    'La difusión es pasiva.',
    'La ósmosis es pasiva.',
  ], {formato: 'completamiento'}),
  q('bio-or-08', `${OR}-2`, PP, 2, 'Un glóbulo rojo puesto en agua destilada ____.', ['se hincha y puede reventar', 'se arruga', 'no cambia', 'pierde su núcleo'], 0, [
    'Correcto: el medio es hipotónico y el agua entra por ósmosis.',
    'Se arruga en un medio hipertónico.',
    'No cambiaría en un medio isotónico.',
    'El glóbulo rojo maduro de los mamíferos no tiene núcleo.',
  ], {formato: 'completamiento'}),
  q('bio-or-09', `${OR}-2`, PP, 2, 'Relaciona cada tipo de transporte con su ejemplo.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: difusión simple-oxígeno, difusión facilitada-glucosa, ósmosis-agua, bomba-sodio y potasio.',
    'El oxígeno pasa por difusión simple; la glucosa necesita una proteína.',
    'El agua pasa por ósmosis; la bomba mueve sodio y potasio.',
    'La glucosa entra por difusión facilitada.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Difusión simple', 'Difusión facilitada', 'Ósmosis', 'Bomba de sodio y potasio'], derecha: ['Paso del agua a través de la membrana', 'Entrada de oxígeno por la bicapa', 'Salida de 3 Na⁺ y entrada de 2 K⁺ con ATP', 'Entrada de glucosa por una proteína, sin ATP']}, solucion: [1, 3, 0, 2]}),
  q('bio-or-10', `${OR}-2`, PP, 2, 'Cuando un glóbulo blanco envuelve y se traga a una bacteria, ocurre un tipo de ____.', ['endocitosis', 'exocitosis', 'ósmosis', 'difusión facilitada'], 0, [
    'Correcto: es la fagocitosis, en la que la membrana envuelve la partícula.',
    'La exocitosis saca sustancias de la célula.',
    'La ósmosis es el paso del agua.',
    'La difusión facilitada mueve moléculas pequeñas por proteínas.',
  ], {formato: 'completamiento'}),

  // ── Metabolismo
  q('bio-me-01', `${ME}-1`, D, 1, 'El catabolismo ____.', ['rompe moléculas y libera energía', 'construye moléculas y consume energía', 'solo ocurre en las plantas', 'no necesita enzimas'], 0, [
    'Correcto: como la respiración celular.',
    'Eso es el anabolismo.',
    'Ocurre en todos los seres vivos.',
    'Todas las reacciones del metabolismo usan enzimas.',
  ], {formato: 'completamiento'}),
  q('bio-me-02', `${ME}-1`, D, 2, 'Ordena las etapas de la respiración celular.', ['2, 1, 3', '1, 2, 3', '2, 3, 1', '3, 1, 2'], 0, [
    'Correcto: glucólisis, ciclo de Krebs y cadena respiratoria.',
    'La glucólisis va primero, en el citoplasma.',
    'El ciclo de Krebs va antes de la cadena respiratoria.',
    'La cadena respiratoria es la última etapa.',
  ], {formato: 'ordenamiento', elementos: ['Ciclo de Krebs', 'Glucólisis', 'Cadena respiratoria'], solucion: [1, 0, 2]}),
  q('bio-me-03', `${ME}-1`, D, 1, '¿Dónde ocurre la glucólisis?', ['En el citoplasma', 'En la matriz de la mitocondria', 'En las crestas mitocondriales', 'En el cloroplasto'], 0, [
    'Correcto: no necesita oxígeno ni mitocondrias.',
    'En la matriz ocurre el ciclo de Krebs.',
    'En las crestas ocurre la cadena respiratoria.',
    'En el cloroplasto ocurre la fotosíntesis.',
  ]),
  q('bio-me-04', `${ME}-1`, PP, 1, 'La fermentación alcohólica de las levaduras produce ____.', ['etanol y dióxido de carbono', 'ácido láctico', 'oxígeno y glucosa', 'agua y ATP en abundancia'], 0, [
    'Correcto: por eso sirve para el pan y las bebidas alcohólicas.',
    'El ácido láctico sale de la fermentación láctica.',
    'Oxígeno y glucosa son productos de la fotosíntesis.',
    'La fermentación da poco ATP y no produce agua.',
  ], {formato: 'completamiento'}),
  q('bio-me-05', `${ME}-1`, PP, 2, 'En la cadena respiratoria, el aceptor final de los electrones es ____.', ['el oxígeno', 'la glucosa', 'el CO₂', 'el ATP'], 0, [
    'Correcto: al recibir electrones e hidrógenos forma agua.',
    'La glucosa es el combustible inicial.',
    'El CO₂ se libera en el ciclo de Krebs.',
    'El ATP es lo que se produce.',
  ], {formato: 'completamiento'}),
  q('bio-me-06', `${ME}-1`, PP, 2, 'Relaciona cada proceso con su descripción.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: fotosíntesis-luz, respiración-oxígeno, fermentación láctica-sin oxígeno, quimiosíntesis-sustancias inorgánicas.',
    'La fotosíntesis usa la luz; la respiración, el oxígeno.',
    'La fermentación láctica no usa oxígeno.',
    'La respiración usa oxígeno; no produce ácido láctico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Fotosíntesis', 'Respiración celular', 'Fermentación láctica', 'Quimiosíntesis'], derecha: ['Rompe la glucosa usando oxígeno', 'Fabrica materia orgánica con energía de sustancias inorgánicas', 'Forma glucosa con la energía de la luz', 'Produce ácido láctico sin oxígeno']}, solucion: [2, 0, 3, 1]}),
  q('bio-me-07', `${ME}-1`, PP, 2, '¿Cuáles son procesos anabólicos?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 5', '1, 4 y 5'], 0, [
    'Correcto: la fotosíntesis, la síntesis de proteínas y la replicación del ADN construyen moléculas.',
    'La glucólisis rompe la glucosa: es catabólica.',
    'La glucólisis y la digestión son catabólicas.',
    'La digestión es catabólica.',
  ], {formato: 'seleccion', elementos: ['Fotosíntesis', 'Síntesis de proteínas', 'Glucólisis', 'Replicación del ADN', 'Digestión'], solucion: [0, 1, 3]}),
  q('bio-me-08', `${ME}-1`, PP, 2, 'La fermentación rinde mucho menos energía que la respiración aeróbica porque ____.', ['la glucosa no se degrada por completo', 'usa más oxígeno', 'ocurre en la mitocondria', 'produce más CO₂'], 0, [
    'Correcto: queda energía guardada en el ácido láctico o el etanol.',
    'La fermentación ocurre sin oxígeno.',
    'Ocurre en el citoplasma.',
    'La cantidad de CO₂ no explica la diferencia de energía.',
  ], {formato: 'completamiento'}),
  q('bio-me-09', `${ME}-1`, PP, 3, 'Las bacterias que fabrican su materia orgánica con la energía de reacciones químicas inorgánicas hacen ____.', ['quimiosíntesis', 'fotosíntesis', 'fermentación', 'digestión'], 0, [
    'Correcto: son autótrofas quimiosintéticas, como las de las fuentes hidrotermales.',
    'La fotosíntesis usa la energía de la luz.',
    'La fermentación degrada materia orgánica: es catabolismo.',
    'La digestión rompe alimentos ya formados.',
  ], {formato: 'completamiento'}),
  q('bio-me-10', `${ME}-1`, PP, 1, 'La molécula que funciona como «moneda de energía» de la célula es el ____.', ['ATP', 'ADN', 'agua', 'colesterol'], 0, [
    'Correcto: guarda energía en sus enlaces de fosfato y la entrega donde se necesita.',
    'El ADN guarda información genética.',
    'El agua es el medio de las reacciones, no la moneda de energía.',
    'El colesterol forma parte de las membranas.',
  ], {formato: 'completamiento'}),
];
