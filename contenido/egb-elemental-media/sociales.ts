import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// EGB 2.º a 7.º · Ciencias Sociales (ficha, sección 4.2.4, págs. 8 y 9): las lecciones y las preguntas de los 10 temas.
// Escrito a partir de los subtemas de la ficha y de la Constitución de 2008: lo revisa el docente experto.

export const LECCIONES_SOCIALES: Record<string, TemaAbierto> = {
  'egb-epoca-aborigen': {
    abierto: true,
    minutos: {1: 7, 2: 8, 3: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los primeros pobladores llegaron al actual Ecuador hace más de 10 000 años. Eran cazadores y recolectores nómadas: se movían siguiendo a los animales y los frutos de cada temporada. Es el periodo precerámico o paleoindio.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo vivían',
          puntos: [
            'Economía: caza, pesca y recolección de frutos y semillas.',
            'Organización: bandas pequeñas de familias, sin jefes permanentes ni grandes diferencias sociales.',
            'Herramientas: puntas de lanza y raspadores de piedra, sobre todo de obsidiana.',
            'Vivienda: campamentos temporales, cuevas y abrigos rocosos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Sitios que hay que conocer',
          puntos: [
            'El Inga (Pichincha): taller de herramientas de obsidiana.',
            'Chobshi (Azuay) y Cubilán (en el límite de Azuay y Loja): cuevas y campamentos de cazadores.',
            'Las Vegas (Santa Elena): pobladores que pescaban y empezaron a cultivar; ahí se hallaron los «Amantes de Sumpa».',
          ],
        },
        {tipo: 'clave', texto: 'Nómada = sin lugar fijo, por depender de la caza y la recolección. El sedentarismo llega con la agricultura.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Con la agricultura los pueblos se volvieron sedentarios: formaron aldeas, produjeron cerámica y, con el tiempo, sociedades más complejas, con jefes, sacerdotes y especialistas. Se distinguen tres periodos.'},
        {
          tipo: 'comparacion',
          titulo: 'Los periodos agrícolas',
          columnas: ['Cómo se organizaban', 'Culturas'],
          filas: [
            {aspecto: 'Formativo', a: 'Aldeas agrícolas sedentarias; aparece la cerámica; cultivan maíz.', b: 'Valdivia (con una de las cerámicas más antiguas de América y sus «Venus»), Machalilla, Chorrera.'},
            {aspecto: 'Desarrollo Regional', a: 'Culturas con diferencias sociales, centros ceremoniales y artesanos especializados.', b: 'La Tolita (orfebrería en oro y platino), Jama-Coaque, Bahía, Guangala.'},
            {aspecto: 'Integración', a: 'Señoríos étnicos o cacicazgos que unen varios pueblos; comercio a larga distancia.', b: 'Manteño-Huancavilca (navegantes en balsas, comercio de concha spondylus), Caranquis, Puruháes, Cañaris.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La concha spondylus',
          situacion: 'En sitios de los Andes de Perú y de México aparecen conchas spondylus del mar ecuatoriano. ¿Qué indica?',
          explicacion: 'Que los pueblos de la Costa, como los manteños, comerciaban a larga distancia por mar en balsas: es un rasgo del periodo de Integración.',
        },
        {tipo: 'clave', texto: 'Orden de los periodos: Precerámico → Formativo → Desarrollo Regional → Integración → (dominación) Inca.'},
      ],
      3: [
        {tipo: 'texto', texto: 'A fines del siglo XV los incas del Tahuantinsuyo conquistaron el territorio del actual Ecuador: Túpac Yupanqui avanzó por el sur (cañaris y paltas) y Huayna Cápac por el norte, donde caranquis y cayambis resistieron durante años. La dominación duró unos 50 años.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se organizaba',
          puntos: [
            'Política: el Sapa Inca gobernaba desde el Cusco; Quito y Tomebamba (Cuenca) fueron centros importantes del Chinchaysuyo.',
            'Social: el ayllu, grupo de familias con tierras comunes, era la base; los mitimaes eran pueblos trasladados para controlar las zonas conquistadas.',
            'Economía: la tierra se dividía entre el Inca, el Sol (el culto) y el ayllu.',
            'Trabajo: la minga (trabajo comunitario para el ayllu), la mita (trabajo por turnos para el Estado) y el ayni (ayuda recíproca entre familias).',
            'Comunicación: el Qhapaq Ñan (camino del Inca), los chasquis y los quipus; se extendió el kichwa.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Huáscar y Atahualpa',
          situacion: '¿Por qué los españoles encontraron al Tahuantinsuyo debilitado en 1532?',
          explicacion: 'Tras la muerte de Huayna Cápac, sus hijos Huáscar (desde el Cusco) y Atahualpa (desde Quito) se enfrentaron en una guerra civil. Atahualpa ganó, pero fue capturado por Pizarro en Cajamarca.',
        },
        {tipo: 'clave', texto: 'Minga = para la comunidad; mita = para el Estado inca; ayni = entre familias, «hoy por ti, mañana por mí».'},
      ],
    },
  },

  'egb-epoca-colonial': {
    abierto: true,
    minutos: {1: 7, 2: 8, 3: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'España gobernó sus colonias con instituciones en la península y en América. El territorio del actual Ecuador fue la Real Audiencia de Quito, creada en 1563; dependió del Virreinato del Perú y, desde el siglo XVIII, del Virreinato de Nueva Granada.'},
        {
          tipo: 'comparacion',
          titulo: 'Las instituciones coloniales',
          columnas: ['Dónde', 'Función'],
          filas: [
            {aspecto: 'Consejo de Indias', a: 'España.', b: 'Legislar y gobernar las colonias en nombre del rey.'},
            {aspecto: 'Casa de Contratación', a: 'Sevilla.', b: 'Controlar el comercio y la navegación con América.'},
            {aspecto: 'Virreinato', a: 'América.', b: 'Gran territorio gobernado por un virrey, representante del rey.'},
            {aspecto: 'Real Audiencia', a: 'América (Quito).', b: 'Tribunal de justicia y gobierno de un territorio, con un presidente.'},
            {aspecto: 'Corregimiento', a: 'Provincias.', b: 'Gobierno local y cobro de tributos a los indígenas.'},
            {aspecto: 'Cabildo', a: 'Cada ciudad.', b: 'Gobierno de la ciudad; el único espacio donde participaban los criollos.'},
          ],
        },
        {tipo: 'clave', texto: 'El cabildo fue clave para la independencia: ahí los criollos aprendieron a gobernar y desde ahí se organizaron las juntas.'},
        {tipo: 'aula', texto: 'Un organizador de arriba hacia abajo (rey → Consejo de Indias → virrey → Audiencia → corregidor → cabildo) ayuda a los estudiantes a ver quién mandaba a quién.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La conquista empezó con la captura de Atahualpa (1532). Sebastián de Benalcázar fundó San Francisco de Quito el 6 de diciembre de 1534, mientras Rumiñahui resistía. La colonización cambió la economía, la sociedad y la cultura.'},
        {
          tipo: 'puntos',
          titulo: 'Los cambios económicos',
          puntos: [
            'Encomienda: un grupo de indígenas era «encomendado» a un español, que cobraba su tributo a cambio de evangelizarlos.',
            'Mita colonial: trabajo obligatorio por turnos en minas, obrajes y haciendas.',
            'Obrajes: talleres textiles; fueron la base de la economía de la Audiencia en el siglo XVII.',
            'Hacienda y concertaje: el indígena quedaba atado a la hacienda por deudas que heredaban sus hijos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los cambios sociales y culturales',
          puntos: [
            'Sociedad por castas: españoles peninsulares, criollos, mestizos, indígenas y africanos esclavizados (Valle del Chota, Esmeraldas).',
            'Muchos indígenas murieron por enfermedades traídas de Europa, como la viruela.',
            'Se impusieron el castellano y la religión católica; surgió la Escuela Quiteña de arte (Caspicara, Miguel de Santiago, Bernardo de Legarda).',
          ],
        },
        {tipo: 'clave', texto: 'Criollo = hijo de españoles nacido en América. Tenía riqueza, pero los altos cargos eran para los peninsulares: esa tensión llevó a la independencia.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La emancipación de la Real Audiencia de Quito fue un proceso largo. Influyeron las ideas de la Ilustración, el malestar de los criollos y la invasión de Napoleón a España en 1808.'},
        {
          tipo: 'comparacion',
          titulo: 'Los hechos clave',
          columnas: ['Fecha', 'Qué pasó'],
          filas: [
            {aspecto: 'Eugenio Espejo', a: 'Fines del siglo XVIII.', b: 'Precursor: médico y periodista; publicó «Primicias de la Cultura de Quito» (1792).'},
            {aspecto: 'Primer Grito de Independencia', a: '10 de agosto de 1809.', b: 'Los criollos forman en Quito una Junta Soberana de gobierno propio.'},
            {aspecto: 'Masacre de los próceres', a: '2 de agosto de 1810.', b: 'Los patriotas presos son asesinados en el Cuartel Real de Quito.'},
            {aspecto: 'Independencia de Guayaquil', a: '9 de octubre de 1820.', b: 'Guayaquil se declara libre; Olmedo preside su gobierno.'},
            {aspecto: 'Batalla de Pichincha', a: '24 de mayo de 1822.', b: 'Antonio José de Sucre vence a los realistas y Quito queda libre; destaca Abdón Calderón.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'En nombre del rey',
          situacion: 'La Junta Soberana de 1809 dijo gobernar en nombre del rey Fernando VII. ¿Era entonces una junta independentista?',
          explicacion: 'Napoleón tenía preso al rey y ocupaba España. Los criollos de Quito juraron lealtad a Fernando VII, pero en la práctica formaron un gobierno propio: por eso se considera el primer paso hacia la independencia.',
        },
        {tipo: 'clave', texto: 'El 10 de agosto de 1809 es el primer grito; la independencia definitiva de Quito llega con la Batalla de Pichincha, el 24 de mayo de 1822.'},
      ],
    },
  },

  'egb-independencia': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Simón Bolívar soñaba con una gran nación sudamericana, fuerte y unida frente a las potencias. Así nació la República de Colombia, que la historia llama Gran Colombia (1819-1830): unía a Venezuela, Nueva Granada (hoy Colombia y Panamá) y, desde 1822, el territorio de Quito y Guayaquil.'},
        {
          tipo: 'puntos',
          titulo: 'Sus características',
          puntos: [
            'Origen: nació en el Congreso de Angostura (1819) y su Constitución se dictó en Cúcuta (1821).',
            'Gobierno: centralista desde Bogotá, con Bolívar de presidente y Francisco de Paula Santander de vicepresidente.',
            'Distrito del Sur: así se llamó nuestro territorio, con los departamentos de Quito, Guayaquil y Azuay.',
            'Aporte a la guerra: el Distrito del Sur dio soldados, dinero e impuestos para la campaña de liberación del Perú.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Por qué se desintegró',
          puntos: [
            'Centralismo: el gobierno de Bogotá chocaba con los intereses de cada región.',
            'Caudillos: los jefes regionales, como Páez en Venezuela, buscaban el poder.',
            'Distancias y crisis: las regiones estaban muy lejos entre sí y los gastos de la guerra dejaron una crisis económica.',
            'El final, en 1830: Venezuela se separó, Sucre fue asesinado en Berruecos y Bolívar murió.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El nacimiento del Ecuador',
          situacion: '¿Cuándo nace el Ecuador como Estado?',
          explicacion: 'El 13 de mayo de 1830 una asamblea de notables en Quito decide separarse de la Gran Colombia. Ese año, en Riobamba, se dicta la primera Constitución y Juan José Flores es el primer presidente.',
        },
        {tipo: 'clave', texto: 'El proyecto bolivariano era integrar; fracasó por el regionalismo, el centralismo y los caudillos.'},
      ],
    },
  },

  'egb-periodo-republicano': {
    abierto: true,
    minutos: {1: 8, 2: 8, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Entre 1830 y 1895 el poder estuvo en manos de una oligarquía de terratenientes de la Sierra y comerciantes de la Costa. Fue una época de regionalismo (Quito, Guayaquil y Cuenca), de inestabilidad y de un fuerte poder de la Iglesia.'},
        {
          tipo: 'puntos',
          titulo: 'Lo social y económico',
          puntos: [
            'La hacienda serrana y el concertaje mantenían a los indígenas atados por deudas.',
            'En la Costa creció la exportación de cacao, que hizo ricos a los grandes propietarios.',
            'Solo votaban los hombres alfabetos con propiedades o renta.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Gobiernos y hechos',
          columnas: ['Cuándo', 'Qué dejó'],
          filas: [
            {aspecto: 'Juan José Flores', a: '1830 y siguientes.', b: 'Primer presidente; militarismo. Lo derrocó la Revolución Marcista (1845).'},
            {aspecto: 'Vicente Rocafuerte', a: '1835-1839.', b: 'Impulso a la educación pública.'},
            {aspecto: 'José María Urvina y Francisco Robles', a: '1851-1859.', b: 'Abolición de la esclavitud (1851) y del tributo indígena (1857).'},
            {aspecto: 'Gabriel García Moreno', a: '1860-1875.', b: 'Estado católico (Constitución de 1869); obras: inicio del ferrocarril, carreteras, Escuela Politécnica.'},
          ],
        },
        {tipo: 'clave', texto: 'Oligárquico = gobierno de unos pocos ricos. En este periodo el Estado y la Iglesia estaban unidos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La Revolución Liberal, que llevó a Eloy Alfaro al poder el 5 de junio de 1895, transformó el Estado: lo separó de la Iglesia y amplió la participación de los sectores medios y mestizos. Es el inicio del Estado liberal.'},
        {
          tipo: 'puntos',
          titulo: 'Las reformas liberales',
          puntos: [
            'Estado laico: separación de la Iglesia y el Estado.',
            'Educación pública y laica; los normales Juan Montalvo y Manuela Cañizares formaron maestros.',
            'Registro Civil, matrimonio civil y divorcio.',
            'Ferrocarril Guayaquil–Quito, inaugurado en 1908.',
            'Las mujeres empiezan a trabajar en el sector público.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Después de Alfaro',
          columnas: ['Cuándo', 'Qué pasó'],
          filas: [
            {aspecto: 'Muerte de Alfaro', a: '28 de enero de 1912.', b: 'Es asesinado y arrastrado en Quito («la hoguera bárbara»).'},
            {aspecto: 'Predominio de la banca', a: '1912-1925.', b: 'Los bancos de Guayaquil controlan el Estado; cae el cacao por plagas; matanza de obreros del 15 de noviembre de 1922.'},
            {aspecto: 'Revolución Juliana', a: '9 de julio de 1925.', b: 'Jóvenes militares; luego se crean el Banco Central y la Contraloría.'},
            {aspecto: 'Mediados del siglo XX', a: '1929-1970.', b: 'Voto femenino (1929), guerra con el Perú (1941), auge del banano y Reforma Agraria (1964).'},
          ],
        },
        {tipo: 'clave', texto: 'Si la pregunta habla de laicismo, educación laica, matrimonio civil o el ferrocarril, la respuesta es la Revolución Liberal de Alfaro.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Desde 1972 el petróleo cambió la economía del país. Tras una década de dictaduras, en 1979 volvió la democracia, que ha atravesado crisis económicas y políticas.'},
        {
          tipo: 'comparacion',
          titulo: 'Los hechos que más se preguntan',
          columnas: ['Cuándo', 'Qué pasó'],
          filas: [
            {aspecto: 'Boom petrolero', a: '1972, dictadura de Rodríguez Lara.', b: 'Empieza la exportación de petróleo por el oleoducto; crecen el Estado y las ciudades.'},
            {aspecto: 'Retorno a la democracia', a: '1979.', b: 'Nueva Constitución aprobada en referéndum; votan los analfabetos. Presidente Jaime Roldós.'},
            {aspecto: 'Movimiento indígena', a: '1990.', b: 'Levantamiento del Inti Raymi, liderado por la CONAIE.'},
            {aspecto: 'Paz con el Perú', a: '1998.', b: 'Se firma la paz en Brasilia, tras la guerra del Cenepa (1995).'},
            {aspecto: 'Crisis y dolarización', a: '1999-2000.', b: 'Feriado bancario (1999) y adopción del dólar (2000), con Jamil Mahuad.'},
            {aspecto: 'Constitución de Montecristi', a: '2008.', b: 'Estado plurinacional e intercultural; derechos de la naturaleza; buen vivir.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Presidentes desde 2007',
          puntos: [
            'Rafael Correa (2007-2017).',
            'Lenín Moreno (2017-2021).',
            'Guillermo Lasso (2021-2023), que aplicó la «muerte cruzada».',
            'Daniel Noboa (desde 2023; reelegido en 2025).',
          ],
        },
        {tipo: 'clave', texto: 'Ecuador cambió el sucre por el dólar en el año 2000: desde entonces no tiene moneda propia.'},
      ],
    },
  },

  'egb-recursos-economicos': {
    abierto: true,
    minutos: {1: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La economía se organiza en sectores según lo que hacen con los recursos: extraerlos, transformarlos o prestar servicios. En Ecuador los tres son importantes.'},
        {
          tipo: 'comparacion',
          titulo: 'Los sectores de producción',
          columnas: ['Qué hace', 'Ejemplos en Ecuador'],
          filas: [
            {aspecto: 'Primario', a: 'Extrae los recursos de la naturaleza.', b: 'Banano, cacao, flores, camarón, pesca, petróleo y minería.'},
            {aspecto: 'Secundario', a: 'Transforma la materia prima en productos.', b: 'Chocolate, atún enlatado, refinación de petróleo, construcción, textiles.'},
            {aspecto: 'Terciario', a: 'Presta servicios.', b: 'Comercio, turismo, transporte, educación, salud, banca.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Lo que vende Ecuador al mundo',
          puntos: [
            'Petróleo: el principal ingreso del Estado desde 1972.',
            'Camarón, banano (Ecuador es de los mayores exportadores del mundo), cacao fino de aroma y flores.',
            'Productos del mar como el atún, y cada vez más minerales.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Del cacao a la tableta',
          situacion: 'Un agricultor de Los Ríos cosecha cacao; una fábrica de Guayaquil hace chocolate; una tienda de Quito lo vende a turistas.',
          explicacion: 'Cosechar es sector primario; fabricar el chocolate, secundario; venderlo, terciario.',
        },
        {tipo: 'clave', texto: 'Recursos renovables (bosques, pesca) se reponen si se usan bien; los no renovables (petróleo, minerales) se agotan.'},
      ],
    },
  },

  'egb-geografia': {
    abierto: true,
    minutos: {1: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Ecuador está al noroeste de Sudamérica y lo cruza la línea equinoccial (latitud 0°). Limita al norte con Colombia, al sur y al este con el Perú y al oeste con el océano Pacífico. Tiene cuatro regiones naturales: Costa, Sierra, Amazonía y Galápagos.'},
        {
          tipo: 'puntos',
          titulo: 'Relieve y estructura geológica',
          puntos: [
            'La cordillera de los Andes cruza el país en dos ramales: Occidental (con el Chimborazo, la cumbre más alta) y Oriental o Real (con el Cotopaxi, el Cayambe y el Antisana).',
            'Entre los ramales están los valles interandinos u hoyas, separados por nudos.',
            'Los Andes se formaron por la subducción de la placa de Nazca bajo la Sudamericana: por eso hay volcanes activos y sismos.',
            'Las Galápagos son islas volcánicas formadas sobre un punto caliente del fondo del mar.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Hidrografía',
          puntos: [
            'Vertiente del Pacífico: ríos cortos y caudalosos; el Guayas (formado por el Daule y el Babahoyo) y el Esmeraldas.',
            'Vertiente del Amazonas: ríos largos y navegables, como el Napo y el Pastaza, que van al océano Atlántico.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Clima y pisos climáticos',
          columnas: ['Altura aproximada', 'Clima y cultivos'],
          filas: [
            {aspecto: 'Cálido o tropical', a: 'De 0 a 1000 m.', b: 'Más de 22 °C: banano, cacao, arroz.'},
            {aspecto: 'Subtropical', a: 'De 1000 a 2000 m.', b: 'Cálido y húmedo: café, caña, frutas.'},
            {aspecto: 'Templado', a: 'De 2000 a 3000 m.', b: 'Entre 12 y 18 °C: maíz, fréjol, hortalizas.'},
            {aspecto: 'Frío y páramo', a: 'Más de 3000 m.', b: 'Papa, habas, cebada; arriba, pajonales y nieves perpetuas.'},
          ],
        },
        {tipo: 'clave', texto: 'El clima de Ecuador no depende de estaciones de calor y frío, sino de la altitud y de las corrientes marinas (la fría de Humboldt y la cálida de El Niño).'},
      ],
    },
  },

  'egb-division-politica': {
    abierto: true,
    minutos: {1: 7, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Ecuador se organiza en provincias, cantones y parroquias. Hoy tiene 24 provincias; las más recientes, Santa Elena y Santo Domingo de los Tsáchilas, se crearon en 2007. La capital es Quito.'},
        {
          tipo: 'comparacion',
          titulo: 'Las provincias por región',
          columnas: ['Cuántas', 'Cuáles'],
          filas: [
            {aspecto: 'Costa', a: '7', b: 'Esmeraldas, Manabí, Santa Elena, Guayas, Los Ríos, El Oro y Santo Domingo de los Tsáchilas.'},
            {aspecto: 'Sierra', a: '10', b: 'Carchi, Imbabura, Pichincha, Cotopaxi, Tungurahua, Bolívar, Chimborazo, Cañar, Azuay y Loja.'},
            {aspecto: 'Amazonía', a: '6', b: 'Sucumbíos, Orellana, Napo, Pastaza, Morona Santiago y Zamora Chinchipe.'},
            {aspecto: 'Insular', a: '1', b: 'Galápagos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De lo mayor a lo menor',
          puntos: [
            'Provincia: la división mayor, con su capital provincial.',
            'Cantón: formado por parroquias; su cabecera es la sede del municipio.',
            'Parroquia: urbana (en la ciudad) o rural (en el campo).',
          ],
        },
        {tipo: 'clave', texto: 'Galápagos tiene un régimen especial por su fragilidad ambiental, igual que el Distrito Metropolitano de Quito tiene uno propio.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los gobiernos autónomos descentralizados (GAD) son los gobiernos de cada territorio. Sus autoridades se eligen por voto popular cada cuatro años, y sus competencias están en la Constitución y en el COOTAD.'},
        {
          tipo: 'comparacion',
          titulo: 'Los GAD y sus competencias',
          columnas: ['Quién lo dirige', 'Algunas competencias'],
          filas: [
            {aspecto: 'Provincial (prefectura)', a: 'Prefecto o prefecta y consejo provincial.', b: 'Vías rurales, riego, fomento agropecuario, gestión ambiental provincial.'},
            {aspecto: 'Municipal (cantón)', a: 'Alcalde o alcaldesa y concejo municipal.', b: 'Agua potable, alcantarillado, recolección de basura, uso del suelo, tránsito, mercados.'},
            {aspecto: 'Parroquial rural', a: 'Junta parroquial, con su presidente.', b: 'Espacios públicos de la parroquia, vías parroquiales, organización de la comunidad.'},
            {aspecto: 'Regional y metropolitano', a: 'Gobernador regional; alcalde metropolitano.', b: 'Regiones aún no conformadas; el Distrito Metropolitano de Quito tiene las del municipio y otras.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿A quién le pido?',
          situacion: 'En un barrio de Ambato no hay alcantarillado y en una comunidad rural de Chimborazo necesitan un canal de riego. ¿A qué GAD acude cada uno?',
          explicacion: 'El alcantarillado es competencia del municipio (alcaldía de Ambato); el riego, de la prefectura de Chimborazo.',
        },
        {tipo: 'clave', texto: 'Agua potable, basura y alcantarillado = municipio. Riego y vías rurales = prefectura.'},
      ],
    },
  },

  'egb-estado': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Constitución de 2008 organiza el Estado ecuatoriano en cinco funciones independientes, para que ningún poder concentre todo: Ejecutiva, Legislativa, Judicial, Electoral y de Transparencia y Control Social.'},
        {
          tipo: 'comparacion',
          titulo: 'Las cinco funciones',
          columnas: ['Quiénes la forman', 'Atribuciones principales'],
          filas: [
            {aspecto: 'Ejecutiva', a: 'Presidente o presidenta, vicepresidente y ministerios.', b: 'Gobernar, ejecutar las políticas públicas y dirigir la administración. El presidente es jefe de Estado y de Gobierno.'},
            {aspecto: 'Legislativa', a: 'Asamblea Nacional (unicameral).', b: 'Hacer y reformar las leyes, fiscalizar al Ejecutivo, aprobar el presupuesto y hacer juicio político.'},
            {aspecto: 'Judicial', a: 'Corte Nacional de Justicia, cortes provinciales, juzgados y el Consejo de la Judicatura.', b: 'Administrar justicia.'},
            {aspecto: 'Electoral', a: 'Consejo Nacional Electoral (CNE) y Tribunal Contencioso Electoral (TCE).', b: 'Organizar las elecciones (CNE) y resolver los conflictos electorales (TCE).'},
            {aspecto: 'Transparencia y Control Social', a: 'Consejo de Participación Ciudadana y Control Social, Defensoría del Pueblo, Contraloría y superintendencias.', b: 'Promover la participación, combatir la corrupción y controlar lo público.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una ley nueva',
          situacion: 'Se aprueba una ley para proteger el agua. ¿Qué funciones intervienen?',
          explicacion: 'La Legislativa la debate y aprueba; la Ejecutiva puede vetarla o sancionarla y la aplica; la Judicial resuelve los casos en que se incumpla.',
        },
        {tipo: 'clave', texto: 'La Corte Constitucional no es una de las cinco funciones: es el máximo órgano de control e interpretación de la Constitución.'},
      ],
    },
  },

  'egb-derechos': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Constitución de 2008 define a Ecuador como un Estado constitucional de derechos y justicia. Los derechos son de igual jerarquía, no se pueden vender ni renunciar, y el Estado debe garantizarlos.'},
        {
          tipo: 'comparacion',
          titulo: 'Grupos de derechos',
          columnas: ['Qué incluyen', 'Ejemplo'],
          filas: [
            {aspecto: 'Del buen vivir', a: 'Agua, alimentación, ambiente sano, educación, salud, vivienda, trabajo.', b: 'La educación pública es gratuita hasta el tercer nivel.'},
            {aspecto: 'De atención prioritaria', a: 'Niñas, niños y adolescentes, adultos mayores, embarazadas, personas con discapacidad o enfermedades catastróficas.', b: 'Atención preferente en servicios públicos.'},
            {aspecto: 'Colectivos', a: 'De comunas, comunidades, pueblos y nacionalidades.', b: 'Mantener su identidad, lengua y territorio.'},
            {aspecto: 'De participación', a: 'Elegir, ser elegido, ser consultado.', b: 'El voto es obligatorio de 18 a 65 años y facultativo desde los 16.'},
            {aspecto: 'De la naturaleza', a: 'La Pacha Mama tiene derecho a que se respete su existencia y a su restauración.', b: 'Ecuador fue el primer país en reconocerlos en su Constitución.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las responsabilidades (art. 83)',
          puntos: [
            'Cumplir la Constitución y la ley.',
            'Ama killa, ama llulla, ama shwa: no ser ocioso, no mentir, no robar.',
            'Respetar los derechos de la naturaleza y la diversidad.',
            'Pagar los tributos y cuidar el patrimonio y los bienes públicos.',
          ],
        },
        {tipo: 'clave', texto: 'Los derechos vienen con responsabilidades: votar es un derecho y, de 18 a 65 años, también una obligación.'},
      ],
    },
  },

  'egb-diversidad-cultural': {
    abierto: true,
    minutos: {1: 7, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las organizaciones sociales agrupan a personas con intereses comunes para defender sus derechos y participar en las decisiones públicas. En Ecuador han sido protagonistas de cambios importantes.'},
        {
          tipo: 'comparacion',
          titulo: 'Organizaciones que hay que conocer',
          columnas: ['A quién agrupa', 'Qué la destaca'],
          filas: [
            {aspecto: 'CONAIE (1986)', a: 'Nacionalidades y pueblos indígenas de todo el país.', b: 'El levantamiento del Inti Raymi (1990); impulsó el Estado plurinacional.'},
            {aspecto: 'ECUARUNARI y CONFENIAE', a: 'Pueblos kichwa de la Sierra; nacionalidades de la Amazonía.', b: 'Son parte de la CONAIE.'},
            {aspecto: 'Organizaciones afroecuatorianas', a: 'Pueblo afroecuatoriano.', b: 'Defensa de sus derechos colectivos y contra el racismo.'},
            {aspecto: 'Sindicatos y gremios', a: 'Trabajadores; docentes (UNE).', b: 'Derechos laborales.'},
            {aspecto: 'Organizaciones barriales, de mujeres y juveniles', a: 'Vecinos, mujeres, jóvenes.', b: 'Participación en su territorio.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Formas de participar',
          puntos: [
            'Asambleas y presupuestos participativos en los GAD.',
            'La «silla vacía»: un representante ciudadano participa en las sesiones del GAD.',
            'Veedurías ciudadanas para vigilar obras y contratos públicos.',
            'La consulta previa a las comunidades antes de proyectos en sus territorios.',
          ],
        },
        {tipo: 'clave', texto: 'Una organización social no es un partido político: busca incidir y defender derechos, aunque algunas crearon movimientos políticos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La Constitución de 2008 define a Ecuador como un Estado intercultural y plurinacional. Para enseñar la diversidad hay que usar con precisión sus términos.'},
        {
          tipo: 'comparacion',
          titulo: 'Términos de la diversidad',
          columnas: ['Qué significa', 'Ejemplo'],
          filas: [
            {aspecto: 'Plurinacionalidad', a: 'Reconocer que en un Estado conviven varias nacionalidades con su identidad.', b: 'Ecuador reconoce 14 nacionalidades indígenas.'},
            {aspecto: 'Interculturalidad', a: 'Relación de respeto, diálogo e intercambio entre culturas, en igualdad.', b: 'La Educación Intercultural Bilingüe.'},
            {aspecto: 'Multiculturalidad', a: 'Varias culturas conviven en un espacio, aunque no necesariamente se relacionen.', b: 'Barrios de una gran ciudad con migrantes de muchos países.'},
            {aspecto: 'Etnocentrismo', a: 'Juzgar a otras culturas con la propia como medida, creyéndola superior.', b: 'Decir que una lengua indígena «no es un idioma de verdad».'},
            {aspecto: 'Aculturación', a: 'Un pueblo pierde rasgos propios al adoptar los de una cultura dominante.', b: 'Jóvenes que dejan su lengua materna por vergüenza.'},
            {aspecto: 'Sincretismo', a: 'Fusión de creencias o tradiciones de distintas culturas.', b: 'La Mama Negra de Latacunga; el Inti Raymi junto a las fiestas de San Juan.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los grupos que reconoce el país',
          puntos: [
            'Nacionalidades: pueblos con identidad histórica, lengua y territorio propios (kichwa, shuar, achuar, waorani, cofán, chachi, tsáchila, awá, entre otras).',
            'Pueblos: grupos con identidad dentro de una nacionalidad, como los otavalos, saraguros, salasakas o cañaris (kichwa).',
            'Además: afroecuatorianos, montubios y mestizos.',
          ],
        },
        {tipo: 'clave', texto: 'Multicultural describe que hay varias culturas; intercultural, que se relacionan con respeto e igualdad. La Constitución pide lo segundo.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AB = 'egb-epoca-aborigen';
const CO = 'egb-epoca-colonial';
const IN = 'egb-independencia';
const RE = 'egb-periodo-republicano';
const EC = 'egb-recursos-economicos';
const GE = 'egb-geografia';
const DP = 'egb-division-politica';
const ES = 'egb-estado';
const DE = 'egb-derechos';
const DC = 'egb-diversidad-cultural';

export const PREGUNTAS_SOCIALES: Pregunta[] = [
  // ── Época aborigen
  q('s-ab-01', `${AB}-1`, D, 2, '¿Cómo era la economía de los primeros pobladores del actual Ecuador?', ['De caza, pesca y recolección, como nómadas', 'Agrícola, en grandes aldeas', 'Basada en el comercio con los incas', 'Basada en la minería del oro'], 0, [
    'Correcto: se movían siguiendo los recursos de cada temporada.',
    'La agricultura y las aldeas llegan después, en el Formativo.',
    'Los incas llegaron miles de años después.',
    'No practicaban minería.',
  ]),
  q('s-ab-02', `${AB}-1`, PP, 2, 'El sitio de El Inga, en Pichincha, es conocido por ser un taller de herramientas de ____.', ['obsidiana', 'oro', 'cobre', 'cerámica'], 0, [
    'Correcto: ahí se fabricaban puntas y raspadores de piedra volcánica.',
    'Los primeros pobladores no trabajaban el oro.',
    'El cobre se trabajó mucho después.',
    'La cerámica aparece en el Formativo.',
  ], {formato: 'completamiento'}),
  q('s-ab-03', `${AB}-1`, PP, 2, '¿Por qué los primeros pobladores eran nómadas?', ['Porque dependían de la caza y la recolección', 'Porque huían de los incas', 'Porque eran comerciantes', 'Porque vivían en el mar'], 0, [
    'Correcto: debían moverse cuando se agotaban los recursos.',
    'Los incas llegaron mucho después.',
    'El comercio a larga distancia es posterior.',
    'Vivían en la Costa, la Sierra y la Amazonía.',
  ]),
  q('s-ab-04', `${AB}-2`, D, 2, '¿A qué periodo pertenece la cultura Valdivia, con una de las cerámicas más antiguas de América?', ['Formativo', 'Precerámico', 'Desarrollo Regional', 'Integración'], 0, [
    'Correcto: aldeas agrícolas sedentarias y primeras cerámicas.',
    'En el Precerámico no había cerámica.',
    'El Desarrollo Regional es posterior (La Tolita, Jama-Coaque).',
    'La Integración es la de los señoríos (manteños, caranquis).',
  ]),
  q('s-ab-05', `${AB}-2`, PP, 2, 'Los manteño-huancavilcas, navegantes que comerciaban la concha spondylus, pertenecen al periodo de ____.', ['Integración', 'Formativo', 'Desarrollo Regional', 'Precerámico'], 0, [
    'Correcto: señoríos con comercio a larga distancia.',
    'El Formativo es el de las primeras aldeas.',
    'El Desarrollo Regional es anterior.',
    'El Precerámico es el de los cazadores.',
  ], {formato: 'completamiento'}),
  q('s-ab-06', `${AB}-2`, PP, 2, 'Ordena los periodos de la época aborigen.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: Precerámico, Formativo, Desarrollo Regional e Integración.',
    'El Precerámico es el primero.',
    'El Formativo va antes del Desarrollo Regional.',
    'La Integración es el último antes de los incas.',
  ], {formato: 'ordenamiento', elementos: ['Formativo', 'Integración', 'Precerámico', 'Desarrollo Regional'], solucion: [2, 0, 3, 1]}),
  q('s-ab-07', `${AB}-2`, PP, 2, 'La cultura La Tolita, de Esmeraldas, es famosa por su ____.', ['orfebrería en oro y platino', 'cerámica Venus', 'navegación en balsas', 'resistencia a los incas'], 0, [
    'Correcto: trabajó el platino antes que en Europa.',
    'Las «Venus» son de Valdivia.',
    'La navegación en balsas destaca a los manteños.',
    'La resistencia a los incas destaca a caranquis y cañaris.',
  ], {formato: 'completamiento'}),
  q('s-ab-08', `${AB}-3`, D, 2, 'En el incario, el trabajo obligatorio por turnos para el Estado se llamaba ____.', ['mita', 'minga', 'ayni', 'encomienda'], 0, [
    'Correcto: los ayllus enviaban trabajadores por turnos.',
    'La minga es el trabajo comunitario para el ayllu.',
    'El ayni es la ayuda recíproca entre familias.',
    'La encomienda es una institución colonial española.',
  ], {formato: 'completamiento'}),
  q('s-ab-09', `${AB}-3`, PP, 2, 'Relaciona cada término incaico con su significado.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: ayllu-grupo de familias con tierras comunes, minga-trabajo para la comunidad, mitimaes-pueblos trasladados, Qhapaq Ñan-red de caminos.',
    'El ayllu es el grupo de familias; la minga, el trabajo comunitario.',
    'La minga es trabajo comunitario; los mitimaes, pueblos trasladados.',
    'Los mitimaes son pueblos trasladados; el Qhapaq Ñan, los caminos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ayllu', 'Minga', 'Mitimaes', 'Qhapaq Ñan'], derecha: ['Pueblos trasladados para controlar territorios', 'Grupo de familias con tierras comunes', 'Red de caminos del Tahuantinsuyo', 'Trabajo comunitario para el ayllu']}, solucion: [1, 3, 0, 2]}),
  q('s-ab-10', `${AB}-3`, PP, 2, '¿Qué debilitó al Tahuantinsuyo justo antes de la llegada de los españoles?', ['La guerra civil entre Huáscar y Atahualpa', 'Una sequía en el Cusco', 'La invasión de los mayas', 'La muerte de Rumiñahui'], 0, [
    'Correcto: tras la muerte de Huayna Cápac, sus hijos se enfrentaron.',
    'No fue una sequía.',
    'Los mayas vivían en Centroamérica.',
    'Rumiñahui resistió después, ante los españoles.',
  ]),
  q('s-ab-11', `${AB}-3`, PP, 2, '¿Qué pueblos del norte resistieron por años la conquista de Huayna Cápac?', ['Caranquis y cayambis', 'Valdivias y machalillas', 'Manteños y huancavilcas', 'Shuar y achuar'], 0, [
    'Correcto: la batalla de Yahuarcocha («lago de sangre») recuerda esa resistencia.',
    'Valdivia y Machalilla son culturas mucho más antiguas.',
    'Los manteños estaban en la Costa.',
    'Los shuar no fueron dominados por los incas.',
  ]),

  // ── Época colonial
  q('s-co-01', `${CO}-1`, D, 2, '¿Qué institución con sede en España legislaba y gobernaba las colonias en nombre del rey?', ['El Consejo de Indias', 'La Real Audiencia de Quito', 'El cabildo', 'El corregimiento'], 0, [
    'Correcto: era el órgano supremo para América.',
    'La Real Audiencia estaba en América.',
    'El cabildo gobernaba cada ciudad.',
    'El corregimiento gobernaba provincias y cobraba tributos.',
  ]),
  q('s-co-02', `${CO}-1`, PP, 2, 'El único espacio de gobierno donde participaban los criollos era el ____.', ['cabildo', 'Consejo de Indias', 'virreinato', 'Casa de Contratación'], 0, [
    'Correcto: el gobierno de cada ciudad.',
    'El Consejo de Indias estaba en España y lo integraban peninsulares.',
    'El virrey era siempre un noble español.',
    'La Casa de Contratación estaba en Sevilla.',
  ], {formato: 'completamiento'}),
  q('s-co-03', `${CO}-1`, PP, 2, 'Relaciona cada institución con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: Casa de Contratación-comercio, virrey-representante del rey, Real Audiencia-justicia y gobierno, corregidor-cobro de tributos.',
    'La Casa de Contratación controlaba el comercio; el virrey representaba al rey.',
    'El virrey representaba al rey; la Audiencia administraba justicia.',
    'La Audiencia administraba justicia; el corregidor cobraba tributos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Casa de Contratación', 'Virrey', 'Real Audiencia', 'Corregidor'], derecha: ['Representante del rey en un virreinato', 'Gobierno local y cobro de tributos', 'Control del comercio y la navegación', 'Tribunal de justicia y gobierno']}, solucion: [2, 0, 3, 1]}),
  q('s-co-04', `${CO}-2`, D, 2, 'En la encomienda, el español encomendero ____.', ['cobraba el tributo de un grupo de indígenas a cambio de evangelizarlos', 'pagaba un sueldo justo a los indígenas', 'gobernaba la Real Audiencia', 'era elegido por los indígenas'], 0, [
    'Correcto: en la práctica, fue una forma de explotación.',
    'No pagaba sueldos: cobraba tributos.',
    'La Audiencia la presidía otra autoridad.',
    'Lo designaba la Corona.',
  ], {formato: 'completamiento'}),
  q('s-co-05', `${CO}-2`, PP, 2, '¿Qué actividad fue la base de la economía de la Real Audiencia de Quito en el siglo XVII?', ['Los obrajes textiles', 'El petróleo', 'El banano', 'El turismo'], 0, [
    'Correcto: sus telas se vendían en otras regiones de América.',
    'El petróleo se explota desde el siglo XX.',
    'El banano es del siglo XX.',
    'El turismo es actual.',
  ]),
  q('s-co-06', `${CO}-2`, PP, 2, 'Un hijo de españoles nacido en Quito era un ____.', ['criollo', 'peninsular', 'mestizo', 'mitimae'], 0, [
    'Correcto: tenía riqueza, pero no accedía a los altos cargos.',
    'Peninsular era el nacido en España.',
    'Mestizo era el hijo de español e indígena.',
    'Mitimae es un término incaico.',
  ], {formato: 'completamiento'}),
  q('s-co-07', `${CO}-2`, PP, 2, '¿Cuáles fueron consecuencias de la conquista y la colonización?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: muerte de muchos indígenas por enfermedades, imposición del castellano y la religión, y sociedad por castas.',
    'La democracia con voto universal no existió en la Colonia.',
    'No hubo voto universal en la Colonia.',
    'No hubo voto universal en la Colonia.',
  ], {formato: 'seleccion', elementos: ['Muerte de muchos indígenas por enfermedades como la viruela', 'Imposición del castellano y la religión católica', 'Voto universal para todos los habitantes', 'Sociedad organizada por castas'], solucion: [0, 1, 3]}),
  q('s-co-08', `${CO}-3`, D, 2, '¿Qué ocurrió el 10 de agosto de 1809?', ['Los criollos formaron en Quito una Junta Soberana: el Primer Grito de Independencia', 'La Batalla de Pichincha', 'La independencia de Guayaquil', 'La separación de la Gran Colombia'], 0, [
    'Correcto: fue el primer gobierno propio de criollos.',
    'La Batalla de Pichincha fue el 24 de mayo de 1822.',
    'Guayaquil se independizó el 9 de octubre de 1820.',
    'La separación fue en 1830.',
  ]),
  q('s-co-09', `${CO}-3`, PP, 2, 'Ordena cronológicamente estos hechos.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Primer Grito (1809), masacre de los próceres (1810), independencia de Guayaquil (1820) y Batalla de Pichincha (1822).',
    'El Primer Grito de 1809 va primero.',
    'La masacre de 1810 va antes de la independencia de Guayaquil.',
    'Pichincha (1822) es el último.',
  ], {formato: 'ordenamiento', elementos: ['Independencia de Guayaquil', 'Primer Grito de Independencia', 'Batalla de Pichincha', 'Masacre de los próceres'], solucion: [1, 3, 0, 2]}),
  q('s-co-10', `${CO}-3`, PP, 2, '¿Quién fue el precursor de la independencia, médico y autor del periódico «Primicias de la Cultura de Quito»?', ['Eugenio Espejo', 'Antonio José de Sucre', 'José Joaquín de Olmedo', 'Juan José Flores'], 0, [
    'Correcto: difundió las ideas ilustradas a fines del siglo XVIII.',
    'Sucre fue el vencedor de Pichincha.',
    'Olmedo presidió el gobierno de Guayaquil independiente.',
    'Flores fue el primer presidente del Ecuador.',
  ]),
  q('s-co-11', `${CO}-3`, PP, 2, 'La Batalla de Pichincha, que dio la independencia a Quito, la dirigió ____.', ['Antonio José de Sucre', 'Simón Bolívar', 'Eloy Alfaro', 'Eugenio Espejo'], 0, [
    'Correcto: el 24 de mayo de 1822.',
    'Bolívar llegó a Quito después de la batalla.',
    'Alfaro es del siglo XIX tardío.',
    'Espejo murió en 1795.',
  ], {formato: 'completamiento'}),

  // ── Independencia e integración: la Gran Colombia
  q('s-in-01', `${IN}-1`, D, 2, '¿Qué buscaba el proyecto de Simón Bolívar con la Gran Colombia?', ['Integrar a los pueblos liberados en una nación fuerte', 'Devolver los territorios a España', 'Crear un reino para los incas', 'Separar Quito de Guayaquil'], 0, [
    'Correcto: una gran nación unida frente a las potencias.',
    'Era un proyecto de independencia, no de regreso a España.',
    'No buscaba restaurar el incario.',
    'Quito y Guayaquil formaron parte del mismo Distrito del Sur.',
  ]),
  q('s-in-02', `${IN}-1`, D, 2, '¿Cuáles fueron causas de la disolución de la Gran Colombia?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: el centralismo de Bogotá, los caudillos regionales y la crisis económica por la guerra.',
    'La unión aduanera con Europa no fue una causa.',
    'No hubo una unión aduanera con Europa.',
    'No hubo una unión aduanera con Europa.',
  ], {formato: 'seleccion', elementos: ['El centralismo de Bogotá', 'Los caudillos regionales', 'Una unión aduanera con Europa', 'La crisis económica por los gastos de guerra'], solucion: [0, 1, 3]}),
  q('s-in-03', `${IN}-1`, D, 2, 'El Ecuador se separa de la Gran Colombia y nace como Estado en ____.', ['1830', '1809', '1822', '1895'], 0, [
    'Correcto: el 13 de mayo de 1830.',
    'En 1809 fue el Primer Grito de Independencia.',
    'En 1822 fue la Batalla de Pichincha y la unión a la Gran Colombia.',
    'En 1895 fue la Revolución Liberal.',
  ], {formato: 'completamiento'}),
  q('s-in-04', `${IN}-1`, PP, 2, 'Dentro de la Gran Colombia, el territorio del actual Ecuador se llamó ____.', ['Distrito del Sur', 'Virreinato del Perú', 'Provincia Libre de Guayaquil', 'Estado de Quito'], 0, [
    'Correcto: con los departamentos de Quito, Guayaquil y Azuay.',
    'El Virreinato del Perú es colonial.',
    'La Provincia Libre de Guayaquil existió entre 1820 y 1822.',
    'El Estado de Quito fue el intento de 1812.',
  ], {formato: 'completamiento'}),
  q('s-in-05', `${IN}-1`, PP, 1, '¿Quién fue el primer presidente del Ecuador?', ['Juan José Flores', 'Simón Bolívar', 'Vicente Rocafuerte', 'Antonio José de Sucre'], 0, [
    'Correcto: desde 1830.',
    'Bolívar fue presidente de la Gran Colombia.',
    'Rocafuerte fue presidente desde 1835.',
    'Sucre fue asesinado en 1830, antes de gobernar el Ecuador.',
  ]),
  q('s-in-06', `${IN}-1`, PP, 2, '¿Dónde se dictó la primera Constitución del Ecuador, en 1830?', ['En Riobamba', 'En Montecristi', 'En Cúcuta', 'En Guayaquil'], 0, [
    'Correcto: la primera Asamblea Constituyente se reunió en Riobamba.',
    'En Montecristi se redactó la Constitución de 2008.',
    'En Cúcuta se dictó la Constitución de la Gran Colombia (1821).',
    'No fue en Guayaquil.',
  ]),
  q('s-in-07', `${IN}-1`, PP, 2, '¿Por qué el Distrito del Sur estaba descontento dentro de la Gran Colombia?', ['Porque debía aportar soldados, dinero e impuestos y las decisiones se tomaban en Bogotá', 'Porque no tenía representantes de ninguna región', 'Porque Bolívar prohibió el comercio', 'Porque quería volver a ser colonia'], 0, [
    'Correcto: el centralismo y la carga económica generaban rechazo.',
    'Tenía departamentos y autoridades.',
    'Bolívar no prohibió el comercio.',
    'No buscaba volver a ser colonia.',
  ]),
  q('s-in-08', `${IN}-1`, PP, 2, 'Ordena cronológicamente los hechos de la Gran Colombia.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: Congreso de Angostura (1819), Quito se une (1822) y separación del Ecuador (1830).',
    'Angostura (1819) es el inicio.',
    'La separación de 1830 es el final.',
    'La separación no puede ir primero.',
  ], {formato: 'ordenamiento', elementos: ['Separación del Ecuador', 'Congreso de Angostura', 'Quito se une a la Gran Colombia'], solucion: [1, 2, 0]}),
  q('s-in-09', `${IN}-1`, PP, 2, 'Venezuela, Nueva Granada y el Distrito del Sur formaban la Gran Colombia. Nueva Granada corresponde hoy a ____.', ['Colombia y Panamá', 'Perú y Bolivia', 'Venezuela', 'Ecuador'], 0, [
    'Correcto: Panamá se separó de Colombia en 1903.',
    'Perú y Bolivia no formaron parte de la Gran Colombia.',
    'Venezuela era otro departamento.',
    'Ecuador era el Distrito del Sur.',
  ], {formato: 'completamiento'}),
  q('s-in-10', `${IN}-1`, PP, 3, '¿Qué hecho de 1830 golpeó al proyecto bolivariano además de la separación de Venezuela?', ['El asesinato de Sucre en Berruecos y la muerte de Bolívar', 'La Batalla de Pichincha', 'El Primer Grito de Independencia', 'La Revolución Liberal'], 0, [
    'Correcto: desaparecieron sus dos principales líderes.',
    'Pichincha fue en 1822.',
    'El Primer Grito fue en 1809.',
    'La Revolución Liberal fue en 1895.',
  ]),

  // ── Periodo republicano
  q('s-re-01', `${RE}-1`, D, 2, '¿Qué caracterizó al Estado oligárquico terrateniente (1830-1895)?', ['El poder de terratenientes y grandes comerciantes, con regionalismo y una Iglesia poderosa', 'El voto universal y la educación laica', 'La dolarización', 'El auge del petróleo'], 0, [
    'Correcto: gobernaban unos pocos ricos.',
    'El voto universal y el laicismo llegan después.',
    'La dolarización es del año 2000.',
    'El petróleo se exporta desde 1972.',
  ]),
  q('s-re-02', `${RE}-1`, PP, 2, 'La esclavitud se abolió en Ecuador durante el gobierno de ____.', ['José María Urvina', 'Gabriel García Moreno', 'Eloy Alfaro', 'Juan José Flores'], 0, [
    'Correcto: en 1851.',
    'García Moreno gobernó después, desde 1860.',
    'Alfaro llegó en 1895.',
    'Flores no abolió la esclavitud.',
  ], {formato: 'completamiento'}),
  q('s-re-03', `${RE}-1`, PP, 2, '¿Qué gobierno impulsó un Estado católico y obras como el inicio del ferrocarril y la Escuela Politécnica?', ['El de Gabriel García Moreno', 'El de Eloy Alfaro', 'El de Vicente Rocafuerte', 'El de Rafael Correa'], 0, [
    'Correcto: entre 1860 y 1875.',
    'Alfaro impulsó el Estado laico y terminó el ferrocarril.',
    'Rocafuerte impulsó la educación pública.',
    'Correa gobernó en el siglo XXI.',
  ]),
  q('s-re-04', `${RE}-2`, D, 2, '¿Cuál fue una reforma de la Revolución Liberal de Eloy Alfaro?', ['La separación de la Iglesia y el Estado', 'La Constitución de 1869', 'La dolarización', 'La creación de la Gran Colombia'], 0, [
    'Correcto: el Estado laico, con educación pública y laica.',
    'La Constitución de 1869 fue de García Moreno.',
    'La dolarización fue en 2000.',
    'La Gran Colombia es de 1819.',
  ]),
  q('s-re-05', `${RE}-2`, PP, 2, 'El ferrocarril Guayaquil–Quito se inauguró en ____ durante el gobierno de Alfaro.', ['1908', '1830', '1972', '1822'], 0, [
    'Correcto: llegó a Quito en junio de 1908.',
    '1830 es el nacimiento del Ecuador.',
    '1972 es el inicio de la exportación petrolera.',
    '1822 es la Batalla de Pichincha.',
  ], {formato: 'completamiento'}),
  q('s-re-06', `${RE}-2`, PP, 2, '¿Cuáles son reformas liberales?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: educación laica, matrimonio civil y Registro Civil.',
    'El concordato con el Vaticano fue de García Moreno.',
    'El concordato fue de García Moreno.',
    'El concordato fue de García Moreno.',
  ], {formato: 'seleccion', elementos: ['Educación pública y laica', 'Matrimonio civil y divorcio', 'Concordato con el Vaticano', 'Registro Civil'], solucion: [0, 1, 3]}),
  q('s-re-07', `${RE}-2`, PP, 2, 'La Revolución Juliana de 1925 dio paso a instituciones como ____.', ['el Banco Central y la Contraloría', 'el Consejo de Indias', 'la Real Audiencia', 'el cabildo'], 0, [
    'Correcto: modernizaron el control de la economía.',
    'El Consejo de Indias es colonial.',
    'La Real Audiencia es colonial.',
    'El cabildo es colonial.',
  ], {formato: 'completamiento'}),
  q('s-re-08', `${RE}-3`, D, 2, '¿Qué cambió la economía ecuatoriana a partir de 1972?', ['La exportación de petróleo', 'El auge del cacao', 'La creación de los obrajes', 'El fin de la Gran Colombia'], 0, [
    'Correcto: el boom petrolero.',
    'El auge del cacao fue a fines del siglo XIX.',
    'Los obrajes son coloniales.',
    'La Gran Colombia terminó en 1830.',
  ]),
  q('s-re-09', `${RE}-3`, PP, 2, 'Ecuador adoptó el dólar como moneda en el año ____.', ['2000', '1979', '1972', '2008'], 0, [
    'Correcto: tras la crisis y el feriado bancario de 1999.',
    'En 1979 volvió la democracia.',
    'En 1972 empezó la exportación de petróleo.',
    'En 2008 se aprobó la Constitución de Montecristi.',
  ], {formato: 'completamiento'}),
  q('s-re-10', `${RE}-3`, PP, 2, 'Ordena cronológicamente estos hechos.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: boom petrolero (1972), retorno a la democracia (1979), dolarización (2000) y Constitución de Montecristi (2008).',
    'El boom petrolero (1972) va primero.',
    'El retorno a la democracia (1979) va antes de la dolarización.',
    'La Constitución de 2008 es la última.',
  ], {formato: 'ordenamiento', elementos: ['Dolarización', 'Boom petrolero', 'Constitución de Montecristi', 'Retorno a la democracia'], solucion: [1, 3, 0, 2]}),
  q('s-re-11', `${RE}-3`, PP, 2, 'El levantamiento indígena del Inti Raymi, de 1990, fue liderado por ____.', ['la CONAIE', 'el Consejo Nacional Electoral', 'la Asamblea Nacional', 'el Banco Central'], 0, [
    'Correcto: puso al movimiento indígena en el centro de la política.',
    'El CNE organiza elecciones.',
    'La Asamblea es la función legislativa.',
    'El Banco Central maneja la política monetaria.',
  ], {formato: 'completamiento'}),

  // ── Recursos económicos
  q('s-ec-01', `${EC}-1`, D, 1, 'La pesca de camarón y el cultivo de banano pertenecen al sector ____.', ['primario', 'secundario', 'terciario', 'cuaternario'], 0, [
    'Correcto: obtienen recursos directamente de la naturaleza.',
    'El secundario transforma la materia prima.',
    'El terciario presta servicios.',
    'No corresponde a ese sector.',
  ], {formato: 'completamiento'}),
  q('s-ec-02', `${EC}-1`, D, 2, 'Una fábrica que convierte el cacao en chocolate pertenece al sector ____.', ['secundario', 'primario', 'terciario', 'público'], 0, [
    'Correcto: transforma la materia prima en un producto.',
    'Cosechar el cacao es primario.',
    'Venderlo sería terciario.',
    'Público o privado es otra clasificación.',
  ], {formato: 'completamiento'}),
  q('s-ec-03', `${EC}-1`, D, 2, 'Relaciona cada actividad con su sector.', ['1b, 2a, 3c', '1a, 2b, 3c', '1b, 2c, 3a', '1c, 2a, 3b'], 0, [
    'Correcto: turismo-terciario, refinación de petróleo-secundario, minería-primario.',
    'El turismo es un servicio; la refinación, una transformación.',
    'La refinación es secundaria; la minería, primaria.',
    'El turismo es terciario.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Turismo en Galápagos', 'Refinación de petróleo en Esmeraldas', 'Minería de oro'], derecha: ['Secundario', 'Terciario', 'Primario']}, solucion: [1, 0, 2]}),
  q('s-ec-04', `${EC}-1`, PP, 2, '¿Cuál es el principal producto que exporta el Estado ecuatoriano desde 1972?', ['El petróleo', 'El café', 'Las flores', 'El trigo'], 0, [
    'Correcto: es su mayor fuente de ingresos.',
    'El café es importante, pero no el principal.',
    'Las flores son una exportación importante, pero menor.',
    'Ecuador importa trigo.',
  ]),
  q('s-ec-05', `${EC}-1`, PP, 2, '¿Cuáles son actividades del sector terciario?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: educación, banca y transporte son servicios.',
    'La ganadería es primaria.',
    'La ganadería es primaria.',
    'La ganadería es primaria.',
  ], {formato: 'seleccion', elementos: ['Educación', 'Ganadería', 'Banca', 'Transporte'], solucion: [0, 2, 3]}),
  q('s-ec-06', `${EC}-1`, PP, 2, 'El petróleo y los minerales son recursos ____.', ['no renovables', 'renovables', 'del sector terciario', 'inagotables'], 0, [
    'Correcto: se agotan porque tardan millones de años en formarse.',
    'Los renovables se reponen, como los bosques bien manejados.',
    'Su extracción es del sector primario.',
    'Se agotan.',
  ], {formato: 'completamiento'}),
  q('s-ec-07', `${EC}-1`, PP, 2, 'Una cadena productiva del banano: cosecha en El Oro, empaque en cajas y venta en un supermercado. ¿Qué sectores intervienen?', ['Primario, secundario y terciario', 'Solo el primario', 'Solo el terciario', 'Primario y terciario, nunca el secundario'], 0, [
    'Correcto: cosechar, procesar o empacar, y vender.',
    'El empaque y la venta son otros sectores.',
    'La cosecha es primaria.',
    'El empaque industrial es secundario.',
  ]),
  q('s-ec-08', `${EC}-1`, PP, 1, 'Ecuador es uno de los mayores exportadores del mundo de ____.', ['banano', 'trigo', 'carbón', 'automóviles'], 0, [
    'Correcto: sobre todo desde las provincias de El Oro, Los Ríos y Guayas.',
    'Ecuador importa trigo.',
    'Ecuador no exporta carbón.',
    'Ecuador no es un exportador de autos.',
  ], {formato: 'completamiento'}),
  q('s-ec-09', `${EC}-1`, PP, 2, '¿Qué diferencia un bien de un servicio?', ['El bien es un objeto que se puede tocar; el servicio es una actividad que satisface una necesidad', 'Son lo mismo', 'El servicio siempre es gratuito', 'El bien solo lo produce el Estado'], 0, [
    'Correcto: una tableta de chocolate es un bien; una clase, un servicio.',
    'Son diferentes.',
    'Muchos servicios se pagan.',
    'Los bienes los producen empresas, personas y el Estado.',
  ]),
  q('s-ec-10', `${EC}-1`, PP, 3, 'Si Ecuador vende cacao en grano en lugar de chocolate, ¿qué pierde?', ['El valor agregado que se gana al transformarlo', 'El sector primario', 'La posibilidad de cultivar', 'Nada, cuesta lo mismo'], 0, [
    'Correcto: el producto transformado se vende a mejor precio y genera más empleo.',
    'El cultivo sigue siendo primario.',
    'Sigue cultivando.',
    'El chocolate vale más que el grano.',
  ]),

  // ── Características geográficas
  q('s-ge-01', `${GE}-1`, D, 2, '¿Cuáles son las cuatro regiones naturales del Ecuador?', ['Costa, Sierra, Amazonía y Galápagos', 'Norte, Sur, Este y Oeste', 'Costa, Andes, Selva y Llanos', 'Pichincha, Guayas, Azuay y Napo'], 0, [
    'Correcto: la región insular es Galápagos.',
    'Son puntos cardinales, no regiones naturales.',
    'Los llanos no son una región del Ecuador.',
    'Son provincias, no regiones.',
  ]),
  q('s-ge-02', `${GE}-1`, D, 2, 'El río Guayas, el más importante de la vertiente del Pacífico, se forma por la unión de los ríos ____.', ['Daule y Babahoyo', 'Napo y Pastaza', 'Esmeraldas y Mira', 'Paute y Santiago'], 0, [
    'Correcto: se unen frente a Guayaquil.',
    'El Napo y el Pastaza van al Amazonas.',
    'No forman el Guayas.',
    'El Paute y el Santiago van al Amazonas.',
  ], {formato: 'completamiento'}),
  q('s-ge-03', `${GE}-1`, D, 2, '¿Por qué el Ecuador tiene volcanes activos y sismos frecuentes?', ['Por la subducción de la placa de Nazca bajo la Sudamericana', 'Por estar en la línea equinoccial', 'Por la corriente de Humboldt', 'Por tener cuatro regiones'], 0, [
    'Correcto: es parte del Cinturón de Fuego del Pacífico.',
    'La latitud no causa volcanes.',
    'La corriente influye en el clima, no en los volcanes.',
    'Las regiones no explican los sismos.',
  ]),
  q('s-ge-04', `${GE}-1`, PP, 2, 'La cumbre más alta del Ecuador, ubicada en la cordillera Occidental, es el ____.', ['Chimborazo', 'Cotopaxi', 'Cayambe', 'Tungurahua'], 0, [
    'Correcto: mide unos 6263 m.',
    'El Cotopaxi está en la cordillera Oriental.',
    'El Cayambe está en la cordillera Oriental.',
    'El Tungurahua es más bajo.',
  ], {formato: 'completamiento'}),
  q('s-ge-05', `${GE}-1`, PP, 2, 'Relaciona cada piso climático con un cultivo típico.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: cálido-banano, templado-maíz, frío-papa.',
    'El banano es del piso cálido.',
    'El maíz es del templado y la papa, del frío.',
    'La papa es del piso frío.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cálido o tropical', 'Templado', 'Frío'], derecha: ['Maíz', 'Papa', 'Banano']}, solucion: [2, 0, 1]}),
  q('s-ge-06', `${GE}-1`, PP, 2, 'Los ríos de la vertiente amazónica, como el Napo, desembocan finalmente en el ____.', ['océano Atlántico', 'océano Pacífico', 'golfo de Guayaquil', 'lago San Pablo'], 0, [
    'Correcto: por el río Amazonas.',
    'Al Pacífico van los ríos de la otra vertiente.',
    'Al golfo llega el Guayas.',
    'El lago San Pablo está en Imbabura.',
  ], {formato: 'completamiento'}),
  q('s-ge-07', `${GE}-1`, PP, 2, 'Entre los dos ramales de los Andes se forman los valles interandinos, llamados ____.', ['hoyas', 'nudos', 'páramos', 'llanuras costeras'], 0, [
    'Correcto: separados entre sí por los nudos.',
    'Los nudos son las elevaciones que separan las hoyas.',
    'El páramo es un ecosistema de altura.',
    'Las llanuras costeras están en la Costa.',
  ], {formato: 'completamiento'}),
  q('s-ge-08', `${GE}-1`, PP, 2, '¿Cómo se formaron las islas Galápagos?', ['Por volcanes sobre un punto caliente del fondo marino', 'Por la erosión de la Costa', 'Por la subducción de la placa de Nazca', 'Por el depósito de sedimentos del Guayas'], 0, [
    'Correcto: son islas volcánicas oceánicas.',
    'No se desprendieron del continente.',
    'La subducción forma los Andes, no las Galápagos.',
    'Los sedimentos del Guayas forman islas pequeñas en el golfo.',
  ]),
  q('s-ge-09', `${GE}-1`, PP, 2, '¿Con qué países limita el Ecuador?', ['Colombia al norte y Perú al sur y al este', 'Brasil al este y Perú al sur', 'Venezuela al norte y Bolivia al sur', 'Colombia al sur y Perú al norte'], 0, [
    'Correcto: y al oeste con el océano Pacífico.',
    'Ecuador no limita con Brasil.',
    'Ecuador no limita con Venezuela ni Bolivia.',
    'Están invertidos.',
  ]),
  q('s-ge-10', `${GE}-1`, PP, 2, 'En Ecuador, el clima de cada lugar depende sobre todo de ____.', ['la altitud y las corrientes marinas', 'las cuatro estaciones del año', 'la distancia a Bogotá', 'el número de habitantes'], 0, [
    'Correcto: por eso hay pisos climáticos.',
    'Por estar en la línea equinoccial no tiene cuatro estaciones marcadas.',
    'No tiene relación.',
    'La población no define el clima.',
  ]),

  // ── División político-administrativa
  q('s-dp-01', `${DP}-1`, D, 1, '¿Cuántas provincias tiene el Ecuador?', ['24', '22', '20', '26'], 0, [
    'Correcto: desde 2007, con Santa Elena y Santo Domingo de los Tsáchilas.',
    'Eran 22 antes de 2007.',
    'Son más.',
    'Son menos.',
  ]),
  q('s-dp-02', `${DP}-1`, D, 2, 'Ordena las divisiones territoriales de la mayor a la menor.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: provincia, cantón y parroquia.',
    'La provincia es la mayor.',
    'El cantón está formado por parroquias.',
    'La parroquia es la menor.',
  ], {formato: 'ordenamiento', elementos: ['Parroquia', 'Provincia', 'Cantón'], solucion: [1, 2, 0]}),
  q('s-dp-03', `${DP}-1`, PP, 2, 'Relaciona cada provincia con su región.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: Manabí-Costa, Chimborazo-Sierra, Pastaza-Amazonía, Galápagos-Insular.',
    'Manabí es de la Costa; Chimborazo, de la Sierra.',
    'Chimborazo es de la Sierra; Pastaza, de la Amazonía.',
    'Pastaza es amazónica; Galápagos, insular.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Manabí', 'Chimborazo', 'Pastaza', 'Galápagos'], derecha: ['Amazonía', 'Costa', 'Insular', 'Sierra']}, solucion: [1, 3, 0, 2]}),
  q('s-dp-04', `${DP}-1`, PP, 2, '¿Cuáles son provincias de la Amazonía?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: Sucumbíos, Napo y Morona Santiago.',
    'Bolívar es una provincia de la Sierra.',
    'Bolívar es de la Sierra.',
    'Bolívar es de la Sierra.',
  ], {formato: 'seleccion', elementos: ['Sucumbíos', 'Napo', 'Bolívar', 'Morona Santiago'], solucion: [0, 1, 3]}),
  q('s-dp-05', `${DP}-1`, PP, 2, 'Las dos provincias más recientes, creadas en 2007, son ____.', ['Santa Elena y Santo Domingo de los Tsáchilas', 'Orellana y Sucumbíos', 'Galápagos y El Oro', 'Cañar y Azuay'], 0, [
    'Correcto: así el país llegó a 24 provincias.',
    'Orellana (1998) y Sucumbíos (1989) son anteriores.',
    'Galápagos y El Oro son mucho más antiguas.',
    'Cañar y Azuay son antiguas.',
  ], {formato: 'completamiento'}),
  q('s-dp-06', `${DP}-2`, D, 2, 'En un barrio de Ambato no hay alcantarillado. ¿Qué gobierno es competente?', ['El municipio (GAD cantonal)', 'La prefectura', 'La junta parroquial', 'La Asamblea Nacional'], 0, [
    'Correcto: agua potable y alcantarillado son competencias municipales.',
    'La prefectura se ocupa de vías rurales y riego.',
    'La junta parroquial rural no tiene esa competencia.',
    'La Asamblea hace las leyes nacionales.',
  ]),
  q('s-dp-07', `${DP}-2`, PP, 2, 'El riego y las vías rurales de una provincia son competencia de la ____.', ['prefectura', 'alcaldía', 'presidencia de la República', 'tenencia política'], 0, [
    'Correcto: el GAD provincial.',
    'La alcaldía se ocupa de lo urbano del cantón: agua, basura, uso del suelo.',
    'El Ejecutivo se ocupa de las políticas nacionales.',
    'La tenencia política representa al Ejecutivo en la parroquia.',
  ], {formato: 'completamiento'}),
  q('s-dp-08', `${DP}-2`, PP, 2, 'Relaciona cada GAD con su autoridad.', ['1b, 2c, 3a', '1a, 2b, 3c', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: provincial-prefecto, municipal-alcalde, parroquial rural-presidente de la junta.',
    'El GAD provincial lo dirige el prefecto.',
    'El municipal lo dirige el alcalde.',
    'El parroquial lo dirige el presidente de la junta.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Provincial', 'Municipal', 'Parroquial rural'], derecha: ['Presidente de la junta parroquial', 'Prefecto o prefecta', 'Alcalde o alcaldesa']}, solucion: [1, 2, 0]}),
  q('s-dp-09', `${DP}-2`, PP, 2, '¿Cada cuánto se eligen las autoridades de los GAD?', ['Cada cuatro años', 'Cada año', 'Cada diez años', 'No se eligen: las nombra el presidente'], 0, [
    'Correcto: en las elecciones seccionales.',
    'Su periodo es más largo.',
    'Su periodo es más corto.',
    'Se eligen por voto popular.',
  ]),
  q('s-dp-10', `${DP}-2`, PP, 2, '¿Qué ley regula la organización y las competencias de los GAD?', ['El COOTAD', 'El Código del Trabajo', 'La LOEI', 'El Código Civil'], 0, [
    'Correcto: el Código Orgánico de Organización Territorial, Autonomía y Descentralización.',
    'El Código del Trabajo regula lo laboral.',
    'La LOEI regula la educación.',
    'El Código Civil regula las relaciones entre personas.',
  ]),

  // ── El Estado ecuatoriano
  q('s-es-01', `${ES}-1`, D, 2, '¿Qué función del Estado hace las leyes y fiscaliza al Ejecutivo?', ['La Legislativa (Asamblea Nacional)', 'La Judicial', 'La Electoral', 'La Ejecutiva'], 0, [
    'Correcto: además aprueba el presupuesto y hace juicio político.',
    'La Judicial administra justicia.',
    'La Electoral organiza las elecciones.',
    'La Ejecutiva gobierna y aplica las leyes.',
  ]),
  q('s-es-02', `${ES}-1`, D, 2, 'Relaciona cada función con su institución.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: Electoral-CNE, Judicial-Corte Nacional de Justicia, Transparencia y Control Social-Contraloría, Ejecutiva-ministerios.',
    'El CNE es de la Electoral; la Corte Nacional, de la Judicial.',
    'La Corte Nacional es de la Judicial; la Contraloría, de Transparencia.',
    'La Contraloría es de Transparencia; los ministerios, de la Ejecutiva.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Electoral', 'Judicial', 'Transparencia y Control Social', 'Ejecutiva'], derecha: ['Contraloría General del Estado', 'Consejo Nacional Electoral', 'Ministerios', 'Corte Nacional de Justicia']}, solucion: [1, 3, 0, 2]}),
  q('s-es-03', `${ES}-1`, D, 2, '¿Cuántas funciones tiene el Estado ecuatoriano según la Constitución de 2008?', ['Cinco', 'Tres', 'Cuatro', 'Seis'], 0, [
    'Correcto: Ejecutiva, Legislativa, Judicial, Electoral y de Transparencia y Control Social.',
    'Tres eran los poderes clásicos; la Constitución de 2008 agregó dos.',
    'Falta una.',
    'Son cinco: la Corte Constitucional no es una función.',
  ]),
  q('s-es-04', `${ES}-1`, PP, 2, 'El jefe de Estado y de Gobierno del Ecuador es el ____.', ['presidente de la República', 'presidente de la Asamblea', 'presidente de la Corte Nacional', 'presidente del CNE'], 0, [
    'Correcto: dirige la función Ejecutiva.',
    'Preside la función Legislativa.',
    'Preside el máximo tribunal de justicia ordinaria.',
    'Preside el organismo electoral.',
  ], {formato: 'completamiento'}),
  q('s-es-05', `${ES}-1`, PP, 2, 'Un ciudadano quiere denunciar un posible acto de corrupción en el uso de fondos públicos. ¿Qué función tiene instituciones para eso?', ['La de Transparencia y Control Social', 'La Electoral', 'La Legislativa', 'Ninguna'], 0, [
    'Correcto: el CPCCS y la Contraloría reciben y controlan esos casos.',
    'La Electoral organiza elecciones.',
    'La Legislativa fiscaliza, pero la denuncia ciudadana va a los órganos de control.',
    'Sí existen instituciones para eso.',
  ]),
  q('s-es-06', `${ES}-1`, PP, 2, 'El organismo que resuelve los reclamos y conflictos de las elecciones es el ____.', ['Tribunal Contencioso Electoral', 'Consejo Nacional Electoral', 'Consejo de la Judicatura', 'Defensoría del Pueblo'], 0, [
    'Correcto: es la justicia electoral.',
    'El CNE organiza las elecciones.',
    'El Consejo de la Judicatura administra la función Judicial.',
    'La Defensoría protege los derechos.',
  ], {formato: 'completamiento'}),
  q('s-es-07', `${ES}-1`, PP, 2, '¿Cuáles son atribuciones de la Asamblea Nacional?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: hacer leyes, fiscalizar y aprobar el presupuesto.',
    'Juzgar delitos corresponde a la función Judicial.',
    'Juzgar delitos es de la función Judicial.',
    'Juzgar delitos es de la función Judicial.',
  ], {formato: 'seleccion', elementos: ['Expedir y reformar leyes', 'Fiscalizar al Ejecutivo', 'Juzgar delitos', 'Aprobar el Presupuesto General del Estado'], solucion: [0, 1, 3]}),
  q('s-es-08', `${ES}-1`, PP, 2, '¿Qué órgano es el máximo intérprete de la Constitución?', ['La Corte Constitucional', 'La Corte Nacional de Justicia', 'La Asamblea Nacional', 'La Presidencia'], 0, [
    'Correcto: y no forma parte de las cinco funciones.',
    'La Corte Nacional es el máximo tribunal de la justicia ordinaria.',
    'La Asamblea hace las leyes.',
    'La Presidencia dirige el Ejecutivo.',
  ]),
  q('s-es-09', `${ES}-1`, PP, 2, '¿Por qué el Estado se divide en funciones independientes?', ['Para que ningún poder concentre todo y unos controlen a otros', 'Para que haya más funcionarios', 'Para que el presidente tome todas las decisiones', 'Para eliminar las elecciones'], 0, [
    'Correcto: es la separación y el equilibrio de poderes.',
    'El fin no es crear más cargos.',
    'Es lo contrario: limitar el poder.',
    'Las elecciones son parte de la democracia.',
  ]),
  q('s-es-10', `${ES}-1`, PP, 1, 'La Asamblea Nacional del Ecuador es ____.', ['unicameral', 'bicameral', 'nombrada por el presidente', 'parte de la función Judicial'], 0, [
    'Correcto: tiene una sola cámara.',
    'No tiene dos cámaras (diputados y senadores).',
    'Sus miembros se eligen por voto popular.',
    'Es la función Legislativa.',
  ], {formato: 'completamiento'}),

  // ── Derechos y responsabilidades
  q('s-de-01', `${DE}-1`, D, 2, '¿Qué país fue el primero en reconocer los derechos de la naturaleza en su Constitución?', ['Ecuador', 'Colombia', 'Perú', 'Bolivia'], 0, [
    'Correcto: en la Constitución de 2008.',
    'No fue Colombia.',
    'No fue el Perú.',
    'Bolivia aprobó leyes después, pero el primero en la Constitución fue Ecuador.',
  ]),
  q('s-de-02', `${DE}-1`, D, 2, 'Según la Constitución, el voto es facultativo para las personas ____.', ['de 16 y 17 años y mayores de 65', 'de 18 a 65 años', 'que viven en Quito', 'que trabajan en el sector privado'], 0, [
    'Correcto: también para quienes viven en el exterior, militares y policías, y personas con discapacidad.',
    'De 18 a 65 años es obligatorio.',
    'El lugar de residencia en el país no cambia la obligación.',
    'El sector en que trabajan no influye.',
  ], {formato: 'completamiento'}),
  q('s-de-03', `${DE}-1`, D, 2, '«Ama killa, ama llulla, ama shwa» es una responsabilidad de la Constitución que significa ____.', ['no ser ocioso, no mentir, no robar', 'respetar a los mayores', 'cuidar el agua', 'votar en las elecciones'], 0, [
    'Correcto: está en el artículo 83.',
    'No es su traducción.',
    'No es su traducción.',
    'No es su traducción.',
  ], {formato: 'completamiento'}),
  q('s-de-04', `${DE}-1`, PP, 2, 'Relaciona cada derecho con su grupo.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: educación-buen vivir, votar-participación, mantener su lengua y territorio-colectivos, restauración de ecosistemas-naturaleza.',
    'La educación es del buen vivir; votar, de participación.',
    'Votar es de participación; la lengua y el territorio, colectivos.',
    'La lengua y el territorio son colectivos; la restauración, de la naturaleza.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Educación gratuita', 'Elegir y ser elegido', 'Mantener su lengua y su territorio', 'Restauración de un ecosistema dañado'], derecha: ['Colectivos', 'Del buen vivir', 'De la naturaleza', 'De participación']}, solucion: [1, 3, 0, 2]}),
  q('s-de-05', `${DE}-1`, PP, 2, '¿Cuáles son grupos de atención prioritaria?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: niñas y niños, adultos mayores y personas con discapacidad.',
    'Los empresarios no son, por eso, un grupo de atención prioritaria.',
    'Ser empresario no da atención prioritaria.',
    'Ser empresario no da atención prioritaria.',
  ], {formato: 'seleccion', elementos: ['Niñas, niños y adolescentes', 'Adultos mayores', 'Empresarios', 'Personas con discapacidad'], solucion: [0, 1, 3]}),
  q('s-de-06', `${DE}-1`, PP, 2, 'La Constitución de 2008 define al Ecuador como un Estado constitucional de ____.', ['derechos y justicia', 'derecho y orden', 'mercado y propiedad', 'unidad y fuerza'], 0, [
    'Correcto: así lo dice su artículo 1.',
    'No es la fórmula de la Constitución.',
    'No es la fórmula de la Constitución.',
    'No es la fórmula de la Constitución.',
  ], {formato: 'completamiento'}),
  q('s-de-07', `${DE}-1`, PP, 2, '¿Qué significa que los derechos sean irrenunciables?', ['Que nadie puede renunciar a ellos ni venderlos', 'Que solo los tienen los adultos', 'Que el Estado puede quitarlos', 'Que se pierden si no se usan'], 0, [
    'Correcto: también son de igual jerarquía.',
    'Los tienen todas las personas.',
    'El Estado debe garantizarlos.',
    'No se pierden.',
  ]),
  q('s-de-08', `${DE}-1`, PP, 2, '¿Cuál es una responsabilidad de los ecuatorianos según la Constitución?', ['Pagar los tributos', 'Votar desde los 12 años', 'Hablar solo castellano', 'Vivir en la ciudad'], 0, [
    'Correcto: junto a cumplir la ley y respetar la naturaleza.',
    'El voto empieza a los 16, como facultativo.',
    'Se reconocen las lenguas ancestrales.',
    'No es una responsabilidad.',
  ]),
  q('s-de-09', `${DE}-1`, PP, 2, 'Agua, alimentación, salud, educación y vivienda son derechos ____.', ['del buen vivir', 'de la naturaleza', 'colectivos', 'de protección'], 0, [
    'Correcto: el «sumak kawsay».',
    'Los de la naturaleza protegen a la Pacha Mama.',
    'Los colectivos son de pueblos y nacionalidades.',
    'Los de protección garantizan el debido proceso.',
  ], {formato: 'completamiento'}),
  q('s-de-10', `${DE}-1`, PP, 2, 'Un docente explica a sus estudiantes que votar es un derecho y también una obligación. ¿Para quiénes es obligación?', ['Para las personas de 18 a 65 años', 'Para todos los mayores de 16', 'Solo para los empleados públicos', 'Para nadie: siempre es voluntario'], 0, [
    'Correcto: fuera de ese rango, y en otros casos, es facultativo.',
    'De 16 a 18 es facultativo.',
    'No depende de dónde trabajen.',
    'De 18 a 65 años es obligatorio.',
  ]),

  // ── Diversidad cultural
  q('s-dc-01', `${DC}-1`, D, 2, '¿Qué organización lideró el levantamiento indígena del Inti Raymi en 1990?', ['La CONAIE', 'La UNE', 'El CNE', 'La Contraloría'], 0, [
    'Correcto: la Confederación de Nacionalidades Indígenas del Ecuador.',
    'La UNE agrupa a docentes.',
    'El CNE organiza elecciones.',
    'La Contraloría controla los recursos públicos.',
  ]),
  q('s-dc-02', `${DC}-1`, PP, 2, 'Ciudadanos que vigilan una obra pública para que se cumpla bien forman una ____.', ['veeduría ciudadana', 'junta parroquial', 'función Legislativa', 'empresa privada'], 0, [
    'Correcto: es un mecanismo de control social.',
    'La junta parroquial es un GAD.',
    'La función Legislativa es la Asamblea.',
    'No es una empresa.',
  ], {formato: 'completamiento'}),
  q('s-dc-03', `${DC}-1`, PP, 2, 'En una sesión del concejo municipal participa un representante de los barrios con voz y voto en un tema. ¿Qué mecanismo es?', ['La silla vacía', 'La consulta previa', 'El juicio político', 'La muerte cruzada'], 0, [
    'Correcto: permite la participación ciudadana en los GAD.',
    'La consulta previa es a las comunidades por proyectos en su territorio.',
    'El juicio político lo hace la Asamblea.',
    'La muerte cruzada es entre el presidente y la Asamblea.',
  ]),
  q('s-dc-04', `${DC}-1`, PP, 2, '¿Cuáles son formas de participación ciudadana?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: presupuestos participativos, veedurías y consulta previa.',
    'Nombrar ministros es atribución del presidente.',
    'Nombrar ministros es atribución del presidente.',
    'Nombrar ministros es atribución del presidente.',
  ], {formato: 'seleccion', elementos: ['Presupuestos participativos', 'Veedurías ciudadanas', 'Nombrar a los ministros', 'Consulta previa a las comunidades'], solucion: [0, 1, 3]}),
  q('s-dc-05', `${DC}-1`, PP, 1, 'La organización que agrupa a los docentes del magisterio fiscal es la ____.', ['UNE', 'CONAIE', 'CONFENIAE', 'ECUARUNARI'], 0, [
    'Correcto: la Unión Nacional de Educadores.',
    'La CONAIE agrupa a las nacionalidades indígenas.',
    'La CONFENIAE agrupa a las nacionalidades amazónicas.',
    'ECUARUNARI agrupa a los pueblos kichwa de la Sierra.',
  ], {formato: 'completamiento'}),
  q('s-dc-06', `${DC}-2`, D, 2, 'Una relación de respeto, diálogo e intercambio en igualdad entre culturas se llama ____.', ['interculturalidad', 'multiculturalidad', 'aculturación', 'etnocentrismo'], 0, [
    'Correcto: es lo que pide la Constitución.',
    'La multiculturalidad solo indica que conviven varias culturas.',
    'La aculturación es la pérdida de la cultura propia.',
    'El etnocentrismo es juzgar a otros desde la propia cultura.',
  ], {formato: 'completamiento'}),
  q('s-dc-07', `${DC}-2`, D, 2, 'Una persona dice que una lengua indígena «no es un idioma de verdad». ¿Qué actitud muestra?', ['Etnocentrismo', 'Interculturalidad', 'Sincretismo', 'Plurinacionalidad'], 0, [
    'Correcto: juzga otra cultura tomando la suya como superior.',
    'La interculturalidad respeta en igualdad.',
    'El sincretismo es la fusión de creencias.',
    'La plurinacionalidad reconoce varias nacionalidades.',
  ]),
  q('s-dc-08', `${DC}-2`, PP, 2, 'Relaciona cada término con su ejemplo.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: sincretismo-Mama Negra, aculturación-joven que deja su lengua por vergüenza, plurinacionalidad-14 nacionalidades reconocidas, interculturalidad-educación intercultural bilingüe.',
    'La Mama Negra es sincretismo; dejar la lengua, aculturación.',
    'Dejar la lengua es aculturación; las 14 nacionalidades, plurinacionalidad.',
    'Las 14 nacionalidades son plurinacionalidad; la educación bilingüe, interculturalidad.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Sincretismo', 'Aculturación', 'Plurinacionalidad', 'Interculturalidad'], derecha: ['Ecuador reconoce 14 nacionalidades indígenas', 'La fiesta de la Mama Negra en Latacunga', 'La Educación Intercultural Bilingüe', 'Un joven deja su lengua materna por vergüenza']}, solucion: [1, 3, 0, 2]}),
  q('s-dc-09', `${DC}-2`, PP, 2, 'Los otavalos, saraguros y salasakas son ____ de la nacionalidad kichwa.', ['pueblos', 'nacionalidades independientes', 'provincias', 'organizaciones sindicales'], 0, [
    'Correcto: grupos con identidad propia dentro de una nacionalidad.',
    'Forman parte de la nacionalidad kichwa.',
    'Son pueblos, no divisiones territoriales.',
    'No son sindicatos.',
  ], {formato: 'completamiento'}),
  q('s-dc-10', `${DC}-2`, PP, 2, '¿Qué diferencia la multiculturalidad de la interculturalidad?', ['La primera indica que conviven varias culturas; la segunda, que se relacionan con respeto e igualdad', 'Son lo mismo', 'La interculturalidad elimina las diferencias', 'La multiculturalidad solo existe en Europa'], 0, [
    'Correcto: la Constitución busca la interculturalidad.',
    'Son conceptos distintos.',
    'Respeta y valora las diferencias.',
    'Existe en muchos países, incluido el Ecuador.',
  ]),
];
