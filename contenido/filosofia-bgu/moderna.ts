import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Filosofía (Bachillerato) · Unidad «Filosofía moderna» (ficha 4.2.1, pág. 6).

export const LECCIONES_MODERNA: Record<string, TemaAbierto> = {
  'fil-modernas': {
    abierto: true,
    minutos: {1: 9, 2: 11, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El Renacimiento (siglos XV y XVI) recupera la cultura grecolatina y pone al ser humano en el centro (antropocentrismo), frente al teocentrismo medieval. Es la época del humanismo, de la nueva ciencia de Copérnico y Galileo y de una mirada realista a la política.'},
        {
          tipo: 'puntos',
          titulo: 'Pensadores del Renacimiento',
          puntos: [
            'Pico della Mirandola: el ser humano es libre de hacerse a sí mismo; esa es su dignidad.',
            'Erasmo de Rotterdam: humanismo cristiano y crítica a los abusos de la Iglesia en el Elogio de la locura.',
            'Maquiavelo: separa la política de la moral; el príncipe debe conservar el poder.',
            'Tomás Moro: describe una sociedad ideal en Utopía.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Edad Media y Renacimiento',
          columnas: ['Edad Media', 'Renacimiento'],
          filas: [
            {aspecto: 'Centro del pensamiento', a: 'Dios (teocentrismo).', b: 'El ser humano (antropocentrismo).'},
            {aspecto: 'Autoridad del saber', a: 'La tradición y la fe.', b: 'La razón y la observación.'},
            {aspecto: 'Modelo del universo', a: 'Geocéntrico.', b: 'Heliocéntrico, con Copérnico.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El príncipe',
          situacion: 'Un gobernante debe decidir si cumple una promesa que le haría perder el poder. ¿Qué le aconsejaría Maquiavelo?',
          explicacion: 'Realismo: la política se estudia como es y no como debería ser. Consejo: el príncipe debe conservar el Estado, aunque a veces tenga que faltar a su palabra. Novedad: separa la política de la moral religiosa; la frase «el fin justifica los medios» resume esta idea de forma simplificada.',
        },
        {tipo: 'clave', texto: 'Renacimiento: humanismo y antropocentrismo; nueva ciencia (Copérnico, Galileo). Pico: dignidad y libertad. Erasmo: humanismo cristiano. Maquiavelo: política separada de la moral. Moro: Utopía.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El racionalismo (siglo XVII) sostiene que la razón es la fuente principal del conocimiento verdadero. La mente tiene ideas innatas y, como en las matemáticas, se puede deducir la verdad a partir de principios evidentes. Sus autores son Descartes, Spinoza y Leibniz.'},
        {
          tipo: 'puntos',
          titulo: 'Las reglas del método de Descartes, en orden',
          puntos: [
            'Evidencia: aceptar solo lo que es claro y distinto.',
            'Análisis: dividir cada problema en partes.',
            'Síntesis: ir de lo simple a lo complejo.',
            'Enumeración: revisar todo para no omitir nada.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los racionalistas',
          puntos: [
            'Descartes: «pienso, luego existo»; duda metódica y tres sustancias: pensante, extensa y Dios.',
            'Spinoza: una sola sustancia, Dios o la Naturaleza; es un panteísmo.',
            'Leibniz: la realidad está hecha de mónadas, en una armonía preestablecida.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La duda metódica',
          situacion: 'Descartes quiere encontrar una verdad de la que no se pueda dudar. ¿Cómo llega al «pienso, luego existo»?',
          explicacion: 'Duda de los sentidos: a veces engañan. Duda de todo: podría estar soñando o un genio maligno podría engañarlo. Certeza: aunque dude de todo, no puede dudar de que está dudando, es decir, pensando. Conclusión: pienso, luego existo, la primera verdad clara y distinta.',
        },
        {tipo: 'clave', texto: 'Racionalismo: la razón y las ideas innatas son la fuente del conocimiento; método deductivo. Descartes: duda metódica y «pienso, luego existo». Spinoza: Dios o la Naturaleza. Leibniz: mónadas.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El empirismo (siglos XVII y XVIII, sobre todo en Inglaterra) sostiene que todo conocimiento viene de la experiencia. No hay ideas innatas: al nacer, la mente es una «tabla rasa». Sus autores son Locke, Berkeley y Hume.'},
        {
          tipo: 'puntos',
          titulo: 'Los empiristas',
          puntos: [
            'Locke: la mente es una tabla rasa; las ideas vienen de la sensación y la reflexión.',
            'Berkeley: «ser es ser percibido»; solo existen las mentes y sus ideas.',
            'Hume: las ideas son copias de impresiones; critica la causalidad y el yo como sustancia.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Racionalismo y empirismo',
          columnas: ['Racionalismo', 'Empirismo'],
          filas: [
            {aspecto: 'Fuente del conocimiento', a: 'La razón.', b: 'La experiencia.'},
            {aspecto: 'Ideas innatas', a: 'Sí existen.', b: 'No existen: tabla rasa.'},
            {aspecto: 'Método', a: 'Deductivo, como las matemáticas.', b: 'Inductivo, desde la observación.'},
            {aspecto: 'Autores', a: 'Descartes, Spinoza y Leibniz.', b: 'Locke, Berkeley y Hume.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El sol de mañana',
          situacion: 'Todos estamos seguros de que mañana saldrá el sol. ¿Qué diría Hume de esa certeza?',
          explicacion: 'Origen: solo hemos visto que el sol salió muchas veces; nunca vimos una conexión necesaria. Costumbre: esperamos que se repita por hábito, no por una prueba de la razón. Conclusión: la causalidad es una creencia basada en la costumbre; esta crítica despertó a Kant de su «sueño dogmático».',
        },
        {tipo: 'clave', texto: 'Empirismo: todo conocimiento viene de la experiencia; no hay ideas innatas. Locke: tabla rasa. Berkeley: ser es ser percibido. Hume: impresiones e ideas; la causalidad es costumbre.'},
      ],
    },
  },

  'fil-ilustracion': {
    abierto: true,
    minutos: {1: 10, 2: 12, 3: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Ilustración (siglo XVIII), o Siglo de las Luces, confía en la razón para vencer la ignorancia y transformar la sociedad. Critica la superstición, el absolutismo y la intolerancia, y defiende la libertad, la igualdad, el progreso y la educación. Sus ideas inspiraron la Revolución francesa y las independencias americanas.'},
        {
          tipo: 'puntos',
          titulo: 'Pensadores ilustrados',
          puntos: [
            'Montesquieu: división de poderes en ejecutivo, legislativo y judicial.',
            'Rousseau: el ser humano es bueno por naturaleza; contrato social y voluntad general.',
            'Voltaire: tolerancia religiosa y libertad de expresión.',
            'Diderot y D’Alembert: la Enciclopedia, que reunió el saber de su tiempo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Hobbes y Rousseau',
          columnas: ['Hobbes', 'Rousseau'],
          filas: [
            {aspecto: 'El ser humano por naturaleza', a: 'Egoísta: «el hombre es un lobo para el hombre».', b: 'Bueno: la sociedad lo corrompe.'},
            {aspecto: 'El contrato social', a: 'Ceder el poder a un soberano.', b: 'Someterse a la voluntad general.'},
            {aspecto: 'Gobierno que defiende', a: 'El absolutismo.', b: 'La soberanía del pueblo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Atrévete a saber',
          situacion: 'Kant definió la Ilustración como «la salida del hombre de su minoría de edad». ¿Qué quiso decir?',
          explicacion: 'Minoría de edad: depender de otros para pensar, como un tutor, un libro o una autoridad. Causa: no es falta de inteligencia, sino de valor para usar la propia razón. Lema: «sapere aude», atrévete a servirte de tu propia razón.',
        },
        {tipo: 'clave', texto: 'Ilustración (s. XVIII): confianza en la razón, el progreso y la educación. Montesquieu: división de poderes. Rousseau: contrato social y voluntad general. Voltaire: tolerancia. La Enciclopedia. Lema: atrévete a saber.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Immanuel Kant (1724-1804) une racionalismo y empirismo en su criticismo: antes de conocer, hay que examinar los límites de la razón. Todo conocimiento empieza con la experiencia, pero no todo procede de ella: la mente pone formas a priori que ordenan lo que recibe. Su obra clave es la Crítica de la razón pura.'},
        {
          tipo: 'puntos',
          titulo: 'Ideas clave',
          puntos: [
            'Juicios sintéticos a priori: amplían el conocimiento y son universales, como los de la matemática.',
            'Fenómeno: la cosa tal como se nos aparece, lo único que podemos conocer.',
            'Noúmeno: la cosa en sí, que podemos pensar pero no conocer.',
            'Imperativo categórico: obra solo según la máxima que puedas querer como ley universal.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Fenómeno y noúmeno',
          columnas: ['Fenómeno', 'Noúmeno'],
          filas: [
            {aspecto: 'Qué es', a: 'La cosa como se nos aparece.', b: 'La cosa en sí misma.'},
            {aspecto: 'Se puede conocer', a: 'Sí, con la sensibilidad y el entendimiento.', b: 'No; solo se puede pensar.'},
            {aspecto: 'Un caso', a: 'La mesa que vemos en el espacio y el tiempo.', b: 'El alma, el mundo como totalidad o Dios.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El giro copernicano',
          situacion: 'Antes se pensaba que el sujeto se adapta al objeto para conocerlo. ¿Qué cambia Kant?',
          explicacion: 'Giro: es el objeto el que se adapta a las formas del sujeto, como Copérnico hizo girar la Tierra alrededor del Sol. Formas a priori: el espacio y el tiempo, en la sensibilidad, y las categorías, en el entendimiento. Límite: por eso solo conocemos fenómenos y no las cosas en sí.',
        },
        {tipo: 'clave', texto: 'Kant: criticismo. El conocimiento empieza con la experiencia, pero la mente pone formas a priori (espacio, tiempo y categorías). Conocemos fenómenos, no noúmenos. Ética: imperativo categórico.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Georg W. F. Hegel (1770-1831) es el gran representante del idealismo alemán. Para él, toda la realidad es el desarrollo del Absoluto, la Idea o Espíritu, que se despliega en la historia hasta conocerse a sí mismo: «todo lo real es racional y todo lo racional es real».'},
        {
          tipo: 'puntos',
          titulo: 'Los momentos de la dialéctica, en orden',
          puntos: [
            'Tesis: una afirmación o situación inicial.',
            'Antítesis: su negación, que entra en conflicto con ella.',
            'Síntesis: supera a las dos y conserva lo mejor de ambas.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El devenir del Absoluto',
          puntos: [
            'Idea en sí: el momento lógico, antes de manifestarse.',
            'Naturaleza: la Idea fuera de sí, en la materia.',
            'Espíritu: la Idea que vuelve a sí y se conoce en el ser humano, el arte, la religión y la filosofía.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Kant y Hegel',
          columnas: ['Kant', 'Hegel'],
          filas: [
            {aspecto: 'La cosa en sí', a: 'Existe, pero no se conoce.', b: 'No hay nada fuera de la razón.'},
            {aspecto: 'Corriente', a: 'Criticismo.', b: 'Idealismo absoluto.'},
            {aspecto: 'La razón', a: 'Tiene límites.', b: 'Es la realidad misma.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Dialéctica en la historia',
          situacion: '¿Cómo explicaría Hegel el paso del absolutismo a las repúblicas modernas?',
          explicacion: 'Tesis: el poder absoluto del rey. Antítesis: las revoluciones que lo niegan en nombre de la libertad. Síntesis: el Estado de derecho, que conserva el orden y suma la libertad de los ciudadanos. Sentido: para Hegel, la historia es el progreso de la conciencia de la libertad.',
        },
        {tipo: 'clave', texto: 'Hegel: idealismo absoluto. El Absoluto deviene como Idea, Naturaleza y Espíritu. Método dialéctico: tesis, antítesis y síntesis. La historia es el progreso de la libertad.'},
      ],
    },
  },

  'fil-siglo-xix': {
    abierto: true,
    minutos: {1: 11, 2: 9, 3: 9, 4: 9, 5: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Frente al optimismo racional de Hegel, Schopenhauer y Kierkegaard ponen en el centro lo irracional y lo individual: la voluntad ciega y el sufrimiento, en el primero; la existencia concreta, la angustia y la fe, en el segundo.'},
        {
          tipo: 'comparacion',
          titulo: 'Schopenhauer y Kierkegaard',
          columnas: ['Schopenhauer', 'Kierkegaard'],
          filas: [
            {aspecto: 'Lo esencial', a: 'Una voluntad ciega de vivir.', b: 'El individuo concreto y su existencia.'},
            {aspecto: 'Su crítica a Hegel', a: 'El mundo no es racional: es dolor.', b: 'El sistema olvida al individuo.'},
            {aspecto: 'La salida', a: 'El arte, la compasión y negar la voluntad.', b: 'El salto de la fe.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los estadios de Kierkegaard, en orden',
          puntos: [
            'Estético: vivir para el placer del momento.',
            'Ético: asumir deberes y compromisos.',
            'Religioso: la relación personal con Dios por la fe.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El péndulo del deseo',
          situacion: 'Un estudiante desea un celular nuevo; cuando lo tiene, a las semanas se aburre y desea otra cosa. ¿Cómo lo explica Schopenhauer?',
          explicacion: 'Voluntad: nos mueve un querer ciego que nunca se satisface. Péndulo: la vida oscila entre el dolor de desear y el aburrimiento de tener. Salida: la contemplación del arte, la compasión y la negación de la voluntad calman el sufrimiento.',
        },
        {tipo: 'clave', texto: 'Schopenhauer: el mundo es voluntad y representación; la vida es dolor; salida por el arte y la compasión. Kierkegaard: padre del existencialismo; angustia; estadios estético, ético y religioso; salto de fe.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El materialismo naturalista del siglo XIX, contrario al idealismo de Hegel, afirma que solo existe la materia y que todo, incluida la mente, se explica por leyes naturales. Se apoyó en los avances de la química, la fisiología y la teoría de la evolución de Darwin.'},
        {
          tipo: 'puntos',
          titulo: 'Sus representantes',
          puntos: [
            'Feuerbach: Dios es una proyección de los deseos humanos; «el hombre es lo que come».',
            'Büchner: en Fuerza y materia, todo se reduce a materia en movimiento.',
            'Haeckel: un monismo materialista apoyado en la evolución.',
            'Influencia de Darwin: la selección natural explica la diversidad de la vida sin un plan.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Idealismo y materialismo',
          columnas: ['Idealismo', 'Materialismo'],
          filas: [
            {aspecto: 'Lo primero', a: 'La idea o el espíritu.', b: 'La materia.'},
            {aspecto: 'La mente', a: 'Es la realidad fundamental.', b: 'Es producto del cerebro.'},
            {aspecto: 'Autor representativo', a: 'Hegel.', b: 'Büchner o Feuerbach.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El cerebro y el pensamiento',
          situacion: 'Carl Vogt escribió que el cerebro segrega el pensamiento como el hígado segrega la bilis. ¿Qué postura expresa?',
          explicacion: 'Postura: materialismo naturalista. Tesis: la mente no es un alma distinta del cuerpo, sino una función del cerebro. Crítica: reduce lo mental a lo físico; el materialismo dialéctico lo llamará «mecanicista» por olvidar la historia y la sociedad.',
        },
        {tipo: 'clave', texto: 'Materialismo naturalista (s. XIX): solo existe la materia; la mente es producto del cerebro. Feuerbach (Dios como proyección humana), Büchner, Vogt y Haeckel, con apoyo en la ciencia y en Darwin.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El positivismo, fundado por Auguste Comte (1798-1857), sostiene que solo vale el conocimiento positivo: el que se basa en hechos observables y en leyes comprobadas por la ciencia. Rechaza la metafísica y propone una ciencia de la sociedad, la sociología, para ordenar y hacer progresar a la humanidad.'},
        {
          tipo: 'puntos',
          titulo: 'La ley de los tres estadios, en orden',
          puntos: [
            'Teológico: los fenómenos se explican por la acción de dioses.',
            'Metafísico: se explican por fuerzas o esencias abstractas.',
            'Positivo: se explican por leyes basadas en la observación.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Estadio metafísico y estadio positivo',
          columnas: ['Estadio metafísico', 'Estadio positivo'],
          filas: [
            {aspecto: 'Pregunta', a: 'Por qué ocurre: su esencia.', b: 'Cómo ocurre: su ley.'},
            {aspecto: 'Explicación del rayo', a: 'Una fuerza oculta de la naturaleza.', b: 'Una descarga eléctrica entre las nubes y el suelo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Orden y progreso',
          situacion: 'La bandera de Brasil dice «Orden y progreso». ¿De dónde viene ese lema?',
          explicacion: 'Origen: es el lema positivista de Comte, muy influyente en América Latina en el siglo XIX. Orden: la sociedad debe organizarse según leyes científicas. Progreso: la ciencia y la técnica llevan a la humanidad hacia el bienestar.',
        },
        {tipo: 'clave', texto: 'Positivismo (Comte): solo vale el conocimiento basado en hechos y leyes científicas; rechaza la metafísica. Ley de los tres estadios: teológico, metafísico y positivo. Funda la sociología. Lema: orden y progreso.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El utilitarismo es una ética que juzga las acciones por sus consecuencias: una acción es buena si produce la mayor felicidad para el mayor número de personas. Sus autores son Jeremy Bentham y John Stuart Mill.'},
        {
          tipo: 'comparacion',
          titulo: 'Bentham y Mill',
          columnas: ['Bentham', 'Mill'],
          filas: [
            {aspecto: 'Los placeres', a: 'Todos valen igual; importa la cantidad.', b: 'Hay superiores e inferiores; importa la calidad.'},
            {aspecto: 'Su frase', a: '«La mayor felicidad del mayor número».', b: '«Mejor un Sócrates insatisfecho que un necio satisfecho».'},
            {aspecto: 'Otro aporte', a: 'El cálculo de placeres y dolores.', b: 'La defensa de la libertad individual y de los derechos de las mujeres.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Principio de utilidad: lo bueno es lo que aumenta la felicidad general.',
            'Consecuencialismo: se juzga la acción por sus resultados, no por la intención.',
            'Cálculo felicífico: medir los placeres y dolores que produce una acción.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El presupuesto escolar',
          situacion: 'Un colegio tiene dinero para una sola cosa: un laboratorio para todos o un viaje para diez estudiantes. ¿Qué elegiría un utilitarista?',
          explicacion: 'Criterio: la mayor felicidad para el mayor número. Cálculo: el laboratorio beneficia a todos durante años; el viaje, a pocos y por poco tiempo. Decisión: el laboratorio. Crítica: el utilitarismo podría sacrificar los derechos de una minoría si eso aumenta la felicidad total.',
        },
        {tipo: 'clave', texto: 'Utilitarismo: una acción es buena si produce la mayor felicidad para el mayor número (principio de utilidad). Bentham: cantidad de placer. Mill: calidad de los placeres y libertad individual.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Friedrich Nietzsche (1844-1900) critica toda la tradición occidental: la metafísica de Platón, la moral cristiana y la confianza ciega en la razón. Para él, la vida es lo fundamental y se expresa como voluntad de poder. Anuncia que «Dios ha muerto»: los valores absolutos perdieron su fundamento.'},
        {
          tipo: 'puntos',
          titulo: 'Ideas clave',
          puntos: [
            'Voluntad de poder: la fuerza de la vida que quiere crecer y crear.',
            'Muerte de Dios: caen los valores absolutos y llega el nihilismo.',
            'Superhombre: quien crea sus propios valores y afirma la vida.',
            'Eterno retorno: querer vivir la propia vida una y otra vez, tal como es.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Lo apolíneo y lo dionisíaco',
          columnas: ['Apolíneo', 'Dionisíaco'],
          filas: [
            {aspecto: 'Representa', a: 'El orden, la forma y la razón.', b: 'La pasión, el instinto y la vida.'},
            {aspecto: 'Dios griego', a: 'Apolo.', b: 'Dioniso.'},
            {aspecto: 'En el arte', a: 'La escultura y la medida.', b: 'La música y la embriaguez.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las tres transformaciones',
          situacion: 'En Así habló Zaratustra, el espíritu se transforma en camello, luego en león y al final en niño. ¿Qué significa?',
          explicacion: 'Camello: carga con los valores y deberes impuestos («tú debes»). León: se rebela y destruye esos valores («yo quiero»). Niño: crea valores nuevos con inocencia; es la imagen del superhombre.',
        },
        {tipo: 'clave', texto: 'Nietzsche: irracionalismo vitalista. La vida como voluntad de poder; «Dios ha muerto» y nihilismo; superhombre y eterno retorno; crítica a la moral de esclavos; lo apolíneo (de Apolo) y lo dionisíaco (de Dioniso).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const MO = 'fil-modernas';
const IL = 'fil-ilustracion';
const XI = 'fil-siglo-xix';

export const PREGUNTAS_MODERNA: Pregunta[] = [
  // ── Renacimiento
  q('fil-mo-01', `${MO}-1`, D, 1, 'El Renacimiento puso en el centro del pensamiento ____.', ['al ser humano (antropocentrismo)', 'a Dios (teocentrismo)', 'a la naturaleza sin el ser humano', 'a la tradición medieval'], 0, [
    'Correcto: es el humanismo renacentista.',
    'El teocentrismo es propio de la Edad Media.',
    'El centro fue el ser humano.',
    'El Renacimiento se apartó de la tradición medieval.',
  ], {formato: 'completamiento'}),
  q('fil-mo-02', `${MO}-1`, PP, 2, 'Maquiavelo, en El príncipe, sostiene que ____.', ['la política debe estudiarse como es, separada de la moral religiosa', 'el gobernante debe guiarse siempre por la moral cristiana', 'el poder pertenece al pueblo', 'la sociedad ideal es una isla sin propiedad privada'], 0, [
    'Correcto: es su realismo político.',
    'Maquiavelo separa la política de la moral.',
    'Su tema es cómo el príncipe conserva el poder.',
    'Esa es la Utopía de Tomás Moro.',
  ], {formato: 'completamiento'}),
  q('fil-mo-03', `${MO}-1`, PP, 2, 'Une cada autor con su obra o idea.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Pico-dignidad humana, Moro-Utopía, Erasmo-Elogio de la locura.',
    'Utopía es de Tomás Moro, no de Pico.',
    'El Elogio de la locura es de Erasmo.',
    'La dignidad humana es el tema de Pico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Pico della Mirandola', 'Tomás Moro', 'Erasmo de Rotterdam'], derecha: ['Elogio de la locura', 'Dignidad y libertad del ser humano', 'Utopía']}, solucion: [1, 2, 0]}),
  q('fil-mo-04', `${MO}-1`, PP, 1, 'Copérnico propuso un modelo del universo ____.', ['heliocéntrico', 'geocéntrico', 'sin movimiento', 'centrado en la Luna'], 0, [
    'Correcto: el Sol en el centro.',
    'El geocéntrico es el modelo de Ptolomeo.',
    'Su modelo explica los movimientos de los planetas.',
    'No hay modelo con la Luna en el centro.',
  ], {formato: 'completamiento'}),

  // ── Racionalismo
  q('fil-mo-05', `${MO}-2`, D, 1, 'La frase «pienso, luego existo» es de ____.', ['Descartes', 'Spinoza', 'Locke', 'Kant'], 0, [
    'Correcto: es la primera certeza de su duda metódica.',
    'Spinoza habló de Dios o la Naturaleza.',
    'Locke es empirista.',
    'Kant es posterior y criticista.',
  ], {formato: 'completamiento'}),
  q('fil-mo-06', `${MO}-2`, PP, 1, 'Para el racionalismo, la fuente principal del conocimiento es ____.', ['la razón', 'la experiencia sensible', 'la fe', 'la costumbre'], 0, [
    'Correcto: con ideas innatas y deducción.',
    'Eso afirma el empirismo.',
    'La fe no es la base del racionalismo.',
    'La costumbre es clave en Hume, un empirista.',
  ], {formato: 'completamiento'}),
  q('fil-mo-07', `${MO}-2`, PP, 2, 'Ordena las reglas del método de Descartes.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: evidencia, análisis, síntesis y enumeración.',
    'La evidencia es la primera regla.',
    'Primero se divide (análisis) y luego se compone (síntesis).',
    'La enumeración es la revisión final.',
  ], {formato: 'ordenamiento', elementos: ['Síntesis: ir de lo simple a lo complejo', 'Evidencia: aceptar solo lo claro y distinto', 'Enumeración: revisar todo', 'Análisis: dividir el problema'], solucion: [1, 3, 0, 2]}),
  q('fil-mo-08', `${MO}-2`, PP, 2, 'Spinoza identificó a Dios con ____.', ['la Naturaleza, la única sustancia', 'una mónada', 'la cosa en sí', 'el primer motor'], 0, [
    'Correcto: «Dios o la Naturaleza», un panteísmo.',
    'Las mónadas son de Leibniz.',
    'La cosa en sí es de Kant.',
    'El primer motor es de Aristóteles.',
  ], {formato: 'completamiento'}),

  // ── Empirismo
  q('fil-mo-09', `${MO}-3`, D, 1, 'Para Locke, al nacer la mente es ____.', ['una tabla rasa', 'un conjunto de ideas innatas', 'una mónada', 'una sustancia divina'], 0, [
    'Correcto: todo lo escribe la experiencia.',
    'Las ideas innatas las defiende el racionalismo.',
    'La mónada es de Leibniz.',
    'Locke no la describe así.',
  ], {formato: 'completamiento'}),
  q('fil-mo-10', `${MO}-3`, PP, 1, '«Ser es ser percibido» es la tesis de ____.', ['Berkeley', 'Hume', 'Locke', 'Descartes'], 0, [
    'Correcto: solo existen las mentes y sus ideas.',
    'Hume criticó la causalidad.',
    'Locke habló de la tabla rasa.',
    'Descartes es racionalista.',
  ], {formato: 'completamiento'}),
  q('fil-mo-11', `${MO}-3`, PP, 2, 'Hume sostuvo que la idea de causa y efecto se basa en ____.', ['la costumbre de ver hechos que se repiten', 'una verdad innata', 'la iluminación divina', 'una deducción matemática'], 0, [
    'Correcto: no vemos la conexión necesaria.',
    'Hume niega las ideas innatas.',
    'La iluminación es de San Agustín.',
    'La causalidad no se deduce como la matemática.',
  ], {formato: 'completamiento'}),
  q('fil-mo-12', `${MO}-3`, PP, 2, '¿Cuáles son filósofos empiristas?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: Locke, Hume y Berkeley.',
    'Leibniz es racionalista.',
    'Leibniz es racionalista.',
    'Leibniz es racionalista y faltan Hume y Berkeley.',
  ], {formato: 'seleccion', elementos: ['Locke', 'Leibniz', 'Hume', 'Berkeley'], solucion: [0, 2, 3]}),

  // ── Ilustración
  q('fil-il-01', `${IL}-1`, D, 1, 'Montesquieu propuso ____.', ['la división de poderes: ejecutivo, legislativo y judicial', 'el contrato social y la voluntad general', 'la tolerancia religiosa', 'la Enciclopedia'], 0, [
    'Correcto: en El espíritu de las leyes.',
    'Eso es de Rousseau.',
    'Eso lo defendió Voltaire.',
    'La Enciclopedia la dirigieron Diderot y D’Alembert.',
  ], {formato: 'completamiento'}),
  q('fil-il-02', `${IL}-1`, PP, 1, 'Para Rousseau, el ser humano ____.', ['es bueno por naturaleza y la sociedad lo corrompe', 'es un lobo para el hombre', 'nace con ideas innatas', 'debe obedecer al rey absoluto'], 0, [
    'Correcto: es la idea del «buen salvaje».',
    'Esa es la visión de Hobbes.',
    'No es su tesis central.',
    'Rousseau defendió la soberanía del pueblo.',
  ], {formato: 'completamiento'}),
  q('fil-il-03', `${IL}-1`, PP, 1, 'El lema de la Ilustración, «sapere aude», significa ____.', ['atrévete a saber', 'conócete a ti mismo', 'solo sé que no sé nada', 'pienso, luego existo'], 0, [
    'Correcto: atrévete a usar tu propia razón.',
    'Es la frase de Delfos que siguió Sócrates.',
    'Es una frase atribuida a Sócrates.',
    'Es la frase de Descartes.',
  ], {formato: 'completamiento'}),
  q('fil-il-04', `${IL}-1`, PP, 2, 'Une cada pensador ilustrado con su idea.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Montesquieu-división de poderes, Rousseau-contrato social, Voltaire-tolerancia.',
    'El contrato social es de Rousseau.',
    'La tolerancia religiosa es de Voltaire.',
    'La división de poderes es de Montesquieu.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Montesquieu', 'Rousseau', 'Voltaire'], derecha: ['Contrato social y voluntad general', 'Tolerancia religiosa', 'División de poderes']}, solucion: [2, 0, 1]}),

  // ── Kant
  q('fil-il-05', `${IL}-2`, D, 2, 'Para Kant, lo único que podemos conocer es ____.', ['el fenómeno, la cosa tal como se nos aparece', 'el noúmeno o cosa en sí', 'el Absoluto', 'las Ideas eternas'], 0, [
    'Correcto: el conocimiento tiene límites.',
    'La cosa en sí se puede pensar, pero no conocer.',
    'El Absoluto es de Hegel.',
    'Las Ideas son de Platón.',
  ], {formato: 'completamiento'}),
  q('fil-il-06', `${IL}-2`, PP, 2, 'El imperativo categórico de Kant manda ____.', ['obrar según una máxima que puedas querer como ley universal', 'buscar la mayor felicidad del mayor número', 'seguir el placer moderado', 'obedecer las costumbres de la sociedad'], 0, [
    'Correcto: es un deber incondicional.',
    'Eso es el utilitarismo.',
    'Eso es el epicureísmo.',
    'Para Kant la moral nace de la razón autónoma.',
  ], {formato: 'completamiento'}),
  q('fil-il-07', `${IL}-2`, PP, 2, 'Kant llamó «giro copernicano» a la idea de que ____.', ['el objeto se adapta a las formas del sujeto', 'la Tierra gira alrededor del Sol', 'el sujeto copia al objeto', 'todo conocimiento es innato'], 0, [
    'Correcto: el sujeto pone las formas a priori.',
    'Es la tesis astronómica de Copérnico, que Kant usa como imagen.',
    'Kant invierte justamente esa idea.',
    'Kant dice que el conocimiento empieza con la experiencia.',
  ], {formato: 'completamiento'}),
  q('fil-il-08', `${IL}-2`, PP, 2, 'Para Kant, el espacio y el tiempo son ____.', ['formas a priori de la sensibilidad', 'cosas en sí', 'ideas que Dios pone en la mente', 'conceptos sacados de la experiencia'], 0, [
    'Correcto: el sujeto ordena con ellas lo que percibe.',
    'No son cosas en sí.',
    'No los explica por Dios.',
    'Son anteriores a la experiencia.',
  ], {formato: 'completamiento'}),

  // ── Hegel
  q('fil-il-09', `${IL}-3`, D, 1, 'El método de Hegel, que avanza por tesis, antítesis y síntesis, se llama ____.', ['dialéctico', 'mayéutico', 'deductivo', 'fenomenológico'], 0, [
    'Correcto: la realidad avanza por contradicción y superación.',
    'La mayéutica es de Sócrates.',
    'El método deductivo es propio del racionalismo.',
    'La fenomenología es de Husserl.',
  ], {formato: 'completamiento'}),
  q('fil-il-10', `${IL}-3`, PP, 1, 'Ordena los momentos de la dialéctica de Hegel.', ['2, 3, 1', '3, 2, 1', '1, 2, 3', '2, 1, 3'], 0, [
    'Correcto: tesis, antítesis y síntesis.',
    'La tesis va primero.',
    'La síntesis es el último momento.',
    'La antítesis va antes que la síntesis.',
  ], {formato: 'ordenamiento', elementos: ['Síntesis', 'Tesis', 'Antítesis'], solucion: [1, 2, 0]}),
  q('fil-il-11', `${IL}-3`, PP, 2, 'Para Hegel, la realidad es el despliegue de ____.', ['el Absoluto, la Idea o Espíritu', 'la materia en movimiento', 'la voluntad ciega', 'las impresiones de los sentidos'], 0, [
    'Correcto: es su idealismo absoluto.',
    'Eso afirma el materialismo.',
    'Esa es la tesis de Schopenhauer.',
    'Eso es empirismo.',
  ], {formato: 'completamiento'}),
  q('fil-il-12', `${IL}-3`, PP, 2, 'La frase «todo lo real es racional y todo lo racional es real» expresa el ____ de Hegel.', ['idealismo absoluto', 'empirismo', 'escepticismo', 'materialismo'], 0, [
    'Correcto: razón y realidad coinciden.',
    'El empirismo parte de la experiencia.',
    'Hegel confía plenamente en la razón.',
    'Para Hegel lo primero es la Idea, no la materia.',
  ], {formato: 'completamiento'}),

  // ── Schopenhauer y Kierkegaard
  q('fil-xi-01', `${XI}-1`, D, 2, 'Para Schopenhauer, la esencia del mundo es ____.', ['una voluntad ciega e irracional', 'la Idea absoluta', 'la materia en movimiento', 'el número'], 0, [
    'Correcto: una fuerza que siempre quiere y nunca se satisface.',
    'Esa es la tesis de Hegel, a quien critica.',
    'Eso es materialismo.',
    'Esa es la tesis pitagórica.',
  ], {formato: 'completamiento'}),
  q('fil-xi-02', `${XI}-1`, PP, 1, 'Kierkegaard es considerado el padre del ____.', ['existencialismo', 'positivismo', 'utilitarismo', 'idealismo'], 0, [
    'Correcto: puso en el centro la existencia individual y la angustia.',
    'El positivismo lo fundó Comte.',
    'El utilitarismo es de Bentham y Mill.',
    'Criticó el idealismo de Hegel.',
  ], {formato: 'completamiento'}),
  q('fil-xi-03', `${XI}-1`, PP, 2, 'Ordena los estadios de la existencia según Kierkegaard.', ['3, 1, 2', '1, 3, 2', '3, 2, 1', '1, 2, 3'], 0, [
    'Correcto: estético, ético y religioso.',
    'El estadio estético es el primero.',
    'El ético va antes que el religioso.',
    'El estético va antes que el ético.',
  ], {formato: 'ordenamiento', elementos: ['Ético', 'Religioso', 'Estético'], solucion: [2, 0, 1]}),
  q('fil-xi-04', `${XI}-1`, PP, 1, 'Según Schopenhauer, una forma de calmar el sufrimiento es ____.', ['la contemplación del arte y la compasión', 'buscar más placeres', 'seguir la dialéctica', 'obedecer al Estado'], 0, [
    'Correcto: suspenden por momentos la voluntad.',
    'Más deseos traen más dolor.',
    'La dialéctica es de Hegel.',
    'No es su propuesta.',
  ], {formato: 'completamiento'}),

  // ── Materialismo naturalista
  q('fil-xi-05', `${XI}-2`, D, 1, 'El materialismo naturalista sostiene que ____.', ['solo existe la materia y la mente es producto del cerebro', 'la Idea es lo primero', 'el alma es independiente del cuerpo', 'Dios es la única sustancia'], 0, [
    'Correcto: todo se explica por leyes naturales.',
    'Esa es la tesis idealista.',
    'Eso es dualismo.',
    'Esa es la tesis de Spinoza.',
  ], {formato: 'completamiento'}),
  q('fil-xi-06', `${XI}-2`, PP, 2, 'Feuerbach afirmó que Dios es ____.', ['una proyección de los deseos humanos', 'la única sustancia', 'el primer motor', 'la Idea absoluta'], 0, [
    'Correcto: el ser humano pone en Dios sus propias cualidades.',
    'Es la tesis de Spinoza.',
    'Es la tesis de Aristóteles.',
    'Es la tesis de Hegel.',
  ], {formato: 'completamiento'}),
  q('fil-xi-07', `${XI}-2`, PP, 1, 'El materialismo naturalista se apoyó sobre todo en ____.', ['los avances de las ciencias naturales y la teoría de la evolución', 'la revelación religiosa', 'la intuición mística', 'la tradición escolástica'], 0, [
    'Correcto: química, fisiología y Darwin.',
    'Rechazaba las explicaciones religiosas.',
    'Confiaba en la ciencia, no en la mística.',
    'Se oponía a la tradición escolástica.',
  ], {formato: 'completamiento'}),
  q('fil-xi-19', `${XI}-2`, PP, 1, 'Para Büchner, en Fuerza y materia, toda la realidad se reduce a ____.', ['materia en movimiento', 'ideas eternas', 'una voluntad ciega', 'el Espíritu absoluto'], 0, [
    'Correcto: es la tesis del materialismo naturalista.',
    'Las ideas eternas son de Platón.',
    'La voluntad ciega es de Schopenhauer.',
    'El Espíritu absoluto es de Hegel.',
  ], {formato: 'completamiento'}),

  // ── Positivismo
  q('fil-xi-08', `${XI}-3`, D, 1, 'El fundador del positivismo es ____.', ['Auguste Comte', 'John Stuart Mill', 'Karl Marx', 'Friedrich Nietzsche'], 0, [
    'Correcto: también fundó la sociología.',
    'Mill fue utilitarista, aunque cercano al positivismo.',
    'Marx fundó el materialismo dialéctico.',
    'Nietzsche es vitalista.',
  ], {formato: 'completamiento'}),
  q('fil-xi-09', `${XI}-3`, PP, 2, 'Ordena los estadios de la humanidad según Comte.', ['3, 1, 2', '1, 3, 2', '2, 3, 1', '3, 2, 1'], 0, [
    'Correcto: teológico, metafísico y positivo.',
    'El teológico es el primero.',
    'El positivo es el último.',
    'El metafísico va antes que el positivo.',
  ], {formato: 'ordenamiento', elementos: ['Metafísico', 'Positivo', 'Teológico'], solucion: [2, 0, 1]}),
  q('fil-xi-10', `${XI}-3`, PP, 1, 'El positivismo rechaza ____.', ['la metafísica, porque no se basa en hechos observables', 'la ciencia', 'la observación', 'las leyes naturales'], 0, [
    'Correcto: solo acepta el conocimiento comprobable.',
    'Confía plenamente en la ciencia.',
    'La observación es su base.',
    'Busca justamente leyes.',
  ], {formato: 'completamiento'}),
  q('fil-xi-11', `${XI}-3`, PP, 1, 'El lema positivista que aparece en la bandera de Brasil es ____.', ['orden y progreso', 'libertad, igualdad y fraternidad', 'atrévete a saber', 'pienso, luego existo'], 0, [
    'Correcto: viene de Comte.',
    'Es el lema de la Revolución francesa.',
    'Es el lema de la Ilustración.',
    'Es la frase de Descartes.',
  ], {formato: 'completamiento'}),

  // ── Utilitarismo
  q('fil-xi-12', `${XI}-4`, D, 1, 'Para el utilitarismo, una acción es buena si ____.', ['produce la mayor felicidad para el mayor número', 'cumple el deber sin importar las consecuencias', 'sigue la voluntad de Dios', 'la elige libremente el individuo'], 0, [
    'Correcto: es el principio de utilidad.',
    'Esa es la ética del deber de Kant.',
    'Es una ética heterónoma religiosa.',
    'La libertad importa, pero el criterio es la felicidad general.',
  ], {formato: 'completamiento'}),
  q('fil-xi-13', `${XI}-4`, PP, 2, 'A diferencia de Bentham, Mill sostuvo que ____.', ['hay placeres de mayor calidad que otros', 'todos los placeres valen igual', 'el placer es malo', 'la felicidad no importa'], 0, [
    'Correcto: los placeres intelectuales valen más.',
    'Esa es la postura de Bentham.',
    'Para los dos el placer es bueno.',
    'La felicidad es el criterio de ambos.',
  ], {formato: 'completamiento'}),
  q('fil-xi-14', `${XI}-4`, PP, 2, 'El utilitarismo es una ética consecuencialista porque ____.', ['juzga las acciones por sus resultados', 'juzga las acciones por la intención', 'se basa en mandatos religiosos', 'rechaza la felicidad como fin'], 0, [
    'Correcto: importan las consecuencias.',
    'La intención es central en Kant.',
    'No es una ética religiosa.',
    'La felicidad es su fin.',
  ], {formato: 'completamiento'}),
  q('fil-xi-20', `${XI}-4`, PP, 1, 'Según el principio de utilidad de Bentham, una ley es buena si ____.', ['aumenta la felicidad del mayor número', 'la manda el rey', 'sigue la tradición', 'el legislador tiene buena intención'], 0, [
    'Correcto: se juzga por sus consecuencias sobre la felicidad general.',
    'La autoridad no es el criterio utilitarista.',
    'La tradición no es el criterio.',
    'El utilitarismo mira los resultados, no la intención.',
  ], {formato: 'completamiento'}),

  // ── Nietzsche
  q('fil-xi-15', `${XI}-5`, D, 1, 'La frase «Dios ha muerto» es de ____.', ['Nietzsche', 'Kierkegaard', 'Comte', 'Hegel'], 0, [
    'Correcto: anuncia la caída de los valores absolutos.',
    'Kierkegaard defendió la fe.',
    'Comte hablaba de estadios.',
    'Hegel era idealista.',
  ], {formato: 'completamiento'}),
  q('fil-xi-16', `${XI}-5`, PP, 1, 'Para Nietzsche, el superhombre es ____.', ['quien crea sus propios valores y afirma la vida', 'un ser con poderes sobrenaturales', 'el que obedece la moral tradicional', 'el gobernante filósofo'], 0, [
    'Correcto: supera el nihilismo creando valores.',
    'No tiene un sentido sobrenatural.',
    'Es justamente lo contrario.',
    'El gobernante filósofo es de Platón.',
  ], {formato: 'completamiento'}),
  q('fil-xi-17', `${XI}-5`, PP, 2, 'Une cada concepto de Nietzsche con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: voluntad de poder-fuerza de la vida, eterno retorno-vivir de nuevo, nihilismo-pérdida de valores.',
    'El eterno retorno no es la fuerza de la vida.',
    'La voluntad de poder no es el nihilismo.',
    'El eterno retorno no es la pérdida de valores.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Voluntad de poder', 'Eterno retorno', 'Nihilismo'], derecha: ['Pérdida del sentido de los valores absolutos', 'Fuerza de la vida que quiere crecer', 'Querer vivir la propia vida una y otra vez']}, solucion: [1, 2, 0]}),
  q('fil-xi-18', `${XI}-5`, PP, 2, 'Nietzsche llamó «dionisíaco» a ____.', ['lo instintivo, la pasión y la vida', 'el orden y la razón', 'la moral cristiana', 'la ciencia positiva'], 0, [
    'Correcto: frente a lo apolíneo.',
    'Eso es lo apolíneo.',
    'La criticó como moral de esclavos.',
    'No es lo dionisíaco.',
  ], {formato: 'completamiento'}),
];
