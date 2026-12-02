import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Historia e identidad: época aborigen en América, conquista y colonización
// (ficha 4.2.1, págs. 6 y 7). Los períodos aborígenes siguen la división usada en Ecuador: Precerámico, Formativo,
// Desarrollo Regional e Integración.

export const LECCIONES_AMERICA: Record<string, TemaAbierto> = {
  'soc-aborigen': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 10, 4: 9, 5: 9, 6: 10, 7: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los primeros seres humanos no surgieron en América: llegaron desde otros continentes hace más de 15 000 años. Varias teorías explican cómo llegaron; la más aceptada es la del paso por el estrecho de Bering.'},
        {
          tipo: 'puntos',
          titulo: 'Teorías del poblamiento',
          puntos: [
            'Asiática (Aleš Hrdlička): grupos de Asia cruzaron por el estrecho de Bering en la última glaciación.',
            'Oceánica (Paul Rivet): navegantes de Melanesia y Polinesia llegaron por el océano Pacífico.',
            'Australiana (Méndez Correa): grupos de Australia llegaron por la Antártida en una época más cálida.',
            'Autoctonista (Florentino Ameghino): el ser humano habría surgido en América; hoy está descartada.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Teoría asiática y oceánica',
          columnas: ['Asiática', 'Oceánica'],
          filas: [
            {aspecto: 'Autor', a: 'Aleš Hrdlička.', b: 'Paul Rivet.'},
            {aspecto: 'Ruta', a: 'Por el estrecho de Bering, a pie.', b: 'Por el océano Pacífico, en balsas.'},
            {aspecto: 'Llegada', a: 'Por el norte de América.', b: 'Por las costas del Pacífico.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cruzar a pie entre continentes',
          situacion: '¿Cómo pudieron llegar caminando desde Asia hasta América, si hoy los separa el mar?',
          explicacion: 'Glaciación: en la última era del hielo, gran parte del agua estaba congelada y el nivel del mar bajó. Puente: quedó al descubierto una franja de tierra en el estrecho de Bering, llamada Beringia. Migración: grupos de cazadores siguieron a los animales y pasaron a América.',
        },
        {tipo: 'clave', texto: 'Poblamiento de América: teoría asiática (Hrdlička, estrecho de Bering, la más aceptada), oceánica (Rivet, Pacífico), australiana (Méndez Correa, Antártida) y autoctonista (Ameghino, descartada).'},
      ],
      2: [
        {tipo: 'texto', texto: 'En el actual Ecuador, los primeros pobladores pasaron por varias etapas. Primero fueron cazadores-recolectores nómadas (período Precerámico); luego aprendieron a cultivar y a hacer cerámica, y formaron aldeas: fueron las sociedades agrícolas incipientes (período Formativo).'},
        {
          tipo: 'comparacion',
          titulo: 'Cazadores-recolectores y agrícolas incipientes',
          columnas: ['Cazadores-recolectores', 'Agrícolas incipientes'],
          filas: [
            {aspecto: 'Período', a: 'Precerámico.', b: 'Formativo.'},
            {aspecto: 'Forma de vida', a: 'Nómadas, en pequeños grupos.', b: 'Sedentarios, en aldeas.'},
            {aspecto: 'Ejemplos en Ecuador', a: 'Chobshi, Las Vegas y El Inga.', b: 'Valdivia, Machalilla y Chorrera.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las culturas del Formativo',
          puntos: [
            'Valdivia: una de las cerámicas más antiguas de América y las figurillas llamadas Venus de Valdivia.',
            'Machalilla: cerámica decorada en franjas y deformación del cráneo.',
            'Chorrera: cerámica fina, botellas silbato y gran expansión regional.',
            'Agricultura: maíz, yuca, fréjol y algodón.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La Venus de Valdivia',
          situacion: 'En la península de Santa Elena se hallaron figurillas femeninas de cerámica de hace más de 4 000 años. ¿Qué nos dicen de esa sociedad?',
          explicacion: 'Sedentarismo: la cerámica indica aldeas estables. Agricultura: las figuras se asocian a la fertilidad de la tierra y de las mujeres. Conclusión: Valdivia ya era una sociedad agrícola incipiente del período Formativo.',
        },
        {tipo: 'clave', texto: 'Cazadores-recolectores (Precerámico): nómadas; El Inga, Las Vegas, Chobshi. Agrícolas incipientes (Formativo): aldeas, agricultura y cerámica; Valdivia, Machalilla y Chorrera.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Con el tiempo, las sociedades crecieron y se volvieron más complejas. En el período de Desarrollo Regional surgieron sociedades agrícolas superiores, con especialistas y jefes; en el período de Integración se formaron sociedades supracomunales: señoríos y confederaciones que unían a varios pueblos.'},
        {
          tipo: 'comparacion',
          titulo: 'Agrícolas superiores y supracomunales',
          columnas: ['Agrícolas superiores', 'Supracomunales'],
          filas: [
            {aspecto: 'Período', a: 'Desarrollo Regional.', b: 'Integración.'},
            {aspecto: 'Organización', a: 'Cacicazgos regionales con especialistas.', b: 'Señoríos y confederaciones de varios pueblos.'},
            {aspecto: 'Ejemplos en Ecuador', a: 'Jama-Coaque, Bahía, Guangala y La Tolita.', b: 'Manteño-Huancavilca, Cañari, Puruhá y Caranqui.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Aportes destacados',
          puntos: [
            'La Tolita: orfebrería en oro y platino.',
            'Jama-Coaque: figuras de cerámica muy decoradas.',
            'Manteño-Huancavilca: navegantes en balsas que comerciaban la concha spondylus.',
            'Cañaris: resistieron a los incas y luego se aliaron con los españoles.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El comercio de la concha spondylus',
          situacion: 'Los manteños navegaban en grandes balsas a vela por la costa del Pacífico llevando concha spondylus, muy valorada en los Andes. ¿Qué muestra esto de una sociedad supracomunal?',
          explicacion: 'Especialización: había navegantes, comerciantes y artesanos. Organización: un señorío coordinaba a varios pueblos. Alcance: el comercio unía regiones muy lejanas mucho antes de los incas.',
        },
        {tipo: 'clave', texto: 'Agrícolas superiores (Desarrollo Regional): La Tolita, Jama-Coaque, Bahía y Guangala. Supracomunales (Integración): señoríos y confederaciones como Manteño-Huancavilca, Cañari, Puruhá y Caranqui.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Mesoamérica es la región cultural del sur de México y de Centroamérica. Allí florecieron grandes culturas con ciudades, pirámides, escritura y calendarios muy precisos.'},
        {
          tipo: 'puntos',
          titulo: 'Las culturas de Mesoamérica',
          puntos: [
            'Olmecas: la «cultura madre», famosa por sus cabezas colosales de piedra.',
            'Mayas: escritura jeroglífica, el cero y un calendario muy exacto, en ciudades como Tikal.',
            'Zapotecas: en Oaxaca, con su gran centro en Monte Albán.',
            'Aztecas: fundaron Tenochtitlan y formaron un imperio que cobraba tributos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mayas y aztecas',
          columnas: ['Mayas', 'Aztecas'],
          filas: [
            {aspecto: 'Organización', a: 'Ciudades-Estado independientes.', b: 'Un imperio con capital en Tenochtitlan.'},
            {aspecto: 'Aporte destacado', a: 'El cero y el calendario.', b: 'Las chinampas para cultivar en el lago.'},
            {aspecto: 'Época de esplendor', a: 'Entre los siglos III y IX.', b: 'Los siglos XIV y XV.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una ciudad sobre un lago',
          situacion: 'Los aztecas construyeron Tenochtitlan en medio del lago de Texcoco. ¿Cómo cultivaban sus alimentos?',
          explicacion: 'Chinampas: hacían islas artificiales con lodo y plantas sobre el lago. Ventaja: la tierra era muy fértil y siempre tenía agua. Resultado: alimentaban a una de las ciudades más grandes del mundo en esa época.',
        },
        {tipo: 'clave', texto: 'Mesoamérica: olmecas (cultura madre, cabezas colosales), mayas (escritura, cero, calendario), zapotecas (Monte Albán) y aztecas (Tenochtitlan, chinampas, imperio tributario).'},
      ],
      5: [
        {tipo: 'texto', texto: 'Antes de los incas, en los Andes centrales se desarrollaron culturas que dominaron la agricultura en terrenos difíciles, la cerámica y la arquitectura. Los incas heredaron muchos de sus conocimientos.'},
        {
          tipo: 'puntos',
          titulo: 'Las culturas preincas',
          puntos: [
            'Chavín: centro religioso de Chavín de Huántar, con el culto al felino.',
            'Mochica: en la costa norte del Perú; cerámica retrato y la tumba del Señor de Sipán.',
            'Nazca: en la costa sur del Perú; las líneas de Nazca y canales subterráneos.',
            'Tiahuanaco: junto al lago Titicaca; la Puerta del Sol.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mochica y Nazca',
          columnas: ['Mochica', 'Nazca'],
          filas: [
            {aspecto: 'Ubicación', a: 'La costa norte del Perú.', b: 'La costa sur del Perú.'},
            {aspecto: 'Aporte famoso', a: 'La cerámica retrato.', b: 'Las líneas en el desierto.'},
            {aspecto: 'Hallazgo', a: 'La tumba del Señor de Sipán.', b: 'Canales subterráneos para el agua.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las líneas de Nazca',
          situacion: 'En el desierto del sur del Perú hay enormes figuras de animales que solo se ven completas desde el aire. ¿Qué sabemos de ellas?',
          explicacion: 'Autores: la cultura Nazca, hace unos 2 000 años. Técnica: retiraban las piedras oscuras de la superficie para dejar ver el suelo claro. Sentido probable: rituales ligados al agua y a la fertilidad.',
        },
        {tipo: 'clave', texto: 'Culturas andinas preincas: Chavín (centro religioso, culto al felino), Mochica (cerámica retrato, Señor de Sipán), Nazca (líneas y canales) y Tiahuanaco (lago Titicaca, Puerta del Sol).'},
      ],
      6: [
        {tipo: 'texto', texto: 'Los incas surgieron en el valle del Cusco y, en menos de un siglo, formaron el Tahuantinsuyo, el imperio más grande de América, que iba desde el sur de la actual Colombia hasta el centro de Chile.'},
        {
          tipo: 'puntos',
          titulo: 'Los incas de la expansión, en orden',
          puntos: [
            'Pachacútec: venció a los chancas y organizó el imperio.',
            'Túpac Yupanqui: conquistó el norte, incluidos los cañaris del actual Ecuador.',
            'Huayna Cápac: consolidó el norte y gobernó desde Tomebamba y Quito.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Origen mítico e histórico',
          columnas: ['Origen mítico', 'Origen histórico'],
          filas: [
            {aspecto: 'Qué cuenta', a: 'Las leyendas de Manco Cápac y Mama Ocllo o de los hermanos Ayar.', b: 'Un grupo del valle del Cusco que creció desde el siglo XIII.'},
            {aspecto: 'Fuente', a: 'La tradición oral.', b: 'La arqueología y las crónicas.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Métodos de conquista',
          puntos: [
            'Diplomacia: ofrecían alianzas y regalos a los pueblos.',
            'Guerra: si no aceptaban, los conquistaban por las armas.',
            'Mitimaes: trasladaban poblaciones para controlar los territorios.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La conquista del territorio cañari',
          situacion: 'Los cañaris resistieron a los incas, que luego fundaron Tomebamba en su territorio. ¿Qué métodos usaron los incas?',
          explicacion: 'Guerra: los vencieron por las armas tras una dura resistencia. Mitimaes: trasladaron grupos cañaris a otras regiones y trajeron gente leal. Control: construyeron Tomebamba, donde según la tradición nació Huayna Cápac.',
        },
        {tipo: 'clave', texto: 'Tahuantinsuyo: origen mítico (Manco Cápac y Mama Ocllo; hermanos Ayar) e histórico (valle del Cusco). Expansión: Pachacútec, Túpac Yupanqui y Huayna Cápac. Métodos: diplomacia, guerra y mitimaes.'},
      ],
      7: [
        {tipo: 'texto', texto: 'El Tahuantinsuyo se dividía en cuatro regiones o suyos (Chinchaysuyo, Antisuyo, Collasuyo y Contisuyo) gobernadas desde el Cusco. Su organización se basaba en el ayllu y en el trabajo comunitario.'},
        {
          tipo: 'puntos',
          titulo: 'La organización del imperio',
          puntos: [
            'Sapa Inca: el gobernante, considerado hijo del Sol.',
            'Ayllu: la comunidad de familias unidas por parentesco, base de la sociedad.',
            'Mita: trabajo obligatorio por turnos para el Estado.',
            'Minka: trabajo colectivo para obras de la comunidad.',
            'Ayni: ayuda recíproca entre familias.',
            'Quipus: cuerdas con nudos para registrar cuentas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mita y minka',
          columnas: ['Mita', 'Minka'],
          filas: [
            {aspecto: 'Para quién', a: 'El Estado.', b: 'La comunidad.'},
            {aspecto: 'Ejemplo', a: 'Construir caminos o trabajar en minas.', b: 'Limpiar un canal de riego del ayllu.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Religión y arquitectura',
          puntos: [
            'Inti: el dios Sol, el más importante.',
            'Viracocha: el dios creador.',
            'Pachamama: la madre tierra.',
            'Arquitectura: piedras encajadas sin argamasa, como en Machu Picchu e Ingapirca.',
            'Qhapaq Ñan: la red de caminos que unía el imperio.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Ingapirca',
          situacion: 'En Cañar está Ingapirca, el mayor sitio arqueológico inca del Ecuador. ¿Qué muestra de la cultura inca?',
          explicacion: 'Arquitectura: el Templo del Sol tiene piedras talladas que encajan sin argamasa. Religión: era un lugar de culto a Inti, el Sol. Integración: se construyó sobre un sitio cañari, mezclando las dos culturas.',
        },
        {tipo: 'clave', texto: 'Tahuantinsuyo: cuatro suyos con capital en el Cusco. Sapa Inca, ayllu, mita (para el Estado), minka (comunitaria), ayni (recíproca) y quipus. Religión: Inti, Viracocha y Pachamama. Qhapaq Ñan e Ingapirca.'},
      ],
    },
  },

  'soc-conquista': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El 12 de octubre de 1492, Cristóbal Colón, financiado por los Reyes Católicos de España, llegó a una isla del Caribe buscando una ruta hacia Asia. Empezó así el encuentro, y el choque, entre Europa y América.'},
        {
          tipo: 'puntos',
          titulo: 'Consecuencias de la llegada',
          puntos: [
            'Demográfica: millones de indígenas murieron por enfermedades como la viruela.',
            'Social: comenzó el mestizaje entre indígenas, europeos y africanos.',
            'Económica: el intercambio de productos y animales entre continentes.',
            'Cultural: se impusieron la lengua castellana y la religión católica.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Economía', a: 'Buscar una ruta a las especias de Asia.', b: 'Oro, plata y nuevos cultivos llegaron a Europa.'},
            {aspecto: 'Técnica', a: 'La carabela, la brújula y el astrolabio.', b: 'El comercio se extendió por el Atlántico.'},
            {aspecto: 'Ideas', a: 'El deseo de riqueza y de evangelizar.', b: 'Se impusieron la lengua y la religión de España.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El intercambio colombino',
          situacion: 'La papa, el maíz y el cacao viajaron de América a Europa; el trigo, la caña de azúcar y los caballos, de Europa a América. ¿Qué cambió?',
          explicacion: 'En Europa: la papa y el maíz ayudaron a combatir el hambre. En América: llegaron nuevos cultivos y animales que cambiaron la agricultura y el paisaje. Costo: también viajaron enfermedades que diezmaron a la población indígena.',
        },
        {tipo: 'clave', texto: 'Colón llegó a América el 12 de octubre de 1492. Causas: buscar una ruta a Asia, avances náuticos y afán de riqueza. Consecuencias: catástrofe demográfica indígena, mestizaje, intercambio colombino y nueva lengua y religión.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Varias potencias europeas colonizaron América, cada una con su propio modelo. España ocupó la mayor parte; Portugal, Brasil; Inglaterra, la costa este de Norteamérica; y Francia, Canadá y parte del Caribe.'},
        {
          tipo: 'puntos',
          titulo: 'Los modelos de colonización',
          puntos: [
            'Española: virreinatos, evangelización, mestizaje y extracción de oro y plata.',
            'Portuguesa: Brasil, capitanías y plantaciones de caña con esclavos africanos.',
            'Anglosajona: trece colonias de familias, poco mestizaje y autogobierno local.',
            'Francesa: Canadá y el Caribe, comercio de pieles y plantaciones en Haití.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Colonización española y anglosajona',
          columnas: ['Española', 'Anglosajona'],
          filas: [
            {aspecto: 'Pobladores', a: 'Sobre todo hombres: soldados, funcionarios y religiosos.', b: 'Familias enteras de colonos.'},
            {aspecto: 'Relación con los indígenas', a: 'Mestizaje y evangelización.', b: 'Poco mestizaje y desplazamiento.'},
            {aspecto: 'Gobierno', a: 'Controlado desde España por virreyes.', b: 'Asambleas locales con autonomía.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Por qué en Brasil se habla portugués',
          situacion: '¿Por qué en casi toda Sudamérica se habla español, pero en Brasil se habla portugués?',
          explicacion: 'Tratado de Tordesillas (1494): España y Portugal se repartieron las tierras nuevas con una línea imaginaria. Resultado: la parte oriental, donde está Brasil, quedó para Portugal. Consecuencia: Brasil fue colonia portuguesa y heredó su lengua.',
        },
        {tipo: 'clave', texto: 'Colonización española (virreinatos, mestizaje, oro y plata), portuguesa (Brasil, caña, esclavitud), anglosajona (13 colonias, familias, autogobierno) y francesa (Canadá, pieles, Haití). Tratado de Tordesillas (1494).'},
      ],
      3: [
        {tipo: 'texto', texto: 'España organizó su imperio para llevar riqueza de América a Europa. Lo hizo con instituciones que obligaban a los indígenas a trabajar o a pagar, y con impuestos sobre la producción y el comercio.'},
        {
          tipo: 'puntos',
          titulo: 'Los mecanismos de extracción',
          puntos: [
            'Encomienda: un español recibía el tributo de un grupo de indígenas a cambio de evangelizarlos.',
            'Mita colonial: trabajo obligatorio por turnos en minas, haciendas y obras.',
            'Obrajes: talleres textiles donde trabajaban indígenas en duras condiciones.',
            'Tributo indígena: pago obligatorio de los indígenas a la Corona.',
            'Quinto real: la quinta parte de los metales extraídos era para el rey.',
            'Alcabala: impuesto sobre las ventas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mita inca y mita colonial',
          columnas: ['Mita inca', 'Mita colonial'],
          filas: [
            {aspecto: 'Para quién', a: 'El Estado inca, con beneficios para la comunidad.', b: 'Los españoles y la Corona.'},
            {aspecto: 'Trato', a: 'Por turnos y con reciprocidad.', b: 'Abusivo, sobre todo en las minas.'},
            {aspecto: 'Ejemplo', a: 'Construir caminos del Qhapaq Ñan.', b: 'Trabajar en las minas de Potosí.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los obrajes de Quito',
          situacion: 'La Real Audiencia de Quito fue famosa por sus tejidos de lana, que se vendían hasta Lima y Potosí. ¿Quién los producía y en qué condiciones?',
          explicacion: 'Lugar: los obrajes, talleres textiles de la Sierra. Trabajadores: indígenas obligados por la mita o endeudados. Condiciones: jornadas largas, encierro y castigos. Resultado: la riqueza quedaba en manos de los dueños y de la Corona.',
        },
        {tipo: 'clave', texto: 'Extracción de riqueza: encomienda, mita colonial, obrajes, tributo indígena, quinto real y alcabala. En la Audiencia de Quito, los obrajes textiles fueron la principal actividad económica.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La sociedad colonial era jerárquica: el lugar de cada persona dependía de su origen. Los españoles nacidos en España ocupaban los cargos más altos; los criollos tenían riqueza pero menos poder; y los indígenas, los africanos esclavizados y las castas cargaban con el trabajo más duro.'},
        {
          tipo: 'puntos',
          titulo: 'Los grupos sociales',
          puntos: [
            'Peninsulares: españoles nacidos en España; ocupaban los altos cargos.',
            'Criollos: hijos de españoles nacidos en América; dueños de haciendas.',
            'Mestizos: hijos de españoles e indígenas; artesanos y pequeños comerciantes.',
            'Indígenas: pagaban tributo y trabajaban en mitas y obrajes.',
            'Africanos esclavizados: traídos a la fuerza para trabajar en plantaciones y minas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Peninsulares y criollos',
          columnas: ['Peninsulares', 'Criollos'],
          filas: [
            {aspecto: 'Dónde nacieron', a: 'En España.', b: 'En América, de padres españoles.'},
            {aspecto: 'Poder político', a: 'Los altos cargos de gobierno y de la Iglesia.', b: 'Pocos cargos altos.'},
            {aspecto: 'Actitud', a: 'Leales a la Corona.', b: 'Descontentos; luego impulsaron la independencia.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La Escuela Quiteña',
          situacion: 'En la época colonial, Quito fue famosa por sus esculturas y pinturas religiosas. ¿Qué fue la Escuela Quiteña?',
          explicacion: 'Qué fue: un estilo de arte religioso de los siglos XVII y XVIII. Artistas: Bernardo de Legarda, Caspicara y Miguel de Santiago, muchos de ellos mestizos e indígenas. Rasgo: mezcló técnicas europeas con elementos andinos.',
        },
        {tipo: 'clave', texto: 'Sociedad colonial jerárquica: peninsulares, criollos, mestizos, indígenas y africanos esclavizados. Economía: haciendas, minas y obrajes. Cultura: evangelización y arte de la Escuela Quiteña.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AB = 'soc-aborigen';
const CQ = 'soc-conquista';

export const PREGUNTAS_AMERICA: Pregunta[] = [
  // ── Poblamiento
  q('soc-ab-01', `${AB}-1`, D, 1, 'La teoría más aceptada sobre el poblamiento de América es la ____, que propone el paso por el estrecho de Bering.', ['asiática', 'oceánica', 'australiana', 'autoctonista'], 0, [
    'Correcto: la propuso Aleš Hrdlička.',
    'La oceánica propone el paso por el Pacífico.',
    'La australiana propone el paso por la Antártida.',
    'La autoctonista está descartada.',
  ], {formato: 'completamiento'}),
  q('soc-ab-02', `${AB}-1`, PP, 1, 'La teoría oceánica, de Paul Rivet, sostiene que llegaron pobladores ____.', ['de Melanesia y Polinesia por el océano Pacífico', 'de Asia por el estrecho de Bering', 'de Australia por la Antártida', 'que surgieron en América'], 0, [
    'Correcto: navegando en balsas.',
    'Esa es la teoría asiática.',
    'Esa es la teoría australiana.',
    'Esa es la teoría autoctonista.',
  ], {formato: 'completamiento'}),
  q('soc-ab-03', `${AB}-1`, PP, 2, 'Une a cada autor con su teoría.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Hrdlička-asiática, Rivet-oceánica, Ameghino-autoctonista.',
    'Hrdlička no propuso la teoría oceánica.',
    'Hrdlička no fue autoctonista.',
    'Rivet no fue autoctonista.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Aleš Hrdlička', 'Paul Rivet', 'Florentino Ameghino'], derecha: ['Teoría autoctonista', 'Teoría asiática', 'Teoría oceánica']}, solucion: [1, 2, 0]}),
  q('soc-ab-04', `${AB}-1`, PP, 1, 'La teoría autoctonista, según la cual el ser humano surgió en América, hoy ____.', ['está descartada', 'es la más aceptada', 'se confirmó con el fósil de Lucy', 'explica el poblamiento de Asia'], 0, [
    'Correcto: no hay restos de homínidos anteriores en América.',
    'La más aceptada es la asiática.',
    'Lucy se halló en África.',
    'No trata de Asia.',
  ], {formato: 'completamiento'}),

  // ── Precerámico y Formativo
  q('soc-ab-05', `${AB}-2`, D, 1, 'Valdivia, Machalilla y Chorrera son culturas del período ____.', ['Formativo', 'Precerámico', 'de Integración', 'de Desarrollo Regional'], 0, [
    'Correcto: sociedades agrícolas incipientes.',
    'En el Precerámico aún no había cerámica.',
    'La Integración es posterior: señoríos y confederaciones.',
    'El Desarrollo Regional es posterior.',
  ], {formato: 'completamiento'}),
  q('soc-ab-06', `${AB}-2`, PP, 1, 'Los cazadores-recolectores del Precerámico eran ____.', ['nómadas', 'sedentarios en grandes ciudades', 'agricultores de maíz', 'orfebres del oro'], 0, [
    'Correcto: se movían siguiendo a los animales y los frutos.',
    'No había ciudades.',
    'La agricultura llegó en el Formativo.',
    'La orfebrería es posterior.',
  ], {formato: 'completamiento'}),
  q('soc-ab-07', `${AB}-2`, PP, 1, 'La cultura Valdivia es conocida por ____.', ['una de las cerámicas más antiguas de América y sus Venus', 'las líneas en el desierto', 'la orfebrería en platino', 'sus balsas a vela'], 0, [
    'Correcto: de la península de Santa Elena.',
    'Son de Nazca.',
    'Es de La Tolita.',
    'Son de los manteños.',
  ], {formato: 'completamiento'}),
  q('soc-ab-08', `${AB}-2`, PP, 1, 'Un sitio de cazadores-recolectores del Ecuador es ____.', ['El Inga', 'Tomebamba', 'Ingapirca', 'La Tolita'], 0, [
    'Correcto: cerca de Quito, del período Precerámico.',
    'Tomebamba es inca.',
    'Ingapirca es inca y cañari.',
    'La Tolita es del Desarrollo Regional.',
  ], {formato: 'completamiento'}),

  // ── Desarrollo Regional e Integración
  q('soc-ab-09', `${AB}-3`, D, 1, 'La orfebrería en oro y platino es característica de la cultura ____.', ['La Tolita', 'Valdivia', 'Las Vegas', 'Cañari'], 0, [
    'Correcto: del período de Desarrollo Regional.',
    'Valdivia es conocida por su cerámica.',
    'Las Vegas es del Precerámico.',
    'Los cañaris son del período de Integración.',
  ], {formato: 'completamiento'}),
  q('soc-ab-10', `${AB}-3`, PP, 1, 'Los señoríos y confederaciones del período de Integración son sociedades ____.', ['supracomunales', 'cazadoras-recolectoras', 'agrícolas incipientes', 'industriales'], 0, [
    'Correcto: unían a varios pueblos.',
    'Eso fue en el Precerámico.',
    'Eso fue en el Formativo.',
    'No existía la industria.',
  ], {formato: 'completamiento'}),
  q('soc-ab-11', `${AB}-3`, PP, 1, 'Los manteño-huancavilcas son famosos por ____.', ['navegar en balsas y comerciar la concha spondylus', 'construir pirámides', 'sus líneas en el desierto', 'fundar Tenochtitlan'], 0, [
    'Correcto: fueron grandes navegantes.',
    'Las pirámides son de Mesoamérica y Egipto.',
    'Son de Nazca.',
    'La fundaron los aztecas.',
  ], {formato: 'completamiento'}),
  q('soc-ab-12', `${AB}-3`, PP, 2, 'Ordena los períodos de la historia aborigen del Ecuador.', ['2, 4, 3, 1', '4, 2, 3, 1', '2, 3, 4, 1', '1, 3, 4, 2'], 0, [
    'Correcto: Precerámico, Formativo, Desarrollo Regional e Integración.',
    'El Precerámico es el primero.',
    'El Formativo va antes del Desarrollo Regional.',
    'La Integración es el último período.',
  ], {formato: 'ordenamiento', elementos: ['Integración', 'Precerámico', 'Desarrollo Regional', 'Formativo'], solucion: [1, 3, 2, 0]}),

  // ── Mesoamérica
  q('soc-ab-13', `${AB}-4`, PP, 1, 'La «cultura madre» de Mesoamérica, famosa por sus cabezas colosales, es la ____.', ['olmeca', 'azteca', 'maya', 'zapoteca'], 0, [
    'Correcto: es la más antigua.',
    'Los aztecas son muy posteriores.',
    'Los mayas son posteriores.',
    'Los zapotecas son posteriores.',
  ], {formato: 'completamiento'}),
  q('soc-ab-14', `${AB}-4`, PP, 1, 'Los mayas destacaron por ____.', ['su escritura, el uso del cero y su calendario', 'fundar Tenochtitlan', 'las chinampas', 'la Puerta del Sol'], 0, [
    'Correcto: fueron grandes astrónomos y matemáticos.',
    'La fundaron los aztecas.',
    'Son aztecas.',
    'Es de Tiahuanaco.',
  ], {formato: 'completamiento'}),
  q('soc-ab-15', `${AB}-4`, PP, 2, 'Une cada cultura con su gran ciudad.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: aztecas-Tenochtitlan, zapotecas-Monte Albán, mayas-Tikal y Chichén Itzá.',
    'Monte Albán es zapoteca.',
    'Tikal y Chichén Itzá son mayas.',
    'Tenochtitlan es azteca.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Aztecas', 'Zapotecas', 'Mayas'], derecha: ['Monte Albán', 'Tikal y Chichén Itzá', 'Tenochtitlan']}, solucion: [2, 0, 1]}),

  // ── Andinas preincas
  q('soc-ab-16', `${AB}-5`, PP, 1, 'Las líneas en el desierto del sur del Perú son obra de la cultura ____.', ['Nazca', 'Mochica', 'Chavín', 'Tiahuanaco'], 0, [
    'Correcto: se ven completas desde el aire.',
    'La Mochica es de la costa norte.',
    'Chavín fue un centro religioso de la Sierra.',
    'Tiahuanaco estaba junto al Titicaca.',
  ], {formato: 'completamiento'}),
  q('soc-ab-17', `${AB}-5`, PP, 1, 'La Puerta del Sol, junto al lago Titicaca, pertenece a la cultura ____.', ['Tiahuanaco', 'Nazca', 'Mochica', 'Chavín'], 0, [
    'Correcto: es su monumento más famoso.',
    'Nazca está en la costa sur.',
    'La Mochica está en la costa norte.',
    'Chavín está en la Sierra norte del Perú.',
  ], {formato: 'completamiento'}),
  q('soc-ab-18', `${AB}-5`, PP, 1, 'La tumba del Señor de Sipán y la cerámica retrato son de la cultura ____.', ['Mochica', 'Nazca', 'Tiahuanaco', 'Chavín'], 0, [
    'Correcto: de la costa norte del Perú.',
    'Nazca es conocida por sus líneas.',
    'Tiahuanaco, por la Puerta del Sol.',
    'Chavín, por su culto al felino.',
  ], {formato: 'completamiento'}),

  // ── Origen y expansión inca
  q('soc-ab-19', `${AB}-6`, PP, 2, 'Ordena a los incas de la expansión.', ['2, 3, 1', '3, 2, 1', '1, 2, 3', '2, 1, 3'], 0, [
    'Correcto: Pachacútec, Túpac Yupanqui y Huayna Cápac.',
    'Pachacútec inició la expansión.',
    'Huayna Cápac fue el último de los tres.',
    'Túpac Yupanqui va antes que Huayna Cápac.',
  ], {formato: 'ordenamiento', elementos: ['Huayna Cápac', 'Pachacútec', 'Túpac Yupanqui'], solucion: [1, 2, 0]}),
  q('soc-ab-20', `${AB}-6`, PP, 1, 'Los mitimaes eran ____.', ['poblaciones trasladadas por los incas para controlar territorios', 'soldados españoles', 'dioses incas', 'caminos del imperio'], 0, [
    'Correcto: un método de control.',
    'Los españoles llegaron después.',
    'No eran dioses.',
    'Los caminos formaban el Qhapaq Ñan.',
  ], {formato: 'completamiento'}),
  q('soc-ab-21', `${AB}-6`, PP, 1, 'Según el origen mítico, los fundadores del Cusco fueron ____.', ['Manco Cápac y Mama Ocllo', 'Atahualpa y Huáscar', 'Pachacútec y Túpac Yupanqui', 'Rumiñahui y Quisquis'], 0, [
    'Correcto: salieron del lago Titicaca, según la leyenda.',
    'Fueron los hermanos de la guerra civil final.',
    'Fueron incas de la expansión.',
    'Fueron generales de Atahualpa.',
  ], {formato: 'completamiento'}),

  // ── Organización inca
  q('soc-ab-22', `${AB}-7`, PP, 1, 'El trabajo obligatorio por turnos para el Estado inca se llamaba ____.', ['mita', 'minka', 'ayni', 'quipu'], 0, [
    'Correcto: servía para obras del Estado.',
    'La minka era trabajo para la comunidad.',
    'El ayni era ayuda recíproca entre familias.',
    'El quipu servía para registrar cuentas.',
  ], {formato: 'completamiento'}),
  q('soc-ab-23', `${AB}-7`, PP, 1, 'Los quipus servían para ____.', ['registrar cuentas con cuerdas y nudos', 'tejer ropa', 'cultivar en terrazas', 'navegar'], 0, [
    'Correcto: llevaban la contabilidad del imperio.',
    'No eran para tejer.',
    'No eran herramientas agrícolas.',
    'No eran para navegar.',
  ], {formato: 'completamiento'}),
  q('soc-ab-24', `${AB}-7`, PP, 2, '¿Cuáles eran divinidades incas?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: Inti, Viracocha y Pachamama.',
    'Quetzalcóatl es una divinidad de Mesoamérica.',
    'Quetzalcóatl es una divinidad de Mesoamérica.',
    'Quetzalcóatl es de Mesoamérica y faltan otras.',
  ], {formato: 'seleccion', elementos: ['Inti', 'Viracocha', 'Quetzalcóatl', 'Pachamama'], solucion: [0, 1, 3]}),

  // ── Llegada de los españoles
  q('soc-cq-01', `${CQ}-1`, D, 1, 'Cristóbal Colón llegó a América el 12 de octubre de 1492 financiado por ____.', ['los Reyes Católicos de España', 'el rey de Portugal', 'el papa', 'los comerciantes de Venecia'], 0, [
    'Correcto: Isabel de Castilla y Fernando de Aragón.',
    'Portugal rechazó su proyecto.',
    'El papa no financió el viaje.',
    'No financiaron el viaje.',
  ], {formato: 'completamiento'}),
  q('soc-cq-02', `${CQ}-1`, PP, 1, 'Una causa de los viajes de exploración fue ____.', ['buscar una nueva ruta hacia las especias de Asia', 'huir de las cruzadas', 'escapar del frío europeo', 'buscar a los incas'], 0, [
    'Correcto: las rutas por tierra estaban bloqueadas.',
    'Las cruzadas habían terminado siglos antes.',
    'No fue una causa.',
    'No se sabía que existieran.',
  ], {formato: 'completamiento'}),
  q('soc-cq-03', `${CQ}-1`, PP, 1, 'La principal causa de la muerte de millones de indígenas tras la conquista fueron ____.', ['las enfermedades traídas de Europa, como la viruela', 'los terremotos', 'las sequías', 'las guerras entre los propios españoles'], 0, [
    'Correcto: los indígenas no tenían defensas contra ellas.',
    'No fue la causa principal.',
    'No fue la causa principal.',
    'No fue la causa principal.',
  ], {formato: 'completamiento'}),
  q('soc-cq-04', `${CQ}-1`, PP, 2, '¿Cuáles viajaron de América a Europa en el intercambio colombino?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: la papa, el maíz y el cacao.',
    'El caballo viajó de Europa a América.',
    'El caballo viajó de Europa a América.',
    'El caballo viajó de Europa a América.',
  ], {formato: 'seleccion', elementos: ['La papa', 'El maíz', 'El caballo', 'El cacao'], solucion: [0, 1, 3]}),

  // ── Colonizaciones
  q('soc-cq-05', `${CQ}-2`, D, 1, 'El tratado que en 1494 dividió las tierras nuevas entre España y Portugal fue el de ____.', ['Tordesillas', 'Versalles', 'París', 'Guayaquil'], 0, [
    'Correcto: trazó una línea imaginaria.',
    'Versalles es de 1919.',
    'El de París de 1783 reconoció a Estados Unidos.',
    'No existe ese tratado.',
  ], {formato: 'completamiento'}),
  q('soc-cq-06', `${CQ}-2`, PP, 2, 'La colonización anglosajona se caracterizó por ____.', ['colonos que llegaban en familias, poco mestizaje y autogobierno local', 'virreinatos y mucho mestizaje', 'plantaciones de caña en Brasil', 'el comercio de pieles en Canadá'], 0, [
    'Correcto: las trece colonias tenían asambleas propias.',
    'Eso es de la colonización española.',
    'Eso es de la portuguesa.',
    'Eso es de la francesa.',
  ], {formato: 'completamiento'}),
  q('soc-cq-07', `${CQ}-2`, PP, 2, 'Une a cada potencia con su colonización.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: portugueses-Brasil, franceses-Canadá, españoles-virreinatos.',
    'Los portugueses no colonizaron Canadá.',
    'Los portugueses no tuvieron virreinatos en América hispana.',
    'Los franceses no tuvieron virreinatos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Portugueses', 'Franceses', 'Españoles'], derecha: ['Virreinatos, oro y plata', 'Brasil y caña de azúcar', 'Canadá y comercio de pieles']}, solucion: [1, 2, 0]}),
  q('soc-cq-08', `${CQ}-2`, PP, 1, 'En Brasil se habla portugués porque ____.', ['fue colonia de Portugal según el Tratado de Tordesillas', 'los portugueses llegaron antes que Colón', 'lo decidió en su independencia', 'es la lengua de sus pueblos indígenas'], 0, [
    'Correcto: la parte oriental quedó para Portugal.',
    'Llegaron en 1500.',
    'La lengua venía de la colonia.',
    'Es una lengua europea.',
  ], {formato: 'completamiento'}),

  // ── Extracción de riqueza
  q('soc-cq-09', `${CQ}-3`, D, 2, 'La quinta parte de los metales extraídos que iba para el rey se llamaba ____.', ['quinto real', 'alcabala', 'diezmo', 'encomienda'], 0, [
    'Correcto: era el impuesto a la minería.',
    'La alcabala era un impuesto a las ventas.',
    'El diezmo era para la Iglesia.',
    'La encomienda era un reparto de indígenas.',
  ], {formato: 'completamiento'}),
  q('soc-cq-10', `${CQ}-3`, PP, 1, 'Los obrajes eran ____.', ['talleres textiles donde trabajaban indígenas en duras condiciones', 'minas de plata', 'templos coloniales', 'escuelas de arte'], 0, [
    'Correcto: fueron clave en la Audiencia de Quito.',
    'Las minas eran otra actividad.',
    'No eran templos.',
    'No eran escuelas.',
  ], {formato: 'completamiento'}),
  q('soc-cq-11', `${CQ}-3`, PP, 2, 'En la encomienda, el español recibía ____ a cambio de evangelizarlos.', ['el tributo y el trabajo de un grupo de indígenas', 'tierras en España', 'un salario del rey', 'esclavos africanos'], 0, [
    'Correcto: debía además protegerlos, aunque abusaba de ellos.',
    'No recibía tierras en España.',
    'No era un salario.',
    'No recibía esclavos africanos.',
  ], {formato: 'completamiento'}),
  q('soc-cq-12', `${CQ}-3`, PP, 1, 'La alcabala era ____.', ['un impuesto sobre las ventas', 'un taller textil', 'un trabajo por turnos', 'un tipo de hacienda'], 0, [
    'Correcto: su aumento provocó la Revolución de las Alcabalas en Quito (1592).',
    'Eso eran los obrajes.',
    'Eso era la mita.',
    'No era una hacienda.',
  ], {formato: 'completamiento'}),

  // ── Sociedad colonial
  q('soc-cq-13', `${CQ}-4`, PP, 1, 'Los hijos de españoles nacidos en América se llamaban ____.', ['criollos', 'peninsulares', 'mestizos', 'mulatos'], 0, [
    'Correcto: luego impulsaron la independencia.',
    'Los peninsulares nacieron en España.',
    'Los mestizos eran hijos de españoles e indígenas.',
    'Los mulatos eran hijos de españoles y africanos.',
  ], {formato: 'completamiento'}),
  q('soc-cq-14', `${CQ}-4`, PP, 1, 'En la sociedad colonial, los altos cargos de gobierno los ocupaban ____.', ['los españoles peninsulares', 'los criollos', 'los mestizos', 'los indígenas'], 0, [
    'Correcto: eran los de mayor poder.',
    'Tenían riqueza, pero pocos cargos altos.',
    'No accedían a esos cargos.',
    'No accedían a esos cargos.',
  ], {formato: 'completamiento'}),
  q('soc-cq-15', `${CQ}-4`, PP, 1, 'La Escuela Quiteña fue ____.', ['un estilo de arte religioso de los siglos XVII y XVIII', 'una universidad colonial', 'un taller textil', 'un movimiento independentista'], 0, [
    'Correcto: con artistas como Caspicara y Legarda.',
    'No era una universidad.',
    'No era un obraje.',
    'No era político.',
  ], {formato: 'completamiento'}),
];
