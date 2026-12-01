import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Biología en acción»: Aplicación de biotecnología y Crecimiento poblacional
// (ficha 4.2.1, pág. 8). Lo revisa el docente experto.

export const LECCIONES_ACCION: Record<string, TemaAbierto> = {
  'bio-biotecnologia': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La biotecnología usa seres vivos o sus partes para obtener productos útiles: desde el pan y el yogur hasta medicamentos. La ingeniería genética es su rama moderna: permite cortar, copiar y mover genes de un organismo a otro, incluso entre especies distintas.'},
        {
          tipo: 'puntos',
          titulo: 'Las herramientas de la ingeniería genética',
          puntos: [
            'Enzimas de restricción: cortan el ADN en secuencias específicas.',
            'ADN ligasa: une fragmentos de ADN.',
            'Plásmido: anillo de ADN de una bacteria que sirve de vehículo para un gen.',
            'PCR: copia millones de veces un fragmento de ADN.',
            'CRISPR-Cas9: corta y edita un gen en un punto exacto.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los pasos para producir insulina en bacterias, en orden',
          puntos: [
            'Cortar: con enzimas de restricción se aísla el gen humano de la insulina.',
            'Insertar: con la ligasa se une el gen a un plásmido.',
            'Transformar: el plásmido se introduce en una bacteria.',
            'Producir: las bacterias se multiplican y fabrican insulina humana.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Aplicaciones',
          puntos: [
            'Transgénicos: organismos con un gen de otra especie, como el maíz resistente a insectos.',
            'Terapia génica: introducir un gen sano para tratar una enfermedad hereditaria.',
            'Clonación: obtener un individuo genéticamente igual a otro, como la oveja Dolly.',
            'Huella genética: identificar personas por su ADN, en pruebas de paternidad y en la justicia.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Clonación y transgénesis',
          columnas: ['Clonación', 'Transgénesis'],
          filas: [
            {aspecto: 'Qué se obtiene', a: 'Un individuo genéticamente igual a otro.', b: 'Un organismo con un gen de otra especie.'},
            {aspecto: 'Ejemplo', a: 'La oveja Dolly, en 1996.', b: 'El maíz Bt, resistente a insectos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La insulina de antes y de ahora',
          situacion: 'Hasta los años ochenta, la insulina para los diabéticos se extraía del páncreas de cerdos y vacas. Hoy casi toda se produce en bacterias o levaduras. ¿Qué cambió gracias a la ingeniería genética?',
          explicacion: 'Se introdujo el gen humano de la insulina en microorganismos, que la fabrican al multiplicarse. Se obtiene insulina igual a la humana, en grandes cantidades y sin depender de animales. Además, provoca menos reacciones alérgicas que la de origen animal.',
        },
        {tipo: 'clave', texto: 'Enzimas de restricción cortan, la ligasa une, el plásmido transporta el gen y la PCR copia ADN. Transgénico: lleva un gen de otra especie. Clon: genéticamente igual a otro individuo.'},
      ],
    },
  },

  'bio-crecimiento-poblacional': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una población es el conjunto de individuos de una misma especie que viven en un lugar. Su tamaño cambia según cuántos nacen, mueren, llegan o se van. Los modelos de crecimiento describen cómo cambia en el tiempo según haya o no límites en los recursos.'},
        {
          tipo: 'puntos',
          titulo: 'Lo que cambia el tamaño de una población',
          puntos: [
            'Natalidad: los nacimientos aumentan la población.',
            'Mortalidad: las muertes la disminuyen.',
            'Inmigración: los individuos que llegan la aumentan.',
            'Emigración: los individuos que se van la disminuyen.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los dos modelos de crecimiento',
          columnas: ['Exponencial', 'Logístico'],
          filas: [
            {aspecto: 'Forma de la curva', a: 'En J.', b: 'En S.'},
            {aspecto: 'Recursos', a: 'Ilimitados.', b: 'Limitados.'},
            {aspecto: 'Qué pasa con el tiempo', a: 'Crece cada vez más rápido.', b: 'Se estabiliza cerca de la capacidad de carga.'},
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Estrategias r y K',
          columnas: ['Estrategas r', 'Estrategas K'],
          filas: [
            {aspecto: 'Crías', a: 'Muchas, pequeñas y casi sin cuidado.', b: 'Pocas, grandes y con mucho cuidado.'},
            {aspecto: 'Vida', a: 'Corta.', b: 'Larga.'},
            {aspecto: 'Ejemplos', a: 'Insectos, ratones y bacterias.', b: 'Elefantes, ballenas y seres humanos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Lo que limita el crecimiento',
          puntos: [
            'Capacidad de carga: el número máximo de individuos que un ambiente puede sostener.',
            'Resistencia ambiental: falta de alimento y espacio, depredadores y enfermedades.',
            'Factores dependientes de la densidad: pesan más cuando la población es grande, como las epidemias.',
            'Factores independientes de la densidad: afectan igual a cualquier población, como una helada.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las bacterias que se duplican',
          situacion: 'Una bacteria se divide cada 20 minutos y tiene alimento ilimitado. Si empiezas con una sola bacteria, ¿cuántas habrá después de 2 horas?',
          explicacion: 'Generaciones: en 2 horas hay 120 ÷ 20 = 6 divisiones. Crecimiento: cada división duplica la población, así que N = 1 × 2⁶. Resultado: 2⁶ = 64 bacterias. Es crecimiento exponencial, con curva en forma de J.',
        },
        {tipo: 'clave', texto: 'Exponencial: recursos ilimitados, curva en J. Logístico: recursos limitados, curva en S que se estabiliza en la capacidad de carga. Tamaño final = inicial + nacimientos − muertes + inmigrantes − emigrantes.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const BT = 'bio-biotecnologia';
const CP = 'bio-crecimiento-poblacional';

export const PREGUNTAS_ACCION: Pregunta[] = [
  // ── Biotecnología
  q('bio-bt-01', `${BT}-1`, D, 1, 'Las enzimas que cortan el ADN en secuencias específicas se llaman enzimas ____.', ['de restricción', 'ligasas', 'polimerasas', 'digestivas'], 0, [
    'Correcto: son las «tijeras» de la ingeniería genética.',
    'La ligasa une fragmentos de ADN.',
    'La polimerasa copia el ADN.',
    'Las enzimas digestivas rompen alimentos.',
  ], {formato: 'completamiento'}),
  q('bio-bt-02', `${BT}-1`, D, 2, 'Ordena los pasos para producir insulina humana en bacterias.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: aislar el gen, unirlo a un plásmido, introducirlo en la bacteria y producir.',
    'Primero hay que aislar el gen.',
    'El gen se une al plásmido antes de introducirlo en la bacteria.',
    'La producción de insulina es el último paso.',
  ], {formato: 'ordenamiento', elementos: ['Introducir el plásmido en una bacteria', 'Aislar el gen con enzimas de restricción', 'La bacteria produce insulina', 'Unir el gen a un plásmido con ligasa'], solucion: [1, 3, 0, 2]}),
  q('bio-bt-03', `${BT}-1`, D, 1, 'Un organismo al que se le introdujo un gen de otra especie es ____.', ['transgénico', 'un clon', 'híbrido natural', 'mutante espontáneo'], 0, [
    'Correcto: como el maíz con un gen de bacteria que lo protege de insectos.',
    'Un clon es genéticamente igual a otro individuo.',
    'Un híbrido natural surge de cruzar especies cercanas, sin manipular genes.',
    'Una mutación espontánea no introduce genes de otra especie.',
  ], {formato: 'completamiento'}),
  q('bio-bt-04', `${BT}-1`, PP, 2, 'La técnica que copia millones de veces un fragmento de ADN en pocas horas es la ____.', ['PCR', 'clonación', 'transgénesis', 'electroforesis'], 0, [
    'Correcto: se usa en diagnóstico, investigación y pruebas forenses.',
    'La clonación produce individuos iguales.',
    'La transgénesis introduce genes de otra especie.',
    'La electroforesis separa fragmentos de ADN; no los copia.',
  ], {formato: 'completamiento'}),
  q('bio-bt-05', `${BT}-1`, PP, 2, 'Relaciona cada herramienta con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: enzima de restricción-corta, ligasa-une, plásmido-transporta, PCR-copia.',
    'La enzima de restricción corta; la ligasa une.',
    'El plásmido transporta el gen; la PCR lo copia.',
    'La ligasa no copia el ADN.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Enzima de restricción', 'Ligasa', 'Plásmido', 'PCR'], derecha: ['Une fragmentos de ADN', 'Copia millones de veces un fragmento', 'Corta el ADN en un punto específico', 'Transporta el gen dentro de la bacteria']}, solucion: [2, 0, 3, 1]}),
  q('bio-bt-06', `${BT}-1`, PP, 2, 'La oveja Dolly fue famosa porque fue el primer mamífero ____.', ['clonado a partir de una célula adulta', 'transgénico', 'nacido por fecundación in vitro', 'con terapia génica'], 0, [
    'Correcto: se usó el núcleo de una célula de glándula mamaria de otra oveja.',
    'No se le introdujo un gen de otra especie.',
    'La fecundación in vitro es otra técnica.',
    'No recibió terapia génica.',
  ], {formato: 'completamiento'}),
  q('bio-bt-07', `${BT}-1`, PP, 1, 'La huella genética se usa para ____.', ['identificar personas en pruebas de paternidad y casos judiciales', 'producir insulina', 'mejorar cultivos', 'curar infecciones'], 0, [
    'Correcto: el ADN de cada persona es único, salvo en los gemelos idénticos.',
    'La insulina se produce con bacterias transgénicas.',
    'Mejorar cultivos es otra aplicación.',
    'Las infecciones se tratan con medicamentos.',
  ], {formato: 'completamiento'}),
  q('bio-bt-08', `${BT}-1`, PP, 2, '¿Cuáles son aplicaciones de la ingeniería genética?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: insulina en bacterias, maíz resistente a insectos y terapia génica.',
    'Hacer pan con levadura es biotecnología tradicional, sin manipular genes.',
    'El pan con levadura no usa ingeniería genética.',
    'El pan no es ingeniería genética y faltan otras aplicaciones.',
  ], {formato: 'seleccion', elementos: ['Producir insulina humana en bacterias', 'Maíz resistente a insectos', 'Hacer pan con levadura', 'Terapia génica'], solucion: [0, 1, 3]}),
  q('bio-bt-09', `${BT}-1`, PP, 3, 'La técnica CRISPR-Cas9 permite ____.', ['cortar y editar un gen en un punto exacto', 'copiar millones de veces el ADN', 'clonar animales completos', 'separar fragmentos de ADN por tamaño'], 0, [
    'Correcto: funciona como unas tijeras guiadas a una secuencia concreta.',
    'Eso hace la PCR.',
    'La clonación usa transferencia de núcleos.',
    'Eso hace la electroforesis.',
  ], {formato: 'completamiento'}),
  q('bio-bt-10', `${BT}-1`, PP, 2, 'Una ventaja de la insulina producida por bacterias es que ____.', ['es igual a la humana y se obtiene en grandes cantidades', 'es más barata porque viene de cerdos', 'no necesita conservarse', 'cura la diabetes'], 0, [
    'Correcto: además causa menos reacciones alérgicas.',
    'Justamente dejó de depender de los cerdos.',
    'Sigue necesitando conservarse en frío.',
    'La insulina controla la diabetes; no la cura.',
  ], {formato: 'completamiento'}),

  // ── Crecimiento poblacional
  q('bio-cp-01', `${CP}-1`, D, 1, 'La curva de crecimiento en forma de S corresponde al modelo ____.', ['logístico', 'exponencial', 'lineal', 'de estrategas r'], 0, [
    'Correcto: la población se estabiliza cerca de la capacidad de carga.',
    'El exponencial forma una curva en J.',
    'El crecimiento de las poblaciones no se describe como una recta.',
    'La estrategia r es un modo de vida, no un modelo de curva.',
  ], {formato: 'completamiento'}),
  q('bio-cp-02', `${CP}-1`, D, 2, 'La capacidad de carga de un ambiente es ____.', ['el número máximo de individuos que puede sostener', 'la cantidad de crías por pareja', 'la velocidad con que crece una población', 'el número de especies que viven en él'], 0, [
    'Correcto: depende del alimento, el espacio y otros recursos.',
    'Eso es la fecundidad.',
    'Eso es la tasa de crecimiento.',
    'Eso es la riqueza de especies.',
  ], {formato: 'completamiento'}),
  q('bio-cp-03', `${CP}-1`, D, 3, 'Una bacteria se divide cada 30 minutos con alimento ilimitado. Si empiezas con una, después de 2 horas habrá ____ bacterias.', ['16', '8', '4', '32'], 0, [
    'Correcto: 120 ÷ 30 = 4 divisiones, y 2⁴ = 16.',
    'Serían 3 divisiones, pero en 2 horas hay 4.',
    'Sería contar las divisiones, no las bacterias.',
    'Serían 5 divisiones.',
  ], {formato: 'completamiento'}),
  q('bio-cp-04', `${CP}-1`, PP, 1, 'Relaciona cada factor con su efecto sobre la población.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: natalidad e inmigración aumentan; mortalidad y emigración disminuyen.',
    'La natalidad aumenta por nacimientos; la mortalidad disminuye por muertes.',
    'La inmigración aumenta por llegadas; la emigración disminuye por salidas.',
    'La mortalidad no se debe a salidas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Natalidad', 'Mortalidad', 'Inmigración', 'Emigración'], derecha: ['Disminuye por muertes', 'Disminuye por salidas', 'Aumenta por nacimientos', 'Aumenta por llegadas']}, solucion: [2, 0, 3, 1]}),
  q('bio-cp-05', `${CP}-1`, PP, 1, 'Los elefantes, que tienen pocas crías, las cuidan mucho y viven muchos años, son estrategas ____.', ['K', 'r', 'exponenciales', 'oportunistas'], 0, [
    'Correcto: invierten mucho en pocas crías.',
    'Los estrategas r tienen muchas crías sin cuidado.',
    'Exponencial describe un tipo de crecimiento, no una estrategia.',
    'Los oportunistas suelen ser estrategas r.',
  ], {formato: 'completamiento'}),
  q('bio-cp-06', `${CP}-1`, PP, 2, '¿Cuáles son características del crecimiento exponencial?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: recursos ilimitados, curva en J y crecimiento cada vez más rápido.',
    'Estabilizarse en la capacidad de carga es del modelo logístico.',
    'La estabilización no es del modelo exponencial.',
    'La estabilización es logística y faltan otras características.',
  ], {formato: 'seleccion', elementos: ['Recursos ilimitados', 'Curva en forma de J', 'Se estabiliza en la capacidad de carga', 'Crece cada vez más rápido'], solucion: [0, 1, 3]}),
  q('bio-cp-07', `${CP}-1`, PP, 2, 'Una helada mata a la mitad de los insectos de un campo, sin importar cuántos haya. Es un factor ____.', ['independiente de la densidad', 'dependiente de la densidad', 'de natalidad', 'de inmigración'], 0, [
    'Correcto: afecta igual a una población grande o pequeña.',
    'Los dependientes de la densidad pesan más cuando hay muchos individuos.',
    'La helada aumenta la mortalidad, no la natalidad.',
    'No se trata de individuos que llegan.',
  ], {formato: 'completamiento'}),
  q('bio-cp-08', `${CP}-1`, PP, 3, 'Una población de 1 000 individuos tiene en un año 80 nacimientos, 30 muertes, 10 inmigrantes y 20 emigrantes. Al final del año hay ____ individuos.', ['1 040', '1 140', '1 060', '960'], 0, [
    'Correcto: 1 000 + 80 − 30 + 10 − 20 = 1 040.',
    'Sería sumar todo, también las muertes y los emigrantes.',
    'Sería olvidar restar los emigrantes.',
    'Sería restar los nacimientos en lugar de sumarlos.',
  ], {formato: 'completamiento'}),
  q('bio-cp-09', `${CP}-1`, PP, 2, 'En el crecimiento logístico, cuando la población se acerca a la capacidad de carga, ____.', ['el crecimiento se frena hasta estabilizarse', 'crece cada vez más rápido', 'la población desaparece', 'la natalidad se dispara'], 0, [
    'Correcto: la resistencia ambiental iguala nacimientos y muertes.',
    'Eso ocurre en el crecimiento exponencial.',
    'No desaparece: se mantiene cerca de la capacidad de carga.',
    'La natalidad tiende a bajar, no a dispararse.',
  ], {formato: 'completamiento'}),
  q('bio-cp-10', `${CP}-1`, PP, 1, 'Los ratones, que tienen muchas crías y viven poco, son estrategas ____.', ['r', 'K', 'logísticos', 'sedentarios'], 0, [
    'Correcto: apuestan por la cantidad de crías.',
    'Los estrategas K tienen pocas crías y viven mucho.',
    'Logístico describe un modelo de crecimiento.',
    'No es una estrategia reproductiva.',
  ], {formato: 'completamiento'}),
];
