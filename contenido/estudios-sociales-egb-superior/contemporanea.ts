import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Historia e identidad: Ecuador republicano, el mundo en el siglo XX y
// América Latina en los siglos XX y XXI (ficha 4.2.1, pág. 7).

export const LECCIONES_CONTEMPORANEA: Record<string, TemaAbierto> = {
  'soc-republica': {
    abierto: true,
    minutos: {1: 11, 2: 10, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Tras separarse de la Gran Colombia, Ecuador fue gobernado por una minoría de grandes terratenientes de la Sierra y comerciantes de la Costa. El poder se apoyaba en la hacienda, el trabajo indígena y la Iglesia. Fue una época de caudillos y de conflictos entre regiones.'},
        {
          tipo: 'puntos',
          titulo: 'Etapas y personajes',
          puntos: [
            'Floreanismo: Juan José Flores fue el primer presidente, en 1830.',
            'Revolución marcista: en 1845 expulsó a Flores y llevó al poder a la élite costeña.',
            'Urbina y Robles: abolieron la esclavitud (1851) y el tributo indígena (1857).',
            'García Moreno: de 1860 a 1875, Estado católico, obras públicas y educación.',
            'Progresismo: de 1883 a 1895, gobiernos moderados antes de la Revolución liberal.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Sierra y Costa en el siglo XIX',
          columnas: ['Sierra', 'Costa'],
          filas: [
            {aspecto: 'Economía', a: 'Haciendas y obrajes.', b: 'Exportación de cacao y comercio.'},
            {aspecto: 'Mano de obra', a: 'Indígenas sujetos al concertaje.', b: 'Peones y jornaleros agrícolas.'},
            {aspecto: 'Tendencia política', a: 'Conservadora.', b: 'Liberal.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El concertaje',
          situacion: 'Un indígena recibe un adelanto de dinero del hacendado y queda obligado a trabajar para él hasta pagarlo, pero la deuda nunca termina. ¿Qué era el concertaje?',
          explicacion: 'Mecanismo: una deuda que ataba al trabajador y a su familia a la hacienda. Efecto: era casi una servidumbre, porque la deuda se heredaba. Final: se abolió en 1918, al eliminarse la prisión por deudas.',
        },
        {tipo: 'clave', texto: 'Estado oligárquico terrateniente (1830-1895): poder de los terratenientes, hacienda, concertaje e Iglesia. Flores, Revolución marcista (1845), fin de la esclavitud (1851) y del tributo indígena (1857), García Moreno y progresismo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El 5 de junio de 1895, la Revolución liberal llevó al poder a Eloy Alfaro, y desde 1896 se construyó un Estado liberal, laico y modernizador. Lo apoyó la burguesía comercial de la Costa, enriquecida por el auge del cacao.'},
        {
          tipo: 'puntos',
          titulo: 'Las transformaciones liberales',
          puntos: [
            'Estado laico: la separación entre el Estado y la Iglesia.',
            'Educación laica: escuelas públicas gratuitas y normales para formar docentes.',
            'Derechos civiles: el matrimonio civil y el divorcio.',
            'Ferrocarril: une Guayaquil y Quito desde 1908.',
            'Mujeres: entran al empleo público; en 1929 se reconoce su derecho al voto.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Auge cacaotero y auge bananero',
          columnas: ['Auge cacaotero', 'Auge bananero'],
          filas: [
            {aspecto: 'Producto', a: 'El cacao, la «pepa de oro».', b: 'El banano.'},
            {aspecto: 'Época', a: 'De fines del siglo XIX a los años veinte.', b: 'De 1948 a los años sesenta.'},
            {aspecto: 'Quién lo impulsó', a: 'Los grandes exportadores de Guayaquil.', b: 'El gobierno de Galo Plaza, entre otros.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El ferrocarril de Alfaro',
          situacion: 'En 1908 llegó a Quito el tren desde Guayaquil. ¿Por qué fue tan importante?',
          explicacion: 'Integración: unió la Costa y la Sierra, antes separadas por días de viaje. Economía: facilitó el comercio de productos entre las regiones. Símbolo: representó la modernización del Estado liberal.',
        },
        {tipo: 'clave', texto: 'Revolución liberal (5 de junio de 1895, Eloy Alfaro): Estado laico, educación laica, matrimonio civil y divorcio, ferrocarril Guayaquil-Quito (1908) y voto femenino (1929). Economía del cacao y luego del banano.'},
      ],
      3: [
        {tipo: 'texto', texto: 'En 1979 Ecuador volvió a la democracia, después de casi una década de gobiernos militares. Desde entonces vivió crisis económicas, una gran migración, la dolarización y una nueva Constitución, y crecieron los movimientos sociales, en especial el indígena.'},
        {
          tipo: 'puntos',
          titulo: 'Los hitos, en orden',
          puntos: [
            'Retorno a la democracia: en 1979, con Jaime Roldós.',
            'Levantamiento indígena: en 1990, la CONAIE paraliza el país.',
            'Paz con el Perú: en 1998 se firma el acuerdo de Brasilia.',
            'Feriado bancario: en 1999 se congelan los depósitos.',
            'Dolarización: en 2000 el dólar reemplaza al sucre.',
            'Nueva Constitución: en 2008 se aprueba la de Montecristi.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Con el sucre y con el dólar',
          columnas: ['Con el sucre', 'Con el dólar'],
          filas: [
            {aspecto: 'Inflación', a: 'Muy alta: llegó a cerca del 90 % en 2000.', b: 'Baja y estable.'},
            {aspecto: 'Moneda propia', a: 'El Banco Central la emitía.', b: 'Ecuador ya no emite su moneda.'},
            {aspecto: 'Los ahorros', a: 'Perdían valor rápidamente.', b: 'Conservan mejor su valor.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La migración de fin de siglo',
          situacion: 'Después de la crisis de 1999, cientos de miles de ecuatorianos emigraron a España, Italia y Estados Unidos. ¿Qué cambió en el país?',
          explicacion: 'Economía: las remesas que enviaban se volvieron una de las principales fuentes de divisas. Familias: muchos niños crecieron lejos de sus padres. Cultura: las comunidades se transformaron con nuevas costumbres y consumos.',
        },
        {tipo: 'clave', texto: 'Ecuador 1979-2021: retorno a la democracia (1979), levantamiento indígena (1990), paz con el Perú (1998), feriado bancario (1999), dolarización (2000), migración masiva y Constitución de Montecristi (2008).'},
      ],
    },
  },

  'soc-siglo-xx': {
    abierto: true,
    minutos: {1: 9, 2: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Entre fines del siglo XIX y la Primera Guerra Mundial, las potencias industriales se repartieron África y gran parte de Asia. El imperialismo buscaba materias primas, mercados y poder, y se justificaba con la idea racista de una «misión civilizadora».'},
        {
          tipo: 'puntos',
          titulo: 'Causas del imperialismo',
          puntos: [
            'Económicas: conseguir materias primas baratas y nuevos mercados.',
            'Políticas: ganar poder y prestigio frente a otras potencias.',
            'Demográficas: enviar a las colonias el exceso de población.',
            'Ideológicas: la falsa idea de una raza superior que debía «civilizar».',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Imperialismo europeo y estadounidense',
          columnas: ['Europeo', 'Estadounidense'],
          filas: [
            {aspecto: 'Zona de influencia', a: 'África y Asia.', b: 'América Latina y el Caribe.'},
            {aspecto: 'Forma', a: 'Colonias ocupadas directamente.', b: 'Control económico e intervenciones militares.'},
            {aspecto: 'Ejemplo', a: 'El reparto de África en Berlín (1884-1885).', b: 'La doctrina Monroe y la política del garrote.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Fronteras trazadas con regla',
          situacion: 'Muchas fronteras de África son líneas rectas. ¿Por qué?',
          explicacion: 'Origen: las potencias europeas las trazaron sobre mapas en la Conferencia de Berlín, sin consultar a los pueblos africanos. Efecto: separaron a pueblos unidos y juntaron a pueblos rivales. Consecuencia: muchos conflictos africanos actuales vienen de esas fronteras.',
        },
        {tipo: 'clave', texto: 'Imperialismo (fines del s. XIX a 1914): las potencias industriales se reparten África y Asia (Conferencia de Berlín). Causas económicas, políticas, demográficas e ideológicas. Estados Unidos en América Latina.'},
      ],
      2: [
        {tipo: 'texto', texto: 'En el siglo XX hubo dos guerras mundiales que cambiaron el mapa del planeta. La Primera (1914-1918) enfrentó a imperios europeos; la Segunda (1939-1945), la más mortífera de la historia, enfrentó a los Aliados con el Eje.'},
        {
          tipo: 'comparacion',
          titulo: 'Primera y Segunda Guerra Mundial',
          columnas: ['Primera Guerra Mundial', 'Segunda Guerra Mundial'],
          filas: [
            {aspecto: 'Años', a: 'De 1914 a 1918.', b: 'De 1939 a 1945.'},
            {aspecto: 'Bandos', a: 'La Triple Entente contra las Potencias Centrales.', b: 'Aliados contra el Eje: Alemania, Italia y Japón.'},
            {aspecto: 'Detonante', a: 'El asesinato del archiduque Francisco Fernando.', b: 'La invasión alemana de Polonia.'},
            {aspecto: 'Consecuencia', a: 'El Tratado de Versalles.', b: 'La creación de la ONU y la Guerra Fría.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Causas de fondo',
          puntos: [
            'Nacionalismo: rivalidades entre naciones que se creían superiores.',
            'Imperialismo: competencia por colonias y mercados.',
            'Carrera armamentista: las potencias se armaron cada vez más.',
            'Crisis de 1929: la gran depresión favoreció el ascenso del fascismo y del nazismo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El Holocausto',
          situacion: 'Durante la Segunda Guerra Mundial, el régimen nazi asesinó a unos seis millones de judíos y a millones de personas más. ¿Por qué se estudia en la escuela?',
          explicacion: 'Hecho: fue un genocidio planificado por el Estado nazi. Lección: muestra a dónde puede llevar el racismo cuando se vuelve política de Estado. Respuesta del mundo: impulsó la Declaración Universal de los Derechos Humanos de 1948.',
        },
        {tipo: 'clave', texto: 'Primera Guerra Mundial (1914-1918): Sarajevo y Tratado de Versalles. Segunda (1939-1945): invasión de Polonia, Holocausto y bomba atómica; después, la ONU y la Guerra Fría. Causas: nacionalismo, imperialismo, armamentismo y crisis de 1929.'},
      ],
    },
  },

  'soc-latam': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 10, 4: 9, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En 1917, la Revolución rusa, dirigida por Lenin y los bolcheviques, derrocó al zar y creó el primer Estado socialista, que en 1922 se convirtió en la Unión Soviética. Sus ideas llegaron a América Latina e influyeron en partidos, sindicatos y movimientos sociales.'},
        {
          tipo: 'puntos',
          titulo: 'Su influencia en América Latina',
          puntos: [
            'Partidos: se fundaron partidos socialistas y comunistas, como el Partido Socialista Ecuatoriano (1926).',
            'Sindicatos: el movimiento obrero se organizó y exigió derechos laborales.',
            'Reforma agraria: creció la demanda de repartir la tierra.',
            'Pensadores: José Carlos Mariátegui adaptó el marxismo a la realidad andina.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Rusia zarista y Unión Soviética',
          columnas: ['Rusia zarista', 'Unión Soviética'],
          filas: [
            {aspecto: 'Gobierno', a: 'La monarquía absoluta del zar.', b: 'El gobierno del Partido Comunista.'},
            {aspecto: 'Economía', a: 'Agraria, con grandes propietarios.', b: 'Planificada por el Estado.'},
            {aspecto: 'La tierra', a: 'En manos de la nobleza.', b: 'Colectivizada.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los derechos laborales',
          situacion: 'En 1938 Ecuador aprobó su primer Código del Trabajo. ¿Qué relación tiene con las ideas socialistas?',
          explicacion: 'Contexto: sindicatos y partidos de izquierda, influidos por la Revolución rusa, reclamaban derechos. Logros: jornada máxima, salario mínimo y protección al trabajador. Lección: las ideas internacionales se tradujeron en leyes nacionales.',
        },
        {tipo: 'clave', texto: 'Revolución rusa (1917, Lenin): primer Estado socialista (URSS, 1922). En América Latina: partidos socialistas y comunistas (Partido Socialista Ecuatoriano, 1926), sindicatos, reforma agraria y el pensamiento de Mariátegui.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Después de la Segunda Guerra Mundial, la CEPAL, con Raúl Prebisch, propuso que América Latina dejara de depender de exportar materias primas. El desarrollismo buscó industrializar la región con un Estado fuerte que protegiera la industria nacional.'},
        {
          tipo: 'puntos',
          titulo: 'Rasgos del desarrollismo',
          puntos: [
            'Sustitución de importaciones: producir en el país lo que antes se compraba afuera.',
            'Estado planificador: el Estado invierte, planifica y crea empresas.',
            'Protección arancelaria: altos impuestos a los productos importados.',
            'Reforma agraria: repartir tierras para modernizar el campo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Modelo agroexportador y desarrollismo',
          columnas: ['Modelo agroexportador', 'Desarrollismo'],
          filas: [
            {aspecto: 'Qué produce', a: 'Materias primas para exportar.', b: 'Bienes industriales para el mercado interno.'},
            {aspecto: 'Papel del Estado', a: 'Pequeño.', b: 'Grande y planificador.'},
            {aspecto: 'Época', a: 'Hasta los años treinta.', b: 'De los años cincuenta a los setenta.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Hecho en el país',
          situacion: 'En los años setenta, Ecuador usó los ingresos del petróleo para impulsar industrias nacionales. ¿Qué modelo seguía?',
          explicacion: 'Modelo: el desarrollismo, con sustitución de importaciones. Herramientas: el Estado financió industrias y puso aranceles a los productos importados. Límite: muchas industrias dependían de insumos importados y de la protección del Estado.',
        },
        {tipo: 'clave', texto: 'Desarrollismo (CEPAL, Raúl Prebisch; años 50 a 70): industrialización por sustitución de importaciones, Estado planificador, aranceles y reforma agraria.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Entre los años sesenta y ochenta, muchos países de América Latina fueron gobernados por dictaduras militares. Se justificaron con la Doctrina de Seguridad Nacional, que veía como enemigo interno a cualquier opositor, en plena Guerra Fría.'},
        {
          tipo: 'puntos',
          titulo: 'Dictaduras de la región',
          puntos: [
            'Brasil: régimen militar de 1964 a 1985.',
            'Chile: Augusto Pinochet, de 1973 a 1990.',
            'Argentina: la junta militar de 1976 a 1983.',
            'Ecuador: la junta militar de 1963 a 1966 y los gobiernos militares de 1972 a 1979.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y efectos',
          columnas: ['Causas', 'Efectos'],
          filas: [
            {aspecto: 'Política', a: 'El temor al comunismo en la Guerra Fría.', b: 'Supresión de partidos y elecciones.'},
            {aspecto: 'Sociedad', a: 'Protestas y movimientos sociales.', b: 'Persecución, desaparecidos y exilio.'},
            {aspecto: 'Economía', a: 'Crisis y desigualdad.', b: 'Aumento de la deuda externa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El Plan Cóndor',
          situacion: 'En los años setenta, varias dictaduras del Cono Sur coordinaron la persecución de opositores más allá de sus fronteras. ¿Qué fue el Plan Cóndor?',
          explicacion: 'Qué fue: una alianza secreta de los servicios de inteligencia de Chile, Argentina, Uruguay, Paraguay, Bolivia y Brasil. Efecto: miles de personas fueron secuestradas, torturadas o desaparecidas. Memoria: hoy se estudia para que no se repita.',
        },
        {tipo: 'clave', texto: 'Dictaduras militares (años 60 a 80): Doctrina de Seguridad Nacional y Guerra Fría. Brasil, Chile (Pinochet), Argentina y Ecuador (1963-1966 y 1972-1979). Efectos: violación de derechos humanos, desaparecidos y deuda externa.'},
      ],
      4: [
        {tipo: 'texto', texto: 'En 1959, Fidel Castro, Ernesto «Che» Guevara y su movimiento guerrillero derrocaron al dictador Fulgencio Batista en Cuba. La revolución se declaró socialista y se alió con la Unión Soviética, en plena Guerra Fría.'},
        {
          tipo: 'puntos',
          titulo: 'Consecuencias en América Latina',
          puntos: [
            'Guerrillas: surgieron movimientos armados inspirados en Cuba.',
            'Alianza para el Progreso: EE. UU. ofreció ayuda económica para frenar el comunismo.',
            'Reformas agrarias: varios países, como Ecuador en 1964, repartieron tierras.',
            'Embargo: EE. UU. impuso un bloqueo económico a Cuba desde 1962.',
            'Golpes militares: el temor al comunismo sirvió para justificarlos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Cuba antes y después de 1959',
          columnas: ['Antes de 1959', 'Después de 1959'],
          filas: [
            {aspecto: 'Gobierno', a: 'La dictadura de Batista.', b: 'El gobierno revolucionario de Fidel Castro.'},
            {aspecto: 'Economía', a: 'Dependiente de Estados Unidos.', b: 'Socialista y aliada de la Unión Soviética.'},
            {aspecto: 'Relación con Estados Unidos', a: 'Estrecha.', b: 'Rota, con embargo desde 1962.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La crisis de los misiles',
          situacion: 'En 1962, la Unión Soviética instaló misiles nucleares en Cuba, a unos 150 km de Estados Unidos. ¿Por qué el mundo estuvo cerca de una guerra nuclear?',
          explicacion: 'Tensión: Estados Unidos lo vio como una amenaza directa y bloqueó la isla. Negociación: tras trece días, la Unión Soviética retiró los misiles y Estados Unidos prometió no invadir Cuba. Lección: fue el momento más peligroso de la Guerra Fría.',
        },
        {tipo: 'clave', texto: 'Revolución cubana (1959, Fidel Castro y el Che Guevara): Cuba socialista y aliada de la URSS. Consecuencias: guerrillas, Alianza para el Progreso, reformas agrarias (Ecuador, 1964), embargo y crisis de los misiles (1962).'},
      ],
      5: [
        {tipo: 'texto', texto: 'Desde los años ochenta, tras la crisis de la deuda externa, muchos países de América Latina aplicaron el neoliberalismo: menos Estado y más mercado. Sus recetas se resumieron en el Consenso de Washington (1989).'},
        {
          tipo: 'puntos',
          titulo: 'Medidas neoliberales',
          puntos: [
            'Privatización: vender las empresas públicas a manos privadas.',
            'Apertura comercial: bajar los aranceles y abrirse a las importaciones.',
            'Reducción del Estado: recortar el gasto público y los subsidios.',
            'Flexibilización laboral: contratos más fáciles de hacer y de terminar.',
            'Desregulación: menos controles del Estado sobre la economía.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Desarrollismo y neoliberalismo',
          columnas: ['Desarrollismo', 'Neoliberalismo'],
          filas: [
            {aspecto: 'Papel del Estado', a: 'Grande: planifica e invierte.', b: 'Pequeño: deja actuar al mercado.'},
            {aspecto: 'Comercio exterior', a: 'Protegido con aranceles.', b: 'Abierto a las importaciones.'},
            {aspecto: 'Empresas públicas', a: 'Se crean.', b: 'Se privatizan.'},
            {aspecto: 'Época', a: 'De los años 50 a los 70.', b: 'Los años 80 y 90.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La década perdida',
          situacion: 'En los años ochenta, América Latina tenía enormes deudas externas y su economía casi no creció. ¿Qué relación tiene con el neoliberalismo?',
          explicacion: 'Crisis: los países no podían pagar sus deudas. Condiciones: los organismos internacionales prestaron dinero a cambio de aplicar medidas neoliberales. Resultados: en algunos casos bajó la inflación, pero en otros aumentaron la pobreza y la desigualdad.',
        },
        {tipo: 'clave', texto: 'Neoliberalismo (años 80 y 90, Consenso de Washington): privatizaciones, apertura comercial, reducción del Estado y flexibilización laboral, tras la crisis de la deuda de la «década perdida».'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const RP = 'soc-republica';
const XX = 'soc-siglo-xx';
const LA = 'soc-latam';

export const PREGUNTAS_CONTEMPORANEA: Pregunta[] = [
  // ── Estado oligárquico terrateniente
  q('soc-rp-01', `${RP}-1`, D, 1, 'El primer presidente del Ecuador, en 1830, fue ____.', ['Juan José Flores', 'Vicente Rocafuerte', 'Gabriel García Moreno', 'Eloy Alfaro'], 0, [
    'Correcto: un militar venezolano.',
    'Rocafuerte fue el segundo presidente.',
    'García Moreno gobernó desde 1860.',
    'Alfaro llegó al poder en 1895.',
  ], {formato: 'completamiento'}),
  q('soc-rp-02', `${RP}-1`, PP, 1, 'La Revolución marcista de 1845 ____.', ['expulsó a Flores y llevó al poder a la élite costeña', 'creó el Estado laico', 'abolió el concertaje', 'unió Ecuador a la Gran Colombia'], 0, [
    'Correcto: se llama así porque ocurrió en marzo.',
    'El Estado laico es liberal, de 1895 en adelante.',
    'El concertaje se abolió en 1918.',
    'Ecuador ya se había separado en 1830.',
  ], {formato: 'completamiento'}),
  q('soc-rp-03', `${RP}-1`, PP, 1, 'El concertaje era ____.', ['una deuda que ataba al indígena y a su familia a la hacienda', 'un impuesto a las ventas', 'un tipo de escuela', 'una alianza política'], 0, [
    'Correcto: era casi una servidumbre.',
    'Ese impuesto era la alcabala.',
    'No era una escuela.',
    'No era una alianza.',
  ], {formato: 'completamiento'}),
  q('soc-rp-04', `${RP}-1`, PP, 2, 'Une a cada presidente con su obra.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Urbina-esclavitud, Robles-tributo indígena, García Moreno-Estado católico.',
    'Urbina no abolió el tributo indígena.',
    'Robles no creó el Estado católico.',
    'Urbina no creó el Estado católico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['José María Urbina', 'Francisco Robles', 'Gabriel García Moreno'], derecha: ['Abolió el tributo indígena', 'Estado católico y obras públicas', 'Abolió la esclavitud']}, solucion: [2, 0, 1]}),

  // ── Estado liberal
  q('soc-rp-05', `${RP}-2`, D, 1, 'La Revolución liberal del 5 de junio de 1895 llevó al poder a ____.', ['Eloy Alfaro', 'Gabriel García Moreno', 'Juan José Flores', 'José María Velasco Ibarra'], 0, [
    'Correcto: el «Viejo Luchador».',
    'García Moreno fue conservador.',
    'Flores gobernó desde 1830.',
    'Velasco Ibarra gobernó en el siglo XX.',
  ], {formato: 'completamiento'}),
  q('soc-rp-06', `${RP}-2`, PP, 1, '¿Cuáles fueron transformaciones del Estado liberal?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: Estado laico, educación laica y matrimonio civil.',
    'El Estado católico fue obra de García Moreno.',
    'El Estado católico fue obra de García Moreno.',
    'El Estado católico es anterior.',
  ], {formato: 'seleccion', elementos: ['La separación entre el Estado y la Iglesia', 'La educación laica', 'El Estado católico', 'El matrimonio civil y el divorcio'], solucion: [0, 1, 3]}),
  q('soc-rp-07', `${RP}-2`, PP, 1, 'El ferrocarril que unió Guayaquil y Quito llegó a la capital en ____.', ['1908', '1830', '1895', '1960'], 0, [
    'Correcto: durante el segundo gobierno de Alfaro.',
    'En 1830 nació la república.',
    'En 1895 triunfó la Revolución liberal.',
    'Es mucho después.',
  ], {formato: 'completamiento'}),
  q('soc-rp-08', `${RP}-2`, PP, 1, 'En el Estado liberal, la economía de la Costa se basó primero en la exportación de ____.', ['cacao', 'petróleo', 'banano', 'camarón'], 0, [
    'Correcto: la «pepa de oro».',
    'El petróleo se exportó desde 1972.',
    'El banano creció desde 1948.',
    'El camarón es posterior.',
  ], {formato: 'completamiento'}),

  // ── Ecuador 1979-2021
  q('soc-rp-09', `${RP}-3`, D, 1, 'El dólar reemplazó al sucre como moneda del Ecuador en ____.', ['2000', '1979', '1999', '2008'], 0, [
    'Correcto: tras la crisis de 1999.',
    'En 1979 volvió la democracia.',
    'En 1999 fue el feriado bancario.',
    'En 2008 se aprobó la Constitución.',
  ], {formato: 'completamiento'}),
  q('soc-rp-10', `${RP}-3`, PP, 2, 'Ordena estos hechos del Ecuador.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: democracia (1979), levantamiento (1990), dolarización (2000) y Constitución (2008).',
    'El retorno a la democracia fue primero.',
    'El levantamiento indígena fue antes de la dolarización.',
    'La Constitución de Montecristi es de 2008, la última.',
  ], {formato: 'ordenamiento', elementos: ['Dolarización', 'Retorno a la democracia', 'Constitución de Montecristi', 'Levantamiento indígena'], solucion: [1, 3, 0, 2]}),
  q('soc-rp-11', `${RP}-3`, PP, 1, 'El congelamiento de los depósitos bancarios de 1999 se conoce como ____.', ['feriado bancario', 'dolarización', 'Revolución juliana', 'Protocolo de Río'], 0, [
    'Correcto: muchas personas perdieron sus ahorros.',
    'La dolarización fue en 2000.',
    'La Revolución juliana fue en 1925.',
    'El Protocolo de Río es de 1942.',
  ], {formato: 'completamiento'}),
  q('soc-rp-12', `${RP}-3`, PP, 1, 'Una consecuencia de la crisis de 1999 fue ____.', ['la migración masiva a España, Italia y Estados Unidos', 'el retorno a la democracia', 'la Revolución liberal', 'la independencia'], 0, [
    'Correcto: las remesas se volvieron muy importantes.',
    'Fue en 1979.',
    'Fue en 1895.',
    'Fue en el siglo XIX.',
  ], {formato: 'completamiento'}),

  // ── Imperialismo
  q('soc-xx-01', `${XX}-1`, D, 1, 'La Conferencia de Berlín (1884-1885) sirvió para ____.', ['que las potencias europeas se repartieran África', 'crear la ONU', 'terminar la Primera Guerra Mundial', 'unificar Alemania'], 0, [
    'Correcto: sin consultar a los pueblos africanos.',
    'La ONU se creó en 1945.',
    'Esa guerra terminó en 1918.',
    'Alemania se unificó en 1871.',
  ], {formato: 'completamiento'}),
  q('soc-xx-02', `${XX}-1`, D, 1, 'Una causa económica del imperialismo fue ____.', ['buscar materias primas baratas y nuevos mercados', 'proteger a los pueblos africanos', 'difundir la democracia', 'reducir la industria europea'], 0, [
    'Correcto: la industria necesitaba recursos y compradores.',
    'No era su motivo real.',
    'No era su motivo.',
    'Al contrario, la industria crecía.',
  ], {formato: 'completamiento'}),
  q('soc-xx-03', `${XX}-1`, PP, 2, 'La «misión civilizadora» con que se justificó el imperialismo se basaba en ____.', ['la falsa idea de una raza superior', 'el respeto a todas las culturas', 'la Declaración de los Derechos Humanos', 'la filosofía de la liberación'], 0, [
    'Correcto: era una justificación racista.',
    'Es justamente lo contrario.',
    'La Declaración es de 1948.',
    'Es una filosofía latinoamericana del siglo XX.',
  ], {formato: 'completamiento'}),
  q('soc-xx-04', `${XX}-1`, PP, 1, 'La zona de influencia del imperialismo de Estados Unidos fue sobre todo ____.', ['América Latina y el Caribe', 'África', 'Europa', 'Australia'], 0, [
    'Correcto: con la doctrina Monroe y la política del garrote.',
    'África la repartieron las potencias europeas.',
    'No fue su zona.',
    'No fue su zona.',
  ], {formato: 'completamiento'}),
  q('soc-xx-05', `${XX}-1`, PP, 1, 'Muchas fronteras africanas son líneas rectas porque ____.', ['las trazaron las potencias europeas sin consultar a los pueblos africanos', 'siguen el curso de los ríos', 'las marcaron los propios pueblos africanos', 'siguen las cordilleras'], 0, [
    'Correcto: se dibujaron sobre mapas en Europa.',
    'Los ríos no son rectos.',
    'Fueron impuestas desde fuera.',
    'Las montañas no forman líneas rectas.',
  ], {formato: 'completamiento'}),

  // ── Guerras mundiales
  q('soc-xx-06', `${XX}-2`, D, 1, 'El detonante de la Primera Guerra Mundial fue ____.', ['el asesinato del archiduque Francisco Fernando en Sarajevo', 'la invasión de Polonia', 'el ataque a Pearl Harbor', 'la caída del muro de Berlín'], 0, [
    'Correcto: en 1914.',
    'Esa inició la Segunda Guerra Mundial.',
    'Fue en 1941, en la Segunda Guerra.',
    'Fue en 1989.',
  ], {formato: 'completamiento'}),
  q('soc-xx-07', `${XX}-2`, PP, 1, 'La Segunda Guerra Mundial empezó en 1939 con ____.', ['la invasión alemana de Polonia', 'el asesinato del archiduque', 'la Revolución rusa', 'la crisis de los misiles'], 0, [
    'Correcto: Francia y el Reino Unido declararon la guerra a Alemania.',
    'Eso inició la Primera Guerra.',
    'Fue en 1917.',
    'Fue en 1962.',
  ], {formato: 'completamiento'}),
  q('soc-xx-08', `${XX}-2`, PP, 2, 'Une cada momento con su hecho.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Primera Guerra-Versalles, Segunda Guerra-Holocausto y bomba atómica, después de 1945-ONU y Guerra Fría.',
    'El Holocausto ocurrió en la Segunda Guerra.',
    'La ONU se creó después de 1945.',
    'Versalles cerró la Primera Guerra.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Primera Guerra Mundial', 'Segunda Guerra Mundial', 'Después de 1945'], derecha: ['Creación de la ONU y Guerra Fría', 'Tratado de Versalles', 'Holocausto y bomba atómica']}, solucion: [1, 2, 0]}),
  q('soc-xx-09', `${XX}-2`, PP, 1, 'Los países del Eje en la Segunda Guerra Mundial fueron ____.', ['Alemania, Italia y Japón', 'Francia, Reino Unido y Estados Unidos', 'Rusia, China y la India', 'España, Portugal y Brasil'], 0, [
    'Correcto: se enfrentaron a los Aliados.',
    'Eran parte de los Aliados.',
    'No formaron el Eje.',
    'No formaron el Eje.',
  ], {formato: 'completamiento'}),
  q('soc-xx-10', `${XX}-2`, PP, 2, 'La crisis de 1929 influyó en la Segunda Guerra Mundial porque ____.', ['favoreció el ascenso del fascismo y del nazismo', 'acabó con el nazismo', 'unió a Europa en paz', 'terminó con el imperialismo'], 0, [
    'Correcto: el desempleo y la pobreza alimentaron a los extremismos.',
    'Al contrario, lo favoreció.',
    'No trajo paz.',
    'No terminó con él.',
  ], {formato: 'completamiento'}),

  // ── Revolución rusa
  q('soc-la-01', `${LA}-1`, D, 1, 'La Revolución rusa de 1917 fue dirigida por ____.', ['Lenin y los bolcheviques', 'Fidel Castro', 'Napoleón', 'el zar Nicolás II'], 0, [
    'Correcto: crearon el primer Estado socialista.',
    'Castro dirigió la Revolución cubana.',
    'Napoleón es de la Francia del siglo XIX.',
    'El zar fue derrocado por la revolución.',
  ], {formato: 'completamiento'}),
  q('soc-la-02', `${LA}-1`, PP, 1, 'El Partido Socialista Ecuatoriano se fundó en ____.', ['1926', '1895', '1959', '2008'], 0, [
    'Correcto: bajo la influencia de la Revolución rusa.',
    'Fue el año de la Revolución liberal.',
    'Fue el año de la Revolución cubana.',
    'Fue el año de la Constitución de Montecristi.',
  ], {formato: 'completamiento'}),
  q('soc-la-03', `${LA}-1`, PP, 1, 'El pensador peruano que adaptó el marxismo a la realidad andina fue ____.', ['José Carlos Mariátegui', 'José Martí', 'Raúl Prebisch', 'Eloy Alfaro'], 0, [
    'Correcto: escribió Siete ensayos de interpretación de la realidad peruana.',
    'Martí fue un ensayista cubano del siglo XIX.',
    'Prebisch fue el economista de la CEPAL.',
    'Alfaro fue el líder liberal ecuatoriano.',
  ], {formato: 'completamiento'}),
  q('soc-la-04', `${LA}-1`, PP, 1, 'Una influencia de la Revolución rusa en América Latina fue ____.', ['el crecimiento de sindicatos y partidos de izquierda', 'la independencia de las colonias', 'el fin de la Guerra Fría', 'la creación de la CEPAL'], 0, [
    'Correcto: y la lucha por derechos laborales.',
    'Las independencias fueron en el siglo XIX.',
    'La Guerra Fría terminó en 1991.',
    'La CEPAL se creó en 1948 por iniciativa de la ONU.',
  ], {formato: 'completamiento'}),

  // ── Desarrollismo
  q('soc-la-05', `${LA}-2`, D, 1, 'El organismo que propuso el desarrollismo, con Raúl Prebisch, fue ____.', ['la CEPAL', 'la OTAN', 'el FMI', 'la OEA'], 0, [
    'Correcto: la Comisión Económica para América Latina.',
    'La OTAN es una alianza militar.',
    'El FMI promovió luego medidas neoliberales.',
    'La OEA es un organismo político.',
  ], {formato: 'completamiento'}),
  q('soc-la-06', `${LA}-2`, PP, 1, 'La industrialización por sustitución de importaciones consiste en ____.', ['producir en el país lo que antes se importaba', 'exportar solo materias primas', 'eliminar los aranceles', 'privatizar las empresas públicas'], 0, [
    'Correcto: para depender menos del exterior.',
    'Es el modelo agroexportador.',
    'Usaba aranceles altos.',
    'Eso es neoliberalismo.',
  ], {formato: 'completamiento'}),
  q('soc-la-07', `${LA}-2`, PP, 1, 'En el desarrollismo, el Estado ____.', ['planifica, invierte y protege la industria nacional', 'deja todo al mercado', 'vende sus empresas', 'reduce su gasto al mínimo'], 0, [
    'Correcto: es un Estado activo.',
    'Eso es neoliberalismo.',
    'Eso es neoliberalismo.',
    'Eso es neoliberalismo.',
  ], {formato: 'completamiento'}),
  q('soc-la-08', `${LA}-2`, PP, 2, 'Para proteger a la industria nacional, el desarrollismo usó ____.', ['altos aranceles a los productos importados', 'la apertura comercial total', 'la privatización', 'la dolarización'], 0, [
    'Correcto: encarecían lo importado.',
    'Eso es neoliberal.',
    'Eso es neoliberal.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),

  // ── Dictaduras
  q('soc-la-09', `${LA}-3`, D, 2, 'La doctrina con que se justificaron las dictaduras militares de los años 60 a 80 fue la ____.', ['Doctrina de Seguridad Nacional', 'doctrina Monroe', 'doctrina del buen vivir', 'doctrina de la división de poderes'], 0, [
    'Correcto: veía a los opositores como enemigos internos.',
    'La doctrina Monroe es del siglo XIX.',
    'El buen vivir es de la Constitución de 2008.',
    'La división de poderes es de Montesquieu.',
  ], {formato: 'completamiento'}),
  q('soc-la-10', `${LA}-3`, PP, 1, 'En Chile, la dictadura militar de 1973 a 1990 fue encabezada por ____.', ['Augusto Pinochet', 'Fidel Castro', 'Juan Domingo Perón', 'José María Velasco Ibarra'], 0, [
    'Correcto: tras derrocar a Salvador Allende.',
    'Castro gobernó Cuba.',
    'Perón gobernó Argentina.',
    'Velasco Ibarra fue presidente del Ecuador.',
  ], {formato: 'completamiento'}),
  q('soc-la-11', `${LA}-3`, PP, 2, 'El Plan Cóndor fue ____.', ['una alianza de dictaduras del Cono Sur para perseguir opositores', 'un plan de reforma agraria', 'un programa de ayuda de Estados Unidos', 'un tratado de paz'], 0, [
    'Correcto: causó miles de desaparecidos.',
    'No era agrario.',
    'Ese fue la Alianza para el Progreso.',
    'No fue un tratado de paz.',
  ], {formato: 'completamiento'}),
  q('soc-la-12', `${LA}-3`, PP, 2, 'En Ecuador hubo gobiernos militares ____.', ['de 1963 a 1966 y de 1972 a 1979', 'de 1830 a 1845', 'de 1895 a 1912', 'de 1979 a 2000'], 0, [
    'Correcto: luego volvió la democracia en 1979.',
    'Fue la época de Flores.',
    'Fue la época liberal.',
    'Fue una época democrática.',
  ], {formato: 'completamiento'}),

  // ── Revolución cubana
  q('soc-la-13', `${LA}-4`, PP, 1, 'La Revolución cubana triunfó en 1959 al derrocar al dictador ____.', ['Fulgencio Batista', 'Augusto Pinochet', 'Anastasio Somoza', 'Marcos Pérez Jiménez'], 0, [
    'Correcto: huyó el 1 de enero de 1959.',
    'Pinochet gobernó Chile.',
    'Somoza gobernó Nicaragua.',
    'Pérez Jiménez gobernó Venezuela.',
  ], {formato: 'completamiento'}),
  q('soc-la-14', `${LA}-4`, PP, 2, 'Para frenar la influencia de Cuba, Estados Unidos lanzó en 1961 ____.', ['la Alianza para el Progreso', 'el Plan Marshall', 'el Consenso de Washington', 'la OTAN'], 0, [
    'Correcto: un programa de ayuda económica.',
    'El Plan Marshall fue para Europa, en 1948.',
    'Es de 1989.',
    'La OTAN es de 1949.',
  ], {formato: 'completamiento'}),
  q('soc-la-15', `${LA}-4`, PP, 2, '¿Cuáles fueron consecuencias de la Revolución cubana en América Latina?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: guerrillas, Alianza para el Progreso y reformas agrarias.',
    'Brasil se independizó en 1822.',
    'Brasil se independizó en 1822.',
    'Brasil se independizó en 1822.',
  ], {formato: 'seleccion', elementos: ['El surgimiento de guerrillas', 'La Alianza para el Progreso', 'La independencia de Brasil', 'Las reformas agrarias'], solucion: [0, 1, 3]}),

  // ── Neoliberalismo
  q('soc-la-16', `${LA}-5`, PP, 1, 'El neoliberalismo propone ____.', ['menos Estado y más mercado', 'un Estado planificador', 'la propiedad colectiva', 'proteger la industria con aranceles'], 0, [
    'Correcto: según el Consenso de Washington.',
    'Eso es desarrollismo.',
    'Eso es comunismo.',
    'Eso es desarrollismo.',
  ], {formato: 'completamiento'}),
  q('soc-la-17', `${LA}-5`, PP, 1, 'Vender las empresas públicas a manos privadas es ____.', ['privatizar', 'nacionalizar', 'sustituir importaciones', 'dolarizar'], 0, [
    'Correcto: es una medida neoliberal.',
    'Nacionalizar es lo contrario.',
    'Es una medida desarrollista.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),
  q('soc-la-18', `${LA}-5`, PP, 2, 'Une cada modelo con su rasgo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: desarrollismo-Estado protector, neoliberalismo-mercado libre, comunismo-planificación central.',
    'El desarrollismo no promueve privatizaciones.',
    'El neoliberalismo no planifica centralmente.',
    'El desarrollismo no es planificación central con propiedad colectiva.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Desarrollismo', 'Neoliberalismo', 'Comunismo'], derecha: ['Mercado libre y privatizaciones', 'Planificación central y propiedad colectiva', 'Industrialización con un Estado protector']}, solucion: [2, 0, 1]}),
];
