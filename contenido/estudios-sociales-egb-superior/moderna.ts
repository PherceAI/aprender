import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Historia e identidad: cambios en el mundo y procesos independentistas
// latinoamericanos (ficha 4.2.1, pág. 7).

export const LECCIONES_MODERNA: Record<string, TemaAbierto> = {
  'soc-cambios': {
    abierto: true,
    minutos: {1: 10, 2: 10, 3: 9, 4: 9, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Revolución Industrial cambió la forma de producir: de los talleres artesanales a las fábricas con máquinas. Empezó en Inglaterra hacia 1760 y tuvo una segunda etapa desde 1870, con nuevas fuentes de energía.'},
        {
          tipo: 'comparacion',
          titulo: 'Primera y segunda Revolución Industrial',
          columnas: ['Primera', 'Segunda'],
          filas: [
            {aspecto: 'Época', a: 'Desde 1760.', b: 'Desde 1870.'},
            {aspecto: 'Lugar de inicio', a: 'Inglaterra.', b: 'Países como Alemania y Estados Unidos.'},
            {aspecto: 'Energía', a: 'El carbón y la máquina de vapor.', b: 'La electricidad y el petróleo.'},
            {aspecto: 'Inventos', a: 'El telar mecánico y el ferrocarril.', b: 'El motor de combustión y el teléfono.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los cambios que trajo',
          puntos: [
            'Fábricas: la producción pasó del taller a la fábrica con máquinas.',
            'Urbanización: millones de campesinos migraron a las ciudades.',
            'Proletariado: surgió la clase obrera que trabajaba por un salario.',
            'Movimiento obrero: los trabajadores formaron sindicatos para mejorar sus condiciones.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La máquina de vapor',
          situacion: 'James Watt perfeccionó la máquina de vapor hacia 1769. ¿Por qué fue tan importante?',
          explicacion: 'Energía: transformó el calor del carbón en movimiento. Fábricas: movió telares y máquinas sin depender de ríos ni de animales. Transporte: impulsó el ferrocarril y el barco de vapor, que acercaron los mercados.',
        },
        {tipo: 'clave', texto: 'Primera Revolución Industrial (Inglaterra, 1760): carbón, vapor, textiles y ferrocarril. Segunda (desde 1870): electricidad, petróleo, acero y producción en cadena. Consecuencias: fábricas, urbanización, proletariado y sindicatos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'En 1789, el pueblo de Francia se levantó contra la monarquía absoluta de Luis XVI. La Revolución francesa acabó con los privilegios de la nobleza y del clero y difundió los ideales de libertad, igualdad y fraternidad.'},
        {
          tipo: 'puntos',
          titulo: 'Los hechos, en orden',
          puntos: [
            'Estados Generales: el rey los convoca en 1789 por la crisis económica.',
            'Toma de la Bastilla: el 14 de julio de 1789 el pueblo asalta esa prisión, símbolo del absolutismo.',
            'Declaración de derechos: en agosto de 1789 se proclaman la libertad y la igualdad.',
            'República: en 1792 se abole la monarquía.',
            'Napoleón: en 1799 toma el poder con un golpe de Estado.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Política', a: 'El absolutismo de Luis XVI.', b: 'El fin de la monarquía absoluta.'},
            {aspecto: 'Sociedad', a: 'Los privilegios de la nobleza y el clero.', b: 'La igualdad ante la ley.'},
            {aspecto: 'Ideas', a: 'La Ilustración.', b: 'La difusión de los derechos humanos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Libertad, igualdad y fraternidad',
          situacion: 'El lema de la Revolución francesa sigue vivo en muchas constituciones. ¿Qué significa cada palabra?',
          explicacion: 'Libertad: nadie puede ser sometido sin ley; hay libertad de pensamiento y de expresión. Igualdad: todos son iguales ante la ley, sin privilegios de nacimiento. Fraternidad: los ciudadanos se reconocen como hermanos y se apoyan.',
        },
        {tipo: 'clave', texto: 'Revolución francesa (1789): contra el absolutismo y los privilegios. Toma de la Bastilla (14 de julio de 1789), Declaración de los Derechos del Hombre y del Ciudadano, república (1792) y Napoleón (1799). Lema: libertad, igualdad y fraternidad.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La Ilustración (siglo XVIII) fue un movimiento de ideas que confió en la razón para combatir la ignorancia, la superstición y el abuso de poder. Sus ideas inspiraron las revoluciones de Estados Unidos, Francia y América Latina.'},
        {
          tipo: 'puntos',
          titulo: 'Los ilustrados y sus ideas',
          puntos: [
            'Locke: los derechos naturales a la vida, la libertad y la propiedad.',
            'Montesquieu: la división de poderes en ejecutivo, legislativo y judicial.',
            'Rousseau: el contrato social y la soberanía del pueblo.',
            'Voltaire: la tolerancia religiosa y la libertad de expresión.',
            'Diderot y D’Alembert: la Enciclopedia, que reunió el saber de su tiempo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Absolutismo e Ilustración',
          columnas: ['Absolutismo', 'Ilustración'],
          filas: [
            {aspecto: 'Origen del poder', a: 'La voluntad de Dios, a través del rey.', b: 'El pueblo, por un contrato social.'},
            {aspecto: 'Los poderes', a: 'Concentrados en el rey.', b: 'Divididos en tres.'},
            {aspecto: 'El conocimiento', a: 'La tradición y la fe.', b: 'La razón y la ciencia.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Ideas que cruzaron el océano',
          situacion: 'Eugenio Espejo, en Quito, leía a los ilustrados y criticaba el atraso de la colonia. ¿Cómo influyeron esas ideas?',
          explicacion: 'Ideas: la razón, la soberanía del pueblo y los derechos naturales. Efecto: los criollos cuestionaron el poder del rey de España. Resultado: inspiraron el Primer Grito de Independencia de 1809.',
        },
        {tipo: 'clave', texto: 'Ilustración (s. XVIII): la razón contra el absolutismo. Locke (derechos naturales), Montesquieu (división de poderes), Rousseau (contrato social), Voltaire (tolerancia) y la Enciclopedia.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las trece colonias inglesas de Norteamérica se independizaron de Gran Bretaña en 1776. Fueron las primeras colonias de América en lograrlo y crearon una república federal con una constitución escrita.'},
        {
          tipo: 'puntos',
          titulo: 'Los hechos clave, en orden',
          puntos: [
            'Nuevos impuestos: Gran Bretaña cobra impuestos sin dar representación a los colonos.',
            'Motín del té: en 1773, los colonos arrojan al mar un cargamento de té en Boston.',
            'Declaración de Independencia: el 4 de julio de 1776, redactada por Thomas Jefferson.',
            'Tratado de París: en 1783, Gran Bretaña reconoce la independencia.',
            'Constitución: en 1787 nace una república federal y presidencialista.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Causas y consecuencias',
          columnas: ['Causas', 'Consecuencias'],
          filas: [
            {aspecto: 'Economía', a: 'Impuestos sin representación.', b: 'Libertad para comerciar.'},
            {aspecto: 'Política', a: 'Las colonias no tenían voz en el Parlamento.', b: 'Una república con constitución escrita.'},
            {aspecto: 'Ideas', a: 'La Ilustración.', b: 'Un ejemplo para América Latina.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Sin representación no hay impuestos',
          situacion: 'Los colonos repetían que no debía haber impuestos sin representación. ¿Qué reclamaban?',
          explicacion: 'Reclamo: Gran Bretaña les cobraba impuestos, pero no tenían representantes en el Parlamento que los aprobaba. Principio: solo quienes eligen a sus representantes deben pagar los impuestos que estos votan. Resultado: el conflicto terminó en la independencia.',
        },
        {tipo: 'clave', texto: 'Independencia de Estados Unidos (1776): impuestos sin representación (Motín del té, 1773), Declaración de Jefferson, Tratado de París (1783) y Constitución de 1787 (república federal). Inspiró a América Latina.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Un modo de producción es la forma en que una sociedad organiza la producción y reparte la riqueza. En la época moderna se enfrentaron dos grandes modelos: el capitalismo y el comunismo.'},
        {
          tipo: 'comparacion',
          titulo: 'Capitalismo y comunismo',
          columnas: ['Capitalismo', 'Comunismo'],
          filas: [
            {aspecto: 'Propiedad de los medios de producción', a: 'Privada.', b: 'Colectiva o del Estado.'},
            {aspecto: 'Quién decide qué producir', a: 'El mercado, por la oferta y la demanda.', b: 'El Estado, con una planificación central.'},
            {aspecto: 'Fin que busca', a: 'La ganancia y la libre empresa.', b: 'Una sociedad sin clases.'},
            {aspecto: 'Autor de referencia', a: 'Adam Smith.', b: 'Karl Marx.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Burguesía: la dueña de los medios de producción en el capitalismo.',
            'Proletariado: los trabajadores que venden su fuerza de trabajo por un salario.',
            'Libre mercado: los precios se fijan por la oferta y la demanda.',
            'Planificación central: el Estado decide qué y cuánto producir.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una fábrica de zapatos',
          situacion: '¿Cómo funcionaría una fábrica de zapatos en cada sistema?',
          explicacion: 'Capitalismo: un dueño privado decide qué producir según lo que compran los clientes y se queda con la ganancia. Comunismo: la fábrica es del Estado, que fija cuántos zapatos producir y a qué precio. Debate: el primero premia la iniciativa; el segundo busca repartir por igual.',
        },
        {tipo: 'clave', texto: 'Capitalismo: propiedad privada, libre mercado y ganancia (Adam Smith). Comunismo: propiedad colectiva, planificación central y sociedad sin clases (Karl Marx).'},
      ],
    },
  },

  'soc-independencia': {
    abierto: true,
    minutos: {1: 10, 2: 11, 3: 9, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las independencias latinoamericanas tuvieron causas internas, como el descontento de los criollos, y externas, como las ideas ilustradas y la crisis de la monarquía española tras la invasión de Napoleón en 1808.'},
        {
          tipo: 'comparacion',
          titulo: 'Causas internas y externas',
          columnas: ['Internas', 'Externas'],
          filas: [
            {aspecto: 'Política', a: 'Los criollos excluidos de los altos cargos.', b: 'La invasión de Napoleón a España en 1808.'},
            {aspecto: 'Ideas', a: 'Los precursores, como Eugenio Espejo.', b: 'La Ilustración y la Revolución francesa.'},
            {aspecto: 'Economía', a: 'El monopolio comercial de España.', b: 'El ejemplo de la independencia de Estados Unidos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los precursores',
          puntos: [
            'Eugenio Espejo: médico y periodista quiteño; publicó Primicias de la Cultura de Quito.',
            'Francisco de Miranda: venezolano; luchó por la independencia de toda Hispanoamérica.',
            'Antonio Nariño: neogranadino; tradujo los Derechos del Hombre.',
            'Túpac Amaru II: encabezó en 1780 una gran rebelión indígena en el Perú.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La invasión de Napoleón',
          situacion: 'En 1808, Napoleón invadió España y apresó al rey Fernando VII. ¿Por qué eso impulsó las independencias?',
          explicacion: 'Vacío de poder: sin rey legítimo, los criollos dijeron que el poder volvía al pueblo. Juntas: formaron juntas de gobierno que al principio juraban fidelidad a Fernando VII. Ruptura: con el tiempo, esas juntas buscaron la independencia total.',
        },
        {tipo: 'clave', texto: 'Antecedentes: descontento criollo, monopolio comercial, Ilustración, independencia de Estados Unidos, Revolución francesa e invasión de Napoleón a España (1808). Precursores: Espejo, Miranda, Nariño y Túpac Amaru II.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Entre 1809 y 1824, las colonias españolas de América del Sur y México lucharon por su independencia. Hubo dos grandes corrientes libertadoras: la del norte, con Bolívar, y la del sur, con San Martín, que se encontraron en el Perú.'},
        {
          tipo: 'puntos',
          titulo: 'Los procesos de independencia',
          puntos: [
            'Quito: Primer Grito el 10 de agosto de 1809; libre tras la batalla de Pichincha (1822).',
            'Nueva Granada: grito del 20 de julio de 1810; Bolívar vence en Boyacá (1819).',
            'Venezuela: junta del 19 de abril de 1810; batalla de Carabobo (1821).',
            'Río de la Plata: Revolución de Mayo (1810); independencia declarada en 1816.',
            'Perú: San Martín la proclama en 1821; Sucre vence en Ayacucho (1824).',
            'México: Grito de Dolores de Hidalgo (1810); independencia en 1821.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Bolívar y San Martín',
          columnas: ['Bolívar', 'San Martín'],
          filas: [
            {aspecto: 'Corriente', a: 'Libertador del norte.', b: 'Libertador del sur.'},
            {aspecto: 'Países', a: 'Venezuela, Colombia, Ecuador, Perú y Bolivia.', b: 'Argentina, Chile y Perú.'},
            {aspecto: 'Batalla clave', a: 'La de Boyacá (1819).', b: 'La de Maipú (1818).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La independencia de Quito',
          situacion: '¿Cómo pasó Quito del Primer Grito de 1809 a la independencia de 1822?',
          explicacion: 'Primer Grito (1809): una junta de criollos desconoció a las autoridades españolas, pero fue derrotada. 2 de agosto de 1810: los próceres presos fueron asesinados. Guayaquil (9 de octubre de 1820): se independizó y pidió ayuda a Bolívar. Pichincha (24 de mayo de 1822): Sucre venció a los realistas y Quito fue libre.',
        },
        {tipo: 'clave', texto: 'Independencias: Quito (1809 y Pichincha, 1822), Nueva Granada (1810, Boyacá), Venezuela (1810, Carabobo), Río de la Plata (1810 y 1816), Perú (1821, Ayacucho 1824) y México (1810 y 1821). Bolívar al norte y San Martín al sur.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La independencia la dirigieron sobre todo los criollos, pero no la ganaron solos. Mestizos, indígenas y afrodescendientes pelearon en los ejércitos y sostuvieron las campañas con su trabajo; muchos esperaban ganar su libertad.'},
        {
          tipo: 'puntos',
          titulo: 'Su papel en la independencia',
          puntos: [
            'Mestizos: artesanos y soldados; muchos llegaron a ser oficiales.',
            'Indígenas: soldados, cargadores y guías; muchos fueron reclutados a la fuerza.',
            'Afrodescendientes: soldados a quienes se prometió la libertad a cambio de pelear.',
            'Mujeres: espías, enfermeras y combatientes, como Manuela Sáenz.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Lo esperado y lo logrado',
          columnas: ['Lo que esperaban', 'Lo que obtuvieron'],
          filas: [
            {aspecto: 'Indígenas', a: 'El fin del tributo y de los abusos.', b: 'El tributo siguió hasta 1857.'},
            {aspecto: 'Afrodescendientes', a: 'La libertad.', b: 'La esclavitud se abolió en Ecuador recién en 1851.'},
            {aspecto: 'Criollos', a: 'El poder político.', b: 'Gobernaron las nuevas repúblicas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Manuela Sáenz',
          situacion: 'Manuela Sáenz, quiteña, es llamada «Libertadora del Libertador». ¿Por qué?',
          explicacion: 'Participación: apoyó las campañas, organizó información y recibió el grado de coronela. Hecho famoso: en 1828 salvó a Bolívar de un atentado en Bogotá. Valor: muestra que las mujeres también fueron protagonistas de la independencia.',
        },
        {tipo: 'clave', texto: 'Mestizos, indígenas y afrodescendientes fueron soldados, cargadores y guías. Al inicio cambió poco para ellos: el tributo indígena siguió hasta 1857 y la esclavitud hasta 1851 en Ecuador. Manuela Sáenz, la Libertadora del Libertador.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La Gran Colombia fue el país que soñó Simón Bolívar: unía a Venezuela, Nueva Granada (las actuales Colombia y Panamá) y, desde 1822, Quito. Se creó en el Congreso de Angostura en 1819 y se disolvió en 1830.'},
        {
          tipo: 'puntos',
          titulo: 'Formación y disolución, en orden',
          puntos: [
            'Congreso de Angostura: en 1819 se proclama la Gran Colombia.',
            'Incorporación de Quito: en 1822, tras la batalla de Pichincha.',
            'Conflictos internos: caudillos regionales y desacuerdos sobre el gobierno central.',
            'Disolución: en 1830 se separan Venezuela y Ecuador, que nace el 13 de mayo de 1830.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Centralistas y federalistas',
          columnas: ['Centralistas', 'Federalistas'],
          filas: [
            {aspecto: 'Idea de gobierno', a: 'Un gobierno fuerte desde Bogotá.', b: 'Más poder para cada región.'},
            {aspecto: 'Representantes', a: 'Simón Bolívar.', b: 'Caudillos regionales, como José Antonio Páez.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Por qué se disolvió',
          situacion: 'La Gran Colombia duró apenas 11 años. ¿Por qué no funcionó?',
          explicacion: 'Distancias: las regiones estaban lejos y mal comunicadas. Intereses: cada región tenía élites y economías propias. Política: los caudillos rechazaban el gobierno central de Bogotá. Resultado: en 1830 se dividió en Venezuela, Nueva Granada y Ecuador.',
        },
        {tipo: 'clave', texto: 'Gran Colombia (1819-1830): Venezuela, Nueva Granada y Quito, unidas por Bolívar (Congreso de Angostura). Se disolvió por las distancias, los intereses regionales y los caudillos. Ecuador nació el 13 de mayo de 1830.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CA = 'soc-cambios';
const IN = 'soc-independencia';

export const PREGUNTAS_MODERNA: Pregunta[] = [
  // ── Revoluciones industriales
  q('soc-ca-01', `${CA}-1`, D, 1, 'La primera Revolución Industrial comenzó en Inglaterra impulsada por ____.', ['el carbón y la máquina de vapor', 'la electricidad y el petróleo', 'la energía nuclear', 'el internet'], 0, [
    'Correcto: hacia 1760.',
    'Son de la segunda Revolución Industrial.',
    'Es del siglo XX.',
    'Es de fines del siglo XX.',
  ], {formato: 'completamiento'}),
  q('soc-ca-02', `${CA}-1`, PP, 1, 'La electricidad y el motor de combustión son propios de ____.', ['la segunda Revolución Industrial', 'la primera Revolución Industrial', 'la Edad Media', 'el Renacimiento'], 0, [
    'Correcto: desde 1870.',
    'La primera se basó en el carbón y el vapor.',
    'Son muy posteriores.',
    'Son muy posteriores.',
  ], {formato: 'completamiento'}),
  q('soc-ca-03', `${CA}-1`, PP, 1, 'Una consecuencia social de la Revolución Industrial fue ____.', ['el surgimiento del proletariado y de los sindicatos', 'el fortalecimiento del feudalismo', 'el regreso de la gente al campo', 'la desaparición de las ciudades'], 0, [
    'Correcto: los obreros se organizaron.',
    'El feudalismo ya había terminado.',
    'Ocurrió lo contrario: la gente migró a las ciudades.',
    'Las ciudades crecieron.',
  ], {formato: 'completamiento'}),
  q('soc-ca-04', `${CA}-1`, PP, 1, 'La máquina de vapor fue perfeccionada por ____.', ['James Watt', 'Thomas Edison', 'Henry Ford', 'Gutenberg'], 0, [
    'Correcto: hacia 1769.',
    'Edison trabajó con la electricidad.',
    'Ford impulsó la producción en cadena.',
    'Gutenberg perfeccionó la imprenta.',
  ], {formato: 'completamiento'}),

  // ── Revolución francesa
  q('soc-ca-05', `${CA}-2`, D, 1, 'El 14 de julio de 1789, símbolo de la Revolución francesa, el pueblo de París ____.', ['tomó la Bastilla', 'coronó a Napoleón', 'firmó la Declaración de Independencia', 'venció en Waterloo'], 0, [
    'Correcto: era una prisión, símbolo del absolutismo.',
    'Napoleón se coronó en 1804.',
    'Esa es la de Estados Unidos, de 1776.',
    'Allí Napoleón fue derrotado en 1815.',
  ], {formato: 'completamiento'}),
  q('soc-ca-06', `${CA}-2`, PP, 2, 'Ordena estos hechos de la Revolución francesa.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Bastilla (1789), Declaración de derechos (1789), república (1792) y Napoleón (1799).',
    'La toma de la Bastilla fue en julio, antes que la Declaración de agosto.',
    'La república llegó después de la Declaración.',
    'Napoleón tomó el poder al final.',
  ], {formato: 'ordenamiento', elementos: ['Proclamación de la república', 'Toma de la Bastilla', 'Golpe de Estado de Napoleón', 'Declaración de los Derechos del Hombre'], solucion: [1, 3, 0, 2]}),
  q('soc-ca-07', `${CA}-2`, PP, 1, 'El lema de la Revolución francesa fue ____.', ['libertad, igualdad, fraternidad', 'orden y progreso', 'Dios, patria y libertad', 'paz y trabajo'], 0, [
    'Correcto: sigue siendo el lema de Francia.',
    'Es el lema positivista de Brasil.',
    'No es el lema de la Revolución francesa.',
    'No es el lema de la Revolución francesa.',
  ], {formato: 'completamiento'}),
  q('soc-ca-08', `${CA}-2`, PP, 1, 'Una causa de la Revolución francesa fue ____.', ['los privilegios de la nobleza y el clero frente al pueblo', 'la invasión de Napoleón', 'la Revolución Industrial en Francia', 'la independencia de México'], 0, [
    'Correcto: el pueblo pagaba los impuestos.',
    'Napoleón fue una consecuencia.',
    'No fue su causa.',
    'Fue posterior.',
  ], {formato: 'completamiento'}),

  // ── Ilustración
  q('soc-ca-09', `${CA}-3`, D, 1, 'La división de poderes en ejecutivo, legislativo y judicial la propuso ____.', ['Montesquieu', 'Rousseau', 'Voltaire', 'Locke'], 0, [
    'Correcto: en El espíritu de las leyes.',
    'Rousseau propuso el contrato social.',
    'Voltaire defendió la tolerancia.',
    'Locke defendió los derechos naturales.',
  ], {formato: 'completamiento'}),
  q('soc-ca-10', `${CA}-3`, PP, 2, 'Une a cada ilustrado con su idea.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Rousseau-contrato social, Voltaire-tolerancia, Locke-derechos naturales.',
    'Rousseau no defendió sobre todo la tolerancia religiosa.',
    'Los derechos naturales son de Locke.',
    'El contrato social es de Rousseau.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Rousseau', 'Voltaire', 'Locke'], derecha: ['Derechos naturales a la vida, la libertad y la propiedad', 'Contrato social y soberanía del pueblo', 'Tolerancia religiosa']}, solucion: [1, 2, 0]}),
  q('soc-ca-11', `${CA}-3`, PP, 1, 'Para la Ilustración, el poder político viene de ____.', ['el pueblo, mediante un contrato social', 'Dios, a través del rey', 'la nobleza', 'la Iglesia'], 0, [
    'Correcto: es la soberanía popular.',
    'Eso defendía el absolutismo.',
    'No es la idea ilustrada.',
    'No es la idea ilustrada.',
  ], {formato: 'completamiento'}),
  q('soc-ca-12', `${CA}-3`, PP, 1, 'Un ilustrado quiteño, precursor de la independencia, fue ____.', ['Eugenio Espejo', 'Juan Montalvo', 'Eloy Alfaro', 'Gabriel García Moreno'], 0, [
    'Correcto: murió en 1795.',
    'Montalvo fue escritor del siglo XIX.',
    'Alfaro lideró la Revolución liberal de 1895.',
    'García Moreno gobernó en el siglo XIX.',
  ], {formato: 'completamiento'}),

  // ── Independencia de Estados Unidos
  q('soc-ca-13', `${CA}-4`, PP, 2, 'Ordena los hechos de la independencia de Estados Unidos.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 1, 2, 4', '3, 4, 1, 2'], 0, [
    'Correcto: Motín del té (1773), Declaración (1776), Tratado de París (1783) y Constitución (1787).',
    'El Motín del té fue antes de la Declaración.',
    'El Tratado de París es de 1783 y la Constitución de 1787.',
    'La Declaración fue antes del Tratado de París.',
  ], {formato: 'ordenamiento', elementos: ['Declaración de Independencia', 'Constitución', 'Motín del té', 'Tratado de París'], solucion: [2, 0, 3, 1]}),
  q('soc-ca-14', `${CA}-4`, PP, 1, 'La Declaración de Independencia de Estados Unidos se firmó el ____.', ['4 de julio de 1776', '14 de julio de 1789', '10 de agosto de 1809', '12 de octubre de 1492'], 0, [
    'Correcto: la redactó Thomas Jefferson.',
    'Es la toma de la Bastilla.',
    'Es el Primer Grito de Quito.',
    'Es la llegada de Colón.',
  ], {formato: 'completamiento'}),
  q('soc-ca-15', `${CA}-4`, PP, 2, 'El reclamo de «no hay impuestos sin representación» significaba que los colonos ____.', ['no aceptaban impuestos aprobados por un Parlamento donde no tenían representantes', 'no querían pagar ningún impuesto', 'querían ser parte de Francia', 'pedían más impuestos'], 0, [
    'Correcto: reclamaban participación política.',
    'El problema era la falta de representación.',
    'No querían ser parte de Francia.',
    'Es lo contrario.',
  ], {formato: 'completamiento'}),

  // ── Capitalismo y comunismo
  q('soc-ca-16', `${CA}-5`, PP, 1, 'En el capitalismo, los medios de producción son de propiedad ____.', ['privada', 'colectiva', 'solo del Estado', 'de la Iglesia'], 0, [
    'Correcto: pertenecen a la burguesía.',
    'Eso propone el comunismo.',
    'Eso ocurre en el comunismo.',
    'No es así.',
  ], {formato: 'completamiento'}),
  q('soc-ca-17', `${CA}-5`, PP, 1, 'El comunismo propone ____.', ['la propiedad colectiva y una sociedad sin clases', 'el libre mercado sin Estado', 'la propiedad feudal', 'la monarquía absoluta'], 0, [
    'Correcto: según Karl Marx.',
    'Eso se acerca al capitalismo liberal.',
    'El feudalismo es medieval.',
    'No es un modo de producción.',
  ], {formato: 'completamiento'}),
  q('soc-ca-18', `${CA}-5`, PP, 2, 'Une cada concepto con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Adam Smith-capitalismo, Karl Marx-comunismo, proletariado-trabajadores asalariados.',
    'Adam Smith no es el teórico del comunismo.',
    'Adam Smith no es el proletariado.',
    'Marx no es el proletariado.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Adam Smith', 'Karl Marx', 'Proletariado'], derecha: ['Trabajadores que venden su fuerza de trabajo', 'Teórico del capitalismo y el libre mercado', 'Teórico del comunismo']}, solucion: [1, 2, 0]}),

  // ── Antecedentes de la independencia
  q('soc-in-01', `${IN}-1`, D, 1, 'Un hecho externo que impulsó las independencias fue ____.', ['la invasión de Napoleón a España en 1808', 'la Revolución rusa', 'la Primera Guerra Mundial', 'la caída de Constantinopla'], 0, [
    'Correcto: dejó a España sin rey legítimo.',
    'Es de 1917.',
    'Es de 1914.',
    'Es de 1453.',
  ], {formato: 'completamiento'}),
  q('soc-in-02', `${IN}-1`, PP, 2, 'Eugenio Espejo publicó ____, el primer periódico de Quito.', ['Primicias de la Cultura de Quito', 'El Comercio', 'La Gaceta de Bogotá', 'Nuestra América'], 0, [
    'Correcto: en 1792.',
    'Es un diario del siglo XX.',
    'No es de Espejo.',
    'Es un ensayo de José Martí.',
  ], {formato: 'completamiento'}),
  q('soc-in-03', `${IN}-1`, PP, 1, 'Los criollos estaban descontentos porque ____.', ['eran excluidos de los altos cargos y del comercio libre', 'no podían tener haciendas', 'pagaban el tributo indígena', 'eran esclavos'], 0, [
    'Correcto: tenían riqueza pero no poder político.',
    'Muchos eran hacendados.',
    'El tributo lo pagaban los indígenas.',
    'No eran esclavos.',
  ], {formato: 'completamiento'}),
  q('soc-in-04', `${IN}-1`, PP, 1, 'La gran rebelión indígena de 1780 en el Perú la encabezó ____.', ['Túpac Amaru II', 'Atahualpa', 'Rumiñahui', 'Fernando Daquilema'], 0, [
    'Correcto: es un antecedente de la independencia.',
    'Atahualpa murió en 1533.',
    'Rumiñahui resistió a los españoles en el siglo XVI.',
    'Daquilema encabezó un levantamiento en Ecuador en 1871.',
  ], {formato: 'completamiento'}),

  // ── Procesos
  q('soc-in-05', `${IN}-2`, D, 1, 'El Primer Grito de Independencia de Quito fue el ____.', ['10 de agosto de 1809', '24 de mayo de 1822', '9 de octubre de 1820', '13 de mayo de 1830'], 0, [
    'Correcto: una junta de criollos desconoció a las autoridades españolas.',
    'Es la batalla de Pichincha.',
    'Es la independencia de Guayaquil.',
    'Es el nacimiento del Ecuador como república.',
  ], {formato: 'completamiento'}),
  q('soc-in-06', `${IN}-2`, PP, 1, 'La batalla que selló la independencia de Quito, el 24 de mayo de 1822, fue la de ____.', ['Pichincha', 'Boyacá', 'Ayacucho', 'Carabobo'], 0, [
    'Correcto: la ganó Antonio José de Sucre.',
    'Boyacá liberó a la Nueva Granada.',
    'Ayacucho selló la independencia del Perú.',
    'Carabobo liberó a Venezuela.',
  ], {formato: 'completamiento'}),
  q('soc-in-07', `${IN}-2`, PP, 2, 'Une cada batalla con el territorio que liberó.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Boyacá-Nueva Granada, Carabobo-Venezuela, Ayacucho-Perú.',
    'Boyacá no liberó a Venezuela.',
    'Carabobo no liberó al Perú.',
    'Boyacá no liberó al Perú.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Boyacá (1819)', 'Carabobo (1821)', 'Ayacucho (1824)'], derecha: ['Venezuela', 'Perú', 'Nueva Granada']}, solucion: [2, 0, 1]}),
  q('soc-in-08', `${IN}-2`, PP, 1, 'El libertador de la corriente del sur, que actuó en Argentina, Chile y Perú, fue ____.', ['José de San Martín', 'Simón Bolívar', 'Antonio José de Sucre', 'Francisco de Miranda'], 0, [
    'Correcto: cruzó los Andes para liberar Chile.',
    'Bolívar lideró la corriente del norte.',
    'Sucre fue el lugarteniente de Bolívar.',
    'Miranda fue un precursor.',
  ], {formato: 'completamiento'}),

  // ── Mestizos, indígenas y afrodescendientes
  q('soc-in-09', `${IN}-3`, D, 1, 'A los afrodescendientes que lucharon en la independencia se les prometió ____.', ['la libertad', 'tierras en España', 'títulos de nobleza', 'el fin del tributo indígena'], 0, [
    'Correcto: aunque la esclavitud tardó en abolirse.',
    'No se les ofreció eso.',
    'No se les ofreció eso.',
    'Ese tributo afectaba a los indígenas.',
  ], {formato: 'completamiento'}),
  q('soc-in-10', `${IN}-3`, PP, 1, 'Manuela Sáenz es conocida como ____.', ['la Libertadora del Libertador', 'la madre de la patria argentina', 'la primera presidenta del Ecuador', 'la autora de Nuestra América'], 0, [
    'Correcto: salvó a Bolívar en 1828.',
    'No es su título.',
    'No fue presidenta.',
    'Esa obra es de José Martí.',
  ], {formato: 'completamiento'}),
  q('soc-in-11', `${IN}-3`, PP, 2, 'En Ecuador, la esclavitud fue abolida en ____.', ['1851', '1830', '1809', '1895'], 0, [
    'Correcto: durante el gobierno de José María Urbina.',
    'En 1830 nació la república y la esclavitud continuó.',
    'Fue el año del Primer Grito.',
    'Fue el año de la Revolución liberal.',
  ], {formato: 'completamiento'}),
  q('soc-in-12', `${IN}-3`, PP, 2, 'Después de la independencia, el tributo indígena ____.', ['continuó hasta 1857', 'se eliminó en 1822', 'nunca había existido', 'se duplicó para siempre'], 0, [
    'Correcto: se abolió durante el gobierno de Francisco Robles.',
    'Siguió después de la independencia.',
    'Existió desde la colonia.',
    'Se abolió en 1857.',
  ], {formato: 'completamiento'}),

  // ── Gran Colombia
  q('soc-in-13', `${IN}-4`, PP, 1, 'La Gran Colombia se proclamó en 1819 en el Congreso de ____.', ['Angostura', 'Riobamba', 'Panamá', 'Viena'], 0, [
    'Correcto: impulsado por Bolívar.',
    'En Riobamba se reunió en 1830 la primera Asamblea Constituyente del Ecuador.',
    'El Congreso de Panamá fue en 1826.',
    'El Congreso de Viena fue europeo.',
  ], {formato: 'completamiento'}),
  q('soc-in-14', `${IN}-4`, PP, 1, 'Ecuador nació como Estado independiente al separarse de la Gran Colombia en ____.', ['1830', '1822', '1809', '1845'], 0, [
    'Correcto: el 13 de mayo de 1830.',
    'En 1822 Quito se unió a la Gran Colombia.',
    'Fue el Primer Grito.',
    'Fue la Revolución marcista.',
  ], {formato: 'completamiento'}),
  q('soc-in-15', `${IN}-4`, PP, 2, '¿Cuáles fueron causas de la disolución de la Gran Colombia?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: distancias, intereses regionales y caudillos.',
    'La invasión de Napoleón fue en 1808, antes de la Gran Colombia.',
    'La invasión de Napoleón no fue una causa.',
    'La invasión de Napoleón no fue una causa.',
  ], {formato: 'seleccion', elementos: ['Las grandes distancias y la mala comunicación', 'Los intereses de las élites regionales', 'La invasión de Napoleón', 'Los caudillos que rechazaban el gobierno de Bogotá'], solucion: [0, 1, 3]}),
];
