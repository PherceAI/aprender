import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// EGB 2.º a 7.º · Ciencias Naturales (ficha, sección 4.2.3, págs. 7 y 8): las lecciones y las preguntas de los 7 temas.
// Escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

export const LECCIONES_NATURALES: Record<string, TemaAbierto> = {
  'egb-clasificacion-animales': {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los invertebrados son los animales sin columna vertebral ni esqueleto interno de hueso. Son más del 95 % de las especies animales. Muchos tienen el cuerpo blando o protegido por una concha o un exoesqueleto.'},
        {
          tipo: 'comparacion',
          titulo: 'Los grupos de invertebrados',
          columnas: ['Rasgo que los distingue', 'Ejemplos'],
          filas: [
            {aspecto: 'Poríferos', a: 'Cuerpo con poros; viven fijos en el agua.', b: 'Esponjas de mar.'},
            {aspecto: 'Cnidarios (celentéreos)', a: 'Tentáculos con células urticantes.', b: 'Medusas, corales, anémonas.'},
            {aspecto: 'Gusanos', a: 'Cuerpo alargado y blando: planos, redondos o anillados.', b: 'Tenia, lombriz intestinal, lombriz de tierra.'},
            {aspecto: 'Moluscos', a: 'Cuerpo blando, muchas veces con concha.', b: 'Caracol, concha prieta, pulpo, calamar.'},
            {aspecto: 'Artrópodos', a: 'Patas articuladas y exoesqueleto.', b: 'Insectos (6 patas), arácnidos (8), crustáceos (cangrejo), miriápodos (ciempiés).'},
            {aspecto: 'Equinodermos', a: 'Piel con espinas y simetría de estrella.', b: 'Estrella y erizo de mar.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La salida al jardín',
          situacion: 'Los estudiantes encuentran una mariquita, una araña y un caracol. ¿Cómo los clasifican?',
          explicacion: 'La mariquita es insecto (6 patas); la araña, arácnido (8 patas); los dos son artrópodos. El caracol es molusco.',
        },
        {tipo: 'clave', texto: 'Cuenta las patas: 6 = insecto; 8 = arácnido; muchas = miriápodo; 10 y caparazón = crustáceo como el cangrejo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los vertebrados tienen columna vertebral y esqueleto interno. Se agrupan en cinco clases por su cubierta, su respiración y su forma de reproducirse.'},
        {
          tipo: 'comparacion',
          titulo: 'Las cinco clases',
          columnas: ['Cubierta y respiración', 'Reproducción'],
          filas: [
            {aspecto: 'Peces', a: 'Escamas; branquias.', b: 'Casi todos ovíparos.'},
            {aspecto: 'Anfibios', a: 'Piel desnuda y húmeda; de larva respiran por branquias y de adultos por pulmones y piel.', b: 'Ovíparos, con metamorfosis (renacuajo → rana).'},
            {aspecto: 'Reptiles', a: 'Escamas duras; pulmones.', b: 'Huevos con cáscara.'},
            {aspecto: 'Aves', a: 'Plumas; pulmones; pico sin dientes.', b: 'Ovíparas.'},
            {aspecto: 'Mamíferos', a: 'Pelo; pulmones.', b: 'Casi todos vivíparos; las crías toman leche materna.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Otras formas de clasificarlos',
          puntos: [
            'Por su alimentación: herbívoros (llama), carnívoros (puma) y omnívoros (oso de anteojos).',
            'Por su reproducción: ovíparos (nacen de huevos puestos fuera), vivíparos (se desarrollan dentro de la madre) y ovovivíparos (el huevo se abre dentro de la madre, como en algunas serpientes).',
            'Por su temperatura: aves y mamíferos mantienen su calor; peces, anfibios y reptiles dependen del ambiente.',
          ],
        },
        {tipo: 'clave', texto: 'Trampas típicas: el delfín y la ballena son mamíferos, no peces; el murciélago es mamífero, no ave.'},
      ],
    },
  },

  'egb-plantas': {
    abierto: true,
    minutos: {1: 8, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las plantas cumplen las mismas funciones vitales que todo ser vivo: se nutren, respiran, se relacionan y se reproducen. Su nutrición es especial: fabrican su propio alimento con la fotosíntesis.'},
        {
          tipo: 'puntos',
          titulo: 'Nutrición y fotosíntesis',
          puntos: [
            'La raíz absorbe agua y sales minerales del suelo: forman la savia bruta, que sube por el tallo hasta las hojas.',
            'En las hojas, la clorofila de los cloroplastos capta la luz; con el agua y el CO₂ que entra por los estomas la planta fabrica glucosa y libera oxígeno.',
            'La savia elaborada, con azúcares, se reparte por toda la planta.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Respiración y reproducción',
          puntos: [
            'Respiración: de día y de noche las plantas toman oxígeno y liberan CO₂, como los animales.',
            'Reproducción sexual: en la flor, el polen de los estambres llega al pistilo (polinización por el viento, insectos o colibríes); tras la fecundación, el ovario forma el fruto y el óvulo, la semilla.',
            'Reproducción asexual: de una parte de la planta nace otra igual. Estacas (yuca, caña), tubérculos (papa), bulbos (cebolla), estolones (frutilla).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La planta en el armario',
          situacion: 'Una planta de fréjol se guarda una semana en un armario oscuro y se pone amarilla y débil.',
          explicacion: 'Sin luz no hace fotosíntesis: no fabrica alimento ni clorofila nueva, aunque siga respirando.',
        },
        {tipo: 'clave', texto: 'La fotosíntesis solo ocurre con luz; la respiración, todo el tiempo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las plantas se clasifican según tengan o no vasos conductores, semillas y flores. En la escuela también se agrupan por el tipo de tallo.'},
        {
          tipo: 'comparacion',
          titulo: 'Con y sin semillas',
          columnas: ['Cómo son', 'Ejemplos'],
          filas: [
            {aspecto: 'Sin semillas', a: 'Se reproducen por esporas. Los musgos no tienen vasos; los helechos sí.', b: 'Musgos, helechos.'},
            {aspecto: 'Gimnospermas', a: 'Semillas sin fruto, en conos.', b: 'Pino, ciprés, romerillo.'},
            {aspecto: 'Angiospermas', a: 'Flores y semillas dentro de un fruto.', b: 'Maíz, naranjo, rosa, cacao.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Por su tallo',
          puntos: [
            'Hierbas: tallo blando y verde (cilantro, trigo).',
            'Arbustos: tallo leñoso que se ramifica desde abajo (rosal, chilca).',
            'Árboles: un tronco leñoso que se ramifica arriba (eucalipto, guayacán).',
          ],
        },
        {tipo: 'clave', texto: 'Angiospermas: maíz (monocotiledónea, una hoja en la semilla) y fréjol (dicotiledónea, la semilla se abre en dos).'},
      ],
    },
  },

  'egb-ecosistemas': {
    abierto: true,
    minutos: {1: 7, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una cadena trófica muestra quién se come a quién en un ecosistema. Por ella pasan la materia y la energía, que empieza en la luz del sol.'},
        {
          tipo: 'puntos',
          titulo: 'Los eslabones',
          puntos: [
            'Productores: las plantas, que fabrican su alimento.',
            'Consumidores primarios: herbívoros que comen plantas.',
            'Consumidores secundarios y terciarios: carnívoros que comen otros animales.',
            'Descomponedores: hongos y bacterias que transforman los restos en nutrientes para el suelo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una cadena del páramo',
          situacion: 'Paja del páramo → conejo → lobo de páramo. ¿Qué pasaría si se cazan todos los lobos?',
          explicacion: 'Los conejos aumentarían sin control y se comerían más paja; el páramo, que guarda el agua, se deterioraría.',
        },
        {tipo: 'clave', texto: 'La flecha va del que es comido al que come: indica hacia dónde pasa la energía.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los seres vivos se relacionan entre sí. Las relaciones intraespecíficas ocurren entre individuos de la misma especie; las interespecíficas, entre especies distintas.'},
        {
          tipo: 'puntos',
          titulo: 'Intraespecíficas (misma especie)',
          puntos: [
            'Familiares: padres y crías, como una familia de osos de anteojos.',
            'Gregarias: se juntan para protegerse o migrar, como los bancos de sardinas.',
            'Coloniales: individuos unidos físicamente, como los corales.',
            'Sociales o estatales: con división del trabajo, como las abejas y las hormigas.',
            'Competencia: por territorio, alimento o pareja.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Interespecíficas (especies distintas)',
          columnas: ['Quién gana y quién pierde', 'Ejemplo'],
          filas: [
            {aspecto: 'Mutualismo', a: 'Ganan los dos.', b: 'El colibrí toma néctar y poliniza la flor.'},
            {aspecto: 'Comensalismo', a: 'Uno gana y al otro no le afecta.', b: 'Las orquídeas que viven sobre los árboles.'},
            {aspecto: 'Parasitismo', a: 'Uno gana y el otro se perjudica.', b: 'La garrapata en el perro.'},
            {aspecto: 'Depredación', a: 'Uno caza y come al otro.', b: 'El puma y el venado.'},
            {aspecto: 'Competencia', a: 'Los dos se perjudican al disputar un recurso.', b: 'Dos especies de aves por el mismo alimento.'},
          ],
        },
        {tipo: 'clave', texto: 'Parásito y depredador se alimentan de otro, pero el parásito no mata enseguida a su huésped: vive de él.'},
      ],
    },
  },

  'egb-sistemas-cuerpo': {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El cuerpo humano se organiza en sistemas: grupos de órganos que trabajan juntos para cumplir una función. Ningún sistema trabaja solo.'},
        {
          tipo: 'comparacion',
          titulo: 'Sistema, órganos y función',
          columnas: ['Órganos principales', 'Función'],
          filas: [
            {aspecto: 'Digestivo', a: 'Boca, esófago, estómago, intestinos, hígado.', b: 'Transforma los alimentos en nutrientes.'},
            {aspecto: 'Respiratorio', a: 'Nariz, tráquea, bronquios, pulmones.', b: 'Toma oxígeno y elimina dióxido de carbono.'},
            {aspecto: 'Circulatorio', a: 'Corazón, arterias, venas, sangre.', b: 'Lleva oxígeno y nutrientes a todo el cuerpo.'},
            {aspecto: 'Excretor', a: 'Riñones, uréteres, vejiga, uretra.', b: 'Filtra la sangre y elimina desechos en la orina.'},
            {aspecto: 'Nervioso', a: 'Cerebro, médula espinal, nervios.', b: 'Controla y coordina el cuerpo.'},
            {aspecto: 'Locomotor', a: 'Huesos, articulaciones, músculos.', b: 'Sostén y movimiento.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Correr en el recreo',
          situacion: 'Al correr, la respiración y el latido se aceleran. ¿Qué sistemas trabajan juntos?',
          explicacion: 'El locomotor mueve el cuerpo; el respiratorio toma más oxígeno; el circulatorio lo lleva a los músculos; el nervioso coordina todo.',
        },
        {tipo: 'clave', texto: 'Los riñones filtran la sangre; la vejiga solo guarda la orina.'},
      ],
    },
  },

  'egb-organos-sentidos': {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los órganos de los sentidos captan estímulos del ambiente y los envían al cerebro por los nervios. El cerebro los interpreta: ahí realmente vemos, oímos y sentimos.'},
        {
          tipo: 'comparacion',
          titulo: 'Los cinco sentidos',
          columnas: ['Órgano y partes', 'Qué capta'],
          filas: [
            {aspecto: 'Vista', a: 'Ojo: córnea, iris (el color), pupila (deja pasar la luz), cristalino (enfoca) y retina (recibe la imagen).', b: 'La luz.'},
            {aspecto: 'Oído', a: 'Oído externo (pabellón y conducto), medio (tímpano y huesecillos: martillo, yunque y estribo) e interno (caracol y canales semicirculares).', b: 'El sonido y el equilibrio.'},
            {aspecto: 'Olfato', a: 'Nariz: la pituitaria amarilla, en las fosas nasales.', b: 'Los olores.'},
            {aspecto: 'Gusto', a: 'Lengua: las papilas gustativas.', b: 'Sabores dulce, salado, ácido, amargo y umami.'},
            {aspecto: 'Tacto', a: 'Piel: receptores en la dermis.', b: 'Presión, temperatura y dolor.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La comida sin sabor',
          situacion: 'Con la nariz tapada por un resfriado, la sopa «no sabe a nada».',
          explicacion: 'El sabor de los alimentos depende del gusto y del olfato juntos: sin olfato solo se perciben los sabores básicos.',
        },
        {tipo: 'clave', texto: 'El oído no solo sirve para oír: los canales semicirculares del oído interno controlan el equilibrio.'},
      ],
    },
  },

  'egb-materia-estados': {
    abierto: true,
    minutos: {1: 7, 2: 7, 3: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Materia es todo lo que tiene masa y ocupa un lugar en el espacio. Se clasifica en sustancias puras y mezclas.'},
        {
          tipo: 'comparacion',
          titulo: 'Sustancias puras y mezclas',
          columnas: ['Qué son', 'Ejemplos'],
          filas: [
            {aspecto: 'Elemento', a: 'Sustancia pura con un solo tipo de átomo.', b: 'Oxígeno, hierro, oro.'},
            {aspecto: 'Compuesto', a: 'Sustancia pura con dos o más elementos unidos químicamente.', b: 'Agua (H₂O), sal de mesa.'},
            {aspecto: 'Mezcla homogénea', a: 'Sus componentes no se distinguen a simple vista.', b: 'Aire, agua con azúcar, bronce.'},
            {aspecto: 'Mezcla heterogénea', a: 'Sus componentes se distinguen.', b: 'Agua y aceite, arena y piedras, ensalada.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo separar una mezcla',
          puntos: [
            'Filtración: un sólido de un líquido (arena y agua).',
            'Decantación: dos líquidos que no se mezclan (agua y aceite).',
            'Evaporación: obtener el sólido disuelto (sal del agua de mar).',
            'Tamizado e imantación: sólidos de distinto tamaño, o hierro con un imán.',
          ],
        },
        {tipo: 'clave', texto: 'El agua es un compuesto, no una mezcla: sus elementos están unidos químicamente.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las propiedades de la materia sirven para describirla e identificarla. Unas dependen de la cantidad de materia y otras no.'},
        {
          tipo: 'comparacion',
          titulo: 'Generales y específicas',
          columnas: ['Qué indican', 'Ejemplos'],
          filas: [
            {aspecto: 'Generales (extensivas)', a: 'Las tiene toda la materia; dependen de la cantidad.', b: 'Masa, volumen, peso, inercia, impenetrabilidad.'},
            {aspecto: 'Específicas (intensivas)', a: 'Permiten identificar una sustancia; no dependen de la cantidad.', b: 'Densidad, punto de ebullición, color, olor, dureza, solubilidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El aceite flota',
          situacion: 'Al echar aceite en un vaso con agua, el aceite queda arriba.',
          explicacion: 'Porque el aceite tiene menor densidad que el agua. La densidad es una propiedad específica: densidad = masa ÷ volumen.',
        },
        {tipo: 'clave', texto: 'Un litro y medio litro de agua tienen distinta masa (general), pero la misma densidad (específica).'},
      ],
      3: [
        {tipo: 'texto', texto: 'La materia se presenta en estados sólido, líquido y gaseoso. Al ganar o perder calor cambia de estado, pero sigue siendo la misma sustancia: es un cambio físico.'},
        {
          tipo: 'puntos',
          titulo: 'Los estados',
          puntos: [
            'Sólido: forma y volumen propios.',
            'Líquido: volumen propio, pero toma la forma del recipiente.',
            'Gaseoso: no tiene forma ni volumen propios; ocupa todo el espacio.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los cambios de estado',
          columnas: ['De → a', 'Ejemplo'],
          filas: [
            {aspecto: 'Fusión', a: 'Sólido → líquido (gana calor).', b: 'El hielo se derrite.'},
            {aspecto: 'Solidificación', a: 'Líquido → sólido (pierde calor).', b: 'El agua se congela.'},
            {aspecto: 'Vaporización (evaporación o ebullición)', a: 'Líquido → gas.', b: 'La ropa se seca; el agua hierve.'},
            {aspecto: 'Condensación', a: 'Gas → líquido.', b: 'Gotitas en un vaso frío.'},
            {aspecto: 'Sublimación', a: 'Sólido → gas, sin pasar por líquido.', b: 'La naftalina o el hielo seco.'},
          ],
        },
        {tipo: 'clave', texto: 'La evaporación ocurre en la superficie a cualquier temperatura; la ebullición, en todo el líquido a una temperatura fija. En Quito el agua hierve a unos 90 °C, porque hay menos presión.'},
      ],
    },
  },

  'egb-atmosfera-clima-suelo': {
    abierto: true,
    minutos: {1: 7, 2: 7, 3: 7, 4: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La atmósfera es la capa de gases que rodea la Tierra: 78 % de nitrógeno, 21 % de oxígeno y pequeñas cantidades de otros gases, como el dióxido de carbono. Se divide en capas según la temperatura.'},
        {
          tipo: 'comparacion',
          titulo: 'Las capas, de abajo hacia arriba',
          columnas: ['Altura aproximada', 'Qué la caracteriza'],
          filas: [
            {aspecto: 'Troposfera', a: 'Hasta unos 12 km (más alta sobre el ecuador).', b: 'Donde vivimos y ocurren el tiempo atmosférico, las nubes y la lluvia.'},
            {aspecto: 'Estratosfera', a: 'Hasta unos 50 km.', b: 'Tiene la capa de ozono, que filtra los rayos ultravioleta.'},
            {aspecto: 'Mesosfera', a: 'Hasta unos 85 km.', b: 'La más fría; ahí se queman los meteoros.'},
            {aspecto: 'Termosfera (ionosfera)', a: 'Hasta unos 600 km.', b: 'Temperaturas muy altas; refleja ondas de radio y se forman las auroras.'},
            {aspecto: 'Exosfera', a: 'Más de 600 km.', b: 'Transición al espacio; orbitan muchos satélites.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El frío de la cumbre',
          situacion: '¿Por qué en la cumbre del Cotopaxi hace mucho más frío que en Latacunga, si el sol es el mismo?',
          explicacion: 'Porque en la troposfera la temperatura baja a medida que se sube: el aire de arriba está más lejos del suelo, que es lo que lo calienta.',
        },
        {tipo: 'clave', texto: 'Las nubes y la lluvia están en la troposfera; la capa de ozono, en la estratosfera.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El tiempo atmosférico es el estado del aire en un momento (hoy llueve); el clima es el comportamiento promedio de muchos años. El clima de un lugar depende de varios factores.'},
        {
          tipo: 'puntos',
          titulo: 'Los factores del clima',
          puntos: [
            'Latitud: cerca de la línea equinoccial llega más energía del sol y casi no hay estaciones de temperatura.',
            'Altitud: la temperatura baja unos 6 °C por cada 1000 m que se sube. Por eso hay pisos climáticos.',
            'Relieve: las montañas frenan las nubes; una ladera puede ser húmeda y la otra seca.',
            'Corrientes marinas: la corriente fría de Humboldt deja menos lluvia en la costa sur; las aguas cálidas de El Niño traen lluvias fuertes.',
            'Cercanía al mar y vegetación: moderan la temperatura y aportan humedad.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Guayaquil y Quito',
          situacion: 'Las dos están cerca de la línea equinoccial, pero Guayaquil es caluroso y Quito fresco.',
          explicacion: 'Por la altitud: Guayaquil está casi al nivel del mar y Quito a unos 2850 m.',
        },
        {tipo: 'clave', texto: 'Los elementos del clima son lo que se mide (temperatura, lluvia, humedad, viento, presión); los factores son lo que los modifica.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El suelo es la capa superficial de la Tierra donde crecen las plantas. Se forma por la descomposición de la roca y de los restos de seres vivos (humus) durante miles de años.'},
        {
          tipo: 'comparacion',
          titulo: 'Tipos de suelo',
          columnas: ['Cómo es', 'Para cultivar'],
          filas: [
            {aspecto: 'Arenoso', a: 'Granos gruesos; el agua se escurre rápido.', b: 'Poco fértil; retiene poca agua.'},
            {aspecto: 'Arcilloso', a: 'Granos muy finos; retiene mucha agua y se encharca.', b: 'Difícil de trabajar.'},
            {aspecto: 'Humífero (negro)', a: 'Mucha materia orgánica (humus).', b: 'Muy fértil: el mejor para cultivar.'},
            {aspecto: 'Pedregoso', a: 'Muchas piedras.', b: 'Poco apto.'},
            {aspecto: 'Calizo', a: 'Blanquecino, con sales de calcio; seco.', b: 'Poco fértil.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las capas del suelo (horizontes)',
          puntos: [
            'Capa superior: con humus; la más fértil.',
            'Subsuelo: con minerales y poca materia orgánica.',
            'Roca madre: la roca que, al desgastarse, forma el suelo.',
          ],
        },
        {tipo: 'clave', texto: 'Las terrazas, la rotación de cultivos y mantener la vegetación evitan la erosión del suelo en las laderas.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La Tierra tiene capas internas que conocemos por las ondas de los sismos. Por fuera la rodean la atmósfera, la hidrosfera (el agua) y la biosfera (los seres vivos).'},
        {
          tipo: 'comparacion',
          titulo: 'Las capas internas',
          columnas: ['Cómo es', 'Dato clave'],
          filas: [
            {aspecto: 'Corteza', a: 'Sólida y delgada: continental (más gruesa) y oceánica (más delgada).', b: 'Donde vivimos.'},
            {aspecto: 'Manto', a: 'Roca muy caliente que fluye lentamente.', b: 'La capa más grande, hasta unos 2900 km.'},
            {aspecto: 'Núcleo', a: 'Hierro y níquel: el externo es líquido y el interno, sólido.', b: 'El más caliente; genera el campo magnético.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Como un durazno',
          situacion: '¿Con qué fruta se puede explicar la estructura de la Tierra a los niños?',
          explicacion: 'Con un durazno: la cáscara delgada es la corteza, la pulpa el manto y la pepa el núcleo.',
        },
        {tipo: 'clave', texto: 'De afuera hacia adentro: corteza, manto y núcleo. La corteza es la capa más delgada.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AN = 'egb-clasificacion-animales';
const PL = 'egb-plantas';
const EC = 'egb-ecosistemas';
const SC = 'egb-sistemas-cuerpo';
const OS = 'egb-organos-sentidos';
const MA = 'egb-materia-estados';
const AT = 'egb-atmosfera-clima-suelo';

export const PREGUNTAS_NATURALES: Pregunta[] = [
  // ── Clasificación de los animales
  q('n-an-01', `${AN}-1`, D, 1, 'Una mariquita tiene 6 patas articuladas. ¿A qué grupo pertenece?', ['Insectos', 'Arácnidos', 'Moluscos', 'Anélidos'], 0, [
    'Correcto: los insectos tienen 6 patas y cuerpo en cabeza, tórax y abdomen.',
    'Los arácnidos tienen 8 patas.',
    'Los moluscos tienen cuerpo blando, sin patas articuladas.',
    'Los anélidos son gusanos anillados.',
  ]),
  q('n-an-02', `${AN}-1`, PP, 2, 'El caracol, el pulpo y la concha prieta pertenecen a los ____.', ['moluscos', 'artrópodos', 'equinodermos', 'cnidarios'], 0, [
    'Correcto: tienen cuerpo blando, muchas veces con concha.',
    'Los artrópodos tienen patas articuladas.',
    'Los equinodermos tienen piel con espinas.',
    'Los cnidarios tienen tentáculos urticantes.',
  ], {formato: 'completamiento'}),
  q('n-an-03', `${AN}-1`, PP, 2, 'Relaciona cada animal con su grupo de invertebrados.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: medusa-cnidario, cangrejo-crustáceo, lombriz de tierra-anélido, erizo de mar-equinodermo.',
    'La medusa es cnidario; el cangrejo, crustáceo.',
    'El cangrejo es crustáceo; la lombriz, anélido.',
    'La lombriz es anélido; el erizo, equinodermo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Medusa', 'Cangrejo', 'Lombriz de tierra', 'Erizo de mar'], derecha: ['Anélido', 'Cnidario', 'Equinodermo', 'Crustáceo']}, solucion: [1, 3, 0, 2]}),
  q('n-an-04', `${AN}-1`, PP, 2, '¿Qué tienen en común todos los artrópodos?', ['Patas articuladas y exoesqueleto', 'Columna vertebral', 'Cuerpo blando sin protección', 'Ocho patas'], 0, [
    'Correcto: insectos, arácnidos, crustáceos y miriápodos los tienen.',
    'Son invertebrados.',
    'Tienen un exoesqueleto que los protege.',
    'Solo los arácnidos tienen ocho patas.',
  ]),
  q('n-an-05', `${AN}-2`, D, 2, 'El delfín respira por pulmones, tiene crías vivas y las alimenta con leche. Es un ____.', ['mamífero', 'pez', 'anfibio', 'reptil'], 0, [
    'Correcto: aunque vive en el mar, es mamífero.',
    'Los peces respiran por branquias.',
    'Los anfibios tienen piel húmeda y metamorfosis.',
    'Los reptiles tienen escamas y ponen huevos.',
  ], {formato: 'completamiento'}),
  q('n-an-06', `${AN}-2`, D, 2, '¿Qué clase de vertebrados pasa por metamorfosis y respira por branquias de larva y por pulmones y piel de adulto?', ['Anfibios', 'Reptiles', 'Peces', 'Aves'], 0, [
    'Correcto: como la rana, que nace renacuajo.',
    'Los reptiles respiran por pulmones toda su vida.',
    'Los peces respiran por branquias toda su vida.',
    'Las aves respiran por pulmones.',
  ]),
  q('n-an-07', `${AN}-2`, PP, 2, 'Relaciona cada vertebrado con su cubierta.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: cóndor-plumas, iguana-escamas duras, rana-piel desnuda y húmeda, llama-pelo.',
    'El cóndor tiene plumas; la iguana, escamas.',
    'La iguana tiene escamas; la rana, piel desnuda.',
    'La rana tiene piel desnuda; la llama, pelo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cóndor', 'Iguana', 'Rana', 'Llama'], derecha: ['Escamas duras', 'Pelo', 'Plumas', 'Piel desnuda y húmeda']}, solucion: [2, 0, 3, 1]}),
  q('n-an-08', `${AN}-2`, PP, 1, 'Los animales que nacen de huevos puestos fuera del cuerpo de la madre son ____.', ['ovíparos', 'vivíparos', 'herbívoros', 'mamíferos'], 0, [
    'Correcto: como las aves y la mayoría de reptiles.',
    'Los vivíparos se desarrollan dentro de la madre.',
    'Herbívoro se refiere a la alimentación.',
    'Casi todos los mamíferos son vivíparos.',
  ], {formato: 'completamiento'}),
  q('n-an-09', `${AN}-2`, PP, 2, '¿Cuáles de estos animales son mamíferos?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: murciélago, ballena y oso de anteojos.',
    'El pingüino es un ave.',
    'El pingüino es un ave.',
    'El pingüino es un ave.',
  ], {formato: 'seleccion', elementos: ['Murciélago', 'Pingüino de Galápagos', 'Ballena jorobada', 'Oso de anteojos'], solucion: [0, 2, 3]}),
  q('n-an-10', `${AN}-1`, PP, 2, 'Un animal de cuerpo alargado, blando y dividido en anillos, que vive en el suelo húmedo, es un ____.', ['anélido', 'nematodo', 'molusco', 'insecto'], 0, [
    'Correcto: como la lombriz de tierra.',
    'Los nematodos son gusanos redondos sin anillos.',
    'Los moluscos no tienen el cuerpo anillado.',
    'Los insectos tienen 6 patas.',
  ], {formato: 'completamiento'}),

  // ── Plantas
  q('n-pl-01', `${PL}-1`, D, 2, '¿Qué necesita una planta para hacer la fotosíntesis?', ['Luz, agua y dióxido de carbono', 'Oxígeno y oscuridad', 'Solo agua', 'Tierra y oxígeno'], 0, [
    'Correcto: con ellos fabrica glucosa y libera oxígeno.',
    'El oxígeno es lo que libera, y sin luz no hay fotosíntesis.',
    'El agua sola no basta.',
    'El oxígeno es un producto, no un ingrediente.',
  ]),
  q('n-pl-02', `${PL}-1`, PP, 2, 'Ordena el camino del agua en la planta.', ['2, 1, 3', '1, 2, 3', '3, 1, 2', '2, 3, 1'], 0, [
    'Correcto: la raíz la absorbe, sube por el tallo y llega a las hojas.',
    'El agua entra por la raíz, no por el tallo.',
    'Las hojas no absorben el agua del suelo.',
    'El tallo está entre la raíz y las hojas.',
  ], {formato: 'ordenamiento', elementos: ['Sube por el tallo', 'La raíz absorbe el agua', 'Llega a las hojas'], solucion: [1, 0, 2]}),
  q('n-pl-03', `${PL}-1`, PP, 2, 'Sembrar un pedazo de tallo de yuca para obtener una planta nueva es reproducción ____.', ['asexual', 'sexual', 'por esporas', 'por semillas'], 0, [
    'Correcto: la planta nueva sale de una parte de otra, sin flores.',
    'La sexual necesita la flor y la fecundación.',
    'Las esporas son de musgos y helechos.',
    'No se usó una semilla.',
  ], {formato: 'completamiento'}),
  q('n-pl-04', `${PL}-1`, PP, 2, '¿Cuándo respiran las plantas?', ['De día y de noche', 'Solo de noche', 'Solo de día', 'Nunca: solo hacen fotosíntesis'], 0, [
    'Correcto: la respiración es continua; la fotosíntesis, solo con luz.',
    'También respiran de día.',
    'También respiran de noche.',
    'Respiran como todos los seres vivos.',
  ]),
  q('n-pl-05', `${PL}-1`, PP, 2, 'Relaciona cada parte de la flor con su función.', ['1b, 2a, 3c', '1a, 2b, 3c', '1b, 2c, 3a', '1c, 2a, 3b'], 0, [
    'Correcto: estambre-produce polen, pistilo-tiene el ovario con los óvulos, pétalos-atraen a los polinizadores.',
    'El estambre produce el polen; el pistilo contiene los óvulos.',
    'El pistilo contiene los óvulos; los pétalos atraen polinizadores.',
    'El estambre produce el polen.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Estambre', 'Pistilo', 'Pétalos'], derecha: ['Tiene el ovario con los óvulos', 'Produce el polen', 'Atraen a los polinizadores']}, solucion: [1, 0, 2]}),
  q('n-pl-06', `${PL}-2`, D, 2, 'El helecho se reproduce por ____.', ['esporas', 'semillas', 'frutos', 'flores'], 0, [
    'Correcto: es una planta sin semillas.',
    'No forma semillas.',
    'No forma frutos.',
    'No tiene flores.',
  ], {formato: 'completamiento'}),
  q('n-pl-07', `${PL}-2`, D, 2, '¿Qué plantas tienen flores y semillas dentro de un fruto?', ['Angiospermas', 'Gimnospermas', 'Musgos', 'Helechos'], 0, [
    'Correcto: como el naranjo o el maíz.',
    'Las gimnospermas tienen semillas sin fruto.',
    'Los musgos no tienen flores ni semillas.',
    'Los helechos no tienen flores ni semillas.',
  ]),
  q('n-pl-08', `${PL}-2`, PP, 2, 'Relaciona cada planta con su tipo de tallo.', ['1b, 2c, 3a', '1a, 2b, 3c', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: cilantro-hierba, rosal-arbusto, eucalipto-árbol.',
    'El cilantro es una hierba de tallo blando.',
    'El rosal es arbusto; el eucalipto, árbol.',
    'El cilantro no es árbol.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cilantro', 'Rosal', 'Eucalipto'], derecha: ['Árbol', 'Hierba', 'Arbusto']}, solucion: [1, 2, 0]}),
  q('n-pl-09', `${PL}-2`, PP, 2, 'El pino tiene semillas en conos, pero no tiene frutos. Es una ____.', ['gimnosperma', 'angiosperma', 'briofita', 'planta sin semillas'], 0, [
    'Correcto: semilla desnuda, sin fruto.',
    'Las angiospermas forman frutos.',
    'Las briofitas son los musgos.',
    'Sí tiene semillas.',
  ], {formato: 'completamiento'}),
  q('n-pl-10', `${PL}-2`, PP, 1, '¿Cuáles son plantas con semillas?', ['2, 3 y 4', '1 y 2', '1, 3 y 4', '1 y 4'], 0, [
    'Correcto: maíz, pino y fréjol tienen semillas.',
    'El musgo se reproduce por esporas.',
    'El musgo no tiene semillas.',
    'El musgo no tiene semillas.',
  ], {formato: 'seleccion', elementos: ['Musgo', 'Maíz', 'Pino', 'Fréjol'], solucion: [1, 2, 3]}),

  // ── Ecosistemas
  q('n-ec-01', `${EC}-1`, D, 1, 'En la cadena «paja → conejo → lobo de páramo», el conejo es ____.', ['consumidor primario', 'productor', 'consumidor secundario', 'descomponedor'], 0, [
    'Correcto: es herbívoro, come al productor.',
    'El productor es la paja.',
    'El consumidor secundario es el lobo.',
    'Los descomponedores son hongos y bacterias.',
  ], {formato: 'completamiento'}),
  q('n-ec-02', `${EC}-1`, PP, 2, '¿Qué papel cumplen los hongos y las bacterias en una cadena trófica?', ['Descomponen los restos y devuelven nutrientes al suelo', 'Producen alimento con la luz', 'Cazan a los herbívoros', 'Son consumidores primarios'], 0, [
    'Correcto: cierran el ciclo de la materia.',
    'Eso lo hacen las plantas.',
    'No son depredadores.',
    'No comen plantas vivas.',
  ]),
  q('n-ec-03', `${EC}-1`, PP, 2, 'Ordena la cadena trófica.', ['3, 1, 2', '1, 3, 2', '3, 2, 1', '2, 1, 3'], 0, [
    'Correcto: pasto, venado y puma.',
    'El productor (pasto) va primero.',
    'El venado come pasto, y el puma al venado.',
    'El puma es el último eslabón.',
  ], {formato: 'ordenamiento', elementos: ['Venado', 'Puma', 'Pasto'], solucion: [2, 0, 1]}),
  q('n-ec-04', `${EC}-1`, PP, 2, 'Si desaparecen los lobos de un páramo, lo más probable es que ____.', ['aumenten los conejos y disminuya la paja', 'disminuyan los conejos', 'aumente la paja', 'no cambie nada'], 0, [
    'Correcto: sin depredador, los herbívoros crecen y consumen más plantas.',
    'Al no tener depredador, aumentan.',
    'La paja disminuye porque hay más conejos comiéndola.',
    'En una cadena todos los eslabones se afectan.',
  ], {formato: 'completamiento'}),
  q('n-ec-05', `${EC}-2`, D, 2, 'El colibrí toma el néctar de una flor y, al hacerlo, la poliniza. ¿Qué relación es?', ['Mutualismo', 'Parasitismo', 'Comensalismo', 'Depredación'], 0, [
    'Correcto: los dos se benefician.',
    'En el parasitismo uno se perjudica.',
    'En el comensalismo uno no recibe beneficio.',
    'El colibrí no se come a la planta.',
  ]),
  q('n-ec-06', `${EC}-2`, D, 2, 'Las abejas de una colmena se reparten el trabajo: reina, obreras y zánganos. Es una relación ____.', ['intraespecífica social', 'interespecífica de mutualismo', 'de parasitismo', 'de competencia entre especies'], 0, [
    'Correcto: misma especie, con división del trabajo.',
    'Interespecífica sería entre especies distintas.',
    'Nadie se perjudica.',
    'Todas son de la misma especie.',
  ], {formato: 'completamiento'}),
  q('n-ec-07', `${EC}-2`, PP, 2, 'Relaciona cada caso con su tipo de relación.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: garrapata en el perro-parasitismo, puma y venado-depredación, orquídea sobre el árbol-comensalismo, banco de sardinas-gregaria.',
    'La garrapata es parásita; el puma, depredador.',
    'El puma es depredador; la orquídea, comensal.',
    'La orquídea es comensal; las sardinas forman una asociación gregaria.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Garrapata en un perro', 'Puma que caza un venado', 'Orquídea que vive sobre un árbol', 'Banco de sardinas'], derecha: ['Depredación', 'Gregaria (intraespecífica)', 'Parasitismo', 'Comensalismo']}, solucion: [2, 0, 3, 1]}),
  q('n-ec-08', `${EC}-2`, PP, 2, '¿Qué diferencia una relación intraespecífica de una interespecífica?', ['La intraespecífica es entre individuos de la misma especie; la interespecífica, entre especies distintas', 'La intraespecífica siempre es perjudicial', 'La interespecífica solo ocurre en el mar', 'No hay diferencia'], 0, [
    'Correcto: lo decide si son de la misma especie o no.',
    'Muchas intraespecíficas son de cooperación.',
    'Ocurren en todos los ecosistemas.',
    'Sí hay diferencia.',
  ]),
  q('n-ec-09', `${EC}-2`, PP, 2, 'Dos plantas de distinta especie crecen juntas y se quitan la luz y el agua. Es ____.', ['competencia interespecífica', 'mutualismo', 'comensalismo', 'una relación familiar'], 0, [
    'Correcto: ambas se perjudican al disputar recursos.',
    'En el mutualismo ambas ganan.',
    'En el comensalismo una gana y la otra no se afecta.',
    'Son de especies distintas.',
  ], {formato: 'completamiento'}),
  q('n-ec-10', `${EC}-1`, PP, 2, 'En una cadena trófica, ¿de dónde viene al inicio toda la energía?', ['Del sol', 'Del suelo', 'De los carnívoros', 'De los descomponedores'], 0, [
    'Correcto: los productores la captan con la fotosíntesis.',
    'El suelo aporta nutrientes, no la energía inicial.',
    'Los carnívoros la reciben al final.',
    'Los descomponedores reciclan materia.',
  ]),

  // ── Sistemas del cuerpo humano
  q('n-sc-01', `${SC}-1`, D, 1, '¿Qué órgano filtra la sangre y forma la orina?', ['El riñón', 'La vejiga', 'El estómago', 'El hígado'], 0, [
    'Correcto: es el órgano principal del sistema excretor.',
    'La vejiga solo guarda la orina.',
    'El estómago digiere los alimentos.',
    'El hígado produce bilis, entre otras funciones.',
  ]),
  q('n-sc-02', `${SC}-1`, D, 2, 'Relaciona cada órgano con su sistema.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: corazón-circulatorio, pulmones-respiratorio, estómago-digestivo, cerebro-nervioso.',
    'El corazón es circulatorio; los pulmones, respiratorio.',
    'Los pulmones son del respiratorio; el estómago, del digestivo.',
    'El estómago es digestivo; el cerebro, nervioso.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Corazón', 'Pulmones', 'Estómago', 'Cerebro'], derecha: ['Digestivo', 'Circulatorio', 'Nervioso', 'Respiratorio']}, solucion: [1, 3, 0, 2]}),
  q('n-sc-03', `${SC}-1`, D, 2, 'El sistema que lleva el oxígeno y los nutrientes a todas las células es el ____.', ['circulatorio', 'digestivo', 'excretor', 'locomotor'], 0, [
    'Correcto: la sangre los transporta impulsada por el corazón.',
    'El digestivo obtiene los nutrientes, pero no los reparte.',
    'El excretor elimina desechos.',
    'El locomotor permite el movimiento.',
  ], {formato: 'completamiento'}),
  q('n-sc-04', `${SC}-1`, PP, 2, '¿Cuáles son órganos del sistema digestivo?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: esófago, intestino delgado e hígado.',
    'Los riñones son del sistema excretor.',
    'Los riñones son del sistema excretor.',
    'Los riñones son del sistema excretor.',
  ], {formato: 'seleccion', elementos: ['Esófago', 'Intestino delgado', 'Riñones', 'Hígado'], solucion: [0, 1, 3]}),
  q('n-sc-05', `${SC}-1`, PP, 2, 'Al correr se acelera la respiración. ¿Para qué?', ['Para llevar más oxígeno a los músculos que trabajan', 'Para digerir más rápido', 'Para producir más orina', 'Para enfriar los pulmones'], 0, [
    'Correcto: los músculos necesitan más oxígeno para obtener energía.',
    'La digestión no se acelera al correr.',
    'Correr no busca producir orina.',
    'El propósito es llevar oxígeno.',
  ]),
  q('n-sc-06', `${SC}-1`, PP, 1, 'Los huesos, las articulaciones y los músculos forman el sistema ____.', ['locomotor', 'nervioso', 'circulatorio', 'excretor'], 0, [
    'Correcto: permite el sostén y el movimiento.',
    'El nervioso está formado por cerebro, médula y nervios.',
    'El circulatorio, por corazón, vasos y sangre.',
    'El excretor, por riñones y vías urinarias.',
  ], {formato: 'completamiento'}),
  q('n-sc-07', `${SC}-1`, PP, 2, 'Ordena el recorrido de la orina.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: riñones, uréteres, vejiga y uretra.',
    'La orina se forma en los riñones.',
    'De los riñones baja por los uréteres a la vejiga.',
    'La uretra la saca al exterior al final.',
  ], {formato: 'ordenamiento', elementos: ['Vejiga', 'Riñones', 'Uretra', 'Uréteres'], solucion: [1, 3, 0, 2]}),
  q('n-sc-08', `${SC}-1`, PP, 2, '¿Qué órgano coordina y controla todo el cuerpo?', ['El cerebro', 'El corazón', 'El estómago', 'Los pulmones'], 0, [
    'Correcto: es el centro del sistema nervioso.',
    'El corazón bombea la sangre.',
    'El estómago digiere.',
    'Los pulmones intercambian gases.',
  ]),
  q('n-sc-09', `${SC}-1`, PP, 2, 'Los nutrientes de los alimentos pasan a la sangre en el ____.', ['intestino delgado', 'esófago', 'estómago', 'intestino grueso'], 0, [
    'Correcto: ahí se absorben.',
    'El esófago solo transporta el alimento.',
    'El estómago digiere, pero absorbe muy poco.',
    'El intestino grueso absorbe sobre todo agua.',
  ], {formato: 'completamiento'}),
  q('n-sc-10', `${SC}-1`, PP, 3, 'Para respirar, digerir y moverse, ¿qué afirmación es correcta?', ['Los sistemas trabajan coordinados entre sí', 'Cada sistema funciona solo, sin los demás', 'Solo el sistema nervioso trabaja', 'El sistema digestivo controla a los demás'], 0, [
    'Correcto: por ejemplo, el circulatorio reparte lo que obtienen el digestivo y el respiratorio.',
    'Ningún sistema trabaja aislado.',
    'Todos los sistemas trabajan.',
    'El control lo ejerce el sistema nervioso.',
  ]),

  // ── Órganos de los sentidos
  q('n-os-01', `${OS}-1`, D, 2, '¿Qué parte del ojo recibe la imagen y la envía al cerebro por el nervio óptico?', ['La retina', 'El iris', 'La córnea', 'La pupila'], 0, [
    'Correcto: tiene las células sensibles a la luz.',
    'El iris da el color al ojo y regula la pupila.',
    'La córnea es la capa transparente del frente.',
    'La pupila es el orificio por donde entra la luz.',
  ]),
  q('n-os-02', `${OS}-1`, D, 2, 'Además de oír, el oído interno controla el ____.', ['equilibrio', 'olfato', 'gusto', 'tacto'], 0, [
    'Correcto: lo hacen los canales semicirculares.',
    'El olfato está en la nariz.',
    'El gusto está en la lengua.',
    'El tacto está en la piel.',
  ], {formato: 'completamiento'}),
  q('n-os-03', `${OS}-1`, D, 2, 'Relaciona cada sentido con su receptor.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: gusto-papilas gustativas, olfato-pituitaria, vista-retina, oído-caracol.',
    'El gusto tiene papilas; el olfato, la pituitaria.',
    'El olfato usa la pituitaria; la vista, la retina.',
    'La vista usa la retina; el oído, el caracol.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Gusto', 'Olfato', 'Vista', 'Oído'], derecha: ['Retina', 'Papilas gustativas', 'Caracol', 'Pituitaria amarilla']}, solucion: [1, 3, 0, 2]}),
  q('n-os-04', `${OS}-1`, PP, 2, 'Ordena las partes del oído por donde pasa el sonido.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: pabellón, conducto auditivo, tímpano y huesecillos.',
    'El sonido entra primero por el pabellón.',
    'El conducto auditivo va antes del tímpano.',
    'Los huesecillos van después del tímpano.',
  ], {formato: 'ordenamiento', elementos: ['Tímpano', 'Pabellón de la oreja', 'Huesecillos', 'Conducto auditivo'], solucion: [1, 3, 0, 2]}),
  q('n-os-05', `${OS}-1`, PP, 2, 'Con un fuerte resfriado la comida «no sabe a nada» porque ____.', ['el sabor depende también del olfato', 'la lengua deja de funcionar', 'el oído controla el gusto', 'la piel siente el sabor'], 0, [
    'Correcto: gusto y olfato trabajan juntos.',
    'La lengua sigue funcionando: percibe los sabores básicos.',
    'El oído no interviene en el gusto.',
    'La piel siente presión, temperatura y dolor.',
  ], {formato: 'completamiento'}),
  q('n-os-06', `${OS}-1`, PP, 2, '¿Qué parte del ojo cambia de tamaño para dejar pasar más o menos luz?', ['La pupila', 'La retina', 'El nervio óptico', 'El cristalino'], 0, [
    'Correcto: se agranda en la oscuridad y se achica con mucha luz.',
    'La retina recibe la imagen.',
    'El nervio óptico lleva la información al cerebro.',
    'El cristalino enfoca la imagen.',
  ]),
  q('n-os-07', `${OS}-1`, PP, 1, 'Los receptores del tacto están en la ____.', ['piel', 'lengua', 'retina', 'nariz'], 0, [
    'Correcto: en la dermis captan presión, temperatura y dolor.',
    'La lengua es del gusto.',
    'La retina es de la vista.',
    'La nariz es del olfato.',
  ], {formato: 'completamiento'}),
  q('n-os-08', `${OS}-1`, PP, 2, '¿Cuáles son partes del oído medio?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: martillo, yunque y estribo.',
    'El caracol pertenece al oído interno.',
    'El caracol es del oído interno.',
    'El caracol es del oído interno.',
  ], {formato: 'seleccion', elementos: ['Martillo', 'Yunque', 'Caracol', 'Estribo'], solucion: [0, 1, 3]}),
  q('n-os-09', `${OS}-1`, PP, 2, '¿Dónde se interpretan realmente las imágenes, los sonidos y los olores?', ['En el cerebro', 'En los ojos y los oídos', 'En el corazón', 'En la piel'], 0, [
    'Correcto: los órganos captan; el cerebro interpreta.',
    'Los órganos de los sentidos solo captan los estímulos.',
    'El corazón bombea sangre.',
    'La piel es un órgano del tacto.',
  ]),
  q('n-os-10', `${OS}-1`, PP, 2, 'Un niño acerca la mano a la estufa y siente el calor. ¿Qué sentido actuó?', ['El tacto', 'La vista', 'El oído', 'El gusto'], 0, [
    'Correcto: la piel tiene receptores de temperatura.',
    'La vista capta la luz.',
    'El oído capta sonidos.',
    'El gusto capta sabores.',
  ]),

  // ── Materia
  q('n-ma-01', `${MA}-1`, D, 2, 'El agua con azúcar bien disuelta es una ____.', ['mezcla homogénea', 'mezcla heterogénea', 'sustancia pura', 'elemento'], 0, [
    'Correcto: no se distinguen sus componentes a simple vista.',
    'En la heterogénea se ven los componentes.',
    'Tiene dos sustancias: es mezcla.',
    'No es un solo tipo de átomo.',
  ], {formato: 'completamiento'}),
  q('n-ma-02', `${MA}-1`, PP, 2, '¿Qué método separa el aceite del agua?', ['Decantación', 'Filtración', 'Imantación', 'Tamizado'], 0, [
    'Correcto: no se mezclan y se separan por densidad.',
    'La filtración separa un sólido de un líquido.',
    'La imantación separa materiales con hierro.',
    'El tamizado separa sólidos de distinto tamaño.',
  ]),
  q('n-ma-03', `${MA}-1`, PP, 2, 'Relaciona cada ejemplo con su clase de materia.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: oro-elemento, agua-compuesto, aire-mezcla homogénea, arena con piedras-mezcla heterogénea.',
    'El oro es un elemento; el agua, un compuesto.',
    'El agua es compuesto; el aire, mezcla homogénea.',
    'El aire es mezcla homogénea; la arena con piedras, heterogénea.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Oro', 'Agua', 'Aire', 'Arena con piedras'], derecha: ['Mezcla homogénea', 'Elemento', 'Mezcla heterogénea', 'Compuesto']}, solucion: [1, 3, 0, 2]}),
  q('n-ma-04', `${MA}-1`, PP, 2, 'Para obtener la sal del agua de mar se usa la ____.', ['evaporación', 'decantación', 'imantación', 'filtración'], 0, [
    'Correcto: el agua se evapora y la sal queda.',
    'La sal está disuelta: no se separa por decantación.',
    'La sal no es atraída por un imán.',
    'La sal disuelta pasa por el filtro.',
  ], {formato: 'completamiento'}),
  q('n-ma-05', `${MA}-2`, D, 2, '¿Cuál es una propiedad específica, útil para identificar una sustancia?', ['La densidad', 'La masa', 'El volumen', 'El peso'], 0, [
    'Correcto: no depende de la cantidad de materia.',
    'La masa depende de la cantidad.',
    'El volumen depende de la cantidad.',
    'El peso depende de la cantidad y de la gravedad.',
  ]),
  q('n-ma-06', `${MA}-2`, PP, 2, 'El aceite flota sobre el agua porque tiene ____.', ['menor densidad', 'mayor masa', 'mayor volumen', 'más color'], 0, [
    'Correcto: lo menos denso queda arriba.',
    'La masa total no decide quién flota.',
    'El volumen tampoco lo decide.',
    'El color no influye.',
  ], {formato: 'completamiento'}),
  q('n-ma-07', `${MA}-2`, PP, 2, '¿Cuáles son propiedades generales de la materia?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: masa, volumen e impenetrabilidad las tiene toda la materia.',
    'El punto de ebullición es una propiedad específica.',
    'El punto de ebullición es específica.',
    'El punto de ebullición es específica.',
  ], {formato: 'seleccion', elementos: ['Masa', 'Volumen', 'Punto de ebullición', 'Impenetrabilidad'], solucion: [0, 1, 3]}),
  q('n-ma-08', `${MA}-3`, D, 2, 'El paso de sólido a gas sin pasar por líquido, como ocurre con la naftalina, se llama ____.', ['sublimación', 'fusión', 'condensación', 'solidificación'], 0, [
    'Correcto: pasa directo de sólido a gas.',
    'La fusión es de sólido a líquido.',
    'La condensación es de gas a líquido.',
    'La solidificación es de líquido a sólido.',
  ], {formato: 'completamiento'}),
  q('n-ma-09', `${MA}-3`, PP, 2, 'Las gotitas que aparecen afuera de un vaso con agua helada se forman por ____.', ['condensación del vapor del aire', 'filtración del agua del vaso', 'evaporación', 'fusión del vidrio'], 0, [
    'Correcto: el vapor del aire se enfría al tocar el vaso y se vuelve líquido.',
    'El vidrio no deja pasar el agua.',
    'La evaporación es de líquido a gas.',
    'El vidrio no se funde.',
  ], {formato: 'completamiento'}),
  q('n-ma-10', `${MA}-3`, PP, 2, 'Relaciona cada cambio de estado con su ejemplo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: fusión-hielo que se derrite, solidificación-agua que se congela, vaporización-ropa que se seca, condensación-vaso frío que «suda».',
    'La fusión es el hielo que se derrite; la solidificación, el agua que se congela.',
    'La solidificación es congelar; la vaporización, la ropa que se seca.',
    'La vaporización es la ropa que se seca; la condensación, el vaso frío.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Fusión', 'Solidificación', 'Vaporización', 'Condensación'], derecha: ['El agua se congela en el congelador', 'Se empaña un vaso con agua fría', 'Se derrite un helado', 'Se seca la ropa al sol']}, solucion: [2, 0, 3, 1]}),
  q('n-ma-11', `${MA}-3`, PP, 3, '¿Por qué en Quito el agua hierve a unos 90 °C y no a 100 °C?', ['Porque a esa altura la presión del aire es menor', 'Porque el agua de Quito es distinta', 'Porque hace más frío', 'Porque las ollas son diferentes'], 0, [
    'Correcto: con menos presión, el agua hierve a menor temperatura.',
    'Es la misma sustancia.',
    'El frío no cambia la temperatura de ebullición.',
    'La olla no cambia el punto de ebullición.',
  ]),

  // ── Atmósfera, clima, suelo y estructura de la Tierra
  q('n-at-01', `${AT}-1`, D, 2, '¿En qué capa de la atmósfera se forman las nubes y llueve?', ['Troposfera', 'Estratosfera', 'Mesosfera', 'Exosfera'], 0, [
    'Correcto: es la capa más baja, donde ocurre el tiempo atmosférico.',
    'En la estratosfera está la capa de ozono.',
    'En la mesosfera se queman los meteoros.',
    'La exosfera es la transición al espacio.',
  ]),
  q('n-at-02', `${AT}-1`, PP, 2, 'La capa de ozono, que filtra los rayos ultravioleta, está en la ____.', ['estratosfera', 'troposfera', 'termosfera', 'exosfera'], 0, [
    'Correcto: entre unos 12 y 50 km de altura.',
    'En la troposfera ocurre el tiempo atmosférico.',
    'En la termosfera se forman las auroras.',
    'La exosfera es la capa más externa.',
  ], {formato: 'completamiento'}),
  q('n-at-03', `${AT}-1`, PP, 2, 'Ordena las capas de la atmósfera desde la superficie hacia arriba.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: troposfera, estratosfera, mesosfera y termosfera.',
    'La troposfera es la más baja.',
    'La estratosfera está debajo de la mesosfera.',
    'La termosfera está sobre la mesosfera.',
  ], {formato: 'ordenamiento', elementos: ['Mesosfera', 'Troposfera', 'Termosfera', 'Estratosfera'], solucion: [1, 3, 0, 2]}),
  q('n-at-04', `${AT}-2`, D, 2, 'Guayaquil y Quito están cerca de la línea equinoccial, pero Quito es mucho más fresco. ¿Qué factor lo explica?', ['La altitud', 'La latitud', 'Las corrientes marinas', 'La vegetación'], 0, [
    'Correcto: la temperatura baja unos 6 °C por cada 1000 m.',
    'Las dos tienen casi la misma latitud.',
    'Las corrientes influyen en la costa, pero no explican esta diferencia.',
    'La vegetación no explica una diferencia tan grande.',
  ]),
  q('n-at-05', `${AT}-2`, PP, 2, 'La corriente fría de Humboldt hace que la costa sur de Ecuador tenga ____.', ['menos lluvias', 'nieve', 'más lluvias todo el año', 'temperaturas de páramo'], 0, [
    'Correcto: el agua fría reduce la evaporación y las lluvias.',
    'En la costa no nieva.',
    'Es lo contrario: reduce las lluvias.',
    'Enfría un poco el clima, pero no a ese extremo.',
  ], {formato: 'completamiento'}),
  q('n-at-06', `${AT}-2`, PP, 2, '¿Qué diferencia hay entre tiempo atmosférico y clima?', ['El tiempo es el estado del aire en un momento; el clima, el promedio de muchos años', 'Son lo mismo', 'El clima cambia cada hora', 'El tiempo solo se mide en la costa'], 0, [
    'Correcto: «hoy llueve» es tiempo; «es una zona lluviosa» es clima.',
    'Son conceptos distintos.',
    'El clima es estable en el largo plazo.',
    'El tiempo se mide en todas partes.',
  ]),
  q('n-at-07', `${AT}-3`, D, 2, '¿Qué tipo de suelo es el más fértil para cultivar?', ['Humífero (negro)', 'Arenoso', 'Pedregoso', 'Calizo'], 0, [
    'Correcto: tiene mucha materia orgánica.',
    'El arenoso retiene poca agua y pocos nutrientes.',
    'El pedregoso tiene pocas partículas finas.',
    'El calizo es seco y poco fértil.',
  ]),
  q('n-at-08', `${AT}-3`, PP, 2, 'Un suelo de granos muy finos que retiene mucha agua y se encharca es ____.', ['arcilloso', 'arenoso', 'humífero', 'pedregoso'], 0, [
    'Correcto: sus partículas finas guardan el agua.',
    'El arenoso deja escurrir el agua.',
    'El humífero es rico en materia orgánica.',
    'El pedregoso tiene muchas piedras.',
  ], {formato: 'completamiento'}),
  q('n-at-09', `${AT}-3`, PP, 2, '¿Qué práctica ayuda a evitar la erosión del suelo en las laderas de la Sierra?', ['Construir terrazas y mantener la vegetación', 'Quemar los rastrojos', 'Arar a favor de la pendiente', 'Talar los árboles'], 0, [
    'Correcto: frenan el agua de la lluvia y sujetan el suelo.',
    'La quema deja el suelo desprotegido.',
    'Arar a favor de la pendiente aumenta la erosión.',
    'Sin árboles el suelo se erosiona más.',
  ]),
  q('n-at-10', `${AT}-4`, D, 2, 'Ordena las capas internas de la Tierra desde la superficie hacia el centro.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: corteza, manto y núcleo.',
    'La corteza es la capa externa.',
    'El manto está entre la corteza y el núcleo.',
    'El núcleo es la capa central.',
  ], {formato: 'ordenamiento', elementos: ['Núcleo', 'Corteza', 'Manto'], solucion: [1, 2, 0]}),
  q('n-at-11', `${AT}-4`, PP, 2, '¿Qué capa de la Tierra genera el campo magnético?', ['El núcleo, por su hierro y níquel', 'La corteza', 'La atmósfera', 'La hidrosfera'], 0, [
    'Correcto: el movimiento del núcleo externo líquido lo produce.',
    'La corteza no genera el campo magnético.',
    'La atmósfera es la capa de gases.',
    'La hidrosfera es el agua del planeta.',
  ]),
  q('n-at-12', `${AT}-4`, PP, 1, 'La capa más delgada de la Tierra, donde vivimos, es la ____.', ['corteza', 'manto', 'núcleo externo', 'núcleo interno'], 0, [
    'Correcto: es la cáscara de la Tierra.',
    'El manto es la capa más grande.',
    'El núcleo externo es líquido y está muy adentro.',
    'El núcleo interno es el centro.',
  ], {formato: 'completamiento'}),
];
