import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Historia e identidad: origen de la humanidad, Edad Antigua y Edad Media
// (ficha 4.2.1, pág. 6).

export const LECCIONES_ANTIGUA: Record<string, TemaAbierto> = {
  'soc-antigua': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 10, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La hominización es el largo proceso evolutivo que llevó desde los primeros homínidos de África, hace unos 6 millones de años, hasta el Homo sapiens. En ese camino se ganó la posición erguida, creció el cerebro y aparecieron las herramientas, el fuego y el lenguaje.'},
        {
          tipo: 'puntos',
          titulo: 'Los homínidos, en orden de aparición',
          puntos: [
            'Australopithecus: caminaba erguido; el fósil «Lucy» tiene unos 3,2 millones de años.',
            'Homo habilis: fabricó las primeras herramientas de piedra.',
            'Homo erectus: dominó el fuego y salió de África.',
            'Homo neanderthalensis: vivió en Europa y enterraba a sus muertos.',
            'Homo sapiens: nuestra especie; creó el arte y el lenguaje complejo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Australopithecus y Homo sapiens',
          columnas: ['Australopithecus', 'Homo sapiens'],
          filas: [
            {aspecto: 'Cerebro', a: 'Pequeño, unos 450 cm³.', b: 'Grande, unos 1 350 cm³.'},
            {aspecto: 'Herramientas', a: 'No las fabricaba.', b: 'Muy variadas y especializadas.'},
            {aspecto: 'Dónde vivió', a: 'Solo en África.', b: 'En todos los continentes.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Lucy',
          situacion: 'En 1974 se halló en Etiopía el esqueleto de una hembra de Australopithecus de unos 3,2 millones de años, a la que llamaron Lucy. ¿Por qué fue tan importante?',
          explicacion: 'Bipedismo: sus huesos de la cadera y las piernas muestran que caminaba erguida. Cerebro: aún era pequeño, parecido al de un chimpancé. Conclusión: primero se caminó en dos pies y después creció el cerebro.',
        },
        {tipo: 'clave', texto: 'Hominización: Australopithecus (bipedismo), Homo habilis (herramientas), Homo erectus (fuego, salió de África), neandertales (Europa) y Homo sapiens (arte y lenguaje). Todo empezó en África.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Hace unos 10 000 años, en el Neolítico, algunos grupos humanos aprendieron a cultivar plantas y domesticar animales: fue la revolución neolítica. Miles de años después, hacia el 3500 a. C., los sumerios inventaron la escritura, que marca el fin de la Prehistoria.'},
        {
          tipo: 'comparacion',
          titulo: 'Paleolítico y Neolítico',
          columnas: ['Paleolítico', 'Neolítico'],
          filas: [
            {aspecto: 'Forma de vida', a: 'Nómadas.', b: 'Sedentarios, en aldeas.'},
            {aspecto: 'Alimentación', a: 'Caza, pesca y recolección.', b: 'Agricultura y ganadería.'},
            {aspecto: 'Herramientas', a: 'De piedra tallada.', b: 'De piedra pulida, y cerámica.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los cambios que trajeron',
          puntos: [
            'Sedentarismo: los grupos se quedaron a vivir junto a sus cultivos.',
            'Excedentes: se produjo más de lo necesario y se pudo almacenar e intercambiar.',
            'División del trabajo: aparecieron artesanos, comerciantes y sacerdotes.',
            'Escritura: permitió llevar cuentas, fijar leyes y registrar la historia.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Del cultivo a la ciudad',
          situacion: '¿Por qué la agricultura terminó dando origen a las primeras ciudades y a la escritura?',
          explicacion: 'Agricultura: permitió quedarse en un lugar y producir excedentes. Excedentes: hubo que almacenarlos, repartirlos y defenderlos, y surgieron autoridades. Escritura: nació en Mesopotamia para llevar la cuenta de cosechas, impuestos e intercambios.',
        },
        {tipo: 'clave', texto: 'Revolución neolítica (unos 10 000 años atrás): agricultura, ganadería y sedentarismo; excedentes y división del trabajo. Escritura cuneiforme sumeria (hacia el 3500 a. C.): fin de la Prehistoria.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las primeras civilizaciones surgieron junto a grandes ríos, que daban agua y tierras fértiles: Mesopotamia entre el Tigris y el Éufrates, Egipto junto al Nilo, India junto al Indo y China junto al río Amarillo.'},
        {
          tipo: 'puntos',
          titulo: 'Aportes de cada civilización',
          puntos: [
            'Mesopotamia: la escritura cuneiforme, el Código de Hammurabi y los zigurats.',
            'Egipto: las pirámides, los jeroglíficos y un faraón considerado dios.',
            'India: el sistema de castas, el hinduismo y el budismo.',
            'China: el papel, la brújula, la pólvora y la Gran Muralla.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mesopotamia y Egipto',
          columnas: ['Mesopotamia', 'Egipto'],
          filas: [
            {aspecto: 'Ríos', a: 'Tigris y Éufrates.', b: 'Nilo.'},
            {aspecto: 'Escritura', a: 'Cuneiforme.', b: 'Jeroglífica.'},
            {aspecto: 'Gobierno', a: 'Ciudades-Estado con sus reyes.', b: 'Un faraón para todo el reino.'},
            {aspecto: 'Construcción típica', a: 'Los zigurats.', b: 'Las pirámides.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El Código de Hammurabi',
          situacion: 'Hacia 1750 a. C., el rey Hammurabi de Babilonia grabó en piedra cerca de 280 leyes, con penas como «ojo por ojo, diente por diente». ¿Qué importancia tuvo?',
          explicacion: 'Novedad: es uno de los primeros códigos de leyes escritas. Principio: la ley del talión, un castigo igual al daño causado. Aporte: al estar escritas, las leyes eran conocidas por todos y no dependían solo del juez.',
        },
        {tipo: 'clave', texto: 'Civilizaciones fluviales: Mesopotamia (cuneiforme, Hammurabi, zigurats), Egipto (pirámides, jeroglíficos, faraón), India (castas, hinduismo, budismo) y China (papel, brújula, pólvora, Gran Muralla).'},
      ],
      4: [
        {tipo: 'texto', texto: 'En el mar Mediterráneo se desarrollaron Grecia y Roma, la base de la cultura occidental. Grecia aportó la democracia, la filosofía y el arte; Roma, un gran imperio, el derecho y el latín, del que nació el español.'},
        {
          tipo: 'comparacion',
          titulo: 'Grecia y Roma',
          columnas: ['Grecia', 'Roma'],
          filas: [
            {aspecto: 'Organización política', a: 'Polis independientes, como Atenas y Esparta.', b: 'Monarquía, república e imperio.'},
            {aspecto: 'Gran aporte', a: 'La democracia y la filosofía.', b: 'El derecho y las obras públicas.'},
            {aspecto: 'Lengua', a: 'El griego.', b: 'El latín.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El legado del mundo clásico',
          puntos: [
            'Democracia: nació en Atenas en el siglo V a. C.',
            'Filosofía: Sócrates, Platón y Aristóteles.',
            'Juegos Olímpicos: en honor a Zeus, desde el 776 a. C.',
            'Derecho romano: la base de los códigos civiles actuales.',
            'Obras públicas: acueductos, calzadas y puentes.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La democracia ateniense',
          situacion: 'En Atenas, los ciudadanos votaban directamente las leyes en la Asamblea. ¿Era una democracia como la actual?',
          explicacion: 'Semejanza: el poder estaba en los ciudadanos, que decidían las leyes. Diferencia: solo votaban los hombres libres nacidos en Atenas; las mujeres, los esclavos y los extranjeros quedaban fuera. Además: era directa, no representativa como la nuestra.',
        },
        {tipo: 'clave', texto: 'Grecia: polis, democracia ateniense, filosofía y Juegos Olímpicos. Roma: monarquía, república e imperio; derecho romano, latín y obras públicas. Juntas son la base de la cultura occidental.'},
      ],
    },
  },

  'soc-medieval': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 9, 4: 9, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El islam nació en Arabia en el siglo VII con Mahoma. En el 622, Mahoma emigró de La Meca a Medina (la Hégira), hecho que marca el inicio del calendario musulmán. En menos de un siglo, el islam se extendió desde la India hasta la península ibérica.'},
        {
          tipo: 'puntos',
          titulo: 'Los cinco pilares del islam',
          puntos: [
            'Profesión de fe: creer en un solo Dios, Alá, y en Mahoma como su profeta.',
            'Oración: rezar cinco veces al día mirando hacia La Meca.',
            'Limosna: ayudar a los necesitados.',
            'Ayuno: no comer ni beber durante el día en el mes de Ramadán.',
            'Peregrinación: ir a La Meca al menos una vez en la vida.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Hitos y aportes',
          columnas: ['Qué ocurrió', 'Cuándo o un ejemplo'],
          filas: [
            {aspecto: 'Hégira', a: 'Mahoma emigra de La Meca a Medina.', b: 'En el 622; inicia el calendario musulmán.'},
            {aspecto: 'Al-Ándalus', a: 'Los musulmanes ocupan la península ibérica.', b: 'Desde el 711 hasta 1492.'},
            {aspecto: 'Ciencia', a: 'Difundieron saberes de Grecia y de la India.', b: 'Los números arábigos y el álgebra.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los números que usamos',
          situacion: 'Escribimos los números con las cifras del 0 al 9, llamadas arábigas. ¿Por qué se llaman así?',
          explicacion: 'Origen: el sistema con el cero nació en la India. Difusión: los sabios musulmanes lo adoptaron y lo llevaron a Europa a través de Al-Ándalus. Aporte: reemplazó a los números romanos y facilitó los cálculos.',
        },
        {tipo: 'clave', texto: 'Islam: Mahoma, la Hégira (622), el Corán y los cinco pilares. Expansión desde la India hasta la península ibérica (Al-Ándalus, 711-1492). Aportes: números arábigos, álgebra, medicina y arquitectura.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El cristianismo nació en el siglo I en Palestina y, tras ser perseguido, se volvió religión oficial del Imperio romano en el siglo IV. En la Edad Media, la Iglesia fue la institución más poderosa de Europa: guiaba la vida espiritual, la educación y buena parte de la política.'},
        {
          tipo: 'puntos',
          titulo: 'Rasgos de la Iglesia medieval',
          puntos: [
            'Papado: el papa, obispo de Roma, era la máxima autoridad de la Iglesia.',
            'Monasterios: los monjes copiaban libros y conservaban el saber antiguo.',
            'Cisma de Oriente: en 1054 la Iglesia se dividió en católica y ortodoxa.',
            'Catedrales: se construyeron en estilo románico y luego gótico.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Románico y gótico',
          columnas: ['Románico', 'Gótico'],
          filas: [
            {aspecto: 'Época', a: 'Siglos XI y XII.', b: 'Siglos XII al XV.'},
            {aspecto: 'Muros', a: 'Gruesos, con ventanas pequeñas.', b: 'Delgados, con grandes vitrales.'},
            {aspecto: 'Arcos', a: 'De medio punto.', b: 'Apuntados.'},
            {aspecto: 'Sensación', a: 'Oscura y sólida.', b: 'Alta y luminosa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los monasterios y el saber',
          situacion: '¿Cómo llegaron hasta hoy muchas obras de Grecia y Roma si en la Edad Media casi nadie sabía leer?',
          explicacion: 'Copistas: los monjes copiaban a mano los libros antiguos en los monasterios. Bibliotecas: los guardaban y los estudiaban. Resultado: gracias a ellos y a los sabios musulmanes, ese saber se conservó y luego impulsó el Renacimiento.',
        },
        {tipo: 'clave', texto: 'Cristianismo: religión oficial de Roma desde el siglo IV. En la Edad Media: papado, monasterios, cisma de 1054 (católicos y ortodoxos) y catedrales románicas y góticas.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Tras la caída del Imperio romano de Occidente (476), Europa se dividió en reinos débiles. Para protegerse, campesinos y nobles menores se pusieron bajo la protección de señores poderosos: así nació el feudalismo, basado en la tierra y en lazos de fidelidad.'},
        {
          tipo: 'puntos',
          titulo: 'Los estamentos de la sociedad feudal',
          puntos: [
            'Nobleza: los señores que poseían la tierra y hacían la guerra.',
            'Clero: obispos, sacerdotes y monjes, dedicados a rezar.',
            'Campesinado: siervos y campesinos libres que trabajaban la tierra.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Señor y vasallo',
          columnas: ['Señor', 'Vasallo'],
          filas: [
            {aspecto: 'Qué da', a: 'Un feudo y protección.', b: 'Fidelidad, ayuda militar y consejo.'},
            {aspecto: 'En la ceremonia', a: 'Recibe el homenaje.', b: 'Jura fidelidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La vida en un feudo',
          situacion: 'Un siervo vive en las tierras de un señor feudal. ¿Qué obligaciones y qué beneficios tiene?',
          explicacion: 'Obligaciones: trabaja las tierras del señor, le entrega parte de su cosecha y paga tributos. Beneficio: recibe protección y un pedazo de tierra para sobrevivir. Límite: no puede abandonar el feudo sin permiso.',
        },
        {tipo: 'clave', texto: 'Feudalismo: sociedad agraria basada en la tierra y la fidelidad. El señor da feudo y protección; el vasallo, fidelidad y ayuda militar. Estamentos: nobleza, clero y campesinado (siervos).'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las cruzadas fueron expediciones militares de los cristianos de Europa, entre 1096 y 1291, para recuperar Jerusalén y los lugares santos, que estaban en manos musulmanas. Las convocó por primera vez el papa Urbano II, en 1095.'},
        {
          tipo: 'puntos',
          titulo: 'Consecuencias de las cruzadas',
          puntos: [
            'Comercio: se reactivó el comercio entre Europa y Oriente.',
            'Ciudades: crecieron las ciudades y la burguesía.',
            'Feudalismo: se debilitó, porque muchos nobles murieron o se arruinaron.',
            'Cultura: llegaron a Europa productos y saberes de Oriente.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Religión', a: 'Recuperar Jerusalén.', b: 'Más contacto entre cristianismo e islam.'},
            {aspecto: 'Economía', a: 'El afán de tierras y riquezas.', b: 'La reactivación del comercio con Oriente.'},
            {aspecto: 'Sociedad', a: 'Muchos nobles sin tierras.', b: 'El crecimiento de las ciudades y la burguesía.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Especias en la mesa europea',
          situacion: 'Después de las cruzadas, en Europa se volvió común usar pimienta, canela y azúcar. ¿Cómo se relaciona con ellas?',
          explicacion: 'Contacto: los cruzados conocieron en Oriente productos que en Europa casi no existían. Comercio: ciudades como Venecia y Génova crecieron comerciando con ellos. Consecuencia: surgió una burguesía de comerciantes que debilitó al feudalismo.',
        },
        {tipo: 'clave', texto: 'Cruzadas (1096-1291): convocadas por Urbano II para recuperar Jerusalén. Consecuencias: reactivación del comercio, crecimiento de las ciudades y la burguesía, debilitamiento del feudalismo e intercambio cultural.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Entre los siglos XV y XVI, desde Italia, Europa vivió el Renacimiento: un renacer del arte y del saber de Grecia y Roma. El humanismo puso al ser humano en el centro (antropocentrismo) y confió en la razón y en la observación.'},
        {
          tipo: 'puntos',
          titulo: 'Rasgos del Renacimiento',
          puntos: [
            'Antropocentrismo: el ser humano como centro del interés.',
            'Imprenta: Gutenberg la perfeccionó hacia 1450 y los libros se multiplicaron.',
            'Mecenazgo: familias ricas, como los Médici, financiaban a los artistas.',
            'Nueva ciencia: Copérnico y Galileo explicaron que la Tierra gira alrededor del Sol.',
            'Arte: Leonardo da Vinci, Miguel Ángel y Rafael.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Edad Media y Renacimiento',
          columnas: ['Edad Media', 'Renacimiento'],
          filas: [
            {aspecto: 'Centro del pensamiento', a: 'Dios (teocentrismo).', b: 'El ser humano (antropocentrismo).'},
            {aspecto: 'Saber', a: 'Basado en la fe y la tradición.', b: 'Basado en la razón y la observación.'},
            {aspecto: 'Arte', a: 'Religioso y simbólico.', b: 'Realista, con perspectiva y proporción.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El hombre de Vitruvio',
          situacion: 'Leonardo da Vinci dibujó un hombre dentro de un círculo y un cuadrado, con medidas exactas. ¿Qué expresa ese dibujo del Renacimiento?',
          explicacion: 'Antropocentrismo: el ser humano es el modelo y la medida de las cosas. Ciencia: une el arte con las matemáticas y las proporciones. Herencia clásica: se inspira en el arquitecto romano Vitruvio.',
        },
        {tipo: 'clave', texto: 'Renacimiento (s. XV-XVI, Italia): antropocentrismo y humanismo, imprenta de Gutenberg, mecenazgo, nueva ciencia (Copérnico, Galileo) y arte (Leonardo, Miguel Ángel, Rafael).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AN = 'soc-antigua';
const ME = 'soc-medieval';

export const PREGUNTAS_ANTIGUA: Pregunta[] = [
  // ── Hominización
  q('soc-an-01', `${AN}-1`, D, 1, 'El primer homínido que fabricó herramientas de piedra fue el ____.', ['Homo habilis', 'Australopithecus', 'Homo sapiens', 'Homo neanderthalensis'], 0, [
    'Correcto: su nombre significa «hombre hábil».',
    'El Australopithecus caminaba erguido, pero no fabricaba herramientas.',
    'El Homo sapiens apareció mucho después.',
    'Los neandertales son posteriores.',
  ], {formato: 'completamiento'}),
  q('soc-an-02', `${AN}-1`, PP, 2, 'Ordena a estos homínidos según su aparición.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Australopithecus, Homo habilis, Homo erectus y Homo sapiens.',
    'El Australopithecus es el más antiguo.',
    'El Homo habilis es anterior al erectus.',
    'El Homo sapiens es el más reciente.',
  ], {formato: 'ordenamiento', elementos: ['Homo erectus', 'Australopithecus', 'Homo sapiens', 'Homo habilis'], solucion: [1, 3, 0, 2]}),
  q('soc-an-03', `${AN}-1`, PP, 1, 'El homínido que dominó el fuego y salió de África fue el ____.', ['Homo erectus', 'Homo habilis', 'Australopithecus', 'Homo neanderthalensis'], 0, [
    'Correcto: llegó hasta Asia y Europa.',
    'El habilis fabricó herramientas, pero no salió de África.',
    'El Australopithecus vivió solo en África.',
    'Los neandertales vivieron en Europa, pero no fueron los primeros en salir.',
  ], {formato: 'completamiento'}),
  q('soc-an-04', `${AN}-1`, PP, 2, 'El fósil «Lucy» demostró que ____.', ['primero se caminó erguido y después creció el cerebro', 'los humanos aparecieron en América', 'el cerebro creció antes que el bipedismo', 'los neandertales hacían arte'], 0, [
    'Correcto: caminaba en dos pies con un cerebro pequeño.',
    'Lucy fue hallada en África.',
    'Es justamente al revés.',
    'Lucy no tiene relación con los neandertales.',
  ], {formato: 'completamiento'}),

  // ── Agricultura y escritura
  q('soc-an-05', `${AN}-2`, D, 1, 'La revolución neolítica consistió en ____.', ['el inicio de la agricultura, la ganadería y el sedentarismo', 'la invención de la imprenta', 'el uso del hierro', 'la invención de la escritura'], 0, [
    'Correcto: cambió para siempre la forma de vivir.',
    'La imprenta es del siglo XV.',
    'El hierro es posterior.',
    'La escritura llegó miles de años después.',
  ], {formato: 'completamiento'}),
  q('soc-an-06', `${AN}-2`, PP, 1, 'La escritura cuneiforme fue creada por ____.', ['los sumerios de Mesopotamia', 'los egipcios', 'los griegos', 'los incas'], 0, [
    'Correcto: hacia el 3500 a. C.',
    'Los egipcios usaron jeroglíficos.',
    'Los griegos usaron un alfabeto posterior.',
    'Los incas usaban quipus.',
  ], {formato: 'completamiento'}),
  q('soc-an-07', `${AN}-2`, PP, 1, 'La invención de la escritura marca ____.', ['el fin de la Prehistoria y el inicio de la Historia', 'el inicio del Paleolítico', 'la caída de Roma', 'la llegada de Colón a América'], 0, [
    'Correcto: desde entonces hay registros escritos.',
    'El Paleolítico es mucho anterior.',
    'Roma cayó en el 476.',
    'Eso fue en 1492.',
  ], {formato: 'completamiento'}),
  q('soc-an-08', `${AN}-2`, PP, 1, 'En el Paleolítico, los seres humanos eran ____.', ['nómadas cazadores y recolectores', 'agricultores sedentarios', 'comerciantes en ciudades', 'ganaderos en aldeas'], 0, [
    'Correcto: se movían siguiendo el alimento.',
    'La agricultura llegó en el Neolítico.',
    'Las ciudades son posteriores.',
    'La ganadería llegó en el Neolítico.',
  ], {formato: 'completamiento'}),

  // ── Civilizaciones de Oriente
  q('soc-an-09', `${AN}-3`, D, 1, 'La civilización que se desarrolló junto al río Nilo fue ____.', ['Egipto', 'Mesopotamia', 'China', 'India'], 0, [
    'Correcto: el Nilo fertilizaba sus tierras.',
    'Mesopotamia estaba entre el Tigris y el Éufrates.',
    'China creció junto al río Amarillo.',
    'India creció junto al Indo.',
  ], {formato: 'completamiento'}),
  q('soc-an-10', `${AN}-3`, PP, 2, 'Une cada civilización con sus aportes.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Mesopotamia-Hammurabi y zigurats, Egipto-pirámides, China-papel y brújula.',
    'Las pirámides son de Egipto, no de Mesopotamia.',
    'El papel y la brújula son de China.',
    'El Código de Hammurabi es de Mesopotamia.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Mesopotamia', 'Egipto', 'China'], derecha: ['Pirámides y jeroglíficos', 'Papel, brújula y pólvora', 'Código de Hammurabi y zigurats']}, solucion: [2, 0, 1]}),
  q('soc-an-11', `${AN}-3`, PP, 1, 'El sistema de castas es característico de ____.', ['la India', 'Egipto', 'Roma', 'Grecia'], 0, [
    'Correcto: dividía a la sociedad en grupos cerrados por nacimiento.',
    'Egipto tenía otra organización.',
    'Roma distinguía patricios y plebeyos.',
    'Grecia se organizaba en polis.',
  ], {formato: 'completamiento'}),
  q('soc-an-12', `${AN}-3`, PP, 2, 'La ley del talión del Código de Hammurabi establecía ____.', ['un castigo igual al daño causado', 'la igualdad de todos los habitantes', 'el voto de las mujeres', 'la libertad de los esclavos'], 0, [
    'Correcto: «ojo por ojo, diente por diente».',
    'La sociedad estaba muy jerarquizada.',
    'No existía ese derecho.',
    'La esclavitud era legal.',
  ], {formato: 'completamiento'}),

  // ── Grecia y Roma
  q('soc-an-13', `${AN}-4`, PP, 1, 'La democracia nació en ____.', ['Atenas', 'Roma', 'Esparta', 'Babilonia'], 0, [
    'Correcto: en el siglo V a. C.',
    'Roma fue república e imperio.',
    'Esparta era una polis militar.',
    'Babilonia era un reino.',
  ], {formato: 'completamiento'}),
  q('soc-an-14', `${AN}-4`, PP, 1, 'El principal aporte jurídico de Roma a la cultura occidental es ____.', ['el derecho romano', 'la democracia directa', 'el Código de Hammurabi', 'la escritura cuneiforme'], 0, [
    'Correcto: es la base de muchos códigos civiles.',
    'La democracia directa es griega.',
    'El Código de Hammurabi es mesopotámico.',
    'La cuneiforme es sumeria.',
  ], {formato: 'completamiento'}),
  q('soc-an-15', `${AN}-4`, PP, 2, 'En la democracia ateniense podían votar ____.', ['solo los hombres libres nacidos en Atenas', 'todos los habitantes', 'las mujeres y los esclavos', 'solo los extranjeros'], 0, [
    'Correcto: era una democracia limitada.',
    'Muchos quedaban fuera.',
    'Ellos no podían votar.',
    'Los extranjeros no votaban.',
  ], {formato: 'completamiento'}),

  // ── Islam
  q('soc-me-01', `${ME}-1`, D, 1, 'La Hégira, que marca el inicio del calendario musulmán, fue ____.', ['la emigración de Mahoma de La Meca a Medina en el 622', 'la conquista de Jerusalén', 'la llegada de los árabes a la India', 'la construcción de la mezquita de Córdoba'], 0, [
    'Correcto: es el año 1 del calendario islámico.',
    'No es la Hégira.',
    'No es la Hégira.',
    'No es la Hégira.',
  ], {formato: 'completamiento'}),
  q('soc-me-02', `${ME}-1`, PP, 1, '¿Cuáles son pilares del islam?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: la oración, el ayuno y la peregrinación.',
    'La confesión ante un sacerdote es cristiana.',
    'La confesión ante un sacerdote es cristiana.',
    'La confesión no es un pilar del islam.',
  ], {formato: 'seleccion', elementos: ['La oración cinco veces al día', 'El ayuno en Ramadán', 'La confesión ante un sacerdote', 'La peregrinación a La Meca'], solucion: [0, 1, 3]}),
  q('soc-me-03', `${ME}-1`, PP, 1, 'Al-Ándalus fue ____.', ['el territorio musulmán en la península ibérica', 'la capital del islam', 'el libro sagrado del islam', 'una cruzada'], 0, [
    'Correcto: existió entre el 711 y 1492.',
    'La ciudad santa es La Meca.',
    'El libro sagrado es el Corán.',
    'No fue una cruzada.',
  ], {formato: 'completamiento'}),
  q('soc-me-04', `${ME}-1`, PP, 2, 'Los números que usamos, del 0 al 9, llegaron a Europa gracias a ____.', ['los sabios musulmanes, que los tomaron de la India', 'los romanos', 'los griegos', 'los monjes medievales'], 0, [
    'Correcto: por eso se llaman arábigos.',
    'Los romanos usaban otros números.',
    'Los griegos usaban letras como números.',
    'Los monjes usaban números romanos.',
  ], {formato: 'completamiento'}),

  // ── Cristianismo
  q('soc-me-05', `${ME}-2`, D, 2, 'En 1054, el cisma de Oriente dividió a la Iglesia en ____.', ['católica y ortodoxa', 'católica y protestante', 'cristiana y musulmana', 'romana y anglicana'], 0, [
    'Correcto: Roma y Constantinopla se separaron.',
    'La división protestante fue en el siglo XVI.',
    'Son religiones distintas.',
    'La anglicana surgió en el siglo XVI.',
  ], {formato: 'completamiento'}),
  q('soc-me-06', `${ME}-2`, PP, 1, 'El estilo de muros delgados, arcos apuntados y grandes vitrales es el ____.', ['gótico', 'románico', 'barroco', 'neoclásico'], 0, [
    'Correcto: buscaba altura y luz.',
    'El románico tiene muros gruesos.',
    'El barroco es posterior.',
    'El neoclásico es del siglo XVIII.',
  ], {formato: 'completamiento'}),
  q('soc-me-07', `${ME}-2`, PP, 1, 'En los monasterios medievales, los monjes ____.', ['copiaban y conservaban los libros antiguos', 'imprimían libros con la imprenta', 'organizaban los Juegos Olímpicos', 'gobernaban los feudos del rey'], 0, [
    'Correcto: fueron guardianes del saber.',
    'La imprenta llegó en el siglo XV.',
    'Eso era en la antigua Grecia.',
    'No era su función.',
  ], {formato: 'completamiento'}),
  q('soc-me-08', `${ME}-2`, PP, 2, 'El cristianismo se convirtió en religión oficial del Imperio romano en el siglo ____.', ['IV', 'I', 'X', 'XV'], 0, [
    'Correcto: con el emperador Teodosio, en el 380.',
    'En el siglo I el cristianismo apenas nacía.',
    'Para entonces Roma de Occidente ya había caído.',
    'Es muy posterior.',
  ], {formato: 'completamiento'}),

  // ── Feudalismo
  q('soc-me-09', `${ME}-3`, D, 1, 'En el feudalismo, el señor entregaba al vasallo ____ a cambio de fidelidad y ayuda militar.', ['un feudo y protección', 'un salario', 'la libertad', 'un título universitario'], 0, [
    'Correcto: era un pacto de fidelidad.',
    'No existía el salario como hoy.',
    'No era eso lo que se entregaba.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),
  q('soc-me-10', `${ME}-3`, PP, 1, 'Los estamentos de la sociedad feudal eran ____.', ['nobleza, clero y campesinado', 'burguesía, proletariado y nobleza', 'patricios y plebeyos', 'faraones, escribas y esclavos'], 0, [
    'Correcto: los que luchaban, rezaban y trabajaban.',
    'El proletariado es de la época industrial.',
    'Eso es de la antigua Roma.',
    'Eso es del antiguo Egipto.',
  ], {formato: 'completamiento'}),
  q('soc-me-11', `${ME}-3`, PP, 1, 'Un siervo de la gleba ____.', ['trabajaba la tierra del señor y no podía abandonar el feudo', 'era un noble con tierras', 'era un sacerdote', 'era un comerciante libre de la ciudad'], 0, [
    'Correcto: estaba atado a la tierra.',
    'Los nobles eran señores.',
    'Los sacerdotes eran del clero.',
    'Los comerciantes formaron la burguesía.',
  ], {formato: 'completamiento'}),
  q('soc-me-12', `${ME}-3`, PP, 1, 'La economía feudal era sobre todo ____.', ['agraria y autosuficiente', 'industrial', 'comercial y urbana', 'financiera'], 0, [
    'Correcto: cada feudo producía casi todo lo que consumía.',
    'La industria es moderna.',
    'El comercio era escaso.',
    'Las finanzas crecieron después.',
  ], {formato: 'completamiento'}),

  // ── Cruzadas
  q('soc-me-13', `${ME}-4`, PP, 1, 'Las cruzadas buscaban ____.', ['recuperar Jerusalén y los lugares santos', 'descubrir América', 'expandir el islam', 'fundar universidades'], 0, [
    'Correcto: estaban en manos musulmanas.',
    'América se descubrió en 1492.',
    'Las organizaban los cristianos.',
    'No era su objetivo.',
  ], {formato: 'completamiento'}),
  q('soc-me-14', `${ME}-4`, PP, 2, 'El papa que convocó la primera cruzada en 1095 fue ____.', ['Urbano II', 'Gregorio Magno', 'León X', 'Juan Pablo II'], 0, [
    'Correcto: en el concilio de Clermont.',
    'Vivió siglos antes.',
    'Vivió en el siglo XVI.',
    'Es del siglo XX.',
  ], {formato: 'completamiento'}),
  q('soc-me-15', `${ME}-4`, PP, 2, '¿Cuáles fueron consecuencias de las cruzadas?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: más comercio, ciudades y burguesía, e intercambio cultural.',
    'El feudalismo se debilitó, no se fortaleció.',
    'El feudalismo se debilitó.',
    'El feudalismo se debilitó.',
  ], {formato: 'seleccion', elementos: ['La reactivación del comercio con Oriente', 'El fortalecimiento del feudalismo', 'El crecimiento de las ciudades y la burguesía', 'El intercambio cultural entre Oriente y Occidente'], solucion: [0, 2, 3]}),

  // ── Renacimiento
  q('soc-me-16', `${ME}-5`, PP, 1, 'El Renacimiento puso en el centro ____.', ['al ser humano (antropocentrismo)', 'a Dios (teocentrismo)', 'al rey absoluto', 'a la naturaleza sin el ser humano'], 0, [
    'Correcto: es el humanismo.',
    'El teocentrismo es medieval.',
    'No es su rasgo central.',
    'El centro fue el ser humano.',
  ], {formato: 'completamiento'}),
  q('soc-me-17', `${ME}-5`, PP, 1, 'La imprenta de tipos móviles fue perfeccionada hacia 1450 por ____.', ['Gutenberg', 'Leonardo da Vinci', 'Galileo', 'Colón'], 0, [
    'Correcto: en Maguncia, Alemania.',
    'Leonardo fue pintor e inventor, pero no de la imprenta.',
    'Galileo fue astrónomo.',
    'Colón fue navegante.',
  ], {formato: 'completamiento'}),
  q('soc-me-18', `${ME}-5`, PP, 2, 'Une a cada personaje con su aporte.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Leonardo-La Gioconda, Copérnico-heliocentrismo, los Médici-mecenas.',
    'Copérnico no pintó La Gioconda.',
    'Leonardo no fue mecenas.',
    'Copérnico no fue mecenas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Leonardo da Vinci', 'Copérnico', 'Los Médici'], derecha: ['Mecenas de Florencia', 'Pintor de La Gioconda y del hombre de Vitruvio', 'Propuso que la Tierra gira alrededor del Sol']}, solucion: [1, 2, 0]}),
];
