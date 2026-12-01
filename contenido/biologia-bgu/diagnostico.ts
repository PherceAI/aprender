import type {Cuatro, Formato, Pregunta} from '../tipos';

// Diagnóstico de entrada de Biología (Bachillerato): una pregunta por cada uno de los 22 temas disciplinares
// de la ficha (págs. 6 a 8), en los cinco formatos del Ineval. Se suma a las de Conocimientos generales.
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
  id: `diag-bio-${String(n).padStart(2, '0')}`,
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

export const DIAGNOSTICO_BIOLOGIA: Pregunta[] = [
  // ───────────── Evolución de los seres vivos ─────────────
  d(1, 'bio-origen-vida-1', '¿Qué teoría sobre el origen de la vida apoyó el experimento de Miller y Urey?', ['La quimiosintética de Oparin y Haldane', 'La generación espontánea', 'La panspermia', 'El creacionismo'], 0, [
    'Correcto: mostró que de gases inorgánicos se forman moléculas orgánicas, como los aminoácidos.',
    'La generación espontánea la refutaron Redi y Pasteur.',
    'La panspermia propone que la vida llegó del espacio.',
    'El creacionismo es una creencia que no se prueba con experimentos.',
  ]),
  d(2, 'bio-biomoleculas-3', '¿Qué tipo de biomolécula son las enzimas?', ['Proteínas', 'Lípidos', 'Carbohidratos', 'Vitaminas'], 0, [
    'Correcto: son proteínas globulares que aceleran las reacciones.',
    'Los lípidos forman membranas y reservas de energía.',
    'Los carbohidratos dan energía y forman estructuras.',
    'Muchas vitaminas ayudan a las enzimas, pero no son enzimas.',
  ]),
  d(3, 'bio-proceso-evolutivo-1', 'Según Lamarck, la jirafa tiene el cuello largo porque ____.', ['sus antepasados lo estiraban y ese cambio se heredaba', 'las de cuello largo sobrevivían y dejaban más crías', 'así fue creada desde el principio', 'una catástrofe eliminó a las de cuello corto'], 0, [
    'Correcto: es la herencia de los caracteres adquiridos, hoy rechazada.',
    'Esa es la explicación de Darwin, por selección natural.',
    'Eso propone el fijismo.',
    'Eso se parece al catastrofismo de Cuvier.',
  ], {formato: 'completamiento', dificultad: 2}),
  d(4, 'bio-taxonomia-3', 'Un organismo eucariota tiene pared celular de quitina y se alimenta por absorción. Pertenece al reino ____.', ['de los hongos', 'de las plantas', 'protista', 'animal'], 0, [
    'Correcto: la quitina y la nutrición por absorción son propias de los hongos.',
    'Las plantas tienen pared de celulosa y hacen fotosíntesis.',
    'Los protistas fungoides tienen pared de celulosa.',
    'Los animales no tienen pared celular.',
  ], {formato: 'completamiento'}),
  d(5, 'bio-adn-1', '¿Qué proceso forma ARN mensajero a partir de un gen?', ['La transcripción', 'La traducción', 'La replicación', 'La mitosis'], 0, [
    'Correcto: la ARN polimerasa copia el gen dentro del núcleo.',
    'La traducción forma proteínas a partir del ARN mensajero.',
    'La replicación copia el ADN completo.',
    'La mitosis divide el núcleo.',
  ]),
  d(6, 'bio-ciclo-celular-2', 'La meiosis forma ____ células hijas con la mitad de los cromosomas.', ['cuatro', 'dos', 'una', 'ocho'], 0, [
    'Correcto: son dos divisiones seguidas.',
    'Dos células idénticas forma la mitosis.',
    'Una sola célula funcional resulta de la ovogénesis, pero la meiosis forma cuatro.',
    'Una meiosis no da ocho células.',
  ], {formato: 'completamiento'}),
  d(7, 'bio-herencia-1', 'Al cruzar un heterocigoto (Aa) con un homocigoto recesivo (aa), la proporción de fenotipos es:', ['1 dominante : 1 recesivo', '3 dominantes : 1 recesivo', 'Todos dominantes', 'Todos recesivos'], 0, [
    'Correcto: la mitad Aa y la mitad aa; es el cruce de prueba.',
    '3:1 sale al cruzar Aa × Aa.',
    'Todos dominantes saldría con AA × aa.',
    'El padre Aa aporta el alelo A a la mitad de los hijos.',
  ], {dificultad: 2}),
  d(8, 'bio-mutaciones-3', 'El síndrome de Klinefelter corresponde al cariotipo:', ['47, XXY', '45, X', '47, +21', '46, XY'], 0, [
    'Correcto: varones con un cromosoma X de más.',
    '45, X es el síndrome de Turner.',
    '47, +21 es el síndrome de Down.',
    '46, XY es el cariotipo masculino normal.',
  ]),
  d(9, 'bio-biomas-2', 'Un parque nacional que protege a las especies en su propio hábitat es un ejemplo de conservación ____.', ['in situ', 'ex situ', 'en cautiverio', 'en bancos de semillas'], 0, [
    'Correcto: conserva el ecosistema completo.',
    'Ex situ es fuera del hábitat, como un zoológico.',
    'La crianza en cautiverio es conservación ex situ.',
    'Los bancos de semillas son conservación ex situ.',
  ], {formato: 'completamiento'}),

  // ───────────── Biología celular ─────────────
  d(10, 'bio-organelos-1', '¿Cuáles de estas estructuras tiene una célula animal?', ['1 y 3', '1, 2 y 3', '2 y 4', '1, 3 y 4'], 0, [
    'Correcto: mitocondrias y ribosomas están en todas las células eucariotas.',
    'El cloroplasto es de las células vegetales.',
    'Cloroplasto y pared celular son de las células vegetales.',
    'La célula animal no tiene pared celular.',
  ], {formato: 'seleccion', elementos: ['Mitocondria', 'Cloroplasto', 'Ribosoma', 'Pared celular'], solucion: [0, 2]}),
  d(11, 'bio-metabolismo-1', 'La fermentación es un proceso que obtiene energía de la glucosa ____.', ['sin oxígeno', 'con abundante oxígeno', 'usando la luz', 'dentro del cloroplasto'], 0, [
    'Correcto: por eso rinde solo 2 ATP por glucosa.',
    'Con oxígeno ocurre la respiración aeróbica.',
    'La luz la usa la fotosíntesis.',
    'La fermentación ocurre en el citoplasma.',
  ], {formato: 'completamiento'}),

  // ───────────── Biología animal y vegetal ─────────────
  d(12, 'bio-fisiologia-animal-3', '¿Cómo respiran los insectos?', ['Por tráqueas', 'Por pulmones', 'Por branquias', 'Solo por la piel'], 0, [
    'Correcto: tubos que llevan el aire directo a las células.',
    'Los insectos no tienen pulmones.',
    'Las branquias son de animales acuáticos como los peces.',
    'La respiración por la piel es propia de lombrices y anfibios.',
  ]),
  d(13, 'bio-fisiologia-vegetal-3', '¿En qué organelo ocurre la fotosíntesis?', ['En el cloroplasto', 'En la mitocondria', 'En el núcleo', 'En la vacuola'], 0, [
    'Correcto: contiene la clorofila que capta la luz.',
    'La mitocondria hace la respiración celular.',
    'El núcleo guarda el ADN.',
    'La vacuola guarda agua y sustancias.',
  ]),

  // ───────────── Cuerpo humano y salud ─────────────
  d(14, 'bio-aparatos-3', 'Ordena el recorrido de la sangre desde que llega al corazón sin oxígeno.', ['2, 4, 3, 1', '2, 3, 4, 1', '4, 2, 3, 1', '1, 2, 3, 4'], 0, [
    'Correcto: aurícula derecha, ventrículo derecho, pulmones y, al volver, ventrículo izquierdo.',
    'La sangre pasa por el ventrículo derecho antes de llegar a los pulmones.',
    'La sangre del cuerpo llega primero a la aurícula derecha.',
    'El ventrículo izquierdo recibe la sangre ya oxigenada, al final.',
  ], {formato: 'ordenamiento', elementos: ['Ventrículo izquierdo', 'Aurícula derecha', 'Pulmones', 'Ventrículo derecho'], solucion: [1, 3, 2, 0], dificultad: 2}),
  d(15, 'bio-osteoartromuscular-1', '¿Cuántos huesos tiene el esqueleto de una persona adulta?', ['206', '106', '306', '600'], 0, [
    'Correcto: al nacer hay más, porque algunos se fusionan con el crecimiento.',
    'Son casi el doble.',
    'Son menos.',
    'Más de 600 son los músculos, no los huesos.',
  ]),
  d(16, 'bio-nervioso-2', 'Un acto reflejo, como retirar la mano de algo caliente, se procesa en ____.', ['la médula espinal', 'el cerebro', 'el cerebelo', 'el corazón'], 0, [
    'Correcto: por eso es tan rápido; no espera al cerebro.',
    'El cerebro recibe la señal después, cuando sentimos el dolor.',
    'El cerebelo coordina los movimientos voluntarios y el equilibrio.',
    'El corazón no procesa impulsos nerviosos.',
  ], {formato: 'completamiento'}),
  d(17, 'bio-endocrino-inmune-1', '¿Qué glándula produce la insulina?', ['El páncreas', 'La tiroides', 'La hipófisis', 'Las suprarrenales'], 0, [
    'Correcto: la libera cuando la glucosa de la sangre sube.',
    'La tiroides produce tiroxina.',
    'La hipófisis regula a otras glándulas.',
    'Las suprarrenales producen adrenalina y cortisol.',
  ]),
  d(18, 'bio-reproductor-3', 'El cigoto se forma en el momento de ____.', ['la fecundación', 'la ovulación', 'la implantación', 'el parto'], 0, [
    'Correcto: es la unión del óvulo con el espermatozoide.',
    'En la ovulación se libera el óvulo, todavía sin fecundar.',
    'En la implantación el embrión ya tiene muchas células.',
    'En el parto nace el bebé.',
  ], {formato: 'completamiento'}),
  d(19, 'bio-anticonceptivos-ets-2', '¿Qué tipo de microorganismo causa la sífilis?', ['Una bacteria', 'Un virus', 'Un hongo', 'Un protozoo'], 0, [
    'Correcto: Treponema pallidum; por eso se cura con antibióticos.',
    'Los virus causan, por ejemplo, el VIH y el VPH.',
    'Los hongos no causan la sífilis.',
    'Un protozoo causa la tricomoniasis.',
  ]),
  d(20, 'bio-enfermedades-alimentacion-1', 'El bocio se debe a la falta de ____ en la alimentación.', ['yodo', 'hierro', 'vitamina C', 'calcio'], 0, [
    'Correcto: la tiroides lo necesita para fabricar sus hormonas.',
    'La falta de hierro causa anemia.',
    'La falta de vitamina C causa escorbuto.',
    'La falta de calcio afecta a los huesos.',
  ], {formato: 'completamiento'}),

  // ───────────── Biología en acción ─────────────
  d(21, 'bio-biotecnologia-1', 'Relaciona cada término con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: clon-igual a otro, transgénico-gen de otra especie, PCR-copia ADN.',
    'Un clon es igual a otro; un transgénico lleva un gen de otra especie.',
    'La PCR copia ADN; no es un clon.',
    'El transgénico no es una técnica para copiar ADN.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Clon', 'Transgénico', 'PCR'], derecha: ['Técnica que copia muchas veces el ADN', 'Individuo genéticamente igual a otro', 'Organismo con un gen de otra especie']}, solucion: [1, 2, 0], dificultad: 2}),
  d(22, 'bio-crecimiento-poblacional-1', 'Una población con recursos ilimitados crece formando una curva en forma de J. Es un crecimiento ____.', ['exponencial', 'logístico', 'estable', 'decreciente'], 0, [
    'Correcto: crece cada vez más rápido.',
    'El logístico forma una curva en S.',
    'Una población estable no crece.',
    'Una población decreciente disminuye.',
  ], {formato: 'completamiento'}),
];
