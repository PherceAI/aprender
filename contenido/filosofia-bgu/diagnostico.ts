import type {Cuatro, Formato, Pregunta} from '../tipos';

// Diagnóstico de entrada de Filosofía (Bachillerato): una pregunta por cada uno de los 18 temas disciplinares
// de la ficha (págs. 5 a 8), en los cinco formatos del Ineval. Se suma a las de Conocimientos generales.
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
  id: `diag-fil-${String(n).padStart(2, '0')}`,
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

export const DIAGNOSTICO_FILOSOFIA: Pregunta[] = [
  // ───────────── Filosofía antigua y medieval ─────────────
  d(1, 'fil-origen-1', '¿Qué significa el paso del mito al logos?', ['Explicar el mundo con razones que se pueden discutir', 'Escribir los mitos en libros', 'Creer en más dioses', 'Dejar de estudiar la naturaleza'], 0, [
    'Correcto: el logos da razones y no relatos sobre dioses.',
    'Escribir un mito no lo convierte en filosofía.',
    'La filosofía no nace de sumar dioses.',
    'Los primeros filósofos estudiaron justamente la naturaleza.',
  ]),
  d(2, 'fil-presocraticos-2', 'Para ____, «todo fluye» y nada permanece igual.', ['Heráclito', 'Parménides', 'Tales', 'Demócrito'], 0, [
    'Correcto: «nadie se baña dos veces en el mismo río».',
    'Parménides negaba el cambio.',
    'Tales buscó el agua como principio.',
    'Demócrito explicó la realidad con átomos.',
  ], {formato: 'completamiento'}),
  d(3, 'fil-clasica-3', 'Une cada filósofo con su aporte.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Sócrates-mayéutica, Platón-teoría de las Ideas, Aristóteles-cuatro causas.',
    'La teoría de las Ideas es de Platón, no de Sócrates.',
    'Las cuatro causas son de Aristóteles.',
    'La mayéutica es de Sócrates.',
  ], {
    formato: 'emparejamiento',
    dificultad: 2,
    elementos: {izquierda: ['Sócrates', 'Platón', 'Aristóteles'], derecha: ['Teoría de las Ideas', 'Las cuatro causas', 'Mayéutica']},
    solucion: [2, 0, 1],
  }),
  d(4, 'fil-helenistica-1', 'La escuela que propone vivir según la razón y aceptar lo que no depende de uno es el ____.', ['estoicismo', 'epicureísmo', 'escepticismo', 'neoplatonismo'], 0, [
    'Correcto: la fundó Zenón de Citio.',
    'El epicureísmo busca el placer moderado.',
    'El escepticismo suspende el juicio.',
    'El neoplatonismo busca volver al Uno.',
  ], {formato: 'completamiento'}),
  d(5, 'fil-medieval-2', '¿Qué filósofo medieval unió la fe cristiana con la filosofía de Aristóteles?', ['Santo Tomás de Aquino', 'San Agustín', 'Plotino', 'Guillermo de Ockham'], 0, [
    'Correcto: es la gran síntesis escolástica.',
    'San Agustín se apoyó en Platón.',
    'Plotino fue neoplatónico y no cristiano.',
    'Ockham criticó la síntesis tomista.',
  ]),

  // ───────────── Filosofía moderna ─────────────
  d(6, 'fil-modernas-3', 'Para el ____, todo conocimiento viene de la experiencia.', ['empirismo', 'racionalismo', 'idealismo', 'criticismo'], 0, [
    'Correcto: la mente nace como una tabla rasa.',
    'El racionalismo confía en la razón y las ideas innatas.',
    'El idealismo pone la idea como lo primero.',
    'El criticismo une razón y experiencia.',
  ], {formato: 'completamiento'}),
  d(7, 'fil-ilustracion-2', '¿Qué filósofo distinguió entre el fenómeno y el noúmeno?', ['Kant', 'Hegel', 'Hume', 'Descartes'], 0, [
    'Correcto: solo conocemos los fenómenos.',
    'Hegel negó que hubiera algo fuera de la razón.',
    'Hume fue empirista.',
    'Descartes fue racionalista.',
  ]),
  d(8, 'fil-siglo-xix-5', 'Ordena a estos filósofos del más antiguo al más reciente.', ['4, 2, 3, 1', '2, 4, 3, 1', '4, 3, 2, 1', '4, 2, 1, 3'], 0, [
    'Correcto: Santo Tomás (s. XIII), Descartes (s. XVII), Kant (s. XVIII) y Nietzsche (s. XIX).',
    'Santo Tomás es medieval: va primero.',
    'Descartes es anterior a Kant.',
    'Nietzsche es el más reciente.',
  ], {formato: 'ordenamiento', dificultad: 2, elementos: ['Nietzsche', 'Descartes', 'Kant', 'Santo Tomás'], solucion: [3, 1, 2, 0]}),

  // ───────────── Filosofía contemporánea ─────────────
  d(9, 'fil-cientificismo-1', 'En el marxismo, el derecho, la política y la religión forman la ____.', ['superestructura', 'infraestructura', 'fuerza productiva', 'clase obrera'], 0, [
    'Correcto: depende de la base económica.',
    'La infraestructura es la base económica.',
    'Las fuerzas productivas son parte de la base.',
    'Es una clase social, no un nivel de la sociedad.',
  ], {formato: 'completamiento'}),
  d(10, 'fil-reaccion-4', '¿Qué corriente afirma que «la existencia precede a la esencia»?', ['El existencialismo', 'El positivismo', 'El estructuralismo', 'El pragmatismo'], 0, [
    'Correcto: es la tesis de Sartre.',
    'El positivismo se centra en los hechos y la ciencia.',
    'El estructuralismo pone las estructuras sobre el sujeto.',
    'El pragmatismo define la verdad por su utilidad.',
  ]),

  // ───────────── Filosofía latinoamericana ─────────────
  d(11, 'fil-latinoamericana-1', 'La filosofía de la ____, de Enrique Dussel, propone pensar desde el oprimido.', ['liberación', 'sospecha', 'Ilustración', 'existencia'], 0, [
    'Correcto: piensa desde el excluido.',
    'La sospecha se asocia con Marx, Nietzsche y Freud.',
    'La Ilustración es europea del siglo XVIII.',
    'No es el nombre de su propuesta.',
  ], {formato: 'completamiento'}),
  d(12, 'fil-ensayo-1', '¿Qué rasgo distingue al ensayo latinoamericano del tratado europeo?', ['Su estructura libre y su tono personal', 'Su exposición sistemática y completa', 'Su lenguaje matemático', 'Su escritura en latín'], 0, [
    'Correcto: reflexiona con libertad sobre la identidad.',
    'Ese es el rasgo del tratado.',
    'No usa lenguaje matemático.',
    'Se escribe en español.',
  ]),

  // ───────────── Lógica y ética ─────────────
  d(13, 'fil-logica-5', '¿Cuáles son partes de un silogismo categórico?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: premisa mayor, premisa menor y conclusión.',
    'La hipótesis experimental es de la ciencia, no del silogismo.',
    'La hipótesis experimental no es parte del silogismo.',
    'Falta la premisa menor y la conclusión.',
  ], {formato: 'seleccion', dificultad: 2, elementos: ['Premisa mayor', 'Premisa menor', 'Hipótesis experimental', 'Conclusión'], solucion: [0, 1, 3]}),
  d(14, 'fil-falacias-1', 'Atacar a la persona en lugar de su argumento es la falacia ____.', ['ad hominem', 'ad populum', 'ad verecundiam', 'ad baculum'], 0, [
    'Correcto: «contra el hombre».',
    'Ad populum apela a la mayoría.',
    'Ad verecundiam apela a una autoridad.',
    'Ad baculum apela a la fuerza.',
  ], {formato: 'completamiento'}),
  d(15, 'fil-simbolica-2', 'Si p y q son verdaderas, la conjunción p ∧ q es ____.', ['verdadera', 'falsa', 'indeterminada', 'contradictoria'], 0, [
    'Correcto: la conjunción es verdadera cuando las dos lo son.',
    'Sería falsa si alguna fuera falsa.',
    'Con p y q conocidas, su valor se sabe.',
    'Una contradicción es falsa en todas las filas.',
  ], {formato: 'completamiento'}),
  d(16, 'fil-etica-1', 'Una persona cumple una norma solo por miedo al castigo. ¿Qué tipo de ética sigue?', ['Heterónoma', 'Autónoma', 'Racional', 'Kantiana'], 0, [
    'Correcto: la norma viene de fuera.',
    'En la autónoma la norma la da la propia razón.',
    'La racional se basa en principios universales.',
    'La ética de Kant es autónoma.',
  ]),

  // ───────────── El conocimiento y la verdad ─────────────
  d(17, 'fil-conocimiento-2', 'La postura que duda de que podamos conocer la verdad es el ____.', ['escepticismo', 'dogmatismo', 'criticismo', 'realismo'], 0, [
    'Correcto: suspende el juicio.',
    'El dogmatismo confía sin examinar.',
    'El criticismo examina los límites de la razón.',
    'El realismo trata de la existencia del objeto.',
  ], {formato: 'completamiento'}),
  d(18, 'fil-verdad-1', 'Según la verdad como correspondencia, un juicio es verdadero cuando ____.', ['coincide con la realidad', 'es útil', 'lo acepta la mayoría', 'lo dice una autoridad'], 0, [
    'Correcto: es la concepción clásica.',
    'Esa es la verdad pragmática.',
    'Eso se acerca al consenso, pero sin diálogo libre.',
    'Apelar a la autoridad no hace verdadero un juicio.',
  ], {formato: 'completamiento'}),
];
