import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Filosofía (Bachillerato) · Unidad «Filosofía antigua y medieval» (ficha 4.2.1, págs. 5 y 6).

export const LECCIONES_ANTIGUA: Record<string, TemaAbierto> = {
  'fil-origen': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La filosofía nace en Grecia hacia el siglo VI a. C., en las colonias jonias de Asia Menor. Es el paso del mito al logos: explicar el mundo con razones que se pueden discutir y no con relatos sobre dioses. Su primera pregunta fue por el arjé, el principio del que están hechas todas las cosas.'},
        {
          tipo: 'puntos',
          titulo: 'Condiciones que hicieron posible la filosofía',
          puntos: [
            'Comercio y colonias: el contacto con otros pueblos mostró que los mitos cambiaban de un lugar a otro.',
            'Ocio: una clase con tiempo libre podía dedicarse a pensar.',
            'La polis: la discusión pública acostumbró a dar razones y a debatir.',
            'Escritura alfabética: permitió fijar, criticar y transmitir las ideas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mito y logos',
          columnas: ['Mito', 'Logos'],
          filas: [
            {aspecto: 'Explica el mundo con', a: 'Relatos sobre dioses y héroes.', b: 'Razones y argumentos.'},
            {aspecto: 'Su autoridad viene de', a: 'La tradición y la fe.', b: 'La demostración y el debate.'},
            {aspecto: 'Ante la crítica', a: 'Se acepta sin discutir.', b: 'Se discute y se corrige.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Por qué truena',
          situacion: 'Un estudiante pregunta por qué truena. Un relato antiguo responde que Zeus está enojado; los primeros filósofos decían que el viento encerrado en las nubes las rompe. ¿Cuál es la diferencia?',
          explicacion: 'Mito: atribuye el trueno a la voluntad de un dios y no se puede comprobar. Logos: busca una causa natural y la explica con razones que otros pueden discutir, aunque luego resulte equivocada. Clave: la filosofía nace cuando se prefiere la segunda forma de explicar.',
        },
        {tipo: 'clave', texto: 'La filosofía nace en Jonia, en el siglo VI a. C., como paso del mito al logos. Su primera pregunta fue por el arjé. Tales de Mileto es considerado el primer filósofo; «filosofía» significa amor a la sabiduría.'},
      ],
    },
  },

  'fil-presocraticos': {
    abierto: true,
    minutos: {1: 8, 2: 10, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La escuela jónica, o de Mileto, es la primera escuela filosófica (siglo VI a. C.). Sus pensadores buscaron el arjé: un único principio material del que salen todas las cosas y al que vuelven. Por eso se los llama físicos o filósofos de la naturaleza (physis).'},
        {
          tipo: 'puntos',
          titulo: 'El arjé de cada milesio',
          puntos: [
            'Tales: el agua, porque todo lo vivo necesita humedad.',
            'Anaximandro: el ápeiron, lo indeterminado e infinito.',
            'Anaxímenes: el aire, que al condensarse y enrarecerse forma todas las cosas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tales y Anaximandro',
          columnas: ['Tales', 'Anaximandro'],
          filas: [
            {aspecto: 'Arjé', a: 'El agua.', b: 'El ápeiron.'},
            {aspecto: 'Tipo de principio', a: 'Un elemento que se ve.', b: 'Algo indeterminado, que no se ve.'},
            {aspecto: 'Otro aporte', a: 'Predijo un eclipse de sol.', b: 'Propuso que los primeros seres vivos nacieron en el agua.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El agua de Tales',
          situacion: 'Tales afirmó que todo es agua. ¿Por qué esa idea, aunque sea falsa, es filosofía y no mito?',
          explicacion: 'Busca un principio: una sola sustancia que explique la diversidad de las cosas. Usa la observación: el agua está en los seres vivos y en los alimentos, y cambia de estado. Deja de lado a los dioses: es una explicación natural que otros pueden discutir, como hizo su discípulo Anaximandro.',
        },
        {tipo: 'clave', texto: 'Escuela jónica o de Mileto: buscan el arjé material. Tales, el agua; Anaximandro, el ápeiron; Anaxímenes, el aire. Son los primeros filósofos de la naturaleza (physis).'},
      ],
      2: [
        {tipo: 'texto', texto: 'El monismo explica toda la realidad con un solo principio. Además de los milesios, destacan Heráclito, que ve el mundo en cambio constante; los pitagóricos, que ven en el número la esencia de las cosas; y Parménides, que niega el cambio y afirma que el ser es uno e inmóvil.'},
        {
          tipo: 'comparacion',
          titulo: 'Heráclito y Parménides',
          columnas: ['Heráclito', 'Parménides'],
          filas: [
            {aspecto: 'La realidad', a: 'Todo fluye: cambio constante (devenir).', b: 'El ser es uno, eterno e inmóvil.'},
            {aspecto: 'El cambio', a: 'Es lo real; nace de la lucha de contrarios.', b: 'Es una ilusión de los sentidos.'},
            {aspecto: 'Su frase', a: '«Nadie se baña dos veces en el mismo río».', b: '«El ser es y el no ser no es».'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Otros monistas',
          puntos: [
            'Pitágoras: el número es el principio de todas las cosas; el universo es armonía.',
            'Jenófanes: criticó a los dioses con forma humana y es considerado fundador de la escuela de Elea.',
            'Zenón de Elea: defendió a Parménides con paradojas, como la de Aquiles y la tortuga.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Aquiles y la tortuga',
          situacion: 'Zenón dice que el veloz Aquiles nunca alcanza a una tortuga que sale con ventaja: cuando llega a donde estaba la tortuga, ella ya avanzó un poco más, y así sin fin. ¿Qué quería probar?',
          explicacion: 'Propósito: defender a Parménides mostrando que el movimiento lleva a contradicciones. Razonamiento: divide el camino en infinitas partes y concluye que nunca se termina de recorrer. Lección: los sentidos dicen que Aquiles gana, pero Zenón pide confiar solo en la razón.',
        },
        {tipo: 'clave', texto: 'Heráclito: todo fluye, el fuego y el logos. Pitágoras: el número. Parménides: el ser es uno e inmóvil; el cambio es apariencia. Zenón: paradojas contra el movimiento.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los pluralistas intentan conciliar a Heráclito y a Parménides: aceptan que el ser no nace ni muere, pero explican el cambio como mezcla y separación de varios principios. Por eso no hay un solo arjé, sino muchos.'},
        {
          tipo: 'puntos',
          titulo: 'Los principios de cada pluralista',
          puntos: [
            'Empédocles: cuatro raíces (agua, aire, tierra y fuego) movidas por el Amor y el Odio.',
            'Anaxágoras: infinitas semillas (homeomerías) ordenadas por el Nous, una inteligencia.',
            'Leucipo y Demócrito: infinitos átomos indivisibles que se mueven en el vacío.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Empédocles y Demócrito',
          columnas: ['Empédocles', 'Demócrito'],
          filas: [
            {aspecto: 'Principios', a: 'Cuatro elementos o raíces.', b: 'Infinitos átomos.'},
            {aspecto: 'Qué los mueve', a: 'El Amor, que une, y el Odio, que separa.', b: 'Su propio movimiento en el vacío.'},
            {aspecto: 'El cambio es', a: 'Mezcla y separación de las raíces.', b: 'Unión y separación de átomos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La madera que arde',
          situacion: 'Cuando la madera arde, parece que desaparece. ¿Cómo lo explicaría Demócrito?',
          explicacion: 'Nada se destruye: los átomos son eternos e indivisibles. Lo que cambia es su unión: los átomos de la madera se separan y forman humo y ceniza. Así Demócrito acepta el cambio sin contradecir a Parménides: nada sale de la nada.',
        },
        {tipo: 'clave', texto: 'Pluralistas: varios principios. Empédocles, cuatro raíces con Amor y Odio; Anaxágoras, semillas y Nous; Leucipo y Demócrito, átomos y vacío.'},
      ],
    },
  },

  'fil-clasica': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 12, 4: 12},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En la Atenas democrática del siglo V a. C., los sofistas fueron maestros que enseñaban, por un pago, el arte de hablar y convencer (retórica) para triunfar en la asamblea y en los tribunales. Cambiaron la pregunta por la naturaleza por la pregunta por el ser humano y la sociedad.'},
        {
          tipo: 'puntos',
          titulo: 'Sus postulados',
          puntos: [
            'Relativismo: no hay verdades absolutas; dependen de cada persona o ciudad.',
            'Protágoras: «el hombre es la medida de todas las cosas».',
            'Gorgias: nada existe; si existiera, no se podría conocer ni comunicar.',
            'Convencionalismo: las leyes (nomos) son acuerdos humanos y no naturaleza (physis).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Sofistas y Sócrates',
          columnas: ['Sofistas', 'Sócrates'],
          filas: [
            {aspecto: 'La verdad', a: 'Es relativa a cada persona.', b: 'Existe y se busca dialogando.'},
            {aspecto: 'La enseñanza', a: 'Cobraban por enseñar retórica.', b: 'No cobraba y decía no saber.'},
            {aspecto: 'El fin del diálogo', a: 'Convencer y ganar.', b: 'Llegar a la definición verdadera.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El hombre es la medida',
          situacion: 'El mismo viento le parece frío a una persona y tibio a otra. ¿Qué diría Protágoras?',
          explicacion: 'Postulado: el hombre es la medida de todas las cosas. Aplicación: para la primera el viento es frío y para la segunda es tibio, y las dos tienen razón. Consecuencia: es un relativismo, porque no hay una verdad que valga para todos; Sócrates y Platón lo criticarán.',
        },
        {tipo: 'clave', texto: 'Sofistas (s. V a. C.): maestros de retórica que cobraban. Relativismo de Protágoras, escepticismo de Gorgias y distinción entre ley (nomos) y naturaleza (physis).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Sócrates (470-399 a. C.) no escribió nada: lo conocemos sobre todo por Platón. Buscó definiciones universales de las virtudes, como qué es la justicia o el valor, dialogando en la plaza. Fue condenado a beber cicuta, acusado de corromper a los jóvenes y de no creer en los dioses de la ciudad.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos del método socrático, en orden',
          puntos: [
            'Ironía: fingir ignorancia y preguntar para mostrar que el otro no sabe lo que cree saber.',
            'Mayéutica: con nuevas preguntas, ayudar al otro a «dar a luz» la verdad que lleva dentro.',
            'Definición: llegar al concepto universal de la virtud estudiada.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Su ética',
          puntos: [
            'Intelectualismo moral: quien conoce el bien lo practica; el mal es ignorancia.',
            'Conócete a ti mismo: la frase del templo de Delfos que guía su búsqueda.',
            'Solo sé que no sé nada: reconocer la propia ignorancia es el inicio del saber.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Qué es la valentía',
          situacion: 'Un estudiante dice que valiente es quien nunca huye. Sócrates le pregunta si es cobarde un soldado que se retira para salvar a su tropa. ¿Qué está haciendo?',
          explicacion: 'Ironía: no le da la respuesta; con un contraejemplo muestra que la definición falla. Mayéutica: lo invita a buscar una definición mejor, que valga para todos los casos. Meta: llegar a qué es la valentía en sí, una definición universal.',
        },
        {tipo: 'clave', texto: 'Método socrático: ironía (descubrir la ignorancia) y mayéutica (dar a luz la verdad) para llegar a definiciones universales. Intelectualismo moral: conocer el bien es hacerlo. «Conócete a ti mismo».'},
      ],
      3: [
        {tipo: 'texto', texto: 'Platón (427-347 a. C.), discípulo de Sócrates, fundó la Academia. Divide la realidad en dos mundos: el sensible, cambiante, que vemos con los sentidos, y el inteligible, de las Ideas, eterno y perfecto, que solo capta la razón. Las cosas son copias imperfectas de las Ideas; la más alta es la Idea del Bien.'},
        {
          tipo: 'comparacion',
          titulo: 'Los dos mundos',
          columnas: ['Mundo sensible', 'Mundo inteligible'],
          filas: [
            {aspecto: 'Qué hay en él', a: 'Cosas materiales y cambiantes.', b: 'Ideas eternas e inmutables.'},
            {aspecto: 'Cómo se conoce', a: 'Con los sentidos: es opinión (doxa).', b: 'Con la razón: es ciencia (episteme).'},
            {aspecto: 'En el mito de la caverna', a: 'Las sombras del fondo de la cueva.', b: 'El exterior iluminado por el sol.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Antropología, ética y política',
          puntos: [
            'Dualismo: el ser humano es un alma inmortal encerrada en un cuerpo.',
            'Partes del alma: racional, irascible y concupiscible, cada una con su virtud.',
            'Reminiscencia: conocer es recordar las Ideas que el alma vio antes de nacer.',
            'Estado ideal: gobiernan los filósofos; la justicia es la armonía entre las clases.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El mito de la caverna',
          situacion: 'En La República, unos prisioneros encadenados desde niños solo ven sombras en la pared y creen que son la realidad. Uno se libera, sale y ve el sol. ¿Qué significa?',
          explicacion: 'Las sombras: el mundo sensible y la opinión. La salida: la educación, que lleva del engaño al conocimiento. El sol: la Idea del Bien, que permite ver todo lo demás. El regreso: el filósofo vuelve a liberar a los demás, aunque se burlen de él.',
        },
        {tipo: 'clave', texto: 'Platón: mundo sensible y mundo inteligible; las Ideas son la verdadera realidad. Conocer es recordar (reminiscencia). Alma racional, irascible y concupiscible. Gobiernan los filósofos; la justicia es armonía.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Aristóteles (384-322 a. C.), discípulo de Platón y maestro de Alejandro Magno, fundó el Liceo. Rechaza el mundo separado de las Ideas: la esencia está en las cosas mismas, compuestas de materia y forma, que pasan de la potencia al acto. Creó la lógica como instrumento de la ciencia y estudió física, biología, ética y política.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro causas',
          puntos: [
            'Causa material: de qué está hecho algo, como el mármol de una estatua.',
            'Causa formal: qué es, su forma o esencia, como la figura de la estatua.',
            'Causa eficiente: quién o qué lo produce, como el escultor.',
            'Causa final: para qué existe, como honrar a un héroe.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Platón y Aristóteles',
          columnas: ['Platón', 'Aristóteles'],
          filas: [
            {aspecto: 'Dónde está la esencia', a: 'En el mundo de las Ideas, separado.', b: 'En las cosas mismas, como forma.'},
            {aspecto: 'Cómo se conoce', a: 'Recordando con la razón.', b: 'Partiendo de los sentidos y abstrayendo.'},
            {aspecto: 'La ética', a: 'Contemplar la Idea del Bien.', b: 'La felicidad, con la virtud del término medio.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El término medio',
          situacion: 'Ante un problema, un estudiante duda entre lanzarse sin pensar o no hacer nada por miedo. ¿Qué le diría Aristóteles?',
          explicacion: 'Virtud: es un hábito que se adquiere practicando. Término medio: la valentía está entre dos vicios, la temeridad (exceso) y la cobardía (defecto). Fin: actuar así lleva a la felicidad (eudaimonía), el fin último del ser humano, que es un animal político y se realiza en la polis.',
        },
        {tipo: 'clave', texto: 'Aristóteles: la esencia está en las cosas (materia y forma; potencia y acto); primer motor inmóvil. Cuatro causas: material, formal, eficiente y final. Ética: felicidad y virtud como término medio. Lógica: el silogismo.'},
      ],
    },
  },

  'fil-helenistica': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Tras la muerte de Alejandro Magno (323 a. C.), las polis pierden su independencia. La filosofía helenística ya no busca el Estado ideal, sino cómo ser feliz y vivir en paz interior en un mundo incierto. Sus tres grandes escuelas son el epicureísmo, el estoicismo y el escepticismo.'},
        {
          tipo: 'puntos',
          titulo: 'Las tres escuelas',
          puntos: [
            'Epicureísmo: la felicidad es el placer moderado y la ausencia de dolor; la fundó Epicuro.',
            'Estoicismo: vivir según la naturaleza y la razón, aceptando lo que no depende de uno; lo fundó Zenón de Citio.',
            'Escepticismo: suspender el juicio (epojé) porque no se alcanza la verdad; lo fundó Pirrón.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Epicureísmo y estoicismo',
          columnas: ['Epicureísmo', 'Estoicismo'],
          filas: [
            {aspecto: 'El bien supremo', a: 'El placer moderado y la ausencia de dolor.', b: 'La virtud: vivir según la razón.'},
            {aspecto: 'Su ideal', a: 'Ataraxia: serenidad del alma.', b: 'Apatía: no dejarse dominar por las pasiones.'},
            {aspecto: 'Ante la muerte', a: 'No es nada: cuando ella está, yo no estoy.', b: 'Aceptarla como parte del orden natural.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El cuádruple remedio',
          situacion: 'Un estudiante vive con miedo: a los dioses, a la muerte, a no conseguir lo que desea y al dolor. ¿Qué le recetaría Epicuro?',
          explicacion: 'Los dioses: no se ocupan de los humanos, así que no hay que temerlos. La muerte: no es nada para nosotros, porque cuando llega ya no sentimos. El bien: lo necesario es fácil de conseguir. El dolor: el intenso es breve y el largo es leve.',
        },
        {tipo: 'clave', texto: 'Helenismo: buscar la felicidad y la paz interior. Epicuro: placer moderado y ataraxia. Estoicos: virtud, vivir según la razón y apatía. Pirrón: escepticismo y suspensión del juicio (epojé).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Roma no creó grandes sistemas: adoptó la filosofía griega, sobre todo el estoicismo, y la volvió práctica, orientada a la ética, el derecho y la vida pública. Fue una filosofía ecléctica, que tomaba lo útil de varias escuelas.'},
        {
          tipo: 'puntos',
          titulo: 'Los filósofos romanos',
          puntos: [
            'Séneca: estoico, consejero de Nerón; escribió sobre la brevedad de la vida y el dominio de las pasiones.',
            'Epicteto: esclavo liberado; enseñó a distinguir lo que depende de nosotros de lo que no.',
            'Marco Aurelio: emperador estoico; escribió las Meditaciones.',
            'Cicerón: orador ecléctico; difundió la filosofía griega en latín y defendió la ley natural.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Epicteto y Marco Aurelio',
          columnas: ['Epicteto', 'Marco Aurelio'],
          filas: [
            {aspecto: 'Origen social', a: 'Esclavo liberado.', b: 'Emperador de Roma.'},
            {aspecto: 'Obra', a: 'El Enquiridión, escrito por su discípulo Arriano.', b: 'Las Meditaciones.'},
            {aspecto: 'Idea central', a: 'Distinguir lo que depende de nosotros.', b: 'Cumplir el deber con serenidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Lo que depende de mí',
          situacion: 'Un docente se angustia porque llueve el día de la excursión escolar. ¿Qué le diría Epicteto?',
          explicacion: 'Distinción: el clima no depende de él; su actitud y su plan sí. Consejo: no gastar energía en lo que no controla y actuar sobre lo que sí, como preparar una actividad bajo techo. Resultado: la serenidad estoica, que nace de aceptar lo inevitable.',
        },
        {tipo: 'clave', texto: 'Filosofía romana: práctica, ecléctica y sobre todo estoica. Séneca (pasiones y brevedad de la vida), Epicteto (lo que depende de nosotros), Marco Aurelio (Meditaciones) y Cicerón (ley natural).'},
      ],
      3: [
        {tipo: 'texto', texto: 'El neoplatonismo es la última gran escuela de la Antigüedad (siglo III d. C.). Su principal autor, Plotino, retoma a Platón con un fuerte tono religioso: todo procede de un principio supremo, el Uno, y el alma busca volver a él.'},
        {
          tipo: 'puntos',
          titulo: 'Las hipóstasis de Plotino, en orden',
          puntos: [
            'El Uno: principio perfecto e indecible del que todo procede.',
            'La Inteligencia (Nous): donde están las Ideas.',
            'El Alma del mundo: anima y ordena la naturaleza.',
            'La materia: el último grado, el más alejado del Uno.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Emanación y retorno',
          columnas: ['Emanación', 'Retorno'],
          filas: [
            {aspecto: 'Dirección', a: 'Del Uno hacia la materia.', b: 'Del alma hacia el Uno.'},
            {aspecto: 'Cómo ocurre', a: 'Como la luz que sale del sol, sin que el Uno pierda nada.', b: 'Por la purificación, la contemplación y el éxtasis.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La luz del sol',
          situacion: '¿Cómo explica Plotino que todo salga del Uno sin que el Uno cambie?',
          explicacion: 'Imagen: el sol ilumina sin perder su luz. Emanación: del Uno sale la Inteligencia, de ella el Alma y al final la materia, cada vez con menos perfección. Retorno: el alma humana, por la contemplación y el éxtasis, puede volver a unirse al Uno. Influencia: estas ideas pasaron al pensamiento cristiano, sobre todo a San Agustín.',
        },
        {tipo: 'clave', texto: 'Neoplatonismo (Plotino, s. III): todo emana del Uno, luego la Inteligencia, el Alma y la materia. El alma vuelve al Uno por la contemplación y el éxtasis. Influyó en San Agustín.'},
      ],
    },
  },

  'fil-medieval': {
    abierto: true,
    minutos: {1: 10, 2: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La patrística es la filosofía de los Padres de la Iglesia (siglos II a VIII). Usa la filosofía griega, sobre todo a Platón y el neoplatonismo, para explicar y defender la fe cristiana. Su gran figura es San Agustín de Hipona (354-430).'},
        {
          tipo: 'puntos',
          titulo: 'Postulados de San Agustín',
          puntos: [
            'Fe y razón: «cree para entender y entiende para creer»; se ayudan mutuamente.',
            'Iluminación: Dios ilumina la mente para que conozca las verdades eternas.',
            'El mal: no es una sustancia, sino ausencia o privación de bien.',
            'Las dos ciudades: la de Dios, fundada en el amor a Dios, y la terrena, en el amor a sí mismo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Platón y San Agustín',
          columnas: ['Platón', 'San Agustín'],
          filas: [
            {aspecto: 'Las Ideas', a: 'Existen en un mundo inteligible.', b: 'Están en la mente de Dios.'},
            {aspecto: 'Cómo se conocen', a: 'Por reminiscencia.', b: 'Por iluminación divina.'},
            {aspecto: 'El alma', a: 'Inmortal y existe antes del cuerpo.', b: 'Inmortal y creada por Dios.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El problema del mal',
          situacion: 'Un estudiante pregunta: si Dios es bueno y creó todo, ¿por qué existe el mal? ¿Cómo respondía San Agustín?',
          explicacion: 'Tesis: el mal no es una cosa creada por Dios, sino falta de bien, como la ceguera es falta de vista. Origen moral: el mal que hacemos viene del mal uso de la libertad humana. Consecuencia: Dios no es autor del mal, aunque permite la libertad.',
        },
        {tipo: 'clave', texto: 'Patrística (s. II-VIII): defender la fe con la filosofía griega. San Agustín: fe y razón se complementan, iluminación divina, el mal es privación de bien, ciudad de Dios y ciudad terrena.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La escolástica (siglos IX a XIV) es la filosofía de las escuelas y universidades medievales. Su método es leer textos con autoridad, discutirlos (disputatio) y sintetizarlos. Su tema central es la relación entre fe y razón, y su gran autor es Santo Tomás de Aquino, que une el cristianismo con Aristóteles, como San Agustín lo había unido con Platón.'},
        {
          tipo: 'puntos',
          titulo: 'Postulados clave',
          puntos: [
            'Santo Tomás: fe y razón no se contradicen; la filosofía ayuda a la teología.',
            'Cinco vías: pruebas de Dios desde el movimiento, la causa, la contingencia, los grados de perfección y el orden.',
            'San Anselmo: argumento ontológico; Dios es aquello mayor que lo cual nada puede pensarse.',
            'Guillermo de Ockham: navaja de Ockham; no multiplicar los entes sin necesidad.',
            'Problema de los universales: si los conceptos generales existen en la realidad o solo en la mente.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'San Agustín y Santo Tomás',
          columnas: ['San Agustín', 'Santo Tomás'],
          filas: [
            {aspecto: 'Filósofo griego de base', a: 'Platón.', b: 'Aristóteles.'},
            {aspecto: 'Período', a: 'La patrística.', b: 'La escolástica.'},
            {aspecto: 'Cómo conocemos', a: 'Por iluminación divina.', b: 'Desde los sentidos, abstrayendo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La primera vía',
          situacion: '¿Cómo prueba Santo Tomás la existencia de Dios a partir del movimiento?',
          explicacion: 'Observación: en el mundo las cosas se mueven, y todo lo que se mueve es movido por otro. Problema: no se puede seguir así hasta el infinito. Conclusión: debe haber un primer motor que no es movido por nada, y a eso llamamos Dios. Fuente: retoma el motor inmóvil de Aristóteles.',
        },
        {tipo: 'clave', texto: 'Escolástica (s. IX-XIV): disputatio en las universidades. Santo Tomás une fe y razón con Aristóteles (cinco vías). San Anselmo: argumento ontológico. Ockham: navaja. Problema de los universales.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const OR = 'fil-origen';
const PR = 'fil-presocraticos';
const CL = 'fil-clasica';
const HE = 'fil-helenistica';
const ME = 'fil-medieval';

export const PREGUNTAS_ANTIGUA: Pregunta[] = [
  // ── Origen de la filosofía
  q('fil-or-01', `${OR}-1`, D, 1, 'El paso del mito al logos significa ____.', ['explicar el mundo con razones y no con relatos sobre dioses', 'abandonar toda creencia religiosa', 'escribir los mitos en libros', 'explicar el mundo solo con experimentos'], 0, [
    'Correcto: el logos da razones que se pueden discutir.',
    'Muchos filósofos siguieron siendo religiosos; cambió la forma de explicar.',
    'Escribir un mito no lo convierte en filosofía.',
    'Los primeros filósofos razonaban, pero aún no hacían experimentos.',
  ], {formato: 'completamiento'}),
  q('fil-or-02', `${OR}-1`, D, 1, 'La filosofía nació en el siglo VI a. C. en ____.', ['las colonias jonias de Asia Menor', 'Atenas', 'Roma', 'Alejandría'], 0, [
    'Correcto: en Mileto, una ciudad de Jonia.',
    'Atenas fue el centro filosófico más tarde, en el siglo V a. C.',
    'Roma adoptó la filosofía griega siglos después.',
    'Alejandría fue un centro de saber en la época helenística.',
  ], {formato: 'completamiento'}),
  q('fil-or-03', `${OR}-1`, D, 1, '¿Quién es considerado el primer filósofo?', ['Tales de Mileto', 'Sócrates', 'Platón', 'Homero'], 0, [
    'Correcto: buscó el principio de todo en el agua.',
    'Sócrates vivió más de un siglo después.',
    'Platón fue discípulo de Sócrates.',
    'Homero fue un poeta que narró mitos.',
  ]),
  q('fil-or-04', `${OR}-1`, PP, 2, '¿Cuáles favorecieron el nacimiento de la filosofía en Grecia?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: el comercio, el ocio y la vida política de la polis.',
    'Prohibir la discusión habría impedido la filosofía.',
    'Prohibir la discusión no la favoreció.',
    'Prohibir la discusión no la favoreció, y faltan el ocio y la polis.',
  ], {formato: 'seleccion', elementos: ['El comercio y el contacto con otros pueblos', 'El ocio de una clase con tiempo libre', 'La prohibición de discutir en público', 'La vida política de la polis'], solucion: [0, 1, 3]}),
  q('fil-or-05', `${OR}-1`, PP, 1, 'Los primeros filósofos buscaron el arjé, es decir, ____.', ['el principio del que está hecho todo', 'el origen de los dioses', 'la mejor forma de gobierno', 'el sentido de la vida humana'], 0, [
    'Correcto: la sustancia básica de la realidad.',
    'El origen de los dioses lo contaban los mitos.',
    'La política fue tema de la filosofía posterior.',
    'Esa pregunta vino después, con Sócrates.',
  ], {formato: 'completamiento'}),
  q('fil-or-06', `${OR}-1`, PP, 1, 'Una explicación es mítica cuando ____.', ['se acepta por tradición y no se discute', 'busca causas naturales', 'se apoya en argumentos', 'se corrige con nuevas razones'], 0, [
    'Correcto: su autoridad viene de la tradición.',
    'Buscar causas naturales es propio del logos.',
    'Los argumentos son propios del logos.',
    'Corregir con razones es propio del logos.',
  ], {formato: 'completamiento'}),
  q('fil-or-07', `${OR}-1`, PP, 1, 'Une cada término con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: mito-relato tradicional, logos-explicación racional, polis-ciudad-Estado.',
    'El mito es el relato tradicional, no la explicación racional.',
    'La polis es la ciudad, no el relato.',
    'El logos es la explicación racional, no la ciudad.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Mito', 'Logos', 'Polis'], derecha: ['Ciudad-Estado donde se debatía en público', 'Relato tradicional sobre dioses y héroes', 'Explicación racional que se puede discutir']}, solucion: [1, 2, 0]}),
  q('fil-or-08', `${OR}-1`, PP, 1, 'La palabra «filosofía» significa ____.', ['amor a la sabiduría', 'ciencia de la naturaleza', 'estudio de los dioses', 'arte de discutir'], 0, [
    'Correcto: de philos (amor) y sophia (sabiduría).',
    'Naturaleza en griego es physis.',
    'El estudio de los dioses es la teología.',
    'El arte de discutir es la dialéctica o la retórica.',
  ], {formato: 'completamiento'}),
  q('fil-or-09', `${OR}-1`, PP, 2, 'Ordena a estos filósofos del más antiguo al más reciente.', ['2, 1, 4, 3', '1, 2, 4, 3', '2, 1, 3, 4', '2, 4, 1, 3'], 0, [
    'Correcto: Tales, Sócrates, Platón y Aristóteles.',
    'Tales es anterior a Sócrates.',
    'Aristóteles fue discípulo de Platón: va después.',
    'Platón fue discípulo de Sócrates: va después.',
  ], {formato: 'ordenamiento', elementos: ['Sócrates', 'Tales de Mileto', 'Aristóteles', 'Platón'], solucion: [1, 0, 3, 2]}),
  q('fil-or-10', `${OR}-1`, PP, 1, 'Homero y Hesíodo explicaban el origen del mundo con ____.', ['relatos míticos sobre los dioses', 'el agua como principio', 'los átomos', 'el método socrático'], 0, [
    'Correcto: sus obras son la base de la mitología griega.',
    'Esa fue la explicación de Tales, un filósofo.',
    'Los átomos los propuso Demócrito.',
    'Sócrates vivió siglos después.',
  ], {formato: 'completamiento'}),

  // ── Escuela jónica
  q('fil-pr-01', `${PR}-1`, D, 1, 'Para Anaximandro, el arjé es ____.', ['el ápeiron, lo indeterminado', 'el agua', 'el aire', 'el fuego'], 0, [
    'Correcto: un principio infinito que no es ningún elemento visible.',
    'El agua es el arjé de Tales.',
    'El aire es el arjé de Anaxímenes.',
    'El fuego se asocia con Heráclito.',
  ], {formato: 'completamiento'}),
  q('fil-pr-02', `${PR}-1`, PP, 1, 'Tales de Mileto afirmó que el principio de todas las cosas es ____.', ['el agua', 'el aire', 'el número', 'el átomo'], 0, [
    'Correcto: observó que todo lo vivo necesita humedad.',
    'El aire es el principio de Anaxímenes.',
    'El número es el principio de los pitagóricos.',
    'El átomo es el principio de Demócrito.',
  ], {formato: 'completamiento'}),
  q('fil-pr-03', `${PR}-1`, PP, 2, 'Une cada filósofo de Mileto con su arjé.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Tales el agua, Anaximandro el ápeiron y Anaxímenes el aire.',
    'El ápeiron es de Anaximandro, no de Tales.',
    'El aire es de Anaxímenes, no de Anaximandro.',
    'El aire no es el arjé de Tales.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Tales', 'Anaximandro', 'Anaxímenes'], derecha: ['El ápeiron', 'El aire', 'El agua']}, solucion: [2, 0, 1]}),
  q('fil-pr-04', `${PR}-1`, PP, 1, 'A los filósofos de Mileto se los llama físicos porque ____.', ['estudiaron la naturaleza (physis) y su principio', 'eran médicos', 'hacían experimentos de laboratorio', 'solo se ocuparon de la ética'], 0, [
    'Correcto: physis significa naturaleza.',
    'No eran médicos.',
    'Razonaban y observaban, pero no hacían experimentos.',
    'La ética fue el centro de Sócrates, no de ellos.',
  ], {formato: 'completamiento'}),

  // ── Monistas
  q('fil-pr-05', `${PR}-2`, D, 1, '«Nadie se baña dos veces en el mismo río» expresa la idea de ____ de que todo cambia.', ['Heráclito', 'Parménides', 'Tales', 'Zenón'], 0, [
    'Correcto: para él todo fluye.',
    'Parménides negaba el cambio.',
    'Tales buscó el agua como principio, no el devenir.',
    'Zenón defendía a Parménides contra el movimiento.',
  ], {formato: 'completamiento'}),
  q('fil-pr-06', `${PR}-2`, PP, 2, 'Para Parménides, el cambio es ____.', ['una ilusión de los sentidos', 'lo más real', 'producto del Amor y el Odio', 'el arjé'], 0, [
    'Correcto: el ser es uno, eterno e inmóvil.',
    'Eso lo afirmaba Heráclito.',
    'Esa explicación es de Empédocles.',
    'El cambio no es un principio para Parménides.',
  ], {formato: 'completamiento'}),
  q('fil-pr-07', `${PR}-2`, PP, 1, 'Los pitagóricos afirmaron que el principio de todas las cosas es ____.', ['el número', 'el fuego', 'el agua', 'el átomo'], 0, [
    'Correcto: veían orden y armonía matemática en el universo.',
    'El fuego se asocia con Heráclito.',
    'El agua es de Tales.',
    'El átomo es de Demócrito.',
  ], {formato: 'completamiento'}),
  q('fil-pr-08', `${PR}-2`, PP, 2, 'La paradoja de Aquiles y la tortuga, de Zenón, buscaba probar que ____.', ['el movimiento es contradictorio, como decía Parménides', 'Aquiles era más lento', 'todo fluye', 'el número es el principio'], 0, [
    'Correcto: defendía que el cambio es apariencia.',
    'La paradoja no trata de la velocidad real de Aquiles.',
    'Eso es de Heráclito, a quien se oponía.',
    'Esa es la tesis pitagórica.',
  ], {formato: 'completamiento'}),

  // ── Pluralistas
  q('fil-pr-09', `${PR}-3`, D, 1, 'Demócrito explicó la realidad con ____.', ['átomos indivisibles que se mueven en el vacío', 'cuatro raíces', 'el Nous', 'el número'], 0, [
    'Correcto: junto con Leucipo fundó el atomismo.',
    'Las cuatro raíces son de Empédocles.',
    'El Nous es de Anaxágoras.',
    'El número es de los pitagóricos.',
  ], {formato: 'completamiento'}),
  q('fil-pr-10', `${PR}-3`, PP, 1, 'Para Empédocles, las fuerzas que unen y separan los cuatro elementos son ____.', ['el Amor y el Odio', 'el Nous y la materia', 'el ser y el no ser', 'el número y la armonía'], 0, [
    'Correcto: el Amor une y el Odio separa.',
    'El Nous es de Anaxágoras.',
    'Esos conceptos son de Parménides.',
    'Son ideas pitagóricas.',
  ], {formato: 'completamiento'}),
  q('fil-pr-11', `${PR}-3`, PP, 2, 'Anaxágoras afirmó que las semillas de la realidad están ordenadas por ____, una inteligencia.', ['el Nous', 'el logos', 'el ápeiron', 'el Uno'], 0, [
    'Correcto: Nous significa mente o inteligencia.',
    'El logos es el concepto de Heráclito.',
    'El ápeiron es el principio de Anaximandro.',
    'El Uno es el principio de Plotino, siglos después.',
  ], {formato: 'completamiento'}),
  q('fil-pr-12', `${PR}-3`, PP, 2, '¿Cuáles son filósofos pluralistas?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: Empédocles, Anaxágoras y Demócrito.',
    'Parménides es monista.',
    'Parménides es monista.',
    'Parménides es monista y faltan Anaxágoras y Demócrito.',
  ], {formato: 'seleccion', elementos: ['Empédocles', 'Parménides', 'Anaxágoras', 'Demócrito'], solucion: [0, 2, 3]}),

  // ── Sofistas
  q('fil-cl-01', `${CL}-1`, D, 1, 'La frase «el hombre es la medida de todas las cosas» es de ____ y expresa un relativismo.', ['Protágoras', 'Sócrates', 'Platón', 'Gorgias'], 0, [
    'Correcto: la verdad depende de cada persona.',
    'Sócrates buscaba verdades universales.',
    'Platón criticó ese relativismo.',
    'Gorgias es conocido por su escepticismo radical.',
  ], {formato: 'completamiento'}),
  q('fil-cl-02', `${CL}-1`, PP, 1, 'Los sofistas se caracterizaron por ____.', ['enseñar retórica por un pago para convencer en la asamblea', 'buscar el arjé de la naturaleza', 'defender verdades absolutas', 'vivir apartados de la política'], 0, [
    'Correcto: preparaban a los jóvenes para la vida pública.',
    'Eso hacían los presocráticos.',
    'Eran relativistas.',
    'Su enseñanza estaba dirigida a la política.',
  ], {formato: 'completamiento'}),
  q('fil-cl-03', `${CL}-1`, PP, 2, 'Para los sofistas, las leyes de la ciudad son ____.', ['acuerdos humanos (nomos) que pueden cambiar', 'eternas como las Ideas', 'dictadas por la naturaleza (physis)', 'iguales en todos los pueblos'], 0, [
    'Correcto: es su convencionalismo.',
    'Las Ideas eternas son de Platón.',
    'Distinguían la ley (nomos) de la naturaleza (physis).',
    'Notaban justamente que cambiaban de un pueblo a otro.',
  ], {formato: 'completamiento'}),
  q('fil-cl-04', `${CL}-1`, PP, 2, 'Gorgias sostuvo que nada existe y que, si existiera, no podría conocerse ni comunicarse. Es una postura ____.', ['escéptica', 'dogmática', 'idealista', 'empirista'], 0, [
    'Correcto: duda de que se pueda conocer la verdad.',
    'El dogmatismo confía en que se conoce la verdad.',
    'El idealismo es una corriente moderna.',
    'El empirismo confía en la experiencia.',
  ], {formato: 'completamiento'}),

  // ── Sócrates
  q('fil-cl-05', `${CL}-2`, D, 1, 'En el método socrático, la ____ consiste en ayudar al otro a descubrir la verdad con preguntas.', ['mayéutica', 'ironía', 'dialéctica hegeliana', 'retórica'], 0, [
    'Correcto: es el arte de «dar a luz» las ideas.',
    'La ironía muestra la ignorancia del otro.',
    'La dialéctica de Hegel es moderna.',
    'La retórica era la enseñanza de los sofistas.',
  ], {formato: 'completamiento'}),
  q('fil-cl-06', `${CL}-2`, PP, 2, 'Ordena los momentos del método socrático.', ['2, 3, 1', '3, 2, 1', '1, 2, 3', '2, 1, 3'], 0, [
    'Correcto: ironía, mayéutica y definición universal.',
    'Primero se muestra la ignorancia con la ironía.',
    'La definición es la meta, no el inicio.',
    'La definición llega al final.',
  ], {formato: 'ordenamiento', elementos: ['Llegar a una definición universal', 'Mostrar con preguntas que el otro no sabe', 'Ayudar a dar a luz una idea mejor'], solucion: [1, 2, 0]}),
  q('fil-cl-07', `${CL}-2`, PP, 2, 'El intelectualismo moral de Sócrates afirma que ____.', ['quien conoce el bien lo practica; el mal es ignorancia', 'el bien depende de cada persona', 'el placer es el bien supremo', 'la virtud no se puede enseñar'], 0, [
    'Correcto: la virtud es conocimiento.',
    'Ese relativismo es de los sofistas.',
    'Esa es una tesis hedonista, como la de Epicuro.',
    'Para Sócrates la virtud es conocimiento y se puede aprender.',
  ], {formato: 'completamiento'}),
  q('fil-cl-08', `${CL}-2`, PP, 1, 'Sócrates fue condenado a muerte acusado de ____.', ['corromper a los jóvenes y no creer en los dioses de la ciudad', 'traicionar a Atenas en la guerra', 'cobrar por enseñar', 'escribir libros prohibidos'], 0, [
    'Correcto: bebió la cicuta en el 399 a. C.',
    'No fue acusado de traición.',
    'Sócrates no cobraba: eso hacían los sofistas.',
    'Sócrates no escribió nada.',
  ], {formato: 'completamiento'}),

  // ── Platón
  q('fil-cl-09', `${CL}-3`, D, 2, 'En el mito de la caverna, las sombras representan ____.', ['el mundo sensible y la opinión', 'el mundo de las Ideas', 'la Idea del Bien', 'el conocimiento científico'], 0, [
    'Correcto: son copias que los prisioneros toman por la realidad.',
    'Las Ideas están fuera de la caverna.',
    'La Idea del Bien es el sol.',
    'La ciencia se alcanza al salir de la caverna.',
  ], {formato: 'completamiento'}),
  q('fil-cl-10', `${CL}-3`, PP, 1, 'Para Platón, conocer es recordar las Ideas que el alma contempló antes de nacer. Esta teoría se llama ____.', ['reminiscencia', 'mayéutica', 'abstracción', 'iluminación'], 0, [
    'Correcto: en griego, anámnesis.',
    'La mayéutica es el método de Sócrates.',
    'La abstracción es la explicación de Aristóteles.',
    'La iluminación es la teoría de San Agustín.',
  ], {formato: 'completamiento'}),
  q('fil-cl-11', `${CL}-3`, PP, 2, 'Une cada parte del alma, según Platón, con su virtud.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: racional-sabiduría, irascible-valentía, concupiscible-templanza.',
    'La racional se corresponde con la sabiduría, no con la valentía.',
    'La templanza modera los deseos: es de la concupiscible.',
    'La valentía es la virtud de la parte irascible.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Alma racional', 'Alma irascible', 'Alma concupiscible'], derecha: ['Templanza', 'Sabiduría o prudencia', 'Valentía']}, solucion: [1, 2, 0]}),
  q('fil-cl-12', `${CL}-3`, PP, 1, 'En el Estado ideal de Platón deben gobernar ____.', ['los filósofos', 'los guerreros', 'los comerciantes', 'todos los ciudadanos por sorteo'], 0, [
    'Correcto: porque conocen la Idea del Bien.',
    'Los guerreros o guardianes defienden la ciudad.',
    'Los productores sostienen la economía.',
    'Platón desconfiaba de la democracia ateniense.',
  ], {formato: 'completamiento'}),

  // ── Aristóteles
  q('fil-cl-13', `${CL}-4`, D, 2, 'Para Aristóteles, la causa ____ responde a «¿para qué existe algo?».', ['final', 'material', 'formal', 'eficiente'], 0, [
    'Correcto: es el fin o propósito.',
    'La material responde de qué está hecho.',
    'La formal responde qué es.',
    'La eficiente responde quién lo produce.',
  ], {formato: 'completamiento'}),
  q('fil-cl-14', `${CL}-4`, PP, 1, 'Según Aristóteles, la virtud es ____.', ['un término medio entre dos vicios que se adquiere con el hábito', 'recordar la Idea del Bien', 'seguir siempre el placer', 'obedecer a los dioses'], 0, [
    'Correcto: como la valentía entre temeridad y cobardía.',
    'Eso se acerca a Platón.',
    'Esa es una tesis hedonista.',
    'Su ética se basa en la razón, no en la obediencia religiosa.',
  ], {formato: 'completamiento'}),
  q('fil-cl-15', `${CL}-4`, PP, 1, 'En una estatua, el escultor es la causa ____.', ['eficiente', 'material', 'formal', 'final'], 0, [
    'Correcto: es quien la produce.',
    'La material es el mármol.',
    'La formal es la figura de la estatua.',
    'La final es su propósito.',
  ], {formato: 'completamiento'}),
  q('fil-cl-16', `${CL}-4`, PP, 2, 'Aristóteles se diferencia de Platón porque sostiene que ____.', ['la esencia está en las cosas mismas y no en un mundo separado', 'las Ideas son la única realidad', 'conocer es recordar', 'los sentidos siempre engañan'], 0, [
    'Correcto: las cosas son materia y forma.',
    'Esa es la tesis de Platón.',
    'La reminiscencia es de Platón.',
    'Para Aristóteles el conocimiento empieza en los sentidos.',
  ], {formato: 'completamiento'}),
  q('fil-cl-17', `${CL}-4`, PP, 2, 'Que el ser humano sea un «animal político», según Aristóteles, significa que ____.', ['se realiza viviendo en comunidad, en la polis', 'debe dedicarse a la política profesional', 'es igual a los demás animales', 'nace sabiendo gobernar'], 0, [
    'Correcto: la vida buena se alcanza en la ciudad.',
    'No se refiere a un oficio.',
    'Lo distingue el lenguaje y la razón.',
    'Las virtudes se aprenden con el hábito.',
  ], {formato: 'completamiento'}),

  // ── Escuelas helenísticas
  q('fil-he-01', `${HE}-1`, D, 1, 'La ataraxia que buscaban los epicúreos es ____.', ['la serenidad o paz del alma', 'el placer de los sentidos sin límite', 'la suspensión del juicio', 'el poder político'], 0, [
    'Correcto: vivir sin perturbaciones.',
    'Epicuro buscaba un placer moderado, no sin límite.',
    'La suspensión del juicio es la epojé de los escépticos.',
    'Los helenísticos buscaban la paz interior, no el poder.',
  ], {formato: 'completamiento'}),
  q('fil-he-02', `${HE}-1`, PP, 1, 'Para los estoicos, el sabio debe ____.', ['vivir según la razón y aceptar lo que no depende de él', 'buscar el mayor placer posible', 'dudar de todo y no actuar', 'retirarse a contemplar el Uno'], 0, [
    'Correcto: la virtud es vivir según la naturaleza racional.',
    'Esa búsqueda del placer no es estoica.',
    'Eso se parece al escepticismo.',
    'Esa es la meta del neoplatonismo.',
  ], {formato: 'completamiento'}),
  q('fil-he-03', `${HE}-1`, PP, 1, 'El escepticismo de Pirrón propone la epojé, es decir, ____.', ['suspender el juicio', 'buscar el placer moderado', 'vivir según la naturaleza', 'recordar las Ideas'], 0, [
    'Correcto: no afirmar ni negar nada.',
    'Eso es epicúreo.',
    'Eso es estoico.',
    'Eso es platónico.',
  ], {formato: 'completamiento'}),
  q('fil-he-04', `${HE}-1`, PP, 2, 'Une cada filósofo con la escuela que fundó.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: Epicuro el epicureísmo, Zenón de Citio el estoicismo y Pirrón el escepticismo.',
    'Epicuro no fundó el estoicismo.',
    'Zenón de Citio fundó el estoicismo, no el escepticismo.',
    'Epicuro no fundó el escepticismo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Epicuro', 'Zenón de Citio', 'Pirrón'], derecha: ['Estoicismo', 'Escepticismo', 'Epicureísmo']}, solucion: [2, 0, 1]}),

  // ── Filosofía romana
  q('fil-he-05', `${HE}-2`, D, 1, 'El filósofo romano que fue emperador y escribió las Meditaciones es ____.', ['Marco Aurelio', 'Séneca', 'Cicerón', 'Epicteto'], 0, [
    'Correcto: un emperador estoico.',
    'Séneca fue consejero de Nerón.',
    'Cicerón fue orador y político.',
    'Epicteto fue un esclavo liberado.',
  ], {formato: 'completamiento'}),
  q('fil-he-06', `${HE}-2`, PP, 1, 'La filosofía romana se caracterizó por ser ____.', ['práctica y ecléctica, con fuerte influencia estoica', 'creadora de grandes sistemas metafísicos', 'contraria a toda la filosofía griega', 'centrada en la lógica simbólica'], 0, [
    'Correcto: tomó de los griegos lo útil para vivir.',
    'Roma no creó grandes sistemas propios.',
    'Adoptó la filosofía griega.',
    'La lógica simbólica es contemporánea.',
  ], {formato: 'completamiento'}),
  q('fil-he-07', `${HE}-2`, PP, 1, 'Epicteto enseñó a distinguir ____.', ['lo que depende de nosotros de lo que no', 'el mundo sensible del inteligible', 'la materia de la forma', 'el placer del dolor'], 0, [
    'Correcto: es la base de la serenidad estoica.',
    'Esa distinción es de Platón.',
    'Esa distinción es de Aristóteles.',
    'Esa es una distinción epicúrea.',
  ], {formato: 'completamiento'}),
  q('fil-he-08', `${HE}-2`, PP, 2, 'Cicerón es conocido por ____.', ['difundir la filosofía griega en latín y defender la ley natural', 'ser emperador de Roma', 'fundar el estoicismo', 'escribir el Enquiridión'], 0, [
    'Correcto: fue un orador ecléctico.',
    'El emperador filósofo fue Marco Aurelio.',
    'El estoicismo lo fundó Zenón de Citio.',
    'El Enquiridión recoge las enseñanzas de Epicteto.',
  ], {formato: 'completamiento'}),

  // ── Neoplatonismo
  q('fil-he-09', `${HE}-3`, D, 1, 'Según Plotino, todas las cosas proceden de ____.', ['el Uno', 'el Demiurgo', 'los átomos', 'el motor inmóvil'], 0, [
    'Correcto: por emanación.',
    'El Demiurgo aparece en Platón.',
    'Los átomos son de Demócrito.',
    'El motor inmóvil es de Aristóteles.',
  ], {formato: 'completamiento'}),
  q('fil-he-10', `${HE}-3`, PP, 2, 'Ordena las hipóstasis de Plotino, de la más perfecta a la menos perfecta.', ['2, 4, 1, 3', '2, 1, 4, 3', '4, 2, 1, 3', '2, 4, 3, 1'], 0, [
    'Correcto: el Uno, la Inteligencia, el Alma y la materia.',
    'La Inteligencia va antes que el Alma.',
    'El Uno es el primero.',
    'La materia es el último grado.',
  ], {formato: 'ordenamiento', elementos: ['El Alma del mundo', 'El Uno', 'La materia', 'La Inteligencia'], solucion: [1, 3, 0, 2]}),
  q('fil-he-11', `${HE}-3`, PP, 1, 'Para Plotino, el alma vuelve al Uno por medio de ____.', ['la contemplación y el éxtasis', 'el placer moderado', 'la suspensión del juicio', 'el trabajo manual'], 0, [
    'Correcto: una unión casi mística.',
    'Esa es la meta epicúrea.',
    'Esa es la actitud escéptica.',
    'No es el camino que propone.',
  ], {formato: 'completamiento'}),
  q('fil-he-12', `${HE}-3`, PP, 1, 'El neoplatonismo influyó sobre todo en ____.', ['San Agustín y la filosofía cristiana', 'Demócrito', 'los sofistas', 'el positivismo'], 0, [
    'Correcto: la patrística tomó muchas de sus ideas.',
    'Demócrito vivió siglos antes.',
    'Los sofistas vivieron siglos antes.',
    'El positivismo es del siglo XIX.',
  ], {formato: 'completamiento'}),

  // ── Patrística
  q('fil-me-01', `${ME}-1`, D, 1, 'La patrística usó sobre todo la filosofía de ____ para explicar la fe.', ['Platón y el neoplatonismo', 'Aristóteles', 'los sofistas', 'Epicuro'], 0, [
    'Correcto: San Agustín se apoyó en Platón y Plotino.',
    'A Aristóteles lo retomó la escolástica.',
    'Los sofistas eran relativistas.',
    'El epicureísmo no fue su base.',
  ], {formato: 'completamiento'}),
  q('fil-me-02', `${ME}-1`, D, 2, 'Para San Agustín, el mal es ____.', ['la ausencia o privación de bien', 'una sustancia creada por Dios', 'un principio igual al bien', 'una ilusión de los sentidos'], 0, [
    'Correcto: como la ceguera es falta de vista.',
    'Dios no creó el mal.',
    'Rechazó la idea de dos principios iguales.',
    'Para él el mal es real, pero como falta de bien.',
  ], {formato: 'completamiento'}),
  q('fil-me-03', `${ME}-1`, PP, 1, 'Según San Agustín, el ser humano conoce las verdades eternas gracias a ____.', ['la iluminación divina', 'la reminiscencia', 'la abstracción desde los sentidos', 'la duda metódica'], 0, [
    'Correcto: Dios ilumina la mente.',
    'La reminiscencia es de Platón.',
    'La abstracción es de Aristóteles y Santo Tomás.',
    'La duda metódica es de Descartes.',
  ], {formato: 'completamiento'}),
  q('fil-me-04', `${ME}-1`, PP, 2, 'En La ciudad de Dios, San Agustín opone la ciudad de Dios, fundada en el amor a Dios, y la ciudad terrena, fundada en ____.', ['el amor a sí mismo', 'la razón', 'la ley natural', 'la virtud'], 0, [
    'Correcto: el egoísmo frente al amor a Dios.',
    'La razón no es lo que funda la ciudad terrena.',
    'La ley natural no es su fundamento.',
    'La virtud no funda la ciudad terrena.',
  ], {formato: 'completamiento'}),
  q('fil-me-05', `${ME}-1`, PP, 1, '«Cree para entender y entiende para creer» resume la idea de San Agustín de que ____.', ['fe y razón se ayudan mutuamente', 'la razón está por encima de la fe', 'la fe no necesita de la razón', 'fe y razón se contradicen'], 0, [
    'Correcto: se complementan.',
    'No pone la razón por encima de la fe.',
    'La razón ayuda a comprender la fe.',
    'Para él no se contradicen.',
  ], {formato: 'completamiento'}),

  // ── Escolástica
  q('fil-me-06', `${ME}-2`, D, 1, 'Santo Tomás de Aquino unió la fe cristiana con la filosofía de ____.', ['Aristóteles', 'Platón', 'Plotino', 'Epicuro'], 0, [
    'Correcto: es la gran síntesis escolástica.',
    'Platón fue la base de San Agustín.',
    'Plotino influyó en la patrística.',
    'Epicuro no fue su base.',
  ], {formato: 'completamiento'}),
  q('fil-me-07', `${ME}-2`, PP, 1, 'Las cinco vías de Santo Tomás son ____.', ['pruebas de la existencia de Dios', 'reglas del silogismo', 'grados del conocimiento', 'virtudes cardinales'], 0, [
    'Correcto: parten del mundo para llegar a Dios.',
    'No son reglas lógicas.',
    'No son grados del conocimiento.',
    'Las virtudes cardinales son otra cosa.',
  ], {formato: 'completamiento'}),
  q('fil-me-08', `${ME}-2`, PP, 2, 'La navaja de Ockham dice que ____.', ['no hay que multiplicar los entes sin necesidad', 'todo conocimiento viene de Dios', 'la fe está sobre la razón', 'Dios es aquello mayor que lo cual nada puede pensarse'], 0, [
    'Correcto: la explicación más simple es preferible.',
    'Eso se acerca a la iluminación agustiniana.',
    'No es el contenido de la navaja.',
    'Es el argumento de San Anselmo.',
  ], {formato: 'completamiento'}),
  q('fil-me-09', `${ME}-2`, PP, 2, 'El argumento ontológico de San Anselmo parte de ____.', ['la idea de Dios como aquello mayor que lo cual nada puede pensarse', 'el movimiento del mundo', 'la experiencia de los sentidos', 'el orden de la naturaleza'], 0, [
    'Correcto: va de la idea de Dios a su existencia.',
    'Ese es el punto de partida de la primera vía de Santo Tomás.',
    'El argumento no parte de la experiencia.',
    'Esa es la quinta vía de Santo Tomás.',
  ], {formato: 'completamiento'}),
  q('fil-me-10', `${ME}-2`, PP, 2, 'El problema de los universales discutía si ____.', ['los conceptos generales existen en la realidad o solo en la mente', 'Dios existe', 'el mundo es eterno', 'el alma es inmortal'], 0, [
    'Correcto: por ejemplo, si «humanidad» existe fuera de cada persona.',
    'Ese es otro problema medieval.',
    'Es otra discusión distinta.',
    'Es otra discusión distinta.',
  ], {formato: 'completamiento'}),
  q('fil-me-11', `${ME}-2`, PP, 1, 'El método de la escolástica en las universidades medievales era ____.', ['la lectura de textos con autoridad y su discusión (disputatio)', 'el experimento de laboratorio', 'la duda metódica', 'el diálogo en la plaza pública'], 0, [
    'Correcto: se leía, se discutía y se sintetizaba.',
    'El método experimental es moderno.',
    'La duda metódica es de Descartes.',
    'Ese era el estilo de Sócrates.',
  ], {formato: 'completamiento'}),
];
