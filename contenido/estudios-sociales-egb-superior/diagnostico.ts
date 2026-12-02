import type {Cuatro, Formato, Pregunta} from '../tipos';

// Diagnóstico de entrada de Estudios Sociales (EGB Superior): una pregunta por cada uno de los 17 temas
// disciplinares de la ficha (págs. 6 a 8), en los cinco formatos del Ineval. Se suma a las de Conocimientos generales.
// Contenido escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

type Extra = {formato?: Formato; elementos?: Pregunta['elementos']; solucion?: number[]; dificultad?: 1 | 2 | 3};

/** Pregunta del diagnóstico: sirve también para practicar la lección. */
const d = (
  n: number,
  leccionId: string,
  enunciado: string,
  opciones: Cuatro<string>,
  correcta: 0 | 1 | 2 | 3,
  explicaciones: Cuatro<string>,
  extra: Extra = {}
): Pregunta => ({
  id: `diag-soc-${String(n).padStart(2, '0')}`,
  temaId: leccionId.replace(/-\d+$/, ''),
  leccionId,
  formato: extra.formato ?? 'simple',
  dificultad: extra.dificultad ?? 1,
  usos: ['diagnostico', 'practica'],
  enunciado,
  opciones,
  correcta,
  explicaciones,
  ...(extra.elementos ? {elementos: extra.elementos} : {}),
  ...(extra.solucion ? {solucion: extra.solucion} : {}),
});

