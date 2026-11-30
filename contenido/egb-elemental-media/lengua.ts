import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// EGB 2.º a 7.º · Lengua y Literatura (ficha, sección 4.2.2, pág. 7): las lecciones y las preguntas de los 8 temas.
// Escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

export const LECCIONES_LENGUA: Record<string, TemaAbierto> = {
  'egb-variedades-linguisticas': {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una lengua no se habla igual en todas partes ni en todas las situaciones. Esas formas distintas de hablar la misma lengua son las variedades lingüísticas, y ninguna es «incorrecta» en su contexto.'},
        {
          tipo: 'comparacion',
          titulo: 'Los cuatro tipos de variedad',
          columnas: ['Depende de', 'Ejemplo'],
          filas: [
            {aspecto: 'Diatópica o geográfica (dialectos)', a: 'El lugar donde se habla.', b: '«Guagua» (niño) en la Sierra; «ñaño» (hermano); el ritmo del habla costeña y el de la serrana.'},
            {aspecto: 'Diastrática o social', a: 'El nivel educativo y social del hablante.', b: 'Nivel culto, estándar o popular.'},
            {aspecto: 'Diafásica o situacional (registro)', a: 'La situación de comunicación.', b: 'Un docente habla formal en una reunión y coloquial con su familia.'},
            {aspecto: 'Diacrónica o histórica', a: 'La época.', b: '«Vuestra merced» se convirtió en «usted».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'En la misma aula',
          situacion: 'Un estudiante de Manabí dice «chuta» y uno de Loja dice «cholito»; el mismo estudiante escribe «Estimado docente» en un correo y «Qué fue, pana» en un mensaje a un amigo.',
          explicacion: 'Lo primero son variedades diatópicas (de lugar); lo segundo, una variedad diafásica: el registro cambia con la situación.',
        },
        {tipo: 'clave', texto: 'Truco: diaTÓPica = lugar (topos); diaSTRÁTica = estrato social; diaFÁSica = situación; diaCRÓNica = tiempo (cronos).'},
      ],
      2: [
        {tipo: 'texto', texto: 'La diglosia es la convivencia de dos lenguas (o dos variedades) en una misma comunidad con funciones y prestigio desiguales: una se usa en los ámbitos formales y la otra queda para el hogar y la comunidad.'},
        {
          tipo: 'puntos',
          titulo: 'La diglosia en Ecuador',
          puntos: [
            'Por siglos, el castellano ocupó la escuela, la administración y los medios, y el kichwa y las demás lenguas ancestrales quedaron en la casa y la comunidad.',
            'Ecuador tiene 14 nacionalidades indígenas y lenguas como el kichwa, el shuar, el achuar, el a\'ingae, el wao terero, el cha\'palaa, el tsa\'fiki y el awapit.',
            'La Constitución de 2008 (art. 2) dice que el castellano es el idioma oficial; el castellano, el kichwa y el shuar son idiomas oficiales de relación intercultural, y las demás lenguas ancestrales son de uso oficial para sus pueblos.',
            'La Educación Intercultural Bilingüe busca que las lenguas indígenas también se usen en la escuela.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'No confundir',
          columnas: ['Bilingüismo', 'Diglosia'],
          filas: [
            {aspecto: 'Qué es', a: 'Una persona usa dos lenguas.', b: 'Una comunidad usa dos lenguas con distinto prestigio y función.'},
            {aspecto: 'Ejemplo', a: 'Una niña de Otavalo que habla kichwa y castellano.', b: 'En su pueblo, el kichwa se habla en la casa y el castellano es obligatorio en los trámites.'},
          ],
        },
        {tipo: 'clave', texto: 'Si la pregunta habla de prestigio desigual o de una lengua «para lo formal» y otra «para la casa», es diglosia.'},
      ],
    },
  },

  'egb-cultura-escrita': {
    abierto: true,
    minutos: {1: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Según Roman Jakobson, cada mensaje cumple una función principal, que depende del elemento de la comunicación en el que se centra. Casi siempre hay varias a la vez, pero una predomina.'},
        {
          tipo: 'comparacion',
          titulo: 'Las seis funciones',
          columnas: ['Se centra en', 'Ejemplo'],
          filas: [
            {aspecto: 'Referencial o representativa', a: 'El tema (informa de forma objetiva).', b: '«Quito está a 2850 metros de altura.»'},
            {aspecto: 'Expresiva o emotiva', a: 'El emisor (sentimientos).', b: '«¡Qué orgullosa estoy de mis estudiantes!»'},
            {aspecto: 'Apelativa o conativa', a: 'El receptor (ordenar, pedir, convencer).', b: '«Cierren sus cuadernos, por favor.»'},
            {aspecto: 'Fática', a: 'El canal (abrir, mantener o cerrar el contacto).', b: '«¿Aló? ¿Me escuchan bien?»'},
            {aspecto: 'Metalingüística', a: 'El código (habla de la lengua).', b: '«“Mesa” es un sustantivo común.»'},
            {aspecto: 'Poética o estética', a: 'El mensaje (la belleza de la forma).', b: 'Un poema, un trabalenguas, un refrán.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La publicidad',
          situacion: '«¡Tómate un Fresquito y siente el verano!» ¿Qué función predomina?',
          explicacion: 'La apelativa: el mensaje busca que el receptor compre (verbos en imperativo, «tómate», «siente»). También tiene algo de poética por el juego del lenguaje.',
        },
        {tipo: 'clave', texto: 'Pista rápida: imperativos y vocativos → apelativa; exclamaciones del emisor → expresiva; «¿me oyes?» → fática; definiciones de palabras → metalingüística.'},
      ],
    },
  },

  'egb-lengua-interaccion': {
    abierto: true,
    minutos: {1: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La comunicación oral formal tiene formatos con reglas propias: quién participa, si hay moderador, si hay posiciones enfrentadas y si el público interviene. El examen suele pedir distinguirlos.'},
        {
          tipo: 'comparacion',
          titulo: 'Los formatos más usados',
          columnas: ['Cómo funciona', 'Rasgo que lo distingue'],
          filas: [
            {aspecto: 'Debate', a: 'Dos posturas opuestas defienden sus argumentos por turnos, con un moderador.', b: 'Confrontación: a favor y en contra.'},
            {aspecto: 'Mesa redonda', a: 'Varios expertos con puntos de vista distintos exponen ante el público, guiados por un moderador.', b: 'Puntos de vista diversos, sin ganador.'},
            {aspecto: 'Panel', a: 'Expertos conversan entre ellos sobre un tema frente al público.', b: 'Conversación informal entre expertos.'},
            {aspecto: 'Simposio', a: 'Expertos exponen uno tras otro distintos aspectos de un mismo tema.', b: 'Exposiciones sucesivas y complementarias.'},
            {aspecto: 'Foro', a: 'Tras una exposición o una película, el público participa con preguntas y opiniones.', b: 'Participa todo el auditorio.'},
            {aspecto: 'Entrevista', a: 'Un entrevistador pregunta y un entrevistado responde.', b: 'Preguntas y respuestas con un propósito.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La semana de la lectura',
          situacion: 'En la escuela, después de ver un documental sobre el agua, todos los estudiantes y padres opinan y preguntan, y la docente modera.',
          explicacion: 'Es un foro: la participación abierta del auditorio después de una exposición es su rasgo central.',
        },
        {tipo: 'clave', texto: 'Debate = posturas opuestas. Mesa redonda = puntos de vista distintos, no necesariamente opuestos. Foro = habla el público.'},
      ],
    },
  },

  'egb-expresion-oral': {
    abierto: true,
    minutos: {1: 6},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Todo acto de comunicación tiene los mismos elementos. Reconocerlos ayuda a entender por qué un mensaje falla o llega bien.'},
        {
          tipo: 'puntos',
          titulo: 'Los elementos',
          puntos: [
            'Emisor: quien produce el mensaje.',
            'Receptor: quien lo recibe e interpreta.',
            'Mensaje: lo que se comunica.',
            'Código: el sistema de signos que comparten (el castellano, el kichwa, la lengua de señas).',
            'Canal: el medio físico por donde viaja (el aire, el papel, la pantalla).',
            'Contexto o referente: la situación y el tema al que se refiere el mensaje.',
            'Ruido: todo lo que interfiere (bulla, mala señal, letra ilegible).',
            'Retroalimentación: la respuesta del receptor, que lo convierte en emisor.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La reunión de padres',
          situacion: 'La docente explica las notas por videollamada, pero la conexión de un padre se corta a ratos y él no entiende la palabra «rúbrica».',
          explicacion: 'La conexión que falla es ruido en el canal. No entender «rúbrica» es un problema de código: emisor y receptor no comparten ese término.',
        },
        {tipo: 'clave', texto: 'Canal no es lo mismo que código: el canal es el medio físico; el código, la lengua o el sistema de signos.'},
      ],
    },
  },

  'egb-comprension-textos': {
    abierto: true,
    minutos: {1: 8, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Comprender un texto es reconocer de qué trata, qué afirma y cómo lo sostiene. Estas preguntas son de las más frecuentes del examen.'},
        {
          tipo: 'puntos',
          titulo: 'Lo que hay que identificar',
          puntos: [
            'Tema: de qué trata, en pocas palabras («el agua del páramo»).',
            'Idea principal: lo más importante que el texto dice del tema; sin ella el texto pierde sentido. Puede estar escrita (explícita) o hay que deducirla (implícita).',
            'Ideas secundarias: amplían, explican o ejemplifican la principal.',
            'Argumentos: las razones con que se defiende una postura (de autoridad, con datos, con ejemplos, de causa y efecto).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las propiedades textuales',
          columnas: ['Qué es', 'Cuando falla'],
          filas: [
            {aspecto: 'Coherencia', a: 'Las ideas se relacionan con lógica y giran en torno a un tema.', b: 'El texto salta de un tema a otro sin relación.'},
            {aspecto: 'Cohesión', a: 'Las oraciones se enlazan con conectores, pronombres y sinónimos.', b: 'Repeticiones excesivas u oraciones sueltas.'},
            {aspecto: 'Adecuación', a: 'El texto se ajusta a su receptor, su propósito y la situación.', b: 'Un oficio al rector escrito con jerga de amigos.'},
          ],
        },
        {tipo: 'clave', texto: 'El tema se dice en una frase corta; la idea principal es una oración completa que afirma algo del tema.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las relaciones semánticas son las relaciones de significado entre palabras. Conocerlas ayuda a ampliar el vocabulario y a evitar errores de escritura.'},
        {
          tipo: 'comparacion',
          titulo: 'Las cuatro relaciones',
          columnas: ['Qué es', 'Ejemplos'],
          filas: [
            {aspecto: 'Sinonimia', a: 'Significado igual o parecido.', b: 'Alegre y contento; maestro y docente.'},
            {aspecto: 'Antonimia', a: 'Significado opuesto.', b: 'Frío y caliente; vivo y muerto; comprar y vender.'},
            {aspecto: 'Homonimia', a: 'Misma forma (o mismo sonido), significado distinto. Homógrafas: se escriben igual; homófonas: suenan igual.', b: 'Banco (asiento / entidad); tubo y tuvo; hola y ola.'},
            {aspecto: 'Paronimia', a: 'Palabras parecidas en sonido o escritura, pero distintas, que se confunden.', b: 'Actitud y aptitud; prever y proveer; efecto y afecto.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El informe del estudiante',
          situacion: 'Un estudiante escribe: «Tiene buena aptitud con sus compañeros».',
          explicacion: 'Confundió parónimos: lo correcto es «actitud» (forma de comportarse). «Aptitud» es la capacidad para hacer algo.',
        },
        {tipo: 'clave', texto: 'Homófonas (tubo/tuvo) suenan igual; parónimas (actitud/aptitud) solo se parecen.'},
      ],
    },
  },

  'egb-uso-recursos': {
    abierto: true,
    minutos: {1: 6},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Para investigar hay que saber de dónde viene la información. Las fuentes se clasifican según su cercanía con el hecho o el dato original.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tres tipos de fuente',
          columnas: ['Qué son', 'Ejemplos'],
          filas: [
            {aspecto: 'Primarias', a: 'Información original, de primera mano.', b: 'Un diario personal, una carta, una entrevista, un acta, una encuesta, una ley, un artículo con una investigación original.'},
            {aspecto: 'Secundarias', a: 'Analizan, resumen o interpretan las primarias.', b: 'Un libro de texto, una biografía, un artículo que comenta una investigación, una reseña.'},
            {aspecto: 'Terciarias', a: 'Organizan y ayudan a encontrar las primarias y secundarias.', b: 'Un catálogo de biblioteca, una bibliografía, un índice, un directorio de revistas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El proyecto sobre Eugenio Espejo',
          situacion: 'Un grupo usa un ejemplar del periódico «Primicias de la Cultura de Quito», una biografía de Espejo escrita en 2010 y el catálogo de la Biblioteca Nacional.',
          explicacion: 'El periódico es fuente primaria (lo escribió Espejo en 1792); la biografía, secundaria; el catálogo, terciaria.',
        },
        {tipo: 'clave', texto: 'Pregunta clave: ¿lo escribió o lo vivió quien estuvo ahí (primaria), alguien que lo estudió después (secundaria), o es una lista para encontrar fuentes (terciaria)?'},
      ],
    },
  },

  'egb-produccion-textos': {
    abierto: true,
    minutos: {1: 7, 2: 8, 3: 7, 4: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los textos se clasifican según su intención comunicativa y su forma de organizar la información. Un mismo texto puede mezclar tipos, pero uno predomina.'},
        {
          tipo: 'comparacion',
          titulo: 'Tipos de texto',
          columnas: ['Intención', 'Ejemplos'],
          filas: [
            {aspecto: 'Narrativo', a: 'Contar hechos en el tiempo, reales o imaginarios.', b: 'Cuento, novela, noticia, crónica, leyenda.'},
            {aspecto: 'Descriptivo', a: 'Decir cómo es algo o alguien.', b: 'Retrato, guía turística, descripción de un objeto.'},
            {aspecto: 'Expositivo', a: 'Explicar un tema de forma objetiva.', b: 'Artículo de divulgación, informe, texto escolar.'},
            {aspecto: 'Argumentativo', a: 'Defender una opinión (tesis) con razones.', b: 'Ensayo, artículo de opinión, editorial.'},
            {aspecto: 'Instructivo', a: 'Indicar pasos para hacer algo.', b: 'Receta, manual, reglamento.'},
            {aspecto: 'Dialogado', a: 'Presentar la conversación de varios participantes.', b: 'Entrevista, obra de teatro.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El mismo tema, dos textos',
          situacion: 'Un texto explica cómo se contagia el dengue; otro sostiene que el municipio debe fumigar cada mes y da razones.',
          explicacion: 'El primero es expositivo: informa sin tomar postura. El segundo es argumentativo: tiene una tesis y la defiende.',
        },
        {tipo: 'clave', texto: 'Expositivo explica; argumentativo opina y convence. Si hay tesis y razones para sostenerla, es argumentativo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Citar es reconocer las ideas o palabras de otros; no hacerlo es plagio. En Ecuador, en la mayoría de instituciones se usan las normas APA (7.ª edición).'},
        {
          tipo: 'comparacion',
          titulo: 'Las citas en APA',
          columnas: ['Cómo se escribe', 'Ejemplo'],
          filas: [
            {aspecto: 'Cita textual corta (menos de 40 palabras)', a: 'Entre comillas, dentro del párrafo, con autor, año y página.', b: '«Leer en voz alta mejora la comprensión» (Morales, 2021, p. 15).'},
            {aspecto: 'Cita textual larga (40 palabras o más)', a: 'En párrafo aparte, con sangría y sin comillas; al final, autor, año y página.', b: 'Bloque separado del texto.'},
            {aspecto: 'Paráfrasis', a: 'La idea con palabras propias; sin comillas, con autor y año.', b: 'Para Morales (2021), la lectura en voz alta ayuda a comprender.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'La lista de referencias',
          puntos: [
            'Libro: Apellido, Inicial. (Año). Título en cursiva. Editorial.',
            'Va al final, en orden alfabético por apellido y con sangría francesa.',
            'Con dos autores: (Pérez y Gómez, 2020). Con tres o más: (Pérez et al., 2020).',
          ],
        },
        {tipo: 'clave', texto: 'La paráfrasis también se cita: cambiar las palabras no hace propia la idea.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las palabras se agrupan en nueve categorías gramaticales. Las variables cambian de forma (género, número, persona, tiempo); las invariables siempre se escriben igual.'},
        {
          tipo: 'comparacion',
          titulo: 'Variables e invariables',
          columnas: ['Categorías', 'Ejemplos'],
          filas: [
            {aspecto: 'Variables', a: 'Sustantivo, adjetivo, determinante (incluye el artículo), pronombre y verbo.', b: 'niño/niñas; alto/altas; el/las; él/ellos; canto/cantaremos.'},
            {aspecto: 'Invariables', a: 'Adverbio, preposición, conjunción e interjección.', b: 'ayer, muy; de, para, sin; y, pero, porque; ¡ay!, ¡ojalá!'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Analiza la oración',
          situacion: '«Ayer las niñas cantaron muy alegres con su abuela.»',
          explicacion: 'Variables: las (determinante), niñas (sustantivo), cantaron (verbo), alegres (adjetivo), su (determinante), abuela (sustantivo). Invariables: ayer y muy (adverbios), con (preposición).',
        },
        {tipo: 'clave', texto: 'El adverbio nunca cambia de forma: «muy» sirve igual para «muy alto» y «muy altas».'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las oraciones se clasifican de varias formas. Las que más se preguntan son por la actitud del hablante y por su estructura.'},
        {
          tipo: 'comparacion',
          titulo: 'Según la actitud del hablante',
          columnas: ['Qué expresa', 'Ejemplo'],
          filas: [
            {aspecto: 'Enunciativa', a: 'Afirma o niega un hecho.', b: 'Mañana no hay clases.'},
            {aspecto: 'Interrogativa', a: 'Pregunta.', b: '¿Terminaste la tarea?'},
            {aspecto: 'Exclamativa', a: 'Una emoción.', b: '¡Qué lindo dibujo!'},
            {aspecto: 'Imperativa o exhortativa', a: 'Una orden o un pedido.', b: 'Guarden los libros.'},
            {aspecto: 'Desiderativa', a: 'Un deseo.', b: 'Ojalá llueva pronto.'},
            {aspecto: 'Dubitativa', a: 'Una duda o posibilidad.', b: 'Quizás venga el rector.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Según su estructura',
          puntos: [
            'Simple: un solo verbo conjugado. «Los niños juegan en el patio.»',
            'Compuesta: dos o más verbos conjugados. «Los niños juegan y las niñas leen.»',
            'Bimembre: tiene sujeto y predicado. Unimembre: no se puede dividir así («¡Buenos días!», «Llueve»).',
          ],
        },
        {tipo: 'clave', texto: 'Para saber si es simple o compuesta, cuenta los verbos conjugados (los infinitivos como «jugar» no cuentan como otro verbo conjugado).'},
      ],
    },
  },

  'egb-literatura-contexto': {
    abierto: true,
    minutos: {1: 7, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las obras literarias se agrupan en géneros según su forma y su intención. Los tres géneros clásicos son el narrativo, el lírico y el dramático.'},
        {
          tipo: 'comparacion',
          titulo: 'Los géneros y sus subgéneros',
          columnas: ['Rasgos', 'Subgéneros y ejemplos'],
          filas: [
            {aspecto: 'Narrativo (épico)', a: 'Un narrador cuenta hechos que les ocurren a personajes.', b: 'Cuento, novela («Cumandá», de Juan León Mera; «Huasipungo», de Jorge Icaza), fábula, leyenda («Cantuña»), mito.'},
            {aspecto: 'Lírico', a: 'Un yo poético expresa sentimientos; suele estar en verso.', b: 'Poema, oda, elegía, soneto, copla. Poetas como Medardo Ángel Silva o Jorge Carrera Andrade.'},
            {aspecto: 'Dramático', a: 'Diálogos y acotaciones para ser representados.', b: 'Tragedia, comedia, drama, sainete.'},
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Mito y leyenda',
          columnas: ['Mito', 'Leyenda'],
          filas: [
            {aspecto: 'Qué explica', a: 'El origen del mundo, de un pueblo o de la naturaleza.', b: 'Un hecho de un lugar concreto, mezclando lo real con lo fantástico.'},
            {aspecto: 'Personajes', a: 'Dioses y seres sobrenaturales.', b: 'Personas, a veces históricas, y seres fantásticos.'},
            {aspecto: 'Ejemplo', a: 'El origen de los cañaris (la guacamaya).', b: 'Cantuña y el atrio de San Francisco.'},
          ],
        },
        {tipo: 'clave', texto: 'La fábula es narrativa: tiene animales que actúan como personas y una moraleja.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las figuras literarias son usos especiales del lenguaje que embellecen o refuerzan lo que se dice. En el examen se pide reconocerlas en un verso o una frase.'},
        {
          tipo: 'comparacion',
          titulo: 'Las que más se preguntan',
          columnas: ['Qué hace', 'Ejemplo'],
          filas: [
            {aspecto: 'Símil o comparación', a: 'Compara dos cosas con un nexo (como, cual, igual que).', b: 'Tus ojos son como luceros.'},
            {aspecto: 'Metáfora', a: 'Identifica una cosa con otra sin nexo.', b: 'Tus ojos son luceros. Las perlas de tu boca.'},
            {aspecto: 'Personificación', a: 'Da cualidades humanas a cosas o animales.', b: 'El viento susurraba entre los árboles.'},
            {aspecto: 'Hipérbole', a: 'Exagera.', b: 'Te lo dije mil veces.'},
            {aspecto: 'Anáfora', a: 'Repite palabras al inicio de versos u oraciones.', b: 'Ya viene la lluvia, ya viene el viento, ya viene la tarde.'},
            {aspecto: 'Onomatopeya', a: 'Imita un sonido.', b: 'El tic tac del reloj.'},
            {aspecto: 'Epíteto', a: 'Un adjetivo que repite una cualidad propia del sustantivo.', b: 'La blanca nieve.'},
            {aspecto: 'Antítesis', a: 'Opone dos ideas contrarias.', b: 'Es tan corto el amor y es tan largo el olvido (Neruda).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'En una copla popular',
          situacion: '«Tu cara es una rosa / que nace en el jardín; / tus ojos, como estrellas, / no dejan de lucir.»',
          explicacion: '«Tu cara es una rosa» es metáfora (sin nexo); «tus ojos, como estrellas» es símil (con «como»).',
        },
        {tipo: 'clave', texto: 'Si hay «como», es símil; si no lo hay y una cosa «es» otra, es metáfora.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const VL = 'egb-variedades-linguisticas';
const CE = 'egb-cultura-escrita';
const LI = 'egb-lengua-interaccion';
const EO = 'egb-expresion-oral';
const CT = 'egb-comprension-textos';
const UR = 'egb-uso-recursos';
const PT = 'egb-produccion-textos';
const LC = 'egb-literatura-contexto';

export const PREGUNTAS_LENGUA: Pregunta[] = [
  // ── Variedades lingüísticas
  q('l-vl-01', `${VL}-1`, D, 2, 'Una docente usa un lenguaje formal en la reunión de padres y uno coloquial con su familia. ¿Qué variedad lingüística muestra?', ['Diafásica o situacional', 'Diatópica o geográfica', 'Diastrática o social', 'Diacrónica o histórica'], 0, [
    'Correcto: cambia el registro según la situación.',
    'La diatópica depende del lugar, y ella está en la misma ciudad.',
    'La diastrática depende del nivel social del hablante, que no cambió.',
    'La diacrónica depende de la época.',
  ]),
  q('l-vl-02', `${VL}-1`, PP, 2, 'En la Sierra se dice «guagua» para niño; en otros países se usa «guagua» para el bus. Es una variedad ____.', ['diatópica', 'diacrónica', 'diafásica', 'diastrática'], 0, [
    'Correcto: depende del lugar donde se habla.',
    'No es un cambio en el tiempo.',
    'No depende de la situación comunicativa.',
    'No depende del nivel social del hablante.',
  ], {formato: 'completamiento'}),
  q('l-vl-03', `${VL}-1`, PP, 2, 'Relaciona cada variedad con aquello de lo que depende.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: diatópica-lugar, diastrática-nivel social, diafásica-situación, diacrónica-época.',
    'La diatópica depende del lugar; la diastrática, del nivel social.',
    'La diastrática depende del nivel social; la diafásica, de la situación.',
    'La diafásica depende de la situación; la diacrónica, de la época.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Diatópica', 'Diastrática', 'Diafásica', 'Diacrónica'], derecha: ['El nivel social y educativo', 'La época', 'El lugar', 'La situación de comunicación']}, solucion: [2, 0, 3, 1]}),
  q('l-vl-04', `${VL}-2`, D, 2, 'En una comunidad el kichwa se habla en la casa y en la minga, pero los trámites, la escuela y la radio usan solo el castellano. Esta situación se llama ____.', ['diglosia', 'bilingüismo individual', 'variedad diatópica', 'interculturalidad'], 0, [
    'Correcto: dos lenguas con funciones y prestigio desiguales en la misma comunidad.',
    'El bilingüismo se refiere a la persona que usa dos lenguas, no al prestigio desigual.',
    'La variedad diatópica es una forma regional de la misma lengua.',
    'La interculturalidad es una relación de respeto entre culturas: es lo que se busca, no lo descrito.',
  ], {formato: 'completamiento'}),
  q('l-vl-05', `${VL}-2`, D, 2, 'Según la Constitución de 2008, ¿cuáles son idiomas oficiales de relación intercultural?', ['El castellano, el kichwa y el shuar', 'Solo el castellano', 'El castellano y el inglés', 'Todas las lenguas por igual en todo el país'], 0, [
    'Correcto: así lo dice el artículo 2.',
    'El castellano es el idioma oficial, pero no el único de relación intercultural.',
    'El inglés no aparece en la Constitución.',
    'Las demás lenguas ancestrales son de uso oficial para sus pueblos, en sus territorios.',
  ]),
  q('l-vl-06', `${VL}-2`, PP, 2, '¿Qué diferencia la diglosia del bilingüismo?', ['La diglosia es social y supone prestigio desigual; el bilingüismo es la capacidad de una persona de usar dos lenguas', 'Son lo mismo', 'El bilingüismo solo ocurre en las ciudades', 'La diglosia es hablar con errores'], 0, [
    'Correcto: una habla de la comunidad; el otro, del individuo.',
    'Son conceptos distintos.',
    'El bilingüismo no depende del lugar.',
    'La diglosia no tiene relación con los errores.',
  ]),
  q('l-vl-07', `${VL}-1`, PP, 2, '«Vuestra merced» pasó con los siglos a ser «usted». Este cambio es una variedad ____.', ['diacrónica', 'diatópica', 'diafásica', 'diastrática'], 0, [
    'Correcto: es un cambio de la lengua en el tiempo.',
    'No depende del lugar.',
    'No depende de la situación.',
    'No depende del nivel social.',
  ], {formato: 'completamiento'}),
  q('l-vl-08', `${VL}-2`, PP, 2, '¿Cuáles son lenguas de nacionalidades indígenas de Ecuador?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '1, 3 y 4'], 0, [
    'Correcto: el kichwa, el shuar y el tsa\'fiki (de los tsáchilas).',
    'El guaraní es de Paraguay y otros países del sur.',
    'El guaraní no es una lengua de Ecuador.',
    'El guaraní no es una lengua de Ecuador.',
  ], {formato: 'seleccion', elementos: ['Kichwa', 'Shuar', 'Guaraní', 'Tsa\'fiki'], solucion: [0, 1, 3]}),

  // ── Cultura escrita: funciones del lenguaje
  q('l-ce-01', `${CE}-1`, D, 2, '«¿Aló? ¿Me escuchan bien al fondo?» ¿Qué función del lenguaje predomina?', ['Fática', 'Apelativa', 'Referencial', 'Metalingüística'], 0, [
    'Correcto: comprueba que el canal funciona.',
    'No busca que el receptor haga algo, sino verificar el contacto.',
    'No informa sobre un tema.',
    'No habla de la lengua.',
  ]),
  q('l-ce-02', `${CE}-1`, D, 2, '«“Mesa” es un sustantivo común y femenino.» La función que predomina es la ____.', ['metalingüística', 'poética', 'expresiva', 'fática'], 0, [
    'Correcto: usa la lengua para hablar de la lengua.',
    'No busca la belleza de la forma.',
    'No expresa sentimientos del emisor.',
    'No verifica el canal.',
  ], {formato: 'completamiento'}),
  q('l-ce-03', `${CE}-1`, D, 2, 'Relaciona cada mensaje con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: dato del Chimborazo-referencial, «¡Qué alegría!»-expresiva, «Abran el libro»-apelativa, poema-poética.',
    'El dato objetivo es referencial; la exclamación, expresiva.',
    'La exclamación es expresiva; la orden, apelativa.',
    'La orden es apelativa; el poema, poética.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['El Chimborazo mide 6263 metros.', '¡Qué alegría verlos otra vez!', 'Abran el libro en la página 20.', 'Verde que te quiero verde.'], derecha: ['Apelativa', 'Referencial', 'Poética', 'Expresiva']}, solucion: [1, 3, 0, 2]}),
  q('l-ce-04', `${CE}-1`, PP, 2, 'En un afiche que dice «¡Vacúnate y protege a tu familia!», la función principal es la ____.', ['apelativa', 'referencial', 'fática', 'metalingüística'], 0, [
    'Correcto: busca que el receptor actúe; usa imperativos.',
    'No solo informa: pide una acción.',
    'No verifica el canal.',
    'No habla de la lengua.',
  ], {formato: 'completamiento'}),
  q('l-ce-05', `${CE}-1`, PP, 1, '¿Qué función predomina en un texto de ciencias que explica cómo respiran las plantas?', ['Referencial', 'Expresiva', 'Poética', 'Fática'], 0, [
    'Correcto: transmite información objetiva sobre un tema.',
    'No expresa sentimientos del autor.',
    'No busca la belleza de la forma.',
    'No se centra en el canal.',
  ]),
  q('l-ce-06', `${CE}-1`, PP, 2, 'La función expresiva se centra en ____.', ['el emisor', 'el receptor', 'el código', 'el canal'], 0, [
    'Correcto: manifiesta sus emociones y opiniones.',
    'La centrada en el receptor es la apelativa.',
    'La centrada en el código es la metalingüística.',
    'La centrada en el canal es la fática.',
  ], {formato: 'completamiento'}),
  q('l-ce-07', `${CE}-1`, PP, 2, 'Un trabalenguas como «Tres tristes tigres tragaban trigo» destaca sobre todo la función ____.', ['poética', 'referencial', 'apelativa', 'fática'], 0, [
    'Correcto: juega con la forma y el sonido del mensaje.',
    'No pretende informar sobre tigres.',
    'No pide al receptor que haga algo.',
    'No verifica el canal.',
  ], {formato: 'completamiento'}),
  q('l-ce-08', `${CE}-1`, PP, 3, '¿Qué función se centra en el mensaje mismo, en cómo está dicho?', ['Poética', 'Referencial', 'Metalingüística', 'Expresiva'], 0, [
    'Correcto: importa la forma y la belleza del mensaje.',
    'La referencial se centra en el tema o referente.',
    'La metalingüística se centra en el código.',
    'La expresiva se centra en el emisor.',
  ]),

  // ── La lengua en interacción social
  q('l-li-01', `${LI}-1`, D, 2, 'Dos grupos defienden por turnos posturas opuestas sobre el uso del celular en clase, con un moderador. ¿Qué formato es?', ['Debate', 'Mesa redonda', 'Panel', 'Simposio'], 0, [
    'Correcto: la confrontación de posturas opuestas lo define.',
    'En la mesa redonda hay puntos de vista distintos, pero no dos bandos.',
    'En el panel los expertos conversan entre sí.',
    'En el simposio se exponen aspectos complementarios.',
  ]),
  q('l-li-02', `${LI}-1`, D, 2, 'Tras proyectar un documental, todo el auditorio participa con preguntas y opiniones guiadas por un moderador. Es un ____.', ['foro', 'debate', 'simposio', 'panel'], 0, [
    'Correcto: la participación abierta del público lo define.',
    'El debate enfrenta dos posturas.',
    'En el simposio exponen expertos uno tras otro.',
    'En el panel conversan expertos frente al público.',
  ], {formato: 'completamiento'}),
  q('l-li-03', `${LI}-1`, D, 3, 'Cuatro especialistas exponen, uno tras otro, distintos aspectos de la desnutrición infantil: la salud, la economía, la escuela y la alimentación. ¿Qué formato es?', ['Simposio', 'Debate', 'Foro', 'Entrevista'], 0, [
    'Correcto: exposiciones sucesivas y complementarias sobre un tema.',
    'No hay posturas enfrentadas.',
    'En el foro participa el público.',
    'No hay entrevistador ni entrevistado.',
  ]),
  q('l-li-04', `${LI}-1`, PP, 2, 'Relaciona cada formato con su rasgo.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: debate-posturas opuestas, panel-conversación entre expertos, foro-participa el público, mesa redonda-puntos de vista diversos.',
    'El debate tiene posturas opuestas; el panel, conversación entre expertos.',
    'El panel es conversación entre expertos; en el foro habla el público.',
    'En el foro habla el público; la mesa redonda reúne puntos de vista diversos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Debate', 'Panel', 'Foro', 'Mesa redonda'], derecha: ['Participa todo el público', 'Dos posturas opuestas', 'Expertos con puntos de vista diversos y un moderador', 'Expertos conversan entre sí']}, solucion: [1, 3, 0, 2]}),
  q('l-li-05', `${LI}-1`, PP, 1, '¿Quién organiza los turnos y mantiene el orden en un debate?', ['El moderador', 'El público', 'El entrevistado', 'El secretario de la asamblea'], 0, [
    'Correcto: da la palabra y controla el tiempo.',
    'El público escucha y, a veces, pregunta al final.',
    'No hay entrevistado en un debate.',
    'El secretario toma notas en una asamblea.',
  ]),
  q('l-li-06', `${LI}-1`, PP, 2, 'En una mesa redonda, los participantes ____.', ['exponen puntos de vista distintos sobre un tema, guiados por un moderador', 'defienden dos posturas opuestas para ganar', 'solo responden preguntas de un entrevistador', 'son todos estudiantes del público'], 0, [
    'Correcto: no hay ganador, se enriquece la visión del tema.',
    'Eso describe un debate.',
    'Eso describe una entrevista.',
    'Suelen ser especialistas o personas informadas.',
  ], {formato: 'completamiento'}),
  q('l-li-07', `${LI}-1`, PP, 2, 'Un estudiante prepara preguntas para conversar con una abuela sobre las fiestas de su pueblo y graba sus respuestas. ¿Qué formato usa?', ['Entrevista', 'Debate', 'Simposio', 'Panel'], 0, [
    'Correcto: un entrevistador pregunta con un propósito y otro responde.',
    'No hay posturas enfrentadas.',
    'No hay varios expositores.',
    'No hay varios expertos conversando.',
  ]),
  q('l-li-08', `${LI}-1`, PP, 2, '¿En cuáles de estos formatos hay un moderador?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: debate, mesa redonda y foro tienen moderador.',
    'Una conversación espontánea entre amigos no tiene moderador.',
    'Una conversación espontánea no tiene moderador.',
    'Una conversación espontánea no tiene moderador.',
  ], {formato: 'seleccion', elementos: ['Debate', 'Mesa redonda', 'Conversación espontánea entre amigos', 'Foro'], solucion: [0, 1, 3]}),

  // ── Expresión oral: elementos de la comunicación
  q('l-eo-01', `${EO}-1`, D, 2, 'Durante una videollamada con los padres la conexión se corta a ratos. ¿Qué elemento de la comunicación afecta esa falla?', ['El canal (ruido)', 'El código', 'El referente', 'El emisor'], 0, [
    'Correcto: es ruido en el medio físico por donde viaja el mensaje.',
    'El código es la lengua compartida.',
    'El referente es el tema del mensaje.',
    'El emisor sigue siendo la docente.',
  ]),
  q('l-eo-02', `${EO}-1`, D, 2, 'Un turista que solo habla inglés no entiende una explicación en castellano. Falla el ____.', ['código', 'canal', 'mensaje', 'contexto'], 0, [
    'Correcto: emisor y receptor no comparten el mismo sistema de signos.',
    'El canal (el aire, la voz) funciona.',
    'El mensaje existe, pero no puede descifrarse.',
    'El contexto no es lo que falla.',
  ], {formato: 'completamiento'}),
  q('l-eo-03', `${EO}-1`, D, 1, 'Cuando el receptor responde al emisor, se produce la ____.', ['retroalimentación', 'interferencia', 'codificación', 'diglosia'], 0, [
    'Correcto: el receptor pasa a ser emisor.',
    'La interferencia es el ruido.',
    'La codificación la hace el emisor al formar el mensaje.',
    'La diglosia es una situación entre lenguas.',
  ], {formato: 'completamiento'}),
  q('l-eo-04', `${EO}-1`, PP, 2, 'Relaciona cada elemento con un ejemplo de una carta enviada por correo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: emisor-quien la escribe, canal-el papel, código-el castellano escrito, receptor-quien la lee.',
    'El emisor es quien escribe; el canal, el papel.',
    'El canal es el papel; el código, el castellano escrito.',
    'El código es el castellano escrito; el receptor, quien lee.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Emisor', 'Canal', 'Código', 'Receptor'], derecha: ['El papel', 'Quien la lee', 'Quien la escribe', 'El castellano escrito']}, solucion: [2, 0, 3, 1]}),
  q('l-eo-05', `${EO}-1`, PP, 2, 'En una conversación en lengua de señas ecuatoriana, ¿cuál es el código?', ['La lengua de señas', 'Las manos', 'La luz', 'El tema de la conversación'], 0, [
    'Correcto: es el sistema de signos compartido.',
    'Las manos producen los signos, pero no son el sistema.',
    'La luz permite ver los signos: es parte del canal.',
    'El tema es el referente.',
  ]),
  q('l-eo-06', `${EO}-1`, PP, 2, 'La bulla del recreo que no deja oír la explicación de la docente es ____.', ['ruido', 'código', 'retroalimentación', 'referente'], 0, [
    'Correcto: cualquier interferencia en la comunicación.',
    'El código es la lengua.',
    'La retroalimentación es la respuesta del receptor.',
    'El referente es el tema.',
  ], {formato: 'completamiento'}),
  q('l-eo-07', `${EO}-1`, PP, 2, '¿Qué elemento es la situación y el tema al que se refiere el mensaje?', ['El contexto o referente', 'El canal', 'El código', 'El receptor'], 0, [
    'Correcto: da sentido al mensaje.',
    'El canal es el medio físico.',
    'El código es el sistema de signos.',
    'El receptor es quien recibe el mensaje.',
  ]),
  q('l-eo-08', `${EO}-1`, PP, 3, 'Una docente explica fracciones con un ejemplo de reparto de pan y los estudiantes asienten y preguntan. ¿Qué muestra que la comunicación funcionó?', ['La retroalimentación de los estudiantes', 'El canal', 'El código', 'El ruido'], 0, [
    'Correcto: sus respuestas y preguntas indican que el mensaje llegó.',
    'El canal permite el mensaje, pero no confirma la comprensión.',
    'El código compartido es necesario, pero la evidencia es la respuesta.',
    'El ruido dificulta la comunicación.',
  ]),

  // ── Comprensión de textos
  q('l-ct-01', `${CT}-1`, D, 2, '«El páramo funciona como una esponja: retiene el agua de la lluvia y la niebla y la suelta poco a poco. Por eso, de él depende el agua de muchas ciudades andinas.» ¿Cuál es la idea principal?', ['El páramo regula el agua de la que dependen muchas ciudades', 'El páramo es frío', 'La niebla es agua', 'Las ciudades andinas son grandes'], 0, [
    'Correcto: es lo más importante que el texto afirma del tema.',
    'El texto no habla del frío.',
    'Es un detalle, no la idea principal.',
    'El texto no trata del tamaño de las ciudades.',
  ]),
  q('l-ct-02', `${CT}-1`, PP, 2, 'Un texto usa conectores como «además», «sin embargo» y «por lo tanto», y pronombres para no repetir palabras. ¿Qué propiedad textual se cumple?', ['Cohesión', 'Adecuación', 'Coherencia temática', 'Corrección ortográfica'], 0, [
    'Correcto: son mecanismos que enlazan las oraciones.',
    'La adecuación es el ajuste al receptor y la situación.',
    'La coherencia es la unidad lógica de sentido.',
    'La ortografía es otra cosa.',
  ]),
  q('l-ct-03', `${CT}-1`, PP, 2, 'Un oficio dirigido al director distrital empieza con «Qué fue, pana». ¿Qué propiedad falla?', ['La adecuación', 'La cohesión', 'La coherencia', 'La sinonimia'], 0, [
    'Correcto: el registro no corresponde al receptor ni a la situación.',
    'El problema no es cómo se enlazan las oraciones.',
    'El problema no es la lógica de las ideas.',
    'La sinonimia es una relación entre palabras.',
  ]),
  q('l-ct-04', `${CT}-1`, PP, 2, 'En un artículo de opinión, «según la UNESCO, 1 de cada 3 niños…» es un argumento ____.', ['de autoridad y con datos', 'de ejemplificación personal', 'de analogía', 'sin fundamento'], 0, [
    'Correcto: cita a una institución reconocida y una cifra.',
    'No es una experiencia personal.',
    'No compara dos situaciones parecidas.',
    'Tiene fundamento: una fuente y un dato.',
  ], {formato: 'completamiento'}),
  q('l-ct-05', `${CT}-2`, D, 2, '«Actitud» y «aptitud» son palabras ____.', ['parónimas', 'sinónimas', 'antónimas', 'homógrafas'], 0, [
    'Correcto: se parecen en sonido y escritura, pero significan cosas distintas.',
    'No significan lo mismo: actitud es disposición; aptitud, capacidad.',
    'No son opuestas.',
    'No se escriben igual.',
  ], {formato: 'completamiento'}),
  q('l-ct-06', `${CT}-2`, D, 2, '«Tuvo» (del verbo tener) y «tubo» (cilindro hueco) son palabras ____.', ['homófonas', 'parónimas', 'sinónimas', 'antónimas'], 0, [
    'Correcto: suenan igual y se escriben distinto.',
    'No solo se parecen: suenan exactamente igual.',
    'No significan lo mismo.',
    'No son opuestas.',
  ], {formato: 'completamiento'}),
  q('l-ct-07', `${CT}-2`, PP, 2, 'Relaciona cada par con su relación semántica.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: alegre-contento sinonimia, vivo-muerto antonimia, banco (asiento)-banco (entidad) homonimia, prever-proveer paronimia.',
    'Alegre y contento son sinónimos; vivo y muerto, antónimos.',
    'Vivo y muerto son antónimos; los dos «banco», homónimos.',
    'Los dos «banco» son homónimos; prever y proveer, parónimos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Alegre / contento', 'Vivo / muerto', 'Banco (asiento) / banco (entidad)', 'Prever / proveer'], derecha: ['Homonimia', 'Sinonimia', 'Paronimia', 'Antonimia']}, solucion: [1, 3, 0, 2]}),
  q('l-ct-08', `${CT}-2`, PP, 1, 'El antónimo de «generoso» es ____.', ['tacaño', 'amable', 'dadivoso', 'alegre'], 0, [
    'Correcto: significa lo opuesto.',
    'Amable no es lo contrario de generoso.',
    'Dadivoso es sinónimo de generoso.',
    'Alegre no se relaciona por oposición.',
  ], {formato: 'completamiento'}),
  q('l-ct-09', `${CT}-1`, PP, 2, '¿Qué diferencia al tema de la idea principal?', ['El tema dice de qué trata el texto en pocas palabras; la idea principal afirma lo más importante sobre él', 'Son lo mismo', 'El tema siempre está al final', 'La idea principal es un ejemplo'], 0, [
    'Correcto: «el agua del páramo» es tema; «el páramo regula el agua de las ciudades» es idea principal.',
    'Son distintos: uno nombra, la otra afirma.',
    'El tema no tiene una posición fija.',
    'Los ejemplos son ideas secundarias.',
  ]),

  // ── Uso de recursos: fuentes
  q('l-ur-01', `${UR}-1`, D, 2, 'El diario que escribió un soldado durante la guerra de 1941 es una fuente ____.', ['primaria', 'secundaria', 'terciaria', 'digital'], 0, [
    'Correcto: es un testimonio de primera mano.',
    'Una secundaria analiza o resume a las primarias.',
    'Una terciaria organiza y ayuda a encontrar fuentes.',
    'El formato no define su tipo.',
  ], {formato: 'completamiento'}),
  q('l-ur-02', `${UR}-1`, D, 2, 'Un libro de texto escolar que resume la historia del Ecuador es una fuente ____.', ['secundaria', 'primaria', 'terciaria', 'oral'], 0, [
    'Correcto: interpreta y resume fuentes primarias.',
    'No es un documento original de la época.',
    'No es una lista para encontrar fuentes.',
    'Es escrita, y su tipo lo define su relación con el hecho.',
  ], {formato: 'completamiento'}),
  q('l-ur-03', `${UR}-1`, D, 2, 'El catálogo en línea de la Biblioteca Nacional, que indica dónde encontrar libros y revistas, es una fuente ____.', ['terciaria', 'primaria', 'secundaria', 'falsa'], 0, [
    'Correcto: organiza y remite a otras fuentes.',
    'No contiene la información original.',
    'No analiza ni resume un tema.',
    'Es una fuente legítima.',
  ], {formato: 'completamiento'}),
  q('l-ur-04', `${UR}-1`, PP, 2, '¿Cuáles son fuentes primarias?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: una carta original, una entrevista grabada y el acta de una sesión.',
    'Una biografía escrita después es fuente secundaria.',
    'Una biografía escrita después es secundaria.',
    'Una biografía escrita después es secundaria.',
  ], {formato: 'seleccion', elementos: ['Una carta original de Manuela Sáenz', 'Una biografía de Manuela Sáenz escrita en 2005', 'Una entrevista grabada a un excombatiente', 'El acta de una sesión del concejo municipal'], solucion: [0, 2, 3]}),
  q('l-ur-05', `${UR}-1`, PP, 2, 'Relaciona cada recurso con su tipo de fuente.', ['1b, 2a, 3c', '1a, 2b, 3c', '1b, 2c, 3a', '1c, 2a, 3b'], 0, [
    'Correcto: encuesta aplicada por el docente-primaria, artículo que comenta esa encuesta-secundaria, bibliografía-terciaria.',
    'La encuesta original es primaria; el comentario, secundario.',
    'El comentario es secundario; la bibliografía, terciaria.',
    'La encuesta original es primaria.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Encuesta aplicada por el docente a sus estudiantes', 'Artículo que comenta los resultados de esa encuesta', 'Bibliografía sobre evaluación educativa'], derecha: ['Secundaria', 'Primaria', 'Terciaria']}, solucion: [1, 0, 2]}),
  q('l-ur-06', `${UR}-1`, PP, 1, '¿Qué caracteriza a una fuente primaria?', ['Es información original, de primera mano', 'Resume otras fuentes', 'Es un índice de otras fuentes', 'Siempre es un libro'], 0, [
    'Correcto: la produjo quien vivió o investigó el hecho.',
    'Eso caracteriza a la secundaria.',
    'Eso caracteriza a la terciaria.',
    'Puede ser una carta, una foto, una entrevista o un acta.',
  ]),
  q('l-ur-07', `${UR}-1`, PP, 2, 'Para escribir sobre la Revolución Liberal, un estudiante encuentra un discurso de Eloy Alfaro de 1895. Ese discurso es una fuente ____.', ['primaria', 'secundaria', 'terciaria', 'de opinión ajena'], 0, [
    'Correcto: es el documento original de la época.',
    'No es un análisis posterior.',
    'No es un catálogo ni un índice.',
    'Es la voz directa del protagonista.',
  ], {formato: 'completamiento'}),
  q('l-ur-08', `${UR}-1`, PP, 2, '¿Por qué conviene contrastar varias fuentes al investigar?', ['Para verificar la información y reducir sesgos', 'Para copiar más texto', 'Porque las fuentes primarias siempre son falsas', 'Para no tener que citar'], 0, [
    'Correcto: comparar fuentes ayuda a detectar errores e interpretaciones parciales.',
    'Investigar no es copiar.',
    'Las primarias son valiosas, aunque también se analizan críticamente.',
    'Siempre hay que citar las fuentes usadas.',
  ]),

  // ── Producción de textos
  q('l-pt-01', `${PT}-1`, D, 2, 'Un texto presenta una tesis sobre el uso de la tecnología en el aula y la defiende con razones y datos. ¿Qué tipo de texto es?', ['Argumentativo', 'Expositivo', 'Narrativo', 'Instructivo'], 0, [
    'Correcto: defiende una opinión con argumentos.',
    'El expositivo explica sin tomar postura.',
    'El narrativo cuenta hechos.',
    'El instructivo indica pasos.',
  ]),
  q('l-pt-02', `${PT}-1`, PP, 2, 'Relaciona cada texto con su tipo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: receta-instructivo, cuento-narrativo, editorial-argumentativo, guía turística-descriptivo.',
    'La receta es instructiva; el cuento, narrativo.',
    'El cuento es narrativo; el editorial, argumentativo.',
    'El editorial es argumentativo; la guía turística, descriptiva.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Receta del encebollado', 'Cuento', 'Editorial de un periódico', 'Guía turística de Cuenca'], derecha: ['Narrativo', 'Descriptivo', 'Instructivo', 'Argumentativo']}, solucion: [2, 0, 3, 1]}),
  q('l-pt-03', `${PT}-1`, PP, 2, 'Un artículo de divulgación explica cómo se forma el arcoíris, sin dar opiniones. Es un texto ____.', ['expositivo', 'argumentativo', 'narrativo', 'dialogado'], 0, [
    'Correcto: explica de forma objetiva.',
    'No defiende una tesis.',
    'No cuenta una historia.',
    'No presenta una conversación.',
  ], {formato: 'completamiento'}),
  q('l-pt-04', `${PT}-2`, D, 2, 'Según APA, ¿cómo se escribe una cita textual de menos de 40 palabras?', ['Entre comillas, dentro del párrafo, con autor, año y página', 'En un bloque aparte, con sangría y sin comillas', 'Sin indicar el autor', 'Solo con el título del libro'], 0, [
    'Correcto: es una cita textual corta.',
    'Así se escriben las citas de 40 palabras o más.',
    'Siempre se indica el autor.',
    'Se usan autor y año, no solo el título.',
  ]),
  q('l-pt-05', `${PT}-2`, PP, 2, '¿Cuál es la referencia de un libro escrita en formato APA (7.ª edición)?', ['Freire, P. (1970). Pedagogía del oprimido. Siglo XXI.', 'Pedagogía del oprimido, Paulo Freire, Siglo XXI, 1970.', 'Paulo Freire. «Pedagogía del oprimido». 1970. Siglo XXI.', '(Freire, Pedagogía del oprimido, Siglo XXI)'], 0, [
    'Correcto: apellido, inicial, año entre paréntesis, título en cursiva y editorial.',
    'El orden no corresponde a APA: empieza por el título.',
    'APA usa el apellido y la inicial, y el título en cursiva, no entre comillas.',
    'Esa forma parece una cita dentro del texto, no una referencia.',
  ]),
  q('l-pt-06', `${PT}-2`, PP, 2, 'Expresar con palabras propias la idea de un autor, indicando su apellido y el año, se llama ____.', ['paráfrasis', 'plagio', 'cita textual larga', 'bibliografía'], 0, [
    'Correcto: la idea sigue siendo del autor y se le reconoce.',
    'El plagio es usar la idea sin citar.',
    'La cita textual copia las palabras exactas.',
    'La bibliografía es la lista de fuentes.',
  ], {formato: 'completamiento'}),
  q('l-pt-07', `${PT}-3`, D, 2, '¿Cuáles son categorías gramaticales invariables?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: adverbio, preposición y conjunción no cambian de forma.',
    'El adjetivo es variable: cambia de género y número.',
    'El adjetivo es variable.',
    'El adjetivo es variable.',
  ], {formato: 'seleccion', elementos: ['Adverbio', 'Adjetivo', 'Preposición', 'Conjunción'], solucion: [0, 2, 3]}),
  q('l-pt-08', `${PT}-3`, PP, 2, 'En «Los niños corrieron muy rápido hacia el patio», la palabra «hacia» es una ____.', ['preposición', 'conjunción', 'adverbio', 'interjección'], 0, [
    'Correcto: relaciona «corrieron» con «el patio».',
    'Las conjunciones unen oraciones o elementos iguales (y, pero).',
    'Los adverbios modifican al verbo, como «muy» o «rápido».',
    'Las interjecciones expresan emociones (¡ay!).',
  ], {formato: 'completamiento'}),
  q('l-pt-09', `${PT}-3`, PP, 2, '¿Por qué el verbo es una palabra variable?', ['Porque cambia según la persona, el número y el tiempo', 'Porque siempre se escribe igual', 'Porque solo tiene una forma en infinitivo', 'Porque no tiene significado'], 0, [
    'Correcto: canto, cantas, cantaremos, cantaron.',
    'Es lo contrario: cambia mucho de forma.',
    'El infinitivo es solo una de sus formas.',
    'Expresa acciones, estados o procesos.',
  ]),
  q('l-pt-10', `${PT}-4`, D, 2, '«Ojalá mañana salga el sol.» Según la actitud del hablante, es una oración ____.', ['desiderativa', 'dubitativa', 'imperativa', 'enunciativa'], 0, [
    'Correcto: expresa un deseo.',
    'La dubitativa expresa duda (quizás, tal vez).',
    'La imperativa da una orden.',
    'La enunciativa afirma o niega un hecho.',
  ], {formato: 'completamiento'}),
  q('l-pt-11', `${PT}-4`, PP, 2, '¿Cuál de estas oraciones es compuesta?', ['Los niños juegan y las niñas leen.', 'Los niños juegan en el patio.', 'Mañana iremos al museo.', '¡Qué bonito día!'], 0, [
    'Correcto: tiene dos verbos conjugados (juegan, leen).',
    'Tiene un solo verbo conjugado: es simple.',
    'Tiene un solo verbo conjugado.',
    'No tiene verbo conjugado: es unimembre.',
  ]),
  q('l-pt-12', `${PT}-4`, PP, 2, 'Relaciona cada oración con su tipo según la actitud del hablante.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: «Cierren la puerta»-imperativa, «Quizás llueva»-dubitativa, «¿Ya comiste?»-interrogativa, «Hoy es lunes»-enunciativa.',
    'La orden es imperativa; «quizás» marca duda.',
    'La duda es dubitativa; la pregunta, interrogativa.',
    'La pregunta es interrogativa; el dato, enunciativo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cierren la puerta.', 'Quizás llueva esta tarde.', '¿Ya comiste?', 'Hoy es lunes.'], derecha: ['Interrogativa', 'Imperativa', 'Enunciativa', 'Dubitativa']}, solucion: [1, 3, 0, 2]}),

  // ── Literatura en contexto
  q('l-lc-01', `${LC}-1`, D, 2, '¿A qué género literario pertenece «Huasipungo», de Jorge Icaza?', ['Narrativo', 'Lírico', 'Dramático', 'Didáctico'], 0, [
    'Correcto: es una novela; un narrador cuenta hechos de personajes.',
    'El lírico expresa sentimientos de un yo poético.',
    'El dramático se escribe para ser representado.',
    'No es un texto didáctico.',
  ]),
  q('l-lc-02', `${LC}-1`, PP, 2, 'La historia de Cantuña, que hizo un pacto con el diablo para terminar el atrio de San Francisco en Quito, es una ____.', ['leyenda', 'fábula', 'oda', 'tragedia'], 0, [
    'Correcto: mezcla un lugar y hechos reales con lo fantástico.',
    'La fábula tiene animales y moraleja.',
    'La oda es un poema lírico de alabanza.',
    'La tragedia es una obra dramática.',
  ], {formato: 'completamiento'}),
  q('l-lc-03', `${LC}-1`, PP, 2, 'Un texto con diálogos y acotaciones, escrito para ser representado en un escenario, pertenece al género ____.', ['dramático', 'narrativo', 'lírico', 'expositivo'], 0, [
    'Correcto: es teatro.',
    'En el narrativo un narrador cuenta la historia.',
    'El lírico expresa sentimientos.',
    'El expositivo no es un género literario.',
  ], {formato: 'completamiento'}),
  q('l-lc-04', `${LC}-1`, PP, 2, '¿Qué diferencia al mito de la leyenda?', ['El mito explica el origen del mundo o de un pueblo con dioses; la leyenda mezcla hechos de un lugar con lo fantástico', 'El mito siempre es en verso', 'La leyenda tiene moraleja con animales', 'No hay diferencia'], 0, [
    'Correcto: cambia lo que explica y el tipo de personajes.',
    'Los mitos suelen contarse en prosa.',
    'Eso describe a la fábula.',
    'Sí hay diferencias claras.',
  ]),
  q('l-lc-05', `${LC}-1`, PP, 1, '¿Qué subgénero tiene animales que actúan como personas y termina con una moraleja?', ['La fábula', 'La elegía', 'La comedia', 'El mito'], 0, [
    'Correcto: es narrativa y enseña algo.',
    'La elegía es un poema de dolor.',
    'La comedia es dramática.',
    'El mito explica orígenes con dioses.',
  ]),
  q('l-lc-06', `${LC}-2`, D, 2, '«Tus ojos son luceros.» ¿Qué figura literaria es?', ['Metáfora', 'Símil', 'Hipérbole', 'Onomatopeya'], 0, [
    'Correcto: identifica los ojos con luceros sin usar «como».',
    'Para ser símil debería decir «como luceros».',
    'No es una exageración evidente.',
    'No imita un sonido.',
  ]),
  q('l-lc-07', `${LC}-2`, D, 2, 'En «El viento susurraba secretos entre los árboles» hay una ____.', ['personificación', 'antítesis', 'anáfora', 'comparación'], 0, [
    'Correcto: da al viento una acción humana.',
    'No opone ideas contrarias.',
    'No repite palabras al inicio de versos.',
    'No hay nexo de comparación.',
  ], {formato: 'completamiento'}),
  q('l-lc-08', `${LC}-2`, PP, 2, 'Relaciona cada frase con su figura literaria.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: «como dos luceros»-símil, «mil veces»-hipérbole, «tic tac»-onomatopeya, «blanca nieve»-epíteto.',
    'Con «como» es símil; «mil veces» es hipérbole.',
    '«Mil veces» es hipérbole; «tic tac», onomatopeya.',
    '«Tic tac» es onomatopeya; «blanca nieve», epíteto.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Sus ojos brillaban como dos luceros.', 'Te lo he dicho mil veces.', 'El tic tac del reloj no me deja dormir.', 'Cayó la blanca nieve.'], derecha: ['Onomatopeya', 'Símil', 'Epíteto', 'Hipérbole']}, solucion: [1, 3, 0, 2]}),
  q('l-lc-09', `${LC}-2`, PP, 3, '«Es tan corto el amor y es tan largo el olvido» (Neruda). La figura principal es la ____.', ['antítesis', 'onomatopeya', 'personificación', 'hipérbole'], 0, [
    'Correcto: opone «corto» y «largo», «amor» y «olvido».',
    'No imita sonidos.',
    'No atribuye rasgos humanos a algo.',
    'No exagera: contrasta.',
  ], {formato: 'completamiento'}),
  q('l-lc-10', `${LC}-2`, PP, 2, '¿Qué figura repite una palabra al inicio de varios versos?', ['Anáfora', 'Epíteto', 'Metáfora', 'Símil'], 0, [
    'Correcto: como «Ya viene la lluvia, ya viene el viento, ya viene la tarde».',
    'El epíteto es un adjetivo que repite una cualidad propia.',
    'La metáfora identifica una cosa con otra.',
    'El símil compara con un nexo.',
  ]),
  // ── Refuerzo: cada tema llega a 10 preguntas de prueba
  q('l-vl-09', `${VL}-1`, PP, 2, 'Una persona con estudios universitarios y otra sin escolaridad hablan distinto aunque vivan en el mismo barrio. Es una variedad ____.', ['diastrática', 'diatópica', 'diacrónica', 'diafásica'], 0, [
    'Correcto: depende del nivel social y educativo.',
    'Viven en el mismo lugar.',
    'Son de la misma época.',
    'No se trata de la situación, sino del hablante.',
  ], {formato: 'completamiento'}),
  q('l-vl-10', `${VL}-2`, PP, 2, '¿Qué busca el Sistema de Educación Intercultural Bilingüe frente a la diglosia?', ['Que las lenguas indígenas también se usen y se valoren en la escuela', 'Que todos dejen su lengua materna', 'Que solo se enseñe en kichwa', 'Que desaparezca el castellano'], 0, [
    'Correcto: fortalece la lengua propia junto al castellano.',
    'Es lo contrario: protege la lengua materna.',
    'Enseña en la lengua de cada nacionalidad y en castellano.',
    'El castellano también se enseña.',
  ]),
  q('l-ce-09', `${CE}-1`, PP, 2, 'Al final de una llamada: «Bueno, ya, chao, chao». ¿Qué función predomina?', ['Fática', 'Referencial', 'Poética', 'Metalingüística'], 0, [
    'Correcto: sirve para cerrar el contacto.',
    'No transmite información sobre un tema.',
    'No busca la belleza de la forma.',
    'No habla de la lengua.',
  ]),
  q('l-ce-10', `${CE}-1`, PP, 2, '¿Qué función predomina en la definición de un diccionario?', ['Metalingüística', 'Expresiva', 'Apelativa', 'Fática'], 0, [
    'Correcto: explica el significado de una palabra con la lengua.',
    'No expresa emociones.',
    'No pide al lector que haga algo.',
    'No se centra en el canal.',
  ]),
  q('l-li-09', `${LI}-1`, PP, 2, 'Tres especialistas conversan de manera informal entre ellos sobre la lectura en la infancia, frente a un auditorio. Es un ____.', ['panel', 'debate', 'foro', 'simposio'], 0, [
    'Correcto: la conversación entre expertos lo distingue.',
    'No hay dos posturas enfrentadas.',
    'El público no es el que participa.',
    'En el simposio exponen por turnos, no conversan.',
  ], {formato: 'completamiento'}),
  q('l-li-10', `${LI}-1`, PP, 3, 'Un docente quiere que sus estudiantes aprendan a sostener una postura con argumentos y a refutar la contraria. ¿Qué formato le conviene?', ['Debate', 'Panel', 'Simposio', 'Entrevista'], 0, [
    'Correcto: exige argumentar y refutar.',
    'En el panel se conversa sin bandos.',
    'En el simposio se expone sin refutar.',
    'En la entrevista se pregunta y se responde.',
  ]),
  q('l-eo-09', `${EO}-1`, PP, 2, 'En un mensaje de WhatsApp, ¿cuál es el canal?', ['La red de internet y la pantalla del celular', 'El castellano escrito', 'La persona que lo envía', 'El tema del mensaje'], 0, [
    'Correcto: es el medio físico por donde viaja.',
    'Ese es el código.',
    'Ese es el emisor.',
    'Ese es el referente.',
  ]),
  q('l-eo-10', `${EO}-1`, PP, 2, 'Ordena los elementos según el recorrido del mensaje.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: emisor, mensaje, canal y receptor.',
    'El mensaje lo produce primero el emisor.',
    'El mensaje viaja por el canal: el canal va después del mensaje.',
    'El receptor recibe al final.',
  ], {formato: 'ordenamiento', elementos: ['Mensaje', 'Receptor', 'Emisor', 'Canal'], solucion: [2, 0, 3, 1]}),
  q('l-ct-10', `${CT}-1`, PP, 2, 'Un párrafo habla del agua del páramo y de pronto cambia a la final de fútbol sin relación. ¿Qué propiedad falla?', ['La coherencia', 'La adecuación', 'La ortografía', 'La paronimia'], 0, [
    'Correcto: las ideas dejan de girar en torno a un tema.',
    'El registro no es el problema.',
    'No se trata de errores de escritura.',
    'La paronimia es una relación entre palabras.',
  ]),
  q('l-ur-09', `${UR}-1`, PP, 2, 'Una bibliografía comentada sobre la historia de Cuenca, que lista libros y artículos, es una fuente ____.', ['terciaria', 'primaria', 'secundaria', 'oral'], 0, [
    'Correcto: organiza y remite a otras fuentes.',
    'No es un documento original de la época.',
    'No desarrolla el tema: indica dónde encontrarlo.',
    'Es escrita.',
  ], {formato: 'completamiento'}),
  q('l-ur-10', `${UR}-1`, PP, 2, 'Ordena las fuentes desde la más cercana al hecho hasta la que solo ayuda a encontrar información.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: primaria (la carta), secundaria (el libro que la analiza) y terciaria (el catálogo).',
    'La carta original es la más cercana al hecho.',
    'El catálogo es el último: solo remite a otras fuentes.',
    'El catálogo no va primero.',
  ], {formato: 'ordenamiento', elementos: ['Catálogo de biblioteca', 'Carta original de 1830', 'Libro que analiza esa carta'], solucion: [1, 2, 0]}),
];
