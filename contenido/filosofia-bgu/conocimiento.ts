import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Filosofía (Bachillerato) · Unidad «El conocimiento y la verdad» (ficha 4.2.1, págs. 7 y 8).

export const LECCIONES_CONOCIMIENTO: Record<string, TemaAbierto> = {
  'fil-conocimiento': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 10, 4: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Conocer es una relación entre un sujeto que conoce y un objeto conocido. Hay distintos tipos de conocimiento según cómo se obtienen y qué tan fundamentados están, desde el saber de la vida diaria hasta la ciencia y la filosofía.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de conocimiento',
          puntos: [
            'Empírico o vulgar: nace de la experiencia diaria, sin método; es práctico y poco ordenado.',
            'Científico: usa un método, es sistemático, verificable y busca leyes.',
            'Filosófico: reflexiona críticamente sobre los fundamentos y el sentido de la realidad.',
            'Religioso o teológico: se basa en la fe y la revelación.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Formas de conocer',
          puntos: [
            'Sensible: a través de los sentidos.',
            'Racional: a través de conceptos, juicios y razonamientos.',
            'Intuitivo: capta algo de forma directa e inmediata.',
            'Discursivo: avanza paso a paso, razonando.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Conocimiento vulgar y científico',
          columnas: ['Conocimiento vulgar', 'Conocimiento científico'],
          filas: [
            {aspecto: 'Cómo se obtiene', a: 'Con la experiencia diaria.', b: 'Con un método riguroso.'},
            {aspecto: 'Cómo es', a: 'Espontáneo y poco ordenado.', b: 'Sistemático y verificable.'},
            {aspecto: 'Ejemplo', a: 'Saber que el agua hierve al calentarla.', b: 'Saber que hierve a 100 °C al nivel del mar y por qué.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cuatro saberes sobre la lluvia',
          situacion: 'Un campesino sabe que lloverá porque ve nubes oscuras; un meteorólogo lo calcula con datos; un filósofo se pregunta si podemos conocer el futuro; un creyente reza para que llueva. ¿Qué tipos de conocimiento hay?',
          explicacion: 'Campesino: conocimiento empírico, nacido de la experiencia. Meteorólogo: conocimiento científico, con método y datos. Filósofo: conocimiento filosófico, que pregunta por los fundamentos. Creyente: conocimiento religioso, basado en la fe.',
        },
        {tipo: 'clave', texto: 'Conocer: relación entre sujeto y objeto. Tipos: empírico, científico, filosófico y religioso. Formas: sensible, racional, intuitiva y discursiva.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La primera pregunta de la teoría del conocimiento es si podemos conocer la verdad. Las respuestas van desde la confianza total hasta la duda radical, con varias posturas intermedias.'},
        {
          tipo: 'puntos',
          titulo: 'Las posturas',
          puntos: [
            'Dogmatismo: confía en que conocemos la realidad, sin examinar el conocimiento.',
            'Escepticismo: duda de que podamos conocer la verdad y suspende el juicio.',
            'Relativismo: la verdad depende del contexto, la cultura o la época.',
            'Subjetivismo: la verdad depende del sujeto que conoce.',
            'Pragmatismo: es verdadero lo que resulta útil para la vida.',
            'Criticismo: antes de conocer, hay que examinar los alcances y límites de la razón (Kant).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dogmatismo y escepticismo',
          columnas: ['Dogmatismo', 'Escepticismo'],
          filas: [
            {aspecto: 'Actitud', a: 'Confianza total en la razón.', b: 'Duda sobre toda certeza.'},
            {aspecto: 'Ante la verdad', a: 'La alcanzamos sin problema.', b: 'No la alcanzamos con seguridad.'},
            {aspecto: 'Representantes', a: 'Los primeros filósofos griegos.', b: 'Pirrón y Gorgias.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una noticia en redes',
          situacion: 'Ante una noticia viral, un estudiante la cree sin más; otro dice que nada en internet es confiable; un tercero revisa la fuente y los datos. ¿Qué postura tiene cada uno?',
          explicacion: 'Primero: es dogmático, porque acepta sin examinar. Segundo: es escéptico, porque niega que se pueda saber. Tercero: es crítico, porque examina antes de aceptar; es la actitud que se busca formar en el aula.',
        },
        {tipo: 'clave', texto: 'Posibilidad del conocimiento: dogmatismo (confianza total), escepticismo (duda), relativismo y subjetivismo (la verdad depende del contexto o del sujeto), pragmatismo (lo útil) y criticismo (examinar los límites de la razón).'},
      ],
      3: [
        {tipo: 'texto', texto: 'La segunda gran pregunta es de dónde viene el conocimiento: de la razón, de la experiencia o de las dos. Las respuestas clásicas son cuatro.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro posturas',
          puntos: [
            'Racionalismo: la fuente es la razón; hay ideas innatas (Descartes).',
            'Empirismo: la fuente es la experiencia; la mente es una tabla rasa (Locke, Hume).',
            'Intelectualismo: empieza en los sentidos y el entendimiento abstrae los conceptos (Aristóteles).',
            'Apriorismo: la experiencia da el contenido y la razón pone formas a priori (Kant).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Intelectualismo y apriorismo',
          columnas: ['Intelectualismo', 'Apriorismo'],
          filas: [
            {aspecto: 'Papel de la experiencia', a: 'Da las imágenes de donde se abstraen los conceptos.', b: 'Da el contenido del conocimiento.'},
            {aspecto: 'Papel de la razón', a: 'Abstrae los conceptos de lo sensible.', b: 'Pone formas a priori que ordenan la experiencia.'},
            {aspecto: 'Autores', a: 'Aristóteles y Santo Tomás.', b: 'Kant.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La idea de triángulo',
          situacion: '¿De dónde viene la idea de triángulo según cada postura?',
          explicacion: 'Racionalismo: es una idea innata que la razón ya tiene. Empirismo: viene de haber visto muchas cosas triangulares. Intelectualismo: al ver triángulos, el entendimiento abstrae su esencia. Apriorismo: la experiencia da el contenido, pero el espacio, que es a priori, permite construir la figura.',
        },
        {tipo: 'clave', texto: 'Origen del conocimiento: racionalismo (la razón, ideas innatas), empirismo (la experiencia, tabla rasa), intelectualismo (abstracción desde los sentidos) y apriorismo (formas a priori que ordenan la experiencia).'},
      ],
      4: [
        {tipo: 'texto', texto: 'La tercera pregunta es qué es conocer: cómo se relacionan el sujeto y el objeto, si la realidad existe fuera de nosotros y de qué está compuesta. Todo conocimiento tiene tres elementos: el sujeto que conoce, el objeto conocido y la representación que el sujeto se forma del objeto.'},
        {
          tipo: 'comparacion',
          titulo: 'La existencia de la realidad',
          columnas: ['Realismo', 'Idealismo'],
          filas: [
            {aspecto: 'El objeto', a: 'Existe fuera de la conciencia e independiente de ella.', b: 'Solo existe en la conciencia o para ella.'},
            {aspecto: 'Autores', a: 'Aristóteles y Santo Tomás.', b: 'Berkeley y Hegel.'},
            {aspecto: 'Conocer es', a: 'Captar lo que ya existe.', b: 'Producir o construir el objeto.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'La composición de la realidad',
          puntos: [
            'Monismo: la realidad tiene un solo principio, material o espiritual.',
            'Dualismo: la realidad tiene dos principios, como materia y espíritu (Descartes).',
            'Pluralismo: la realidad está hecha de muchos principios (Leibniz y sus mónadas).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El árbol en el bosque',
          situacion: 'Si un árbol cae en un bosque y nadie lo oye, ¿hace ruido?',
          explicacion: 'Realismo: sí; el árbol y las ondas del sonido existen aunque nadie los perciba. Idealismo: para Berkeley, ser es ser percibido; algo existe solo si una mente lo percibe, y él decía que Dios siempre percibe. Lección: la pregunta muestra cómo cada postura entiende la relación entre sujeto y objeto.',
        },
        {tipo: 'clave', texto: 'Elementos del conocimiento: sujeto, objeto y representación. Existencia: realismo (el objeto existe por sí) e idealismo (depende del sujeto). Composición: monismo, dualismo y pluralismo.'},
      ],
    },
  },

  'fil-verdad': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La verdad es una cualidad de nuestros juicios. Pero ¿cuándo un juicio es verdadero? La respuesta cambia según la corriente filosófica; la ficha pide conocer cuatro concepciones: correspondencia, interpretación, perspectiva y juego de poder.'},
        {
          tipo: 'puntos',
          titulo: 'Concepciones de la verdad',
          puntos: [
            'Correspondencia: un juicio es verdadero si coincide con la realidad (Aristóteles, Santo Tomás).',
            'Interpretación: la verdad depende del contexto, la historia y el lenguaje (hermenéutica de Gadamer).',
            'Perspectiva: cada punto de vista capta una parte de la verdad (Nietzsche, Ortega y Gasset).',
            'Juego de poder: lo que se tiene por verdad lo producen relaciones de poder (Foucault).',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Otras teorías de la verdad',
          puntos: [
            'Coherencia: un juicio es verdadero si no contradice al sistema de juicios aceptados.',
            'Consenso: es verdadero lo que acordarían todos en un diálogo libre (Habermas).',
            'Pragmática: es verdadero lo que funciona en la práctica (James).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Correspondencia y perspectiva',
          columnas: ['Verdad como correspondencia', 'Verdad como perspectiva'],
          filas: [
            {aspecto: 'Qué es la verdad', a: 'La adecuación del juicio a la cosa.', b: 'Lo que se ve desde cada punto de vista.'},
            {aspecto: 'Cuántas hay', a: 'Una sola, objetiva.', b: 'Muchas perspectivas que se complementan.'},
            {aspecto: 'Autores', a: 'Aristóteles y Santo Tomás.', b: 'Nietzsche y Ortega y Gasset.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El Chimborazo desde dos lados',
          situacion: 'Dos personas describen el Chimborazo, una desde Riobamba y otra desde Guaranda. Sus descripciones son distintas. ¿Quién dice la verdad?',
          explicacion: 'Correspondencia: es verdadera la descripción que coincida con la montaña real. Perspectiva: las dos captan una parte; para Ortega, la realidad solo se ve desde perspectivas que se completan. Juego de poder: Foucault preguntaría quién decide qué descripción vale y por qué.',
        },
        {tipo: 'clave', texto: 'Concepciones de la verdad: correspondencia (el juicio coincide con la realidad), interpretación (depende del contexto y el lenguaje), perspectiva (cada punto de vista capta una parte) y juego de poder (Foucault).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CO = 'fil-conocimiento';
const VE = 'fil-verdad';

export const PREGUNTAS_CONOCIMIENTO: Pregunta[] = [
  // ── Formas y tipos
  q('fil-co-01', `${CO}-1`, D, 1, 'El conocimiento que se obtiene con un método riguroso, es sistemático y verificable es el ____.', ['científico', 'empírico o vulgar', 'religioso', 'mítico'], 0, [
    'Correcto: busca leyes y se puede comprobar.',
    'El vulgar no usa un método.',
    'El religioso se basa en la fe.',
    'El mito no se verifica.',
  ], {formato: 'completamiento'}),
  q('fil-co-02', `${CO}-1`, PP, 1, 'El conocimiento basado en la fe y la revelación es el ____.', ['religioso o teológico', 'científico', 'filosófico', 'empírico'], 0, [
    'Correcto: su autoridad es la revelación.',
    'El científico se basa en un método.',
    'El filosófico se basa en la reflexión crítica.',
    'El empírico nace de la experiencia diaria.',
  ], {formato: 'completamiento'}),
  q('fil-co-03', `${CO}-1`, PP, 2, 'Une cada tipo de conocimiento con su rasgo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: empírico-experiencia diaria, filosófico-fundamentos, científico-método y leyes.',
    'El empírico no reflexiona sobre los fundamentos.',
    'El filosófico no busca leyes con un método experimental.',
    'El empírico no usa un método.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Conocimiento empírico', 'Conocimiento filosófico', 'Conocimiento científico'], derecha: ['Reflexiona sobre los fundamentos y el sentido', 'Usa un método y busca leyes', 'Nace de la experiencia diaria, sin método']}, solucion: [2, 0, 1]}),
  q('fil-co-04', `${CO}-1`, PP, 1, 'El conocimiento que avanza paso a paso, razonando, se llama ____.', ['discursivo', 'intuitivo', 'sensible', 'revelado'], 0, [
    'Correcto: va de un razonamiento a otro.',
    'El intuitivo capta de forma inmediata.',
    'El sensible viene de los sentidos.',
    'El revelado se basa en la fe.',
  ], {formato: 'completamiento'}),

  // ── Posibilidad
  q('fil-co-05', `${CO}-2`, D, 1, 'La postura que confía en que conocemos la realidad, sin examinar el conocimiento, es el ____.', ['dogmatismo', 'escepticismo', 'criticismo', 'relativismo'], 0, [
    'Correcto: no se pregunta por los límites del conocer.',
    'El escepticismo duda de todo.',
    'El criticismo examina primero los límites.',
    'El relativismo hace depender la verdad del contexto.',
  ], {formato: 'completamiento'}),
  q('fil-co-06', `${CO}-2`, PP, 2, 'El criticismo de Kant propone ____.', ['examinar los alcances y límites de la razón antes de conocer', 'dudar de todo sin salida', 'aceptar todo sin examen', 'que la verdad depende de la cultura'], 0, [
    'Correcto: es un punto medio entre dogmatismo y escepticismo.',
    'Eso es escepticismo.',
    'Eso es dogmatismo.',
    'Eso es relativismo.',
  ], {formato: 'completamiento'}),
  q('fil-co-07', `${CO}-2`, PP, 1, 'Quien afirma que la verdad depende de la cultura o de la época defiende el ____.', ['relativismo', 'dogmatismo', 'criticismo', 'racionalismo'], 0, [
    'Correcto: no hay verdades absolutas.',
    'El dogmatismo cree en una verdad segura.',
    'El criticismo examina los límites de la razón.',
    'El racionalismo trata del origen del conocimiento.',
  ], {formato: 'completamiento'}),
  q('fil-co-08', `${CO}-2`, PP, 2, '¿Cuáles son posturas sobre la posibilidad del conocimiento?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: escepticismo, criticismo y pragmatismo.',
    'El utilitarismo es una teoría ética.',
    'El utilitarismo es una teoría ética.',
    'El utilitarismo es ético y faltan el criticismo y el pragmatismo.',
  ], {formato: 'seleccion', elementos: ['Escepticismo', 'Criticismo', 'Utilitarismo', 'Pragmatismo'], solucion: [0, 1, 3]}),

  // ── Origen
  q('fil-co-09', `${CO}-3`, D, 2, 'La postura según la cual el conocimiento empieza en los sentidos y el entendimiento abstrae los conceptos es el ____.', ['intelectualismo', 'racionalismo', 'apriorismo', 'escepticismo'], 0, [
    'Correcto: la de Aristóteles y Santo Tomás.',
    'El racionalismo parte de ideas innatas.',
    'El apriorismo habla de formas a priori.',
    'El escepticismo trata de la posibilidad, no del origen.',
  ], {formato: 'completamiento'}),
  q('fil-co-10', `${CO}-3`, PP, 2, 'Para el apriorismo de Kant, ____.', ['la experiencia da el contenido y la razón pone formas a priori', 'todo viene de la experiencia', 'todo es innato', 'nada se puede conocer'], 0, [
    'Correcto: une razón y experiencia.',
    'Eso es empirismo.',
    'Eso es racionalismo.',
    'Eso es escepticismo.',
  ], {formato: 'completamiento'}),
  q('fil-co-11', `${CO}-3`, PP, 1, 'La tesis de que la mente es una «tabla rasa» pertenece al ____.', ['empirismo', 'racionalismo', 'apriorismo', 'intelectualismo'], 0, [
    'Correcto: la sostuvo Locke.',
    'El racionalismo defiende ideas innatas.',
    'El apriorismo acepta formas a priori.',
    'El intelectualismo habla de abstracción.',
  ], {formato: 'completamiento'}),
  q('fil-co-12', `${CO}-3`, PP, 2, 'Une cada postura sobre el origen del conocimiento con su tesis.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: racionalismo-ideas innatas, empirismo-experiencia, apriorismo-formas a priori.',
    'El racionalismo no reduce todo a la experiencia.',
    'Las formas a priori son del apriorismo.',
    'El empirismo no habla de formas a priori.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Racionalismo', 'Empirismo', 'Apriorismo'], derecha: ['Formas a priori que ordenan la experiencia', 'Ideas innatas', 'La experiencia como única fuente']}, solucion: [1, 2, 0]}),

  // ── Esencia
  q('fil-co-13', `${CO}-4`, PP, 1, 'Los tres elementos de todo conocimiento son ____.', ['el sujeto, el objeto y la representación', 'la fe, la razón y la experiencia', 'el mito, el logos y la polis', 'la tesis, la antítesis y la síntesis'], 0, [
    'Correcto: quien conoce, lo conocido y la imagen que se forma.',
    'No son los elementos del acto de conocer.',
    'Son términos del origen de la filosofía.',
    'Son los momentos de la dialéctica.',
  ], {formato: 'completamiento'}),
  q('fil-co-14', `${CO}-4`, PP, 2, 'Para el idealismo, el objeto conocido ____.', ['depende de la conciencia del sujeto', 'existe con independencia del sujeto', 'es solo materia en movimiento', 'no puede pensarse'], 0, [
    'Correcto: no hay objeto sin sujeto.',
    'Eso afirma el realismo.',
    'Eso afirma el materialismo.',
    'No es su tesis.',
  ], {formato: 'completamiento'}),
  q('fil-co-15', `${CO}-4`, PP, 1, 'La postura que afirma que la realidad tiene dos principios, como materia y espíritu, es el ____.', ['dualismo', 'monismo', 'pluralismo', 'idealismo'], 0, [
    'Correcto: como en Descartes.',
    'El monismo afirma un solo principio.',
    'El pluralismo afirma muchos principios.',
    'El idealismo trata de la existencia del objeto.',
  ], {formato: 'completamiento'}),
  q('fil-co-16', `${CO}-4`, PP, 2, 'Para el realismo, ____.', ['el objeto existe por sí mismo y el sujeto lo capta', 'el objeto solo existe en la conciencia', 'ser es ser percibido', 'nada existe'], 0, [
    'Correcto: conocer es captar lo que ya existe.',
    'Eso afirma el idealismo.',
    'Esa es la tesis de Berkeley, idealista.',
    'Eso no lo sostiene ninguna de estas posturas.',
  ], {formato: 'completamiento'}),

  // ── Concepciones de la verdad
  q('fil-ve-01', `${VE}-1`, D, 1, 'La concepción de la verdad como coincidencia del juicio con la realidad es la de ____.', ['correspondencia', 'perspectiva', 'juego de poder', 'interpretación'], 0, [
    'Correcto: la de Aristóteles y Santo Tomás.',
    'La perspectiva dice que cada punto de vista capta una parte.',
    'El juego de poder liga la verdad al poder.',
    'La interpretación liga la verdad al contexto.',
  ], {formato: 'completamiento'}),
  q('fil-ve-02', `${VE}-1`, D, 2, 'Para Foucault, la verdad está ligada a ____.', ['relaciones de poder', 'la correspondencia con los hechos', 'la utilidad práctica', 'la coherencia lógica'], 0, [
    'Correcto: cada época produce su «régimen de verdad».',
    'Esa es la concepción clásica.',
    'Esa es la concepción pragmatista.',
    'Esa es la teoría de la coherencia.',
  ], {formato: 'completamiento'}),
  q('fil-ve-03', `${VE}-1`, D, 1, 'El perspectivismo sostiene que ____.', ['cada punto de vista capta una parte de la verdad', 'hay una sola verdad objetiva', 'la verdad es lo útil', 'la verdad es lo que acuerda la mayoría'], 0, [
    'Correcto: las perspectivas se complementan.',
    'Esa es la verdad como correspondencia.',
    'Esa es la verdad pragmática.',
    'No es el perspectivismo.',
  ], {formato: 'completamiento'}),
  q('fil-ve-04', `${VE}-1`, PP, 2, 'La concepción de la verdad como interpretación se asocia con la hermenéutica de ____.', ['Gadamer', 'Aristóteles', 'Comte', 'Descartes'], 0, [
    'Correcto: comprender es siempre interpretar.',
    'Aristóteles defendió la correspondencia.',
    'Comte fue positivista.',
    'Descartes buscó verdades claras y distintas.',
  ], {formato: 'completamiento'}),
  q('fil-ve-05', `${VE}-1`, PP, 1, 'Ortega y Gasset defendió el ____, según el cual la realidad se ve desde perspectivas.', ['perspectivismo', 'positivismo', 'escepticismo', 'dogmatismo'], 0, [
    'Correcto: cada vida es un punto de vista sobre el universo.',
    'El positivismo es de Comte.',
    'Ortega no niega que se pueda conocer.',
    'Ortega rechaza una única visión absoluta.',
  ], {formato: 'completamiento'}),
  q('fil-ve-06', `${VE}-1`, PP, 2, 'Une cada concepción de la verdad con sus autores.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: correspondencia-Aristóteles y Santo Tomás, perspectiva-Nietzsche y Ortega, poder-Foucault.',
    'La correspondencia no es de Nietzsche.',
    'Foucault no defiende la correspondencia.',
    'El juego de poder es de Foucault.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Correspondencia', 'Perspectiva', 'Juego de poder'], derecha: ['Foucault', 'Aristóteles y Santo Tomás', 'Nietzsche y Ortega']}, solucion: [1, 2, 0]}),
  q('fil-ve-07', `${VE}-1`, PP, 2, 'Según la teoría de la coherencia, un juicio es verdadero si ____.', ['no contradice al sistema de juicios aceptados', 'coincide con los hechos', 'es útil', 'lo impone una autoridad'], 0, [
    'Correcto: encaja sin contradicción.',
    'Eso es la correspondencia.',
    'Eso es el pragmatismo.',
    'No es una teoría de la verdad.',
  ], {formato: 'completamiento'}),
  q('fil-ve-08', `${VE}-1`, PP, 2, 'Para Habermas, la verdad se alcanza por ____.', ['el consenso en un diálogo libre', 'la revelación', 'la intuición de un genio', 'la fuerza'], 0, [
    'Correcto: es la teoría consensual de la verdad.',
    'No es su postura.',
    'No es su postura.',
    'Habermas rechaza la imposición.',
  ], {formato: 'completamiento'}),
  q('fil-ve-09', `${VE}-1`, PP, 1, 'Para William James, un juicio es verdadero si ____.', ['funciona y es útil en la práctica', 'coincide con las Ideas eternas', 'lo dice la tradición', 'es innato'], 0, [
    'Correcto: es la verdad pragmática.',
    'Es una idea platónica.',
    'No es su criterio.',
    'No es su criterio.',
  ], {formato: 'completamiento'}),
  q('fil-ve-10', `${VE}-1`, PP, 1, '¿Cuáles son concepciones de la verdad?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: correspondencia, interpretación y juego de poder.',
    'El silogismo es una forma de razonamiento.',
    'El silogismo es una forma de razonamiento.',
    'El silogismo no es una concepción de la verdad.',
  ], {formato: 'seleccion', elementos: ['Correspondencia', 'Interpretación', 'Silogismo', 'Juego de poder'], solucion: [0, 1, 3]}),
];
