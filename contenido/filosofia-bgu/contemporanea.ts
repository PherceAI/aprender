import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Filosofía (Bachillerato) · Unidades «Filosofía contemporánea» y «Filosofía latinoamericana» (ficha 4.2.1, págs. 6 y 7).

export const LECCIONES_CONTEMPORANEA: Record<string, TemaAbierto> = {
  'fil-cientificismo': {
    abierto: true,
    minutos: {1: 11, 2: 9, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El materialismo dialéctico de Karl Marx (1818-1883) y Friedrich Engels toma la dialéctica de Hegel, pero le da la vuelta: lo primero no es la Idea, sino la materia. La historia avanza por las contradicciones materiales, sobre todo por la lucha de clases.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Infraestructura: la base económica, con las fuerzas productivas y las relaciones de producción.',
            'Superestructura: el derecho, la política, la religión y la ideología, que dependen de la base.',
            'Lucha de clases: el motor de la historia, entre opresores y oprimidos.',
            'Alienación: el trabajador no se reconoce en lo que produce, que pertenece a otro.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Hegel y Marx',
          columnas: ['Hegel', 'Marx'],
          filas: [
            {aspecto: 'Lo primero', a: 'La Idea o Espíritu.', b: 'La materia y la economía.'},
            {aspecto: 'Motor de la historia', a: 'El despliegue del Espíritu.', b: 'La lucha de clases.'},
            {aspecto: 'La dialéctica es', a: 'De las ideas.', b: 'De la realidad material.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Interpretar o transformar',
          situacion: 'Marx escribió que los filósofos solo han interpretado el mundo y que de lo que se trata es de transformarlo. ¿Qué propone?',
          explicacion: 'Crítica: la filosofía anterior se quedó en la teoría. Propuesta: la praxis, unir la teoría con la acción que cambia la sociedad. Meta: superar la explotación y llegar a una sociedad sin clases.',
        },
        {tipo: 'clave', texto: 'Materialismo dialéctico (Marx y Engels): la materia es lo primero y la dialéctica se aplica a la historia. Infraestructura y superestructura; lucha de clases; alienación; praxis.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El neorrealismo, a inicios del siglo XX, reacciona contra el idealismo: afirma que el mundo existe de verdad, independiente de la mente que lo conoce. Sus representantes son George E. Moore y Bertrand Russell, en Inglaterra, y los nuevos realistas de Estados Unidos.'},
        {
          tipo: 'puntos',
          titulo: 'Sus postulados',
          puntos: [
            'Realismo: los objetos existen aunque nadie los perciba.',
            'Independencia: conocer no cambia ni crea el objeto conocido.',
            'Sentido común: Moore defendió certezas como «esta es mi mano».',
            'Análisis: aclarar el lenguaje y los conceptos para resolver los problemas filosóficos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Idealismo y neorrealismo',
          columnas: ['Idealismo', 'Neorrealismo'],
          filas: [
            {aspecto: 'El objeto', a: 'Depende de la mente.', b: 'Existe por sí mismo.'},
            {aspecto: 'Autores', a: 'Berkeley y Hegel.', b: 'Moore y Russell.'},
            {aspecto: 'Conocer es', a: 'Construir el objeto.', b: 'Captar lo que ya existe.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Esta es mi mano',
          situacion: 'Ante un idealista que duda de que exista el mundo exterior, Moore levanta las manos y dice: «Aquí hay una mano y aquí hay otra». ¿Qué quiere demostrar?',
          explicacion: 'Tesis: hay cosas que existen fuera de la mente. Argumento: está más seguro de que tiene manos que de cualquier premisa del escéptico. Postura: es el realismo del sentido común, base del neorrealismo.',
        },
        {tipo: 'clave', texto: 'Neorrealismo (inicios del s. XX): reacción contra el idealismo; los objetos existen independientes de la mente. Moore (sentido común) y Russell (análisis lógico).'},
      ],
      3: [
        {tipo: 'texto', texto: 'El neopositivismo o positivismo lógico nace en el Círculo de Viena, en los años veinte del siglo XX, con Moritz Schlick y Rudolf Carnap, inspirados en Wittgenstein. Une el empirismo con la lógica moderna y, como antes el positivismo de Comte, quiere una filosofía al servicio de la ciencia.'},
        {
          tipo: 'puntos',
          titulo: 'Sus postulados',
          puntos: [
            'Principio de verificación: un enunciado tiene sentido solo si se puede comprobar con la experiencia.',
            'Rechazo de la metafísica: sus enunciados no son falsos, sino carentes de sentido.',
            'Análisis lógico del lenguaje: la tarea de la filosofía es aclarar el lenguaje de la ciencia.',
            'Unidad de la ciencia: todas las ciencias con un mismo lenguaje.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Positivismo y neopositivismo',
          columnas: ['Positivismo', 'Neopositivismo'],
          filas: [
            {aspecto: 'Época', a: 'Siglo XIX.', b: 'Siglo XX.'},
            {aspecto: 'Autores', a: 'Comte.', b: 'El Círculo de Viena: Schlick y Carnap.'},
            {aspecto: 'Herramienta', a: 'La sociología y las ciencias.', b: 'La lógica y el análisis del lenguaje.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿Tiene sentido?',
          situacion: 'Compara dos frases: «El agua hierve a 100 °C al nivel del mar» y «La nada nadea». ¿Qué diría un neopositivista?',
          explicacion: 'Primera frase: se puede verificar con un experimento, así que tiene sentido. Segunda frase: ninguna experiencia la comprueba, así que carece de sentido. Conclusión: la metafísica produce pseudoproblemas; Carnap usó esta frase de Heidegger como ejemplo.',
        },
        {tipo: 'clave', texto: 'Neopositivismo o positivismo lógico (Círculo de Viena: Schlick y Carnap; influencia de Wittgenstein): principio de verificación; la metafísica carece de sentido; la filosofía analiza el lenguaje de la ciencia.'},
      ],
    },
  },

  'fil-reaccion': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10, 4: 11, 5: 10, 6: 10, 7: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El vitalismo del siglo XX afirma que la vida no se puede reducir a la materia ni explicar solo con la ciencia o la razón abstracta. Sus figuras son Henri Bergson, en Francia, y José Ortega y Gasset, en España.'},
        {
          tipo: 'puntos',
          titulo: 'Sus postulados',
          puntos: [
            'Impulso vital: para Bergson, una fuerza creadora (élan vital) que impulsa la evolución.',
            'Intuición: para Bergson, capta la vida mejor que la inteligencia, que solo la divide.',
            'Duración: el tiempo vivido de la conciencia, distinto del tiempo del reloj.',
            'Raciovitalismo: para Ortega, la razón al servicio de la vida.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Bergson y Ortega y Gasset',
          columnas: ['Bergson', 'Ortega y Gasset'],
          filas: [
            {aspecto: 'País', a: 'Francia.', b: 'España.'},
            {aspecto: 'Concepto central', a: 'El impulso vital y la intuición.', b: 'La razón vital.'},
            {aspecto: 'Obra', a: '«La evolución creadora».', b: '«Meditaciones del Quijote».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Yo soy yo y mi circunstancia',
          situacion: 'Un docente rural y uno de ciudad enfrentan realidades muy distintas. ¿Qué diría Ortega y Gasset?',
          explicacion: 'Frase: «Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo». Sentido: la persona no existe aislada; su vida se hace con su entorno concreto. Aplicación: cada docente piensa y actúa desde su circunstancia para transformarla.',
        },
        {tipo: 'clave', texto: 'Vitalismo: la vida no se reduce a la materia ni a la razón abstracta. Bergson: impulso vital, intuición y duración. Ortega y Gasset: raciovitalismo, «yo soy yo y mi circunstancia».'},
      ],
      2: [
        {tipo: 'texto', texto: 'El pragmatismo nace en Estados Unidos a fines del siglo XIX con Charles S. Peirce, William James y John Dewey. Sostiene que el significado y la verdad de una idea están en sus consecuencias prácticas: una idea vale si funciona en la experiencia.'},
        {
          tipo: 'puntos',
          titulo: 'Sus representantes',
          puntos: [
            'Peirce: el significado de una idea está en sus efectos prácticos.',
            'James: es verdadero lo que resulta útil y se verifica en la experiencia.',
            'Dewey: instrumentalismo; las ideas son herramientas para resolver problemas y se aprende haciendo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos ideas de verdad',
          columnas: ['Verdad como correspondencia', 'Verdad pragmática'],
          filas: [
            {aspecto: 'Qué es la verdad', a: 'Que la idea coincida con la realidad.', b: 'Que la idea funcione en la práctica.'},
            {aspecto: 'Cómo se comprueba', a: 'Comparando con los hechos.', b: 'Por sus resultados.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Aprender haciendo',
          situacion: 'Un docente enseña fracciones con una receta que los estudiantes preparan de verdad. ¿Qué filósofo respaldaría esta clase?',
          explicacion: 'Autor: John Dewey, pragmatista. Principio: «aprender haciendo»; el conocimiento nace de resolver problemas reales. Herencia: Dewey inspiró la escuela activa y metodologías como el aprendizaje basado en proyectos.',
        },
        {tipo: 'clave', texto: 'Pragmatismo (EE. UU.): la verdad y el significado de una idea están en sus consecuencias prácticas. Peirce, James (lo verdadero es lo útil) y Dewey (instrumentalismo, aprender haciendo).'},
      ],
      3: [
        {tipo: 'texto', texto: 'La fenomenología, fundada por Edmund Husserl (1859-1938), quiere volver «a las cosas mismas»: describir los fenómenos tal como se dan a la conciencia, sin prejuicios ni teorías previas. Influyó en Heidegger, Sartre y Merleau-Ponty.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Intencionalidad: toda conciencia es conciencia de algo.',
            'Epojé: poner entre paréntesis las creencias sobre el mundo para describir lo que aparece.',
            'Esencia: lo que no cambia cuando se imaginan variaciones de un fenómeno.',
            'Mundo de la vida: el mundo vivido de todos los días, base de las ciencias.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Husserl y Heidegger',
          columnas: ['Husserl', 'Heidegger'],
          filas: [
            {aspecto: 'Pregunta central', a: 'Cómo se dan los fenómenos a la conciencia.', b: 'Cuál es el sentido del ser.'},
            {aspecto: 'Concepto clave', a: 'La intencionalidad.', b: 'El ser-en-el-mundo (Dasein).'},
            {aspecto: 'Obra', a: '«Investigaciones lógicas».', b: '«Ser y tiempo».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Describir una manzana',
          situacion: 'Un estudiante debe describir una manzana como lo haría un fenomenólogo. ¿Cómo empieza?',
          explicacion: 'Epojé: deja de lado lo que sabe de química o de botánica. Descripción: anota cómo se le aparece: roja, brillante, fragante, vista desde un lado. Intencionalidad: nota que su conciencia está dirigida a la manzana; siempre es conciencia de algo.',
        },
        {tipo: 'clave', texto: 'Fenomenología (Husserl): volver a las cosas mismas. Intencionalidad, epojé o reducción, esencias y mundo de la vida. Influyó en Heidegger y Sartre.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El existencialismo (siglo XX) pone en el centro la existencia concreta de cada persona: estamos arrojados al mundo, somos libres y responsables de lo que hacemos de nosotros. Sus figuras son Jean-Paul Sartre, Martin Heidegger, Albert Camus y Simone de Beauvoir; su antecedente es Kierkegaard.'},
        {
          tipo: 'puntos',
          titulo: 'Ideas clave',
          puntos: [
            'Existencia y esencia: para Sartre, primero existimos y luego nos definimos con lo que hacemos.',
            'Libertad: estamos «condenados a ser libres» y respondemos por nuestras elecciones.',
            'Angustia: la que sentimos al descubrir esa libertad total.',
            'Absurdo: para Camus, la vida no tiene un sentido dado, pero podemos rebelarnos y vivirla.',
            'Beauvoir: «no se nace mujer, se llega a serlo».',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Existencialismo ateo y cristiano',
          columnas: ['Existencialismo ateo', 'Existencialismo cristiano'],
          filas: [
            {aspecto: 'Representantes', a: 'Sartre y Camus.', b: 'Kierkegaard y Gabriel Marcel.'},
            {aspecto: 'Dios', a: 'No existe; el ser humano está solo.', b: 'Da sentido a la existencia.'},
            {aspecto: 'Ante la angustia', a: 'Asumir la libertad y el compromiso.', b: 'La fe y la esperanza.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Así soy yo',
          situacion: 'Un estudiante dice que no puede cambiar porque «así es él». ¿Qué le respondería Sartre?',
          explicacion: 'Tesis: la existencia precede a la esencia; no hay una naturaleza fija que nos determine. Mala fe: excusarse en «así soy» es negar la propia libertad. Responsabilidad: cada uno se hace con sus elecciones y responde por ellas.',
        },
        {tipo: 'clave', texto: 'Existencialismo: la existencia precede a la esencia (Sartre); libertad, responsabilidad y angustia; el absurdo (Camus); «no se nace mujer» (Beauvoir). Heidegger: ser-en-el-mundo y ser-para-la-muerte.'},
      ],
      5: [
        {tipo: 'texto', texto: 'La Escuela de Frankfurt nace en el Instituto de Investigación Social de esa ciudad alemana, en 1923. Su teoría crítica une a Marx y a Freud para analizar la sociedad capitalista y mostrar cómo la razón, en lugar de liberar, terminó sirviendo para dominar.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos y autores',
          puntos: [
            'Razón instrumental: para Horkheimer y Adorno, la razón usada solo como medio para controlar y producir.',
            'Industria cultural: la cultura convertida en mercancía que adormece la crítica.',
            'Hombre unidimensional: para Marcuse, el que ya no imagina alternativas a la sociedad de consumo.',
            'Acción comunicativa: para Habermas, los acuerdos alcanzados por el diálogo libre.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Teoría tradicional y teoría crítica',
          columnas: ['Teoría tradicional', 'Teoría crítica'],
          filas: [
            {aspecto: 'Objetivo', a: 'Describir la sociedad como es.', b: 'Transformar la sociedad para emancipar.'},
            {aspecto: 'Ante la ciencia', a: 'La ve neutral.', b: 'Muestra los intereses de poder que esconde.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Canciones en serie',
          situacion: 'Muchas canciones y series de moda siguen la misma fórmula y se consumen sin pensar. ¿Qué diría Adorno?',
          explicacion: 'Concepto: es la industria cultural, que produce cultura en serie como mercancía. Efecto: entretiene, uniforma los gustos y quita la capacidad crítica. Propuesta: una educación que forme personas capaces de pensar por sí mismas.',
        },
        {tipo: 'clave', texto: 'Escuela de Frankfurt (teoría crítica): Horkheimer y Adorno (razón instrumental, industria cultural), Marcuse (hombre unidimensional) y Habermas (acción comunicativa). Une a Marx y a Freud.'},
      ],
      6: [
        {tipo: 'texto', texto: 'La posmodernidad, desde la segunda mitad del siglo XX, desconfía de los grandes proyectos de la modernidad: la razón universal, el progreso continuo y las verdades absolutas. Valora la diversidad, lo fragmentario y las pequeñas historias.'},
        {
          tipo: 'puntos',
          titulo: 'Sus representantes',
          puntos: [
            'Lyotard: fin de los metarrelatos, las grandes historias que lo explicaban todo.',
            'Vattimo: pensamiento débil, sin fundamentos absolutos.',
            'Derrida: deconstrucción; revelar las oposiciones y jerarquías escondidas en los textos.',
            'Baudrillard: simulacro; las imágenes reemplazan a la realidad.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Modernidad y posmodernidad',
          columnas: ['Modernidad', 'Posmodernidad'],
          filas: [
            {aspecto: 'La razón', a: 'Universal y liberadora.', b: 'Plural y bajo sospecha.'},
            {aspecto: 'La historia', a: 'Progreso continuo.', b: 'Fin de los grandes relatos.'},
            {aspecto: 'La verdad', a: 'Única y objetiva.', b: 'Múltiple y ligada a contextos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El fin de los grandes relatos',
          situacion: 'Antes se creía que la ciencia o la revolución traerían sin falta un futuro mejor para todos. ¿Qué diría Lyotard?',
          explicacion: 'Metarrelatos: son esos grandes discursos que lo legitimaban todo. Incredulidad: la posmodernidad ya no cree en ellos. Consecuencia: el saber se fragmenta en muchos relatos pequeños, locales y diversos.',
        },
        {tipo: 'clave', texto: 'Posmodernidad: crítica a la razón y al progreso modernos. Lyotard (fin de los metarrelatos), Vattimo (pensamiento débil), Derrida (deconstrucción) y Baudrillard (simulacro).'},
      ],
      7: [
        {tipo: 'texto', texto: 'El estructuralismo (siglo XX) estudia los fenómenos humanos como estructuras: sistemas de relaciones que dan sentido a cada elemento y que suelen actuar sin que las personas lo noten. Nace de la lingüística de Ferdinand de Saussure, se opone al existencialismo de Sartre y su gran figura en la antropología es Lévi-Strauss.'},
        {
          tipo: 'puntos',
          titulo: 'Sus representantes',
          puntos: [
            'Saussure: la lengua es un sistema de signos; cada signo vale por su relación con los otros.',
            'Lévi-Strauss: los mitos y el parentesco tienen estructuras comunes en todas las culturas.',
            'Foucault: el saber y el poder forman discursos que definen lo normal en cada época.',
            'Lacan: el inconsciente está estructurado como un lenguaje.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Existencialismo y estructuralismo',
          columnas: ['Existencialismo', 'Estructuralismo'],
          filas: [
            {aspecto: 'El centro', a: 'El sujeto libre que elige.', b: 'Las estructuras que condicionan al sujeto.'},
            {aspecto: 'La libertad', a: 'Total: somos lo que elegimos.', b: 'Limitada por sistemas que no elegimos.'},
            {aspecto: 'Autor', a: 'Sartre.', b: 'Lévi-Strauss.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El semáforo',
          situacion: '¿Por qué el rojo de un semáforo significa «pare»?',
          explicacion: 'Sistema: el rojo no tiene ese sentido por sí solo, sino por su relación con el verde y el amarillo. Estructura: el significado nace de las diferencias dentro de un sistema, como en la lengua según Saussure. Lección: para entender un elemento hay que mirar el sistema completo.',
        },
        {tipo: 'clave', texto: 'Estructuralismo: los fenómenos humanos se explican por estructuras o sistemas de relaciones. Saussure (lengua), Lévi-Strauss (mitos y parentesco), Foucault (saber y poder) y Lacan (inconsciente).'},
      ],
    },
  },

  'fil-latinoamericana': {
    abierto: true,
    minutos: {1: 12},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La filosofía latinoamericana se pregunta si existe un pensamiento propio de América Latina y cómo pensar desde nuestra realidad: la conquista, la dependencia y la diversidad cultural. Busca dejar de imitar a Europa y pensar desde el «nosotros».'},
        {
          tipo: 'puntos',
          titulo: 'Sus categorías',
          puntos: [
            'El nosotros: pensar desde la identidad y la historia propias de los pueblos latinoamericanos.',
            'Independencia teórica: crear un pensamiento propio en lugar de copiar a Europa (Alberdi, Zea).',
            'Filosofía de la liberación: pensar desde el oprimido y el excluido (Enrique Dussel).',
            'Descolonización: superar la colonialidad del poder y del saber (Aníbal Quijano).',
            'Emancipación: la meta de liberar a los pueblos de toda dominación.',
            'En Ecuador: Arturo Andrés Roig pensó la filosofía latinoamericana y Bolívar Echeverría, el ethos barroco.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Leopoldo Zea y Enrique Dussel',
          columnas: ['Leopoldo Zea', 'Enrique Dussel'],
          filas: [
            {aspecto: 'País', a: 'México.', b: 'Argentina y México.'},
            {aspecto: 'Idea central', a: 'La historia de las ideas y la conciencia de lo propio.', b: 'Una ética desde el otro excluido.'},
            {aspecto: 'Su pregunta', a: '¿Cómo asumir nuestra historia?', b: '¿Cómo liberar al oprimido?'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿Existe una filosofía de nuestra América?',
          situacion: 'En 1968, el peruano Augusto Salazar Bondy preguntó si existe una filosofía de nuestra América. ¿Qué respondió y qué le contestó Zea?',
          explicacion: 'Salazar Bondy: dijo que no había una filosofía auténtica, porque éramos culturas dependientes que imitaban a Europa. Zea: respondió que sí, porque pensar desde nuestra realidad ya es hacer filosofía. Lección: el debate impulsó la búsqueda de un pensamiento propio y liberador.',
        },
        {tipo: 'clave', texto: 'Filosofía latinoamericana: pensar desde el «nosotros» y la realidad propia. Independencia teórica (Alberdi, Zea), filosofía de la liberación (Dussel), descolonización (Quijano) y emancipación. Debate entre Salazar Bondy y Zea.'},
      ],
    },
  },

  'fil-ensayo': {
    abierto: true,
    minutos: {1: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En Europa la filosofía se escribió sobre todo en tratados sistemáticos; en América Latina, el ensayo fue la forma preferida de pensar. El ensayo es un texto libre y personal que reflexiona sobre la identidad, la sociedad y el destino de nuestros pueblos.'},
        {
          tipo: 'comparacion',
          titulo: 'Tratado y ensayo',
          columnas: ['Tratado europeo', 'Ensayo latinoamericano'],
          filas: [
            {aspecto: 'Estructura', a: 'Sistemática y completa.', b: 'Libre y abierta.'},
            {aspecto: 'Tono', a: 'Impersonal y técnico.', b: 'Personal y cercano.'},
            {aspecto: 'Propósito', a: 'Demostrar una verdad general.', b: 'Reflexionar y provocar al lector.'},
            {aspecto: 'Ejemplo', a: 'La Crítica de la razón pura, de Kant.', b: '«Nuestra América», de José Martí.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Ensayistas latinoamericanos',
          puntos: [
            'José Martí: Nuestra América, sobre la unidad y la identidad del continente.',
            'José Enrique Rodó: Ariel, el espíritu frente al utilitarismo.',
            'José Carlos Mariátegui: Siete ensayos de interpretación de la realidad peruana.',
            'Juan Montalvo: ensayista ecuatoriano, autor de Siete tratados y Las Catilinarias.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Nuestra América',
          situacion: 'José Martí escribe en Nuestra América: «el vino, de plátano; y si sale agrio, ¡es nuestro vino!». ¿Por qué es un ensayo y qué propone?',
          explicacion: 'Forma: usa imágenes y un tono personal, y busca conmover más que demostrar con un sistema. Tesis: hay que gobernar y pensar desde lo propio, aunque sea imperfecto, en lugar de copiar modelos extranjeros. Sentido: es una defensa de la identidad latinoamericana.',
        },
        {tipo: 'clave', texto: 'Tratado europeo: sistemático, impersonal y demostrativo. Ensayo latinoamericano: libre, personal y reflexivo, centrado en la identidad. Martí, Rodó, Mariátegui y, en Ecuador, Montalvo.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CI = 'fil-cientificismo';
const RE = 'fil-reaccion';
const LA = 'fil-latinoamericana';
const EN = 'fil-ensayo';

export const PREGUNTAS_CONTEMPORANEA: Pregunta[] = [
  // ── Materialismo dialéctico
  q('fil-ci-01', `${CI}-1`, D, 1, 'Para Marx, el motor de la historia es ____.', ['la lucha de clases', 'el despliegue del Espíritu', 'la voluntad de poder', 'el progreso de la razón'], 0, [
    'Correcto: entre opresores y oprimidos.',
    'Esa es la tesis de Hegel.',
    'Ese concepto es de Nietzsche.',
    'Para Marx, lo decisivo son las condiciones materiales.',
  ], {formato: 'completamiento'}),
  q('fil-ci-02', `${CI}-1`, PP, 1, 'En el marxismo, la base económica de la sociedad se llama ____.', ['infraestructura', 'superestructura', 'ideología', 'alienación'], 0, [
    'Correcto: fuerzas productivas y relaciones de producción.',
    'La superestructura es el derecho, la política y la ideología.',
    'La ideología forma parte de la superestructura.',
    'La alienación es la pérdida de sí del trabajador.',
  ], {formato: 'completamiento'}),
  q('fil-ci-03', `${CI}-1`, PP, 2, 'Para Marx, la alienación es ____.', ['que el trabajador no se reconozca en lo que produce', 'la división de poderes', 'la duda metódica', 'el paso del mito al logos'], 0, [
    'Correcto: su trabajo y su producto pertenecen a otro.',
    'Es una idea de Montesquieu.',
    'Es el método de Descartes.',
    'Es el origen de la filosofía.',
  ], {formato: 'completamiento'}),
  q('fil-ci-04', `${CI}-1`, PP, 2, 'Marx toma de Hegel ____, pero lo aplica a la materia.', ['el método dialéctico', 'la teoría de las Ideas', 'el imperativo categórico', 'la duda metódica'], 0, [
    'Correcto: lo «pone sobre sus pies».',
    'La teoría de las Ideas es de Platón.',
    'El imperativo categórico es de Kant.',
    'La duda metódica es de Descartes.',
  ], {formato: 'completamiento'}),

  // ── Neorrealismo
  q('fil-ci-05', `${CI}-2`, D, 2, 'El neorrealismo sostiene que ____.', ['los objetos existen independientes de la mente que los conoce', 'el objeto depende de la mente', 'solo existen las ideas', 'nada puede conocerse'], 0, [
    'Correcto: conocer no crea el objeto.',
    'Esa es la tesis idealista.',
    'Esa es la tesis de Berkeley.',
    'Eso es escepticismo.',
  ], {formato: 'completamiento'}),
  q('fil-ci-06', `${CI}-2`, PP, 1, 'Dos representantes del neorrealismo inglés son ____.', ['Moore y Russell', 'Marx y Engels', 'Husserl y Heidegger', 'Comte y Mill'], 0, [
    'Correcto: defendieron el realismo y el análisis.',
    'Son los autores del materialismo dialéctico.',
    'Son fenomenólogos.',
    'Son del positivismo y el utilitarismo del siglo XIX.',
  ], {formato: 'completamiento'}),
  q('fil-ci-07', `${CI}-2`, PP, 1, 'El neorrealismo surgió como reacción contra ____.', ['el idealismo', 'el empirismo', 'la escolástica', 'el estoicismo'], 0, [
    'Correcto: sobre todo contra el idealismo inglés y hegeliano.',
    'No fue su blanco principal.',
    'La escolástica es medieval.',
    'El estoicismo es antiguo.',
  ], {formato: 'completamiento'}),
  q('fil-ci-12', `${CI}-2`, PP, 2, 'Frente al idealismo, G. E. Moore defendió ____.', ['las certezas del sentido común, como «esta es mi mano»', 'que el mundo es solo una idea', 'la lucha de clases', 'el principio de verificación'], 0, [
    'Correcto: es el realismo del sentido común.',
    'Eso es lo que Moore critica.',
    'Es una tesis marxista.',
    'Es una tesis del Círculo de Viena.',
  ], {formato: 'completamiento'}),

  // ── Neopositivismo
  q('fil-ci-08', `${CI}-3`, D, 1, 'El neopositivismo nació en ____.', ['el Círculo de Viena', 'la Escuela de Frankfurt', 'la Academia de Platón', 'la Enciclopedia'], 0, [
    'Correcto: con Schlick y Carnap.',
    'La Escuela de Frankfurt creó la teoría crítica.',
    'La Academia es de la Antigüedad.',
    'La Enciclopedia es de la Ilustración.',
  ], {formato: 'completamiento'}),
  q('fil-ci-09', `${CI}-3`, PP, 1, 'Según el principio de verificación, un enunciado tiene sentido si ____.', ['se puede comprobar con la experiencia', 'lo acepta la tradición', 'expresa un sentimiento', 'trata sobre el ser'], 0, [
    'Correcto: es el criterio del Círculo de Viena.',
    'La tradición no da sentido según ellos.',
    'Los sentimientos no son verificables.',
    'Esos enunciados metafísicos carecen de sentido para ellos.',
  ], {formato: 'completamiento'}),
  q('fil-ci-10', `${CI}-3`, PP, 2, 'Para el neopositivismo, los enunciados de la metafísica son ____.', ['carentes de sentido', 'verdades absolutas', 'hipótesis científicas', 'juicios sintéticos a priori'], 0, [
    'Correcto: no se pueden verificar.',
    'No los acepta como verdades.',
    'No son comprobables, así que no son científicos.',
    'Ese concepto es de Kant.',
  ], {formato: 'completamiento'}),
  q('fil-ci-11', `${CI}-3`, PP, 2, '¿Cuáles son ideas del neopositivismo?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: verificación, análisis lógico del lenguaje y unidad de la ciencia.',
    'La lucha de clases es marxista.',
    'La lucha de clases es marxista.',
    'La lucha de clases es marxista y faltan el análisis y la unidad de la ciencia.',
  ], {formato: 'seleccion', elementos: ['El principio de verificación', 'La lucha de clases', 'El análisis lógico del lenguaje', 'La unidad de la ciencia'], solucion: [0, 2, 3]}),

  // ── Vitalismo
  q('fil-re-01', `${RE}-1`, D, 1, 'Para Bergson, la fuerza creadora que impulsa la evolución es ____.', ['el impulso vital', 'la voluntad de poder', 'la lucha de clases', 'el Nous'], 0, [
    'Correcto: el élan vital.',
    'Ese concepto es de Nietzsche.',
    'Ese concepto es de Marx.',
    'El Nous es de Anaxágoras.',
  ], {formato: 'completamiento'}),
  q('fil-re-02', `${RE}-1`, PP, 1, '«Yo soy yo y mi circunstancia» es una frase de ____.', ['Ortega y Gasset', 'Bergson', 'Sartre', 'Husserl'], 0, [
    'Correcto: expresa su raciovitalismo.',
    'Bergson habló del impulso vital.',
    'Sartre dijo que la existencia precede a la esencia.',
    'Husserl habló de volver a las cosas mismas.',
  ], {formato: 'completamiento'}),
  q('fil-re-03', `${RE}-1`, PP, 2, 'Para Bergson, la vida se capta mejor por ____ que por la inteligencia.', ['la intuición', 'el silogismo', 'la verificación', 'la dialéctica'], 0, [
    'Correcto: la inteligencia divide lo que es continuo.',
    'El silogismo es un razonamiento lógico.',
    'La verificación es neopositivista.',
    'La dialéctica es hegeliana o marxista.',
  ], {formato: 'completamiento'}),
  q('fil-re-04', `${RE}-1`, PP, 2, 'El raciovitalismo de Ortega propone ____.', ['una razón al servicio de la vida', 'abandonar la razón', 'reducir la vida a la materia', 'obedecer las leyes de la historia'], 0, [
    'Correcto: ni razón pura ni vida sin razón.',
    'No rechaza la razón.',
    'El vitalismo se opone a ese reduccionismo.',
    'No es su propuesta.',
  ], {formato: 'completamiento'}),

  // ── Pragmatismo
  q('fil-re-05', `${RE}-2`, PP, 1, 'Para el pragmatismo, una idea es verdadera si ____.', ['funciona y tiene consecuencias prácticas útiles', 'coincide con una Idea eterna', 'la acepta la mayoría', 'es innata'], 0, [
    'Correcto: se mide por sus resultados.',
    'Esa es una visión platónica.',
    'No depende de votos.',
    'El pragmatismo no se basa en ideas innatas.',
  ], {formato: 'completamiento'}),
  q('fil-re-06', `${RE}-2`, PP, 1, 'El filósofo pragmatista que propuso «aprender haciendo» es ____.', ['John Dewey', 'William James', 'Charles Peirce', 'Auguste Comte'], 0, [
    'Correcto: inspiró la escuela activa.',
    'James definió la verdad por su utilidad.',
    'Peirce fundó el pragmatismo.',
    'Comte fundó el positivismo.',
  ], {formato: 'completamiento'}),
  q('fil-re-07', `${RE}-2`, PP, 2, 'Une cada pragmatista con su idea.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Peirce-efectos prácticos, James-verdad útil, Dewey-instrumentalismo.',
    'La verdad como utilidad es de James.',
    'El instrumentalismo es de Dewey.',
    'Dewey no se asocia a la verdad como utilidad.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Peirce', 'James', 'Dewey'], derecha: ['Instrumentalismo y escuela activa', 'El significado está en los efectos prácticos', 'Lo verdadero es lo útil']}, solucion: [1, 2, 0]}),

  // ── Fenomenología
  q('fil-re-08', `${RE}-3`, D, 1, 'El fundador de la fenomenología es ____.', ['Edmund Husserl', 'Martin Heidegger', 'Jean-Paul Sartre', 'Henri Bergson'], 0, [
    'Correcto: propuso volver a las cosas mismas.',
    'Heidegger fue su discípulo.',
    'Sartre la usó en su existencialismo.',
    'Bergson es vitalista.',
  ], {formato: 'completamiento'}),
  q('fil-re-09', `${RE}-3`, PP, 2, 'La intencionalidad, según Husserl, significa que ____.', ['toda conciencia es conciencia de algo', 'la conciencia crea los objetos', 'solo conocemos con intención moral', 'el mundo no existe'], 0, [
    'Correcto: la conciencia siempre apunta a un objeto.',
    'No dice que los cree.',
    'No tiene un sentido moral.',
    'No niega el mundo.',
  ], {formato: 'completamiento'}),
  q('fil-re-10', `${RE}-3`, PP, 2, 'La epojé fenomenológica consiste en ____.', ['poner entre paréntesis las creencias previas para describir lo que aparece', 'dudar de todo para siempre', 'verificar con experimentos', 'buscar el placer moderado'], 0, [
    'Correcto: es la reducción fenomenológica.',
    'No es una duda permanente.',
    'Eso es propio de las ciencias.',
    'Eso es epicureísmo.',
  ], {formato: 'completamiento'}),
  q('fil-re-11', `${RE}-3`, PP, 1, 'El lema de la fenomenología es volver ____.', ['a las cosas mismas', 'a la Idea del Bien', 'al estado de naturaleza', 'a la fe'], 0, [
    'Correcto: describir los fenómenos sin prejuicios.',
    'Es una idea de Platón.',
    'Es una idea de Rousseau.',
    'No es su lema.',
  ], {formato: 'completamiento'}),

  // ── Existencialismo
  q('fil-re-12', `${RE}-4`, D, 1, 'La frase «la existencia precede a la esencia» es de ____.', ['Sartre', 'Husserl', 'Hegel', 'Platón'], 0, [
    'Correcto: primero existimos y luego nos definimos.',
    'Husserl es fenomenólogo.',
    'Hegel es idealista.',
    'Para Platón la esencia (la Idea) es lo primero.',
  ], {formato: 'completamiento'}),
  q('fil-re-13', `${RE}-4`, PP, 2, 'Para Sartre, el ser humano está «condenado a ser libre», es decir, ____.', ['no puede dejar de elegir y responde por sus elecciones', 'no tiene libertad', 'su destino está escrito', 'debe obedecer a la sociedad'], 0, [
    'Correcto: incluso no elegir es una elección.',
    'Es justamente lo contrario.',
    'Sartre niega un destino fijo.',
    'La responsabilidad es personal.',
  ], {formato: 'completamiento'}),
  q('fil-re-14', `${RE}-4`, PP, 1, '«No se nace mujer, se llega a serlo» es de ____.', ['Simone de Beauvoir', 'Hannah Arendt', 'Albert Camus', 'Michel Foucault'], 0, [
    'Correcto: en El segundo sexo.',
    'Arendt escribió sobre el totalitarismo.',
    'Camus pensó el absurdo.',
    'Foucault estudió el poder y el saber.',
  ], {formato: 'completamiento'}),
  q('fil-re-15', `${RE}-4`, PP, 2, 'Camus llama «absurdo» a ____.', ['el choque entre el deseo humano de sentido y un mundo que no lo da', 'la lógica sin contradicciones', 'la fe religiosa', 'el progreso científico'], 0, [
    'Correcto: ante él propone la rebeldía.',
    'No es un concepto lógico.',
    'No se refiere a la fe.',
    'No se refiere a la ciencia.',
  ], {formato: 'completamiento'}),

  // ── Escuela de Frankfurt
  q('fil-re-16', `${RE}-5`, PP, 1, 'La teoría crítica de la Escuela de Frankfurt busca ____.', ['transformar la sociedad para emancipar a las personas', 'describir la sociedad sin juzgarla', 'defender la sociedad de consumo', 'volver a la escolástica'], 0, [
    'Correcto: une teoría y emancipación.',
    'Eso es la teoría tradicional.',
    'Critica la sociedad de consumo.',
    'No tiene relación con la escolástica.',
  ], {formato: 'completamiento'}),
  q('fil-re-17', `${RE}-5`, PP, 2, 'Adorno y Horkheimer llaman «industria cultural» a ____.', ['la cultura producida en serie como mercancía', 'las escuelas técnicas', 'el arte popular tradicional', 'la ciencia experimental'], 0, [
    'Correcto: entretiene y adormece la crítica.',
    'No se refiere a la educación técnica.',
    'El arte popular no es industria cultural por sí mismo.',
    'No se refiere a la ciencia.',
  ], {formato: 'completamiento'}),
  q('fil-re-18', `${RE}-5`, PP, 2, 'Une cada autor de la Escuela de Frankfurt con su concepto.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Marcuse-hombre unidimensional, Habermas-acción comunicativa, Horkheimer y Adorno-razón instrumental.',
    'La acción comunicativa es de Habermas.',
    'La razón instrumental es de Horkheimer y Adorno.',
    'El hombre unidimensional es de Marcuse.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Marcuse', 'Habermas', 'Horkheimer y Adorno'], derecha: ['Acción comunicativa', 'Razón instrumental', 'Hombre unidimensional']}, solucion: [2, 0, 1]}),

  // ── Posmodernos
  q('fil-re-19', `${RE}-6`, D, 2, 'Lyotard caracterizó la posmodernidad como ____.', ['la incredulidad ante los metarrelatos', 'la confianza total en el progreso', 'el regreso a la metafísica', 'el triunfo de la razón universal'], 0, [
    'Correcto: ya no se cree en los grandes relatos.',
    'Eso es propio de la modernidad.',
    'No es su tesis.',
    'Eso es propio de la modernidad.',
  ], {formato: 'completamiento'}),
  q('fil-re-20', `${RE}-6`, PP, 1, 'La deconstrucción es un método de ____.', ['Derrida', 'Lyotard', 'Habermas', 'Comte'], 0, [
    'Correcto: revela jerarquías ocultas en los textos.',
    'Lyotard habló de los metarrelatos.',
    'Habermas defendió la acción comunicativa.',
    'Comte fundó el positivismo.',
  ], {formato: 'completamiento'}),
  q('fil-re-21', `${RE}-6`, PP, 1, 'El «pensamiento débil» es una propuesta de ____.', ['Vattimo', 'Baudrillard', 'Foucault', 'Marcuse'], 0, [
    'Correcto: un pensamiento sin fundamentos absolutos.',
    'Baudrillard habló del simulacro.',
    'Foucault estudió el poder.',
    'Marcuse es de la Escuela de Frankfurt.',
  ], {formato: 'completamiento'}),
  q('fil-re-22', `${RE}-6`, PP, 2, 'Para la posmodernidad, la verdad ____.', ['es múltiple y depende de contextos', 'es única y objetiva', 'se alcanza solo con el método científico', 'está en las Ideas eternas'], 0, [
    'Correcto: desconfía de las verdades absolutas.',
    'Esa es la visión moderna.',
    'Desconfía de ese único camino.',
    'Esa es la visión platónica.',
  ], {formato: 'completamiento'}),

  // ── Estructuralismo
  q('fil-re-23', `${RE}-7`, PP, 1, 'El estructuralismo nació de la lingüística de ____.', ['Ferdinand de Saussure', 'Noam Chomsky', 'Ludwig Wittgenstein', 'Claude Lévi-Strauss'], 0, [
    'Correcto: la lengua como sistema de signos.',
    'Chomsky es posterior y propuso la gramática generativa.',
    'Wittgenstein influyó en el neopositivismo.',
    'Lévi-Strauss aplicó el método a la antropología.',
  ], {formato: 'completamiento'}),
  q('fil-re-24', `${RE}-7`, PP, 2, 'Lévi-Strauss estudió con el método estructural ____.', ['los mitos y las relaciones de parentesco', 'la lucha de clases', 'la conciencia intencional', 'el impulso vital'], 0, [
    'Correcto: encontró estructuras comunes en todas las culturas.',
    'Es tema del marxismo.',
    'Es tema de la fenomenología.',
    'Es tema del vitalismo.',
  ], {formato: 'completamiento'}),
  q('fil-re-25', `${RE}-7`, PP, 2, 'Frente al existencialismo, el estructuralismo sostiene que ____.', ['el sujeto está condicionado por estructuras que no elige', 'el sujeto es totalmente libre', 'no existen sistemas', 'la existencia precede a la esencia'], 0, [
    'Correcto: descentra al sujeto.',
    'Esa es la tesis existencialista.',
    'Todo lo explica por sistemas.',
    'Esa es la frase de Sartre.',
  ], {formato: 'completamiento'}),

  // ── Filosofía latinoamericana
  q('fil-la-01', `${LA}-1`, D, 1, 'La filosofía de la liberación propone pensar desde ____.', ['el oprimido y el excluido', 'la razón universal europea', 'el mundo de las Ideas', 'la naturaleza física'], 0, [
    'Correcto: es la propuesta de Dussel.',
    'Critica justamente ese punto de partida.',
    'Es una idea platónica.',
    'No es su punto de partida.',
  ], {formato: 'completamiento'}),
  q('fil-la-02', `${LA}-1`, D, 1, 'El representante más conocido de la filosofía de la liberación es ____.', ['Enrique Dussel', 'José Ortega y Gasset', 'Auguste Comte', 'Jean-Paul Sartre'], 0, [
    'Correcto: argentino que vivió en México.',
    'Ortega es español y vitalista.',
    'Comte es el positivista francés.',
    'Sartre es existencialista francés.',
  ], {formato: 'completamiento'}),
  q('fil-la-03', `${LA}-1`, D, 2, 'La categoría del «nosotros» invita a ____.', ['pensar desde la identidad y la historia de los pueblos latinoamericanos', 'imitar la filosofía europea', 'pensar solo desde el individuo aislado', 'olvidar la historia'], 0, [
    'Correcto: un pensamiento situado.',
    'Es lo que busca superar.',
    'El «nosotros» es comunitario.',
    'La historia propia es su punto de partida.',
  ], {formato: 'completamiento'}),
  q('fil-la-04', `${LA}-1`, PP, 1, 'La independencia teórica que pedían Alberdi y Zea consiste en ____.', ['crear un pensamiento propio en lugar de copiar a Europa', 'separar la filosofía de la ciencia', 'rechazar toda filosofía', 'independizarse de España con las armas'], 0, [
    'Correcto: pensar desde nuestra realidad.',
    'No se refiere a la ciencia.',
    'Busca una filosofía propia, no rechazarla.',
    'Se refiere al pensamiento, no a la guerra.',
  ], {formato: 'completamiento'}),
  q('fil-la-05', `${LA}-1`, PP, 2, 'Aníbal Quijano habló de la «colonialidad del poder» para explicar que ____.', ['la dominación colonial continúa en formas de poder y de saber', 'la colonia terminó por completo con la independencia', 'la filosofía es igual en todas partes', 'el poder es natural'], 0, [
    'Correcto: por eso propone la descolonización.',
    'Sostiene que la dominación siguió por otras vías.',
    'No es su tesis.',
    'No lo considera natural.',
  ], {formato: 'completamiento'}),
  q('fil-la-06', `${LA}-1`, PP, 1, 'En 1968, Augusto Salazar Bondy preguntó ____.', ['si existe una filosofía de nuestra América', 'si Dios existe', 'qué es la verdad', 'cómo se forman los silogismos'], 0, [
    'Correcto: y Leopoldo Zea le respondió.',
    'No fue su pregunta.',
    'No fue su pregunta.',
    'No fue su pregunta.',
  ], {formato: 'completamiento'}),
  q('fil-la-07', `${LA}-1`, PP, 2, 'Une cada pensador con su aporte.', ['1b, 2a, 3c', '1a, 2b, 3c', '1b, 2c, 3a', '1c, 2a, 3b'], 0, [
    'Correcto: Dussel-liberación, Quijano-colonialidad del poder, Zea-conciencia de lo propio.',
    'La colonialidad del poder es de Quijano.',
    'La historia de las ideas es de Zea.',
    'La filosofía de la liberación es de Dussel.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Enrique Dussel', 'Aníbal Quijano', 'Leopoldo Zea'], derecha: ['Colonialidad del poder', 'Filosofía de la liberación', 'Historia de las ideas y conciencia de lo propio']}, solucion: [1, 0, 2]}),
  q('fil-la-08', `${LA}-1`, PP, 1, 'La meta última de la filosofía de la liberación es ____.', ['la emancipación de los pueblos', 'la contemplación del Uno', 'la paz interior individual', 'el progreso técnico sin límites'], 0, [
    'Correcto: liberar de toda dominación.',
    'Es la meta de Plotino.',
    'Es la meta de los helenísticos.',
    'No es su meta.',
  ], {formato: 'completamiento'}),
  q('fil-la-09', `${LA}-1`, PP, 2, 'El filósofo ecuatoriano que pensó la modernidad latinoamericana con la idea del «ethos barroco» es ____.', ['Bolívar Echeverría', 'Juan Montalvo', 'Leopoldo Zea', 'José Martí'], 0, [
    'Correcto: nació en Riobamba y vivió en México.',
    'Montalvo fue ensayista del siglo XIX.',
    'Zea era mexicano.',
    'Martí era cubano.',
  ], {formato: 'completamiento'}),
  q('fil-la-10', `${LA}-1`, PP, 2, '¿Cuáles son categorías de la filosofía latinoamericana?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: descolonización, emancipación y el «nosotros».',
    'El imperativo categórico es de Kant.',
    'El imperativo categórico es de Kant.',
    'El imperativo categórico es de Kant y faltan otras categorías.',
  ], {formato: 'seleccion', elementos: ['La descolonización', 'La emancipación', 'El imperativo categórico', 'El «nosotros»'], solucion: [0, 1, 3]}),

  // ── El ensayo latinoamericano
  q('fil-en-01', `${EN}-1`, D, 1, 'A diferencia del tratado europeo, el ensayo latinoamericano es ____.', ['libre y personal', 'sistemático e impersonal', 'una demostración matemática', 'un manual técnico'], 0, [
    'Correcto: reflexiona con un tono cercano.',
    'Así es el tratado.',
    'No busca demostrar como la matemática.',
    'No es un texto técnico.',
  ], {formato: 'completamiento'}),
  q('fil-en-02', `${EN}-1`, D, 1, 'Nuestra América es un ensayo de ____.', ['José Martí', 'José Enrique Rodó', 'Juan Montalvo', 'Leopoldo Zea'], 0, [
    'Correcto: lo publicó en 1891.',
    'Rodó escribió Ariel.',
    'Montalvo escribió Siete tratados.',
    'Zea es un filósofo del siglo XX.',
  ], {formato: 'completamiento'}),
  q('fil-en-03', `${EN}-1`, D, 2, 'El tratado filosófico europeo se caracteriza por ser ____.', ['sistemático, impersonal y demostrativo', 'breve y poético', 'personal e íntimo', 'oral'], 0, [
    'Correcto: expone una doctrina completa.',
    'Eso se acerca más al ensayo.',
    'Eso es propio del ensayo.',
    'Es un texto escrito.',
  ], {formato: 'completamiento'}),
  q('fil-en-04', `${EN}-1`, PP, 1, 'El ensayista ecuatoriano autor de Siete tratados y Las Catilinarias es ____.', ['Juan Montalvo', 'José Martí', 'Benjamín Carrión', 'José Carlos Mariátegui'], 0, [
    'Correcto: nació en Ambato.',
    'Martí era cubano.',
    'Carrión fue ensayista del siglo XX.',
    'Mariátegui era peruano.',
  ], {formato: 'completamiento'}),
  q('fil-en-05', `${EN}-1`, PP, 2, 'Ariel, de José Enrique Rodó, defiende ____.', ['el espíritu y los valores frente al utilitarismo', 'el positivismo', 'la independencia por las armas', 'el racionalismo de Descartes'], 0, [
    'Correcto: Ariel frente a Calibán.',
    'Critica el utilitarismo materialista.',
    'No es su tema.',
    'No es su tema.',
  ], {formato: 'completamiento'}),
  q('fil-en-06', `${EN}-1`, PP, 1, 'Mariátegui escribió Siete ensayos de interpretación de la realidad ____.', ['peruana', 'ecuatoriana', 'mexicana', 'cubana'], 0, [
    'Correcto: Mariátegui era peruano.',
    'No trata sobre Ecuador.',
    'No trata sobre México.',
    'No trata sobre Cuba.',
  ], {formato: 'completamiento'}),
  q('fil-en-07', `${EN}-1`, PP, 2, 'Une cada ensayista con su obra.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Martí-Nuestra América, Rodó-Ariel, Mariátegui-Siete ensayos.',
    'Ariel es de Rodó.',
    'Siete ensayos es de Mariátegui.',
    'Nuestra América es de Martí.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['José Martí', 'José Enrique Rodó', 'José Carlos Mariátegui'], derecha: ['Ariel', 'Siete ensayos de interpretación de la realidad peruana', 'Nuestra América']}, solucion: [2, 0, 1]}),
  q('fil-en-08', `${EN}-1`, PP, 2, '¿Cuáles son rasgos del ensayo latinoamericano?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: tono personal, estructura libre y reflexión sobre la identidad.',
    'La exposición sistemática es propia del tratado.',
    'La exposición sistemática es propia del tratado.',
    'La exposición sistemática es propia del tratado.',
  ], {formato: 'seleccion', elementos: ['Tono personal', 'Estructura libre', 'Exposición sistemática y completa', 'Reflexión sobre la identidad'], solucion: [0, 1, 3]}),
  q('fil-en-09', `${EN}-1`, PP, 2, 'Un ejemplo de tratado filosófico europeo es ____.', ['la Crítica de la razón pura, de Kant', 'Nuestra América, de Martí', 'Ariel, de Rodó', 'Siete tratados, de Montalvo'], 0, [
    'Correcto: una obra sistemática.',
    'Es un ensayo latinoamericano.',
    'Es un ensayo latinoamericano.',
    'A pesar del título, son ensayos.',
  ], {formato: 'completamiento'}),
  q('fil-en-10', `${EN}-1`, PP, 1, 'El tema central de muchos ensayos latinoamericanos es ____.', ['la identidad y el destino de nuestros pueblos', 'la lógica simbólica', 'la física de Aristóteles', 'las pruebas de la existencia de Dios'], 0, [
    'Correcto: quiénes somos y hacia dónde vamos.',
    'No es su tema central.',
    'No es su tema central.',
    'No es su tema central.',
  ], {formato: 'completamiento'}),
];