export const DIAGNOSTICO_SOCIALES: Pregunta[] = [
  // ───────────── Historia e identidad ─────────────
  d(1, 'soc-antigua-1', 'El homínido que dominó el fuego y fue el primero en salir de África fue el ____.', ['Homo erectus', 'Australopithecus', 'Homo habilis', 'neandertal'], 0, [
    'Correcto: se expandió por Asia y Europa.',
    'Caminaba erguido, pero no dominó el fuego.',
    'Fabricó las primeras herramientas de piedra.',
    'Vivió después, en Europa.',
  ], {formato: 'completamiento'}),
  d(2, 'soc-medieval-3', 'En el feudalismo, ¿qué entregaba el señor al vasallo a cambio de fidelidad y ayuda militar?', ['Un feudo y protección', 'Un salario en dinero', 'El derecho a votar', 'Un título universitario'], 0, [
    'Correcto: era un pacto de fidelidad.',
    'La economía feudal se basaba en la tierra, no en salarios.',
    'No existía el voto.',
    'No tiene relación.',
  ]),
  d(3, 'soc-aborigen-4', 'Une cada cultura de Mesoamérica con su rasgo.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: olmecas-cabezas colosales, mayas-escritura y cero, aztecas-Tenochtitlan.',
    'Las cabezas colosales son olmecas.',
    'Tenochtitlan fue la capital azteca.',
    'La escritura y el cero son mayas.',
  ], {formato: 'emparejamiento', dificultad: 2, elementos: {izquierda: ['Olmecas', 'Mayas', 'Aztecas'], derecha: ['Tenochtitlan y las chinampas', 'Cabezas colosales', 'Escritura, el cero y el calendario']}, solucion: [1, 2, 0]}),
  d(4, 'soc-conquista-1', 'Cristóbal Colón llegó a América el 12 de octubre de ____.', ['1492', '1498', '1534', '1809'], 0, [
    'Correcto: buscaba una ruta a Asia.',
    'Fue su tercer viaje.',
    'Es la fundación española de Quito.',
    'Es el Primer Grito de Independencia de Quito.',
  ], {formato: 'completamiento'}),
  d(5, 'soc-cambios-3', 'El pensador de la Ilustración que propuso la división de poderes fue ____.', ['Montesquieu', 'Rousseau', 'Voltaire', 'Locke'], 0, [
    'Correcto: Ejecutivo, Legislativo y Judicial separados.',
    'Rousseau propuso el contrato social.',
    'Voltaire defendió la tolerancia.',
    'Locke defendió los derechos naturales.',
  ], {formato: 'completamiento'}),
  d(6, 'soc-independencia-2', 'Ordena estos hechos de la independencia del más antiguo al más reciente.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: Primer Grito de Quito (1809), Boyacá (1819), Pichincha (1822) y Ayacucho (1824).',
    'El Primer Grito de Quito fue en 1809, antes que Boyacá.',
    'Boyacá (1819) fue antes que Pichincha (1822).',
    'Ayacucho (1824) cerró las guerras de independencia.',
  ], {formato: 'ordenamiento', dificultad: 2, elementos: ['Batalla de Pichincha', 'Primer Grito de Independencia de Quito', 'Batalla de Ayacucho', 'Batalla de Boyacá'], solucion: [1, 3, 0, 2]}),
  d(7, 'soc-republica-2', 'La Revolución liberal de 1895 fue liderada por ____.', ['Eloy Alfaro', 'Gabriel García Moreno', 'Juan José Flores', 'Vicente Rocafuerte'], 0, [
    'Correcto: impulsó el Estado laico y el ferrocarril.',
    'Fue un presidente conservador.',
    'Fue el primer presidente del Ecuador.',
    'Fue presidente en la época oligárquica.',
  ], {formato: 'completamiento'}),
  d(8, 'soc-siglo-xx-2', '¿Qué organismo se creó al terminar la Segunda Guerra Mundial para mantener la paz entre los países?', ['La ONU', 'La Sociedad de Naciones', 'El Mercosur', 'La CEPAL'], 0, [
    'Correcto: se fundó en 1945.',
    'Se creó tras la Primera Guerra Mundial y fracasó.',
    'Es un bloque comercial sudamericano.',
    'Es una comisión económica de la ONU.',
  ]),
  d(9, 'soc-latam-2', 'La industrialización por sustitución de importaciones fue impulsada en América Latina por la ____.', ['CEPAL', 'OPEP', 'OTAN', 'Unesco'], 0, [
    'Correcto: con Raúl Prebisch.',
    'Agrupa a países exportadores de petróleo.',
    'Es una alianza militar.',
    'Se dedica a la educación y la cultura.',
  ], {formato: 'completamiento'}),

  // ───────────── Los seres humanos en el espacio ─────────────
  d(10, 'soc-geografia-3', 'Para ubicar los volcanes y las cordilleras del Ecuador, ¿qué mapa conviene usar?', ['El físico', 'El político', 'El demográfico', 'El económico'], 0, [
    'Correcto: muestra el relieve.',
    'Muestra límites y capitales.',
    'Muestra la población.',
    'Muestra las actividades productivas.',
  ]),
  d(11, 'soc-economia-1', '¿Cuáles son actividades del sector primario?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: pesca, minería y agricultura.',
    'La construcción es del sector secundario.',
    'La construcción es del sector secundario.',
    'La construcción es del sector secundario.',
  ], {formato: 'seleccion', elementos: ['La pesca', 'La minería', 'La construcción', 'La agricultura'], solucion: [0, 1, 3]}),
  d(12, 'soc-poblacion-1', 'Una ciudad tiene 80 000 habitantes y 400 km². Su densidad es de ____ habitantes por km².', ['200', '320', '2 000', '20'], 0, [
    'Correcto: 80 000 ÷ 400 = 200.',
    'Sería multiplicar 80 por 4 en lugar de dividir.',
    'Sería dividir para 40.',
    'Sería dividir para 4 000.',
  ], {formato: 'completamiento', dificultad: 2}),
  d(13, 'soc-mundo-3', 'Ecuador forma parte, con Bolivia, Colombia y Perú, de ____.', ['la Comunidad Andina', 'el Mercosur', 'la Unión Europea', 'la ASEAN'], 0, [
    'Correcto: se viaja entre sus países con la cédula.',
    'Ecuador no es miembro pleno del Mercosur.',
    'Es un bloque europeo.',
    'Es un bloque del sudeste asiático.',
  ], {formato: 'completamiento'}),
  d(14, 'soc-geopolitica-1', '¿Qué grupo reúne a economías industrializadas como Estados Unidos, Japón y Alemania?', ['El G7', 'Los BRICS', 'Los Tigres asiáticos', 'La Comunidad Andina'], 0, [
    'Correcto: coordina la economía de los países ricos.',
    'Reúne a economías emergentes.',
    'Son economías asiáticas de crecimiento acelerado.',
    'Es un bloque sudamericano.',
  ]),

  // ───────────── Convivencia ─────────────
  d(15, 'soc-diversidad-3', 'Una escuela donde estudiantes kichwa, afroecuatorianos y mestizos comparten y valoran sus saberes practica la ____.', ['interculturalidad', 'multiculturalidad', 'aculturación', 'segregación'], 0, [
    'Correcto: dialogan y aprenden entre sí.',
    'Sería solo convivir sin intercambio.',
    'Sería perder la cultura propia.',
    'Sería separarlos.',
  ], {formato: 'completamiento'}),
  d(16, 'soc-democracia-2', '¿Cuáles son deberes de los ecuatorianos según la Constitución?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: pagar tributos, respetar la naturaleza y no mentir.',
    'Afiliarse a un partido es un derecho, no un deber.',
    'Afiliarse a un partido es un derecho, no un deber.',
    'Afiliarse a un partido es un derecho, no un deber.',
  ], {formato: 'seleccion', elementos: ['Pagar los tributos', 'Respetar los derechos de la naturaleza', 'Afiliarse a un partido político', 'No mentir'], solucion: [0, 1, 3]}),
  d(17, 'soc-estado-1', 'Une cada función del Estado con el órgano que la ejerce.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Legislativa-Asamblea, Ejecutiva-presidente, Electoral-CNE.',
    'La Asamblea ejerce la Legislativa.',
    'El CNE no hace leyes.',
    'El CNE no es la Función Ejecutiva.',
  ], {formato: 'emparejamiento', dificultad: 2, elementos: {izquierda: ['Función Legislativa', 'Función Ejecutiva', 'Función Electoral'], derecha: ['Consejo Nacional Electoral', 'Asamblea Nacional', 'Presidente de la República']}, solucion: [1, 2, 0]}),
];
