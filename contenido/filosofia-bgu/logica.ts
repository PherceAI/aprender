import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Filosofía (Bachillerato) · Unidad «Lógica y ética» (ficha 4.2.1, pág. 7). Cada tabla de verdad, figura y modo
// del silogismo se revisó dos veces.

export const LECCIONES_LOGICA: Record<string, TemaAbierto> = {
  'fil-logica': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 11, 4: 10, 5: 12, 6: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La lógica estudia las formas válidas del razonamiento. Aristóteles la fundó como instrumento (Órganon) de todas las ciencias. Se apoya en principios que no se demuestran, porque todo razonamiento ya los supone.'},
        {
          tipo: 'puntos',
          titulo: 'Los principios de la lógica',
          puntos: [
            'Identidad: toda cosa es igual a sí misma (A es A).',
            'No contradicción: algo no puede ser y no ser al mismo tiempo y en el mismo sentido.',
            'Tercero excluido: una proposición es verdadera o falsa; no hay una tercera posibilidad.',
            'Razón suficiente: todo tiene una razón de ser (Leibniz).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ciencias formales y fácticas',
          columnas: ['Ciencias formales', 'Ciencias fácticas'],
          filas: [
            {aspecto: 'Objeto', a: 'Entes ideales: números, formas y relaciones.', b: 'Hechos de la realidad natural o social.'},
            {aspecto: 'Método', a: 'La demostración.', b: 'La observación y la experimentación.'},
            {aspecto: 'Ejemplos', a: 'La lógica y la matemática.', b: 'La física, la biología y la sociología.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Terminada y no terminada',
          situacion: 'Un estudiante dice: «Mi tarea está terminada y no está terminada». ¿Qué principio rompe?',
          explicacion: 'Principio: el de no contradicción. Razón: afirma y niega lo mismo, al mismo tiempo y en el mismo sentido. Salida: si quiso decir que está terminada «en parte», debe precisar el sentido, y entonces ya no hay contradicción.',
        },
        {tipo: 'clave', texto: 'Principios lógicos: identidad, no contradicción, tercero excluido y razón suficiente. Ciencias formales (lógica, matemática): entes ideales y demostración. Ciencias fácticas (física, sociología): hechos y experimentación.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El concepto es la representación mental de un objeto que capta sus notas esenciales, sin afirmar ni negar nada. Se expresa con una palabra o término. Es el elemento más simple del pensamiento, antes del juicio y del razonamiento.'},
        {
          tipo: 'puntos',
          titulo: 'Propiedades del concepto',
          puntos: [
            'Comprensión: el conjunto de notas o características que tiene un concepto.',
            'Extensión: el conjunto de individuos a los que se aplica.',
            'Ley inversa: a mayor comprensión, menor extensión, y al revés.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Por su extensión',
          puntos: [
            'Singular: se aplica a un solo individuo, como «Juan Montalvo».',
            'Particular: se aplica a una parte de una clase, como «algunos docentes».',
            'Universal: se aplica a todos los de una clase, como «todo docente».',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Concepto concreto y abstracto',
          columnas: ['Concepto concreto', 'Concepto abstracto'],
          filas: [
            {aspecto: 'Se refiere a', a: 'Algo que existe por sí mismo.', b: 'Una cualidad separada del objeto.'},
            {aspecto: 'Ejemplos', a: 'El docente y el árbol.', b: 'La justicia y la blancura.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La ley inversa',
          situacion: 'Compara los conceptos «animal», «mamífero» y «perro». ¿Cuál tiene más extensión y cuál más comprensión?',
          explicacion: 'Extensión: «animal» se aplica a más seres, así que tiene la mayor extensión. Comprensión: «perro» tiene más notas (animal, mamífero, cánido…), así que tiene la mayor comprensión. Ley: al aumentar la comprensión, disminuye la extensión.',
        },
        {tipo: 'clave', texto: 'Concepto: representación mental de las notas esenciales de algo. Comprensión (notas) y extensión (individuos) varían en forma inversa. Por extensión: singular, particular y universal. También: concreto y abstracto.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El juicio es el acto de la mente que afirma o niega algo de un sujeto; expresado en palabras es una proposición, que puede ser verdadera o falsa. Su estructura es sujeto, cópula y predicado: en «Todo docente es educador», el sujeto es «docente», la cópula «es» y el predicado «educador».'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro proposiciones categóricas',
          puntos: [
            'A (universal afirmativa): «Todo S es P».',
            'E (universal negativa): «Ningún S es P».',
            'I (particular afirmativa): «Algún S es P».',
            'O (particular negativa): «Algún S no es P».',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Tipos de juicio',
          puntos: [
            'Por la cantidad: universales, particulares y singulares.',
            'Por la cualidad: afirmativos y negativos.',
            'Por la relación: categóricos, hipotéticos y disyuntivos.',
            'Por la modalidad: problemáticos, asertóricos y apodícticos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'El cuadro de oposición',
          columnas: ['Qué dice la relación', 'Ejemplo'],
          filas: [
            {aspecto: 'Contradictorias (A-O, E-I)', a: 'No pueden ser ambas verdaderas ni ambas falsas.', b: '«Todo docente es puntual» y «algún docente no es puntual».'},
            {aspecto: 'Contrarias (A-E)', a: 'No pueden ser ambas verdaderas, pero sí ambas falsas.', b: '«Todo docente es puntual» y «ningún docente es puntual».'},
            {aspecto: 'Subcontrarias (I-O)', a: 'No pueden ser ambas falsas, pero sí ambas verdaderas.', b: '«Algún docente es puntual» y «algún docente no es puntual».'},
            {aspecto: 'Subalternas (A-I, E-O)', a: 'Si la universal es verdadera, también la particular.', b: '«Todo docente es puntual», luego «algún docente es puntual».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Contradecir bien',
          situacion: 'Alguien afirma: «Todos los estudiantes hicieron la tarea». ¿Qué basta para demostrar que es falso?',
          explicacion: 'Proposición: es una A, universal afirmativa. Contradictoria: su contradictoria es la O, «algún estudiante no hizo la tarea». Conclusión: basta un solo estudiante sin tarea; no hace falta probar que ninguno la hizo, que sería la contraria.',
        },
        {tipo: 'clave', texto: 'Juicio: afirma o niega un predicado de un sujeto (S es P). A: todo S es P; E: ningún S es P; I: algún S es P; O: algún S no es P. Contradictorias A-O y E-I; contrarias A-E; subcontrarias I-O; subalternas A-I y E-O.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Inferir es obtener una conclusión a partir de otras proposiciones, las premisas. La verdad se refiere al contenido de las proposiciones, si coinciden con la realidad; la validez, a la forma del razonamiento, si la conclusión se sigue de las premisas.'},
        {
          tipo: 'puntos',
          titulo: 'Formas de inferencia',
          puntos: [
            'Deducción: va de lo general a lo particular; con premisas verdaderas, la conclusión es necesaria.',
            'Inducción: va de casos particulares a una conclusión general, que solo es probable.',
            'Analogía: concluye que dos casos parecidos en algo lo serán también en otra cosa.',
            'Inferencia inmediata: saca la conclusión de una sola premisa, como en el cuadro de oposición.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Verdad y validez',
          columnas: ['Verdad', 'Validez'],
          filas: [
            {aspecto: 'Se aplica a', a: 'Las proposiciones.', b: 'Los razonamientos.'},
            {aspecto: 'Depende de', a: 'El contenido: si coincide con la realidad.', b: 'La forma: si la conclusión se sigue.'},
            {aspecto: 'Su contrario', a: 'La falsedad.', b: 'La invalidez.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Válido, pero falso',
          situacion: '«Todos los peces vuelan. El tiburón es un pez. Luego, el tiburón vuela». ¿Es válido? ¿Es verdadero?',
          explicacion: 'Forma: la conclusión se sigue de las premisas, así que el razonamiento es válido. Contenido: la primera premisa es falsa, y por eso la conclusión también lo es. Regla: un razonamiento válido con premisas verdaderas da siempre una conclusión verdadera; con una premisa falsa, no se garantiza.',
        },
        {tipo: 'clave', texto: 'Inferencia: de premisas a conclusión. Deducción (necesaria), inducción (probable), analogía e inferencia inmediata. La verdad es del contenido; la validez, de la forma. Válido y con premisas verdaderas: conclusión verdadera.'},
      ],
      5: [
        {tipo: 'texto', texto: 'El silogismo categórico tiene tres proposiciones (premisa mayor, premisa menor y conclusión) y tres términos: el mayor (P), predicado de la conclusión; el menor (S), sujeto de la conclusión; y el medio (M), que está en las dos premisas y nunca en la conclusión. La figura depende del lugar del término medio.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro figuras',
          puntos: [
            'Primera figura: el medio es sujeto en la mayor y predicado en la menor (M-P, S-M).',
            'Segunda figura: el medio es predicado en las dos premisas (P-M, S-M).',
            'Tercera figura: el medio es sujeto en las dos premisas (M-P, M-S).',
            'Cuarta figura: el medio es predicado en la mayor y sujeto en la menor (P-M, M-S).',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Reglas principales',
          puntos: [
            'Tres términos: ni más ni menos.',
            'Término medio: debe tomarse en toda su extensión al menos una vez.',
            'Premisas negativas: de dos negativas no se concluye nada.',
            'Premisas particulares: de dos particulares no se concluye nada.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las partes del silogismo',
          columnas: ['Qué contiene', 'En el ejemplo clásico'],
          filas: [
            {aspecto: 'Premisa mayor', a: 'El término mayor (P) y el medio (M).', b: '«Todos los hombres son mortales».'},
            {aspecto: 'Premisa menor', a: 'El término menor (S) y el medio (M).', b: '«Sócrates es hombre».'},
            {aspecto: 'Conclusión', a: 'S y P, nunca el medio.', b: '«Sócrates es mortal».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Hallar la figura',
          situacion: '«Ningún reptil tiene pelo. Todos los perros tienen pelo. Luego, ningún perro es reptil». ¿En qué figura está?',
          explicacion: 'Términos: P = reptil, S = perro y M = tener pelo. Posición del medio: es predicado en la mayor y también en la menor. Figura: es la segunda; su modo es E-A-E, llamado Cesare.',
        },
        {tipo: 'clave', texto: 'Silogismo categórico: premisa mayor, menor y conclusión; términos mayor (P), menor (S) y medio (M). Figuras según el medio: 1.ª M-P y S-M; 2.ª P-M y S-M; 3.ª M-P y M-S; 4.ª P-M y M-S.'},
      ],
      6: [
        {tipo: 'texto', texto: 'Según su forma, los silogismos se clasifican en categóricos, hipotéticos e irregulares. Los categóricos usan proposiciones del tipo «S es P»; los hipotéticos, condicionales o disyunciones; los irregulares tienen premisas de menos o de más, o encadenadas.'},
        {
          tipo: 'puntos',
          titulo: 'Las clases de silogismos',
          puntos: [
            'Categórico: sus premisas son del tipo «S es P», como el de Sócrates.',
            'Hipotético: una premisa es condicional («si p, entonces q») o disyuntiva («p o q»).',
            'Entimema: irregular; le falta una premisa porque se sobrentiende.',
            'Sorites: irregular; encadena varias premisas.',
            'Dilema: irregular; plantea dos alternativas que llevan a la misma conclusión.',
            'Epiquerema: irregular; sus premisas traen su propia prueba.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Modus ponens y modus tollens',
          columnas: ['Modus ponens', 'Modus tollens'],
          filas: [
            {aspecto: 'Forma', a: 'Si p, entonces q; p; luego q.', b: 'Si p, entonces q; no q; luego no p.'},
            {aspecto: 'Qué hace', a: 'Afirma el antecedente.', b: 'Niega el consecuente.'},
            {aspecto: 'Ejemplo', a: 'Si llueve, el patio se moja; llueve: se moja.', b: 'Si llueve, el patio se moja; no se mojó: no llovió.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una premisa escondida',
          situacion: 'Un docente dice: «Estudiaste, así que aprobarás». ¿Qué tipo de silogismo es?',
          explicacion: 'Forma: tiene una premisa y la conclusión. Premisa oculta: «Todo el que estudia aprueba», que se sobrentiende. Clase: es un entimema, un silogismo irregular; hacer explícita la premisa permite evaluar si es verdadera.',
        },
        {tipo: 'clave', texto: 'Silogismos: categóricos (S es P), hipotéticos (condicionales o disyuntivos; modus ponens y modus tollens) e irregulares (entimema, sorites, dilema y epiquerema).'},
      ],
    },
  },

  'fil-falacias': {
    abierto: true,
    minutos: {1: 11, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una falacia es un razonamiento incorrecto que parece correcto. Las formales tienen un error en la forma lógica; las informales, en el contenido o en el uso del lenguaje: apelan a emociones, personas o autoridades en lugar de dar razones.'},
        {
          tipo: 'puntos',
          titulo: 'Falacias informales frecuentes',
          puntos: [
            'Ad hominem: atacar a la persona y no a su argumento.',
            'Ad verecundiam: apelar a una autoridad que no es experta en el tema.',
            'Ad populum: creer que algo es verdad porque mucha gente lo cree.',
            'Hombre de paja: deformar el argumento del otro para atacarlo con facilidad.',
            'Falsa causa: creer que, porque algo ocurrió antes, es su causa.',
            'Ad baculum: apelar a la fuerza o a la amenaza.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Falacias formales e informales',
          columnas: ['Formales', 'Informales'],
          filas: [
            {aspecto: 'Dónde está el error', a: 'En la forma del razonamiento.', b: 'En el contenido o en el lenguaje.'},
            {aspecto: 'Ejemplo', a: 'Afirmar el consecuente: si llueve, se moja; se mojó; luego llovió.', b: 'Ad hominem: no le creas, porque es muy joven.'},
            {aspecto: 'Cómo se detectan', a: 'Analizando la estructura lógica.', b: 'Analizando el contexto y el contenido.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Afirmar el consecuente',
          situacion: '«Si un estudiante copia, saca buena nota. Ana sacó buena nota. Luego, Ana copió». ¿Qué falla?',
          explicacion: 'Forma: si p, entonces q; q; luego p. Error: es la falacia formal de afirmar el consecuente, porque q puede ocurrir por otras causas. Caso: Ana pudo sacar buena nota porque estudió; la conclusión no se sigue.',
        },
        {tipo: 'clave', texto: 'Falacia: razonamiento incorrecto que parece correcto. Formales: error de forma (afirmar el consecuente, negar el antecedente). Informales: ad hominem, ad verecundiam, ad populum, hombre de paja, falsa causa y ad baculum.'},
      ],
      2: [
        {tipo: 'texto', texto: 'No todo error lógico es igual. Una paradoja parece contradictoria, pero revela un problema profundo; un sofisma es un razonamiento falso hecho a propósito para engañar; una contradicción afirma y niega lo mismo a la vez.'},
        {
          tipo: 'puntos',
          titulo: 'Cada uno en pocas palabras',
          puntos: [
            'Paradoja: desde premisas aceptables lleva a algo absurdo o contrario a lo esperado.',
            'Sofisma: falacia usada con intención de engañar.',
            'Paralogismo: falacia cometida sin intención, por error.',
            'Contradicción: afirmar y negar lo mismo al mismo tiempo y en el mismo sentido.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Sofisma y paralogismo',
          columnas: ['Sofisma', 'Paralogismo'],
          filas: [
            {aspecto: 'Intención', a: 'Engañar a propósito.', b: 'Ninguna: es un error de buena fe.'},
            {aspecto: 'Quien lo usa', a: 'Sabe que razona mal.', b: 'Cree que razona bien.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La paradoja del mentiroso',
          situacion: '¿Es verdadera o falsa la frase «Esta frase es falsa»?',
          explicacion: 'Si es verdadera: es cierto lo que dice, así que es falsa. Si es falsa: no es cierto que sea falsa, así que es verdadera. Conclusión: es la paradoja del mentiroso; muestra los problemas de las frases que hablan de sí mismas.',
        },
        {tipo: 'clave', texto: 'Paradoja: parece absurda, pero revela un problema (el mentiroso, Zenón). Sofisma: falacia para engañar. Paralogismo: falacia sin intención. Contradicción: afirmar y negar lo mismo a la vez.'},
      ],
    },
  },

  'fil-simbolica': {
    abierto: true,
    minutos: {1: 10, 2: 12, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La lógica simbólica o matemática representa las proposiciones con letras (p, q, r) y sus relaciones con conectivos. Así se pueden analizar los razonamientos con la precisión de un cálculo.'},
        {
          tipo: 'puntos',
          titulo: 'Los conectivos lógicos',
          puntos: [
            'Negación (~p): «no p»; cambia el valor de verdad.',
            'Conjunción (p ∧ q): «p y q»; es verdadera solo si las dos son verdaderas.',
            'Disyunción (p ∨ q): «p o q»; es falsa solo si las dos son falsas.',
            'Condicional (p → q): «si p, entonces q»; es falso solo si p es verdadera y q falsa.',
            'Bicondicional (p ↔ q): «p si y solo si q»; es verdadero si las dos tienen el mismo valor.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Cómo se leen',
          columnas: ['Cómo se lee', 'Ejemplo'],
          filas: [
            {aspecto: '~', a: 'No.', b: '«No llueve».'},
            {aspecto: '∧', a: 'Y.', b: '«Llueve y hace frío».'},
            {aspecto: '∨', a: 'O.', b: '«Estudio o trabajo».'},
            {aspecto: '→', a: 'Si…, entonces…', b: '«Si llueve, me mojo».'},
            {aspecto: '↔', a: 'Si y solo si.', b: '«Apruebo si y solo si estudio».'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Traducir al lenguaje simbólico',
          situacion: 'Traduce: «Si estudio y practico, apruebo el examen».',
          explicacion: 'Proposiciones: p = estudio, q = practico y r = apruebo el examen. Estructura: la condición es «estudio y practico» y el resultado, «apruebo». Fórmula: (p ∧ q) → r.',
        },
        {tipo: 'clave', texto: 'Conectivos: negación (~), conjunción (∧), disyunción (∨), condicional (→) y bicondicional (↔). La conjunción es verdadera solo con V y V; la disyunción, falsa solo con F y F; el condicional, falso solo con V y F.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Una tabla de verdad muestra el valor, V o F, de una fórmula para todas las combinaciones de valores de sus variables. Con n variables hay 2ⁿ filas: 2 variables dan 4 filas y 3 variables, 8.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos para hacer una tabla, en orden',
          puntos: [
            'Contar las variables: calcular el número de filas con 2ⁿ.',
            'Escribir las combinaciones: alternar V y F de forma ordenada.',
            'Resolver de adentro hacia afuera: primero los paréntesis y las negaciones.',
            'Resolver el conectivo principal: su columna es el resultado.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Condicional y bicondicional',
          columnas: ['p → q', 'p ↔ q'],
          filas: [
            {aspecto: 'p V, q V', a: 'V', b: 'V'},
            {aspecto: 'p V, q F', a: 'F', b: 'F'},
            {aspecto: 'p F, q V', a: 'V', b: 'F'},
            {aspecto: 'p F, q F', a: 'V', b: 'V'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una promesa condicional',
          situacion: '¿Cuándo es falsa la promesa «si apruebas, te regalo un libro»?',
          explicacion: 'Apruebas y te lo regalo: cumplí, es verdadera. Apruebas y no te lo regalo: incumplí, es falsa. No apruebas: la promesa no dice nada de ese caso, así que es verdadera, te lo regale o no. Conclusión: el condicional solo es falso cuando el antecedente es V y el consecuente F.',
        },
        {tipo: 'clave', texto: 'Tabla de verdad: 2ⁿ filas para n variables; se resuelve de adentro hacia afuera y el conectivo principal da el resultado. p → q es falso solo con V y F; p ↔ q es verdadero cuando p y q tienen el mismo valor.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Al terminar una tabla de verdad, la columna del resultado clasifica la fórmula: si todo es V, es una tautología; si todo es F, una contradicción; si hay V y F, una contingencia.'},
        {
          tipo: 'puntos',
          titulo: 'Las tres clases',
          puntos: [
            'Tautología: siempre verdadera, como p ∨ ~p.',
            'Contradicción: siempre falsa, como p ∧ ~p.',
            'Contingencia: a veces verdadera y a veces falsa, como p ∧ q.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tautología y contradicción',
          columnas: ['Tautología', 'Contradicción'],
          filas: [
            {aspecto: 'Resultado de la tabla', a: 'Solo V.', b: 'Solo F.'},
            {aspecto: 'Fórmula modelo', a: 'p ∨ ~p.', b: 'p ∧ ~p.'},
            {aspecto: 'Principio que expresa', a: 'El tercero excluido.', b: 'Lo que prohíbe la no contradicción.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La ley de contraposición',
          situacion: '¿Qué clase de fórmula es (p → q) ↔ (~q → ~p)?',
          explicacion: 'Primera parte: p → q es falsa solo cuando p es V y q es F. Segunda parte: ~q → ~p también es falsa solo en ese mismo caso. Resultado: las dos partes tienen siempre el mismo valor, así que el bicondicional da V en las 4 filas: es una tautología.',
        },
        {tipo: 'clave', texto: 'Tautología: todo V (p ∨ ~p). Contradicción: todo F (p ∧ ~p). Contingencia: V y F (p ∧ q). Las tautologías son leyes lógicas, como la contraposición.'},
      ],
    },
  },

  'fil-etica': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La ética es la reflexión filosófica sobre la moral: busca fundamentar qué es bueno y por qué debemos actuar de cierta manera. Las éticas se clasifican según de dónde viene la norma y en qué se apoyan.'},
        {
          tipo: 'puntos',
          titulo: 'Clases de ética',
          puntos: [
            'Ética autónoma: la norma la da la propia razón del sujeto, como en Kant.',
            'Ética heterónoma: la norma viene de fuera: de Dios, la sociedad o una autoridad.',
            'Ética empírica: se basa en la experiencia y en las consecuencias, como el utilitarismo.',
            'Ética racional: se basa en principios universales de la razón, válidos para todos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ética autónoma y heterónoma',
          columnas: ['Ética autónoma', 'Ética heterónoma'],
          filas: [
            {aspecto: 'Origen de la norma', a: 'La razón y la conciencia de la persona.', b: 'Una autoridad externa.'},
            {aspecto: 'Por qué se cumple', a: 'Por convicción y deber.', b: 'Por premio, castigo u obediencia.'},
            {aspecto: 'Un caso', a: 'La ética del deber de Kant.', b: 'Una moral basada solo en mandatos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Por qué no copiar',
          situacion: 'Dos estudiantes no copian en un examen: uno por miedo al castigo y otro porque cree que copiar es injusto. ¿Qué ética sigue cada uno?',
          explicacion: 'Primero: actúa por un castigo externo, así que sigue una ética heterónoma. Segundo: actúa por una norma que él mismo reconoce como justa, así que sigue una ética autónoma. Meta educativa: pasar de la heteronomía a la autonomía moral, como propusieron Piaget y Kohlberg.',
        },
        {tipo: 'clave', texto: 'Ética autónoma: la norma viene de la propia razón (Kant). Heterónoma: viene de fuera. Empírica: se basa en la experiencia y las consecuencias. Racional: se basa en principios universales.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El acto moral es una acción humana hecha con conciencia y libertad; por eso se puede juzgar como buena o mala, y la persona es responsable de ella. Los actos que no son conscientes ni libres, como un reflejo, no son morales.'},
        {
          tipo: 'puntos',
          titulo: 'Elementos del acto moral',
          puntos: [
            'Motivo: lo que impulsa a actuar.',
            'Fin: lo que se quiere lograr con la acción.',
            'Medios: lo que se usa para alcanzar el fin.',
            'Consecuencias: los efectos que produce la acción.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Fuentes de la moralidad',
          puntos: [
            'Objeto: la acción en sí misma.',
            'Intención: el fin que busca quien actúa.',
            'Circunstancias: el tiempo, el lugar y la situación que rodean el acto.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Eudemonismo y determinismo',
          columnas: ['Eudemonismo', 'Determinismo'],
          filas: [
            {aspecto: 'Tesis', a: 'El fin de la vida moral es la felicidad.', b: 'Todo acto está causado; no hay libertad plena.'},
            {aspecto: 'Autor', a: 'Aristóteles.', b: 'Spinoza.'},
            {aspecto: 'Consecuencia moral', a: 'Actuar bien lleva a vivir bien.', b: 'Se debilita la responsabilidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un acto moral completo',
          situacion: 'Una docente presta su celular a un estudiante enfermo para que llame a su casa. Analiza el acto.',
          explicacion: 'Motivo: la preocupación por el estudiante. Fin: que su familia sepa que está enfermo. Medio: el celular. Consecuencia: el estudiante recibe ayuda. Juicio: es un acto consciente y libre, con buen fin y buen medio, así que es moralmente bueno.',
        },
        {tipo: 'clave', texto: 'Acto moral: consciente y libre. Elementos: motivo, fin, medios y consecuencias. Fuentes de la moralidad: objeto, intención y circunstancias. Eudemonismo (como en Aristóteles): la felicidad es el fin. Determinismo (como en Spinoza): todo está causado.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La axiología estudia los valores: cualidades que hacen que algo sea estimable, como la justicia, la belleza o la verdad. Su gran pregunta es si las cosas valen porque las deseamos o si las deseamos porque valen.'},
        {
          tipo: 'comparacion',
          titulo: 'Objetivismo y subjetivismo',
          columnas: ['Objetivismo', 'Subjetivismo'],
          filas: [
            {aspecto: 'Tesis', a: 'Los valores existen en sí, independientes del sujeto.', b: 'Los valores dependen de quien valora.'},
            {aspecto: 'Respuesta', a: 'Deseamos las cosas porque valen.', b: 'Las cosas valen porque las deseamos.'},
            {aspecto: 'Autores', a: 'Max Scheler y Nicolai Hartmann.', b: 'Alexius Meinong y Christian von Ehrenfels.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Rasgos de los valores',
          puntos: [
            'Polaridad: cada valor tiene su contrario, como justo e injusto.',
            'Jerarquía: unos valores son superiores a otros.',
            'Cualidad: los valores no son cosas, sino cualidades de las cosas.',
            'Postura de síntesis: para Risieri Frondizi, el valor surge de la relación entre sujeto y objeto.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El valor de una pintura',
          situacion: 'Una pintura antigua es valiosa para un museo, pero a un estudiante no le dice nada. ¿Dónde está su valor?',
          explicacion: 'Subjetivismo: vale solo si alguien la aprecia; para el estudiante no vale. Objetivismo: su belleza vale en sí, aunque el estudiante no la vea todavía. Síntesis: el valor surge de la relación entre la obra y quien la contempla, en una situación concreta.',
        },
        {tipo: 'clave', texto: 'Axiología: estudio de los valores. Objetivismo (Scheler, Hartmann): los valores valen en sí. Subjetivismo (Meinong, Ehrenfels): dependen de quien valora. Rasgos: polaridad y jerarquía.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const LO = 'fil-logica';
const FA = 'fil-falacias';
const SI = 'fil-simbolica';
const ET = 'fil-etica';

export const PREGUNTAS_LOGICA: Pregunta[] = [
  // ── Principios y ciencias
  q('fil-lo-01', `${LO}-1`, D, 1, 'El principio según el cual algo no puede ser y no ser al mismo tiempo y en el mismo sentido es el de ____.', ['no contradicción', 'identidad', 'tercero excluido', 'razón suficiente'], 0, [
    'Correcto: no se puede afirmar y negar lo mismo a la vez.',
    'Identidad: toda cosa es igual a sí misma.',
    'Tercero excluido: verdadero o falso, sin tercera opción.',
    'Razón suficiente: todo tiene una razón de ser.',
  ], {formato: 'completamiento'}),
  q('fil-lo-02', `${LO}-1`, PP, 1, '«Una proposición es verdadera o falsa; no hay otra posibilidad» expresa el principio de ____.', ['tercero excluido', 'identidad', 'no contradicción', 'razón suficiente'], 0, [
    'Correcto: no hay un tercer valor.',
    'Identidad: A es A.',
    'No contradicción: no ser y no ser a la vez.',
    'Razón suficiente: todo tiene una razón.',
  ], {formato: 'completamiento'}),
  q('fil-lo-03', `${LO}-1`, PP, 1, '¿Cuáles son ciencias fácticas?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: física, biología y sociología estudian hechos.',
    'La matemática es una ciencia formal.',
    'La matemática es una ciencia formal.',
    'La matemática es formal y faltan la biología y la sociología.',
  ], {formato: 'seleccion', elementos: ['La física', 'La matemática', 'La biología', 'La sociología'], solucion: [0, 2, 3]}),
  q('fil-lo-04', `${LO}-1`, PP, 2, 'Las ciencias formales, como la lógica y la matemática, usan como método ____.', ['la demostración', 'la experimentación', 'la observación de campo', 'la encuesta'], 0, [
    'Correcto: estudian entes ideales.',
    'Es propio de las ciencias fácticas.',
    'Es propio de las ciencias fácticas.',
    'Es propio de las ciencias sociales.',
  ], {formato: 'completamiento'}),

  // ── El concepto
  q('fil-lo-05', `${LO}-2`, D, 1, 'La extensión de un concepto es ____.', ['el conjunto de individuos a los que se aplica', 'el conjunto de sus notas o características', 'la palabra que lo expresa', 'su definición'], 0, [
    'Correcto: a cuántos abarca.',
    'Eso es la comprensión.',
    'Eso es el término.',
    'La definición expresa su comprensión.',
  ], {formato: 'completamiento'}),
  q('fil-lo-06', `${LO}-2`, PP, 1, 'Según la ley inversa, si aumenta la comprensión de un concepto, su extensión ____.', ['disminuye', 'aumenta', 'queda igual', 'desaparece'], 0, [
    'Correcto: más notas, menos individuos.',
    'Es al revés.',
    'Sí cambia.',
    'Disminuye, pero no desaparece.',
  ], {formato: 'completamiento'}),
  q('fil-lo-07', `${LO}-2`, PP, 1, 'El concepto «justicia» es ____.', ['abstracto', 'concreto', 'singular', 'particular'], 0, [
    'Correcto: es una cualidad separada de los objetos.',
    'Concreto sería algo que existe por sí, como «juez».',
    'No se refiere a un solo individuo.',
    'No se refiere a una parte de una clase.',
  ], {formato: 'completamiento'}),
  q('fil-lo-08', `${LO}-2`, PP, 2, 'Ordena estos conceptos de mayor a menor extensión.', ['2, 4, 3, 1', '4, 2, 3, 1', '2, 3, 4, 1', '1, 3, 4, 2'], 0, [
    'Correcto: ser vivo, animal, mamífero y perro.',
    '«Ser vivo» abarca más que «animal».',
    '«Animal» abarca más que «mamífero».',
    'Ese orden va de menor a mayor.',
  ], {formato: 'ordenamiento', elementos: ['Perro', 'Ser vivo', 'Mamífero', 'Animal'], solucion: [1, 3, 2, 0]}),

  // ── Juicio y proposiciones
  q('fil-lo-09', `${LO}-3`, D, 2, 'La proposición «Algún docente no es puntual» es de tipo ____.', ['O, particular negativa', 'A, universal afirmativa', 'E, universal negativa', 'I, particular afirmativa'], 0, [
    'Correcto: es particular («algún») y negativa («no es»).',
    'La A dice «todo S es P».',
    'La E dice «ningún S es P».',
    'La I dice «algún S es P».',
  ], {formato: 'completamiento'}),
  q('fil-lo-10', `${LO}-3`, PP, 2, 'La contradictoria de «Todo S es P» es ____.', ['Algún S no es P', 'Ningún S es P', 'Algún S es P', 'Todo P es S'], 0, [
    'Correcto: A y O son contradictorias.',
    'Esa es la contraria (E).',
    'Esa es la subalterna (I).',
    'Esa es una conversión, no una oposición.',
  ], {formato: 'completamiento'}),
  q('fil-lo-11', `${LO}-3`, PP, 2, 'Dos proposiciones contrarias, como A y E, ____.', ['no pueden ser ambas verdaderas, pero sí ambas falsas', 'no pueden ser ambas falsas', 'son siempre una verdadera y otra falsa', 'son siempre las dos verdaderas'], 0, [
    'Correcto: por ejemplo, si solo algunos docentes son puntuales.',
    'Eso pasa con las subcontrarias.',
    'Eso pasa con las contradictorias.',
    'No pueden ser ambas verdaderas.',
  ], {formato: 'completamiento'}),
  q('fil-lo-12', `${LO}-3`, PP, 2, 'Une cada proposición con su letra.', ['1c, 2d, 3a, 4b', '1a, 2d, 3c, 4b', '1c, 2b, 3a, 4d', '1d, 2c, 3a, 4b'], 0, [
    'Correcto: todo-A, ningún-E, algún es-I, algún no es-O.',
    '«Todo S es P» es A, no I.',
    '«Ningún S es P» es E, no O.',
    '«Todo S es P» es A, no E.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Todo S es P', 'Ningún S es P', 'Algún S es P', 'Algún S no es P'], derecha: ['I', 'O', 'A', 'E']}, solucion: [2, 3, 0, 1]}),
  q('fil-lo-13', `${LO}-3`, PP, 1, 'Por su relación, el juicio «Si llueve, el suelo se moja» es ____.', ['hipotético', 'categórico', 'disyuntivo', 'singular'], 0, [
    'Correcto: tiene la forma «si…, entonces…».',
    'El categórico afirma sin condición: «S es P».',
    'El disyuntivo tiene la forma «o…, o…».',
    'Singular es una clasificación por la cantidad.',
  ], {formato: 'completamiento'}),

  // ── Inferencia, verdad y validez
  q('fil-lo-14', `${LO}-4`, D, 2, 'La validez de un razonamiento depende de ____.', ['su forma: que la conclusión se siga de las premisas', 'que todas sus proposiciones sean verdaderas', 'la autoridad de quien lo dice', 'la cantidad de premisas'], 0, [
    'Correcto: la validez es formal.',
    'Eso es la verdad, que depende del contenido.',
    'Apelar a la autoridad no da validez.',
    'No depende del número de premisas.',
  ], {formato: 'completamiento'}),
  q('fil-lo-15', `${LO}-4`, PP, 1, 'La inducción va ____.', ['de casos particulares a una conclusión general probable', 'de lo general a lo particular con necesidad', 'de una premisa a su contradictoria', 'de la conclusión a las premisas'], 0, [
    'Correcto: generaliza a partir de casos.',
    'Eso es la deducción.',
    'No es una forma de inferencia.',
    'No es la dirección de la inducción.',
  ], {formato: 'completamiento'}),
  q('fil-lo-16', `${LO}-4`, PP, 2, '«Todos los peces vuelan; el tiburón es un pez; luego, el tiburón vuela» es un razonamiento ____.', ['válido, con una premisa falsa', 'inválido, con premisas verdaderas', 'válido y con conclusión verdadera', 'inválido porque la conclusión es falsa'], 0, [
    'Correcto: la forma es correcta, pero el contenido no.',
    'Su forma es válida y una premisa es falsa.',
    'La conclusión es falsa.',
    'Una conclusión falsa no vuelve inválida la forma.',
  ], {formato: 'completamiento'}),
  q('fil-lo-17', `${LO}-4`, PP, 2, 'Si un razonamiento es válido y sus premisas son verdaderas, su conclusión ____.', ['es necesariamente verdadera', 'puede ser falsa', 'es solo probable', 'es siempre falsa'], 0, [
    'Correcto: es la garantía de la deducción.',
    'Con forma válida y premisas verdaderas no puede ser falsa.',
    'La probabilidad es propia de la inducción.',
    'Es al revés.',
  ], {formato: 'completamiento'}),

  // ── Figuras del silogismo
  q('fil-lo-18', `${LO}-5`, D, 1, 'En un silogismo categórico, el término que está en las dos premisas pero no en la conclusión es el ____.', ['término medio', 'término mayor', 'término menor', 'predicado de la conclusión'], 0, [
    'Correcto: une a los otros dos términos.',
    'El mayor es el predicado de la conclusión.',
    'El menor es el sujeto de la conclusión.',
    'Ese es el término mayor.',
  ], {formato: 'completamiento'}),
  q('fil-lo-19', `${LO}-5`, PP, 2, 'En la segunda figura del silogismo, el término medio es ____.', ['predicado en las dos premisas', 'sujeto en las dos premisas', 'sujeto en la mayor y predicado en la menor', 'predicado en la mayor y sujeto en la menor'], 0, [
    'Correcto: P-M y S-M.',
    'Esa es la tercera figura.',
    'Esa es la primera figura.',
    'Esa es la cuarta figura.',
  ], {formato: 'completamiento'}),
  q('fil-lo-20', `${LO}-5`, PP, 1, 'De dos premisas negativas ____.', ['no se puede sacar ninguna conclusión', 'se saca una conclusión negativa', 'se saca una conclusión afirmativa', 'se saca una conclusión particular'], 0, [
    'Correcto: es una regla del silogismo.',
    'No se sigue ninguna conclusión.',
    'No se sigue ninguna conclusión.',
    'No se sigue ninguna conclusión.',
  ], {formato: 'completamiento'}),
  q('fil-lo-21', `${LO}-5`, PP, 2, '«Todos los hombres son mortales; Sócrates es hombre; luego, Sócrates es mortal». El término mayor es ____.', ['mortal', 'hombre', 'Sócrates', 'todos'], 0, [
    'Correcto: es el predicado de la conclusión.',
    '«Hombre» es el término medio.',
    '«Sócrates» es el término menor.',
    '«Todos» es un cuantificador, no un término.',
  ], {formato: 'completamiento'}),

  // ── Clases de silogismos
  q('fil-lo-22', `${LO}-6`, D, 1, 'El silogismo al que le falta una premisa porque se sobrentiende se llama ____.', ['entimema', 'sorites', 'dilema', 'epiquerema'], 0, [
    'Correcto: es muy común en la vida diaria.',
    'El sorites encadena premisas.',
    'El dilema plantea dos alternativas.',
    'El epiquerema trae pruebas en sus premisas.',
  ], {formato: 'completamiento'}),
  q('fil-lo-23', `${LO}-6`, PP, 1, '«Si estudio, apruebo. Estudio. Luego, apruebo». Esta forma se llama ____.', ['modus ponens', 'modus tollens', 'silogismo disyuntivo', 'dilema'], 0, [
    'Correcto: afirma el antecedente.',
    'El modus tollens niega el consecuente.',
    'El disyuntivo usa «o».',
    'El dilema plantea dos alternativas.',
  ], {formato: 'completamiento'}),
  q('fil-lo-24', `${LO}-6`, PP, 2, '«Si llueve, el patio se moja. El patio no se mojó. Luego, no llovió». Esta forma se llama ____.', ['modus tollens', 'modus ponens', 'falacia de afirmar el consecuente', 'sorites'], 0, [
    'Correcto: niega el consecuente y concluye la negación del antecedente.',
    'El modus ponens afirma el antecedente.',
    'Es una forma válida, no una falacia.',
    'El sorites encadena premisas.',
  ], {formato: 'completamiento'}),
  q('fil-lo-25', `${LO}-6`, PP, 2, 'Une cada silogismo irregular con su rasgo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: sorites-encadena, dilema-dos alternativas, epiquerema-premisas con prueba.',
    'El sorites no plantea alternativas: encadena premisas.',
    'El dilema plantea dos alternativas.',
    'El epiquerema trae la prueba en sus premisas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Sorites', 'Dilema', 'Epiquerema'], derecha: ['Plantea dos alternativas que llevan a la misma conclusión', 'Sus premisas traen su prueba', 'Encadena varias premisas']}, solucion: [2, 0, 1]}),

  // ── Falacias
  q('fil-fa-01', `${FA}-1`, D, 1, '«No le creas lo que dice sobre economía: es muy joven». Es una falacia ____.', ['ad hominem', 'ad populum', 'ad verecundiam', 'de falsa causa'], 0, [
    'Correcto: ataca a la persona y no a su argumento.',
    'Ad populum apela a lo que cree la mayoría.',
    'Ad verecundiam apela a una autoridad.',
    'La falsa causa confunde sucesión con causa.',
  ], {formato: 'completamiento'}),
  q('fil-fa-02', `${FA}-1`, D, 1, 'Una falacia formal es la que tiene el error en ____.', ['la forma del razonamiento', 'el contenido emocional', 'la persona que habla', 'la cantidad de palabras'], 0, [
    'Correcto: por ejemplo, afirmar el consecuente.',
    'Eso es propio de las informales.',
    'Eso es propio de las informales.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),
  q('fil-fa-03', `${FA}-1`, PP, 1, '«Este champú es el mejor porque lo usa un futbolista famoso». Es una falacia ____.', ['ad verecundiam', 'ad hominem', 'ad baculum', 'de hombre de paja'], 0, [
    'Correcto: el futbolista no es experto en champús.',
    'No ataca a nadie.',
    'No amenaza.',
    'No deforma el argumento de otro.',
  ], {formato: 'completamiento'}),
  q('fil-fa-04', `${FA}-1`, PP, 2, '«Si llueve, la calle se moja. La calle está mojada. Luego, llovió». Es la falacia de ____.', ['afirmar el consecuente', 'negar el antecedente', 'ad populum', 'hombre de paja'], 0, [
    'Correcto: la calle pudo mojarse por otra causa.',
    'Negar el antecedente sería: no llueve, luego no se moja.',
    'No apela a la mayoría.',
    'No deforma un argumento ajeno.',
  ], {formato: 'completamiento'}),
  q('fil-fa-05', `${FA}-1`, PP, 2, 'Une cada falacia con su definición.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: ad populum-la mayoría, ad baculum-la amenaza, hombre de paja-deformar.',
    'Ad populum apela a la mayoría, no a la amenaza.',
    'Ad populum no deforma argumentos.',
    'Ad baculum apela a la fuerza.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ad populum', 'Ad baculum', 'Hombre de paja'], derecha: ['Deformar el argumento del otro', 'Algo es verdad porque muchos lo creen', 'Apelar a la fuerza o a la amenaza']}, solucion: [1, 2, 0]}),

  // ── Paradojas, sofismas y contradicciones
  q('fil-fa-06', `${FA}-2`, D, 1, 'Un sofisma es ____.', ['un razonamiento falso hecho a propósito para engañar', 'un error lógico cometido de buena fe', 'un principio de la lógica', 'una verdad evidente'], 0, [
    'Correcto: hay intención de engañar.',
    'Eso es un paralogismo.',
    'No es un principio.',
    'Es un razonamiento falso.',
  ], {formato: 'completamiento'}),
  q('fil-fa-07', `${FA}-2`, PP, 1, 'La diferencia entre sofisma y paralogismo está en ____.', ['la intención de engañar', 'la forma del silogismo', 'el número de premisas', 'el idioma'], 0, [
    'Correcto: el sofisma engaña a propósito; el paralogismo es un error.',
    'Los dos pueden tener cualquier forma.',
    'No depende del número de premisas.',
    'No depende del idioma.',
  ], {formato: 'completamiento'}),
  q('fil-fa-08', `${FA}-2`, PP, 1, 'La frase «esta frase es falsa» es un ejemplo de ____.', ['paradoja', 'sofisma', 'tautología', 'falacia ad hominem'], 0, [
    'Correcto: es la paradoja del mentiroso.',
    'No busca engañar.',
    'Una tautología es siempre verdadera.',
    'No ataca a nadie.',
  ], {formato: 'completamiento'}),
  q('fil-fa-09', `${FA}-2`, PP, 1, 'Afirmar «el cuadro es blanco y no es blanco», en el mismo sentido y momento, es ____.', ['una contradicción', 'una paradoja', 'un entimema', 'una inducción'], 0, [
    'Correcto: afirma y niega lo mismo.',
    'No revela un problema profundo: solo se contradice.',
    'No es un silogismo.',
    'No generaliza casos.',
  ], {formato: 'completamiento'}),
  q('fil-fa-10', `${FA}-2`, PP, 2, 'La paradoja de Aquiles y la tortuga, de Zenón, muestra ____.', ['cómo premisas que parecen aceptables llevan a una conclusión absurda', 'un sofisma para ganar dinero', 'una contradicción simple', 'una falacia ad populum'], 0, [
    'Correcto: por eso es una paradoja.',
    'Zenón no buscaba ganar dinero.',
    'No afirma y niega lo mismo a la vez.',
    'No apela a la mayoría.',
  ], {formato: 'completamiento'}),

  // ── Conectivos
  q('fil-si-01', `${SI}-1`, D, 2, 'El conectivo que solo es falso cuando el antecedente es verdadero y el consecuente falso es ____.', ['el condicional (→)', 'la conjunción (∧)', 'la disyunción (∨)', 'el bicondicional (↔)'], 0, [
    'Correcto: es la regla del condicional.',
    'La conjunción es falsa siempre que una sea falsa.',
    'La disyunción es falsa solo si las dos son falsas.',
    'El bicondicional es falso cuando los valores difieren.',
  ], {formato: 'completamiento'}),
  q('fil-si-02', `${SI}-1`, PP, 1, 'La conjunción p ∧ q es verdadera ____.', ['solo cuando p y q son verdaderas', 'cuando al menos una es verdadera', 'cuando las dos son falsas', 'siempre'], 0, [
    'Correcto: necesita las dos.',
    'Eso describe a la disyunción.',
    'Con las dos falsas es falsa.',
    'No siempre: depende de p y q.',
  ], {formato: 'completamiento'}),
  q('fil-si-03', `${SI}-1`, PP, 2, '«Si estudio y practico, apruebo» se simboliza ____.', ['(p ∧ q) → r', 'p ∧ (q → r)', '(p ∨ q) → r', 'r → (p ∧ q)'], 0, [
    'Correcto: la condición es «estudio y practico».',
    'Así solo «practico» sería la condición.',
    'La condición dice «y», no «o».',
    'Así se invierte la condición.',
  ], {formato: 'completamiento'}),
  q('fil-si-04', `${SI}-1`, PP, 1, 'Une cada símbolo con su lectura.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: ~ «no», ∨ «o», ↔ «si y solo si».',
    'El ~ es la negación.',
    'El ∨ se lee «o».',
    'El ~ no se lee «si y solo si».',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['~', '∨', '↔'], derecha: ['«o»', '«si y solo si»', '«no»']}, solucion: [2, 0, 1]}),

  // ── Tablas de verdad
  q('fil-si-05', `${SI}-2`, D, 1, 'Una tabla de verdad con 3 variables tiene ____ filas.', ['8', '6', '9', '3'], 0, [
    'Correcto: 2³ = 8.',
    'Sería 2 × 3, pero se usa 2³.',
    'Sería 3², pero se usa 2³.',
    'Son las variables, no las filas.',
  ], {formato: 'completamiento'}),
  q('fil-si-06', `${SI}-2`, PP, 1, 'Si p es V y q es F, el valor de p → q es ____.', ['falso', 'verdadero', 'el de una tercera variable', 'imposible de saber'], 0, [
    'Correcto: es el único caso falso del condicional.',
    'Con V y F el condicional es falso.',
    'Solo depende de p y q.',
    'Con p y q conocidos, se puede calcular.',
  ], {formato: 'completamiento'}),
  q('fil-si-07', `${SI}-2`, PP, 2, 'Si p es F y q es F, el valor de p ↔ q es ____.', ['verdadero', 'falso', 'el de una tercera variable', 'imposible de saber'], 0, [
    'Correcto: las dos tienen el mismo valor.',
    'El bicondicional es verdadero cuando coinciden.',
    'Solo depende de p y q.',
    'Con p y q conocidos, se puede calcular.',
  ], {formato: 'completamiento'}),
  q('fil-si-08', `${SI}-2`, PP, 3, 'Si p es V y q es F, el valor de ~p ∨ q es ____.', ['falso', 'verdadero', 'el de una tercera variable', 'imposible de saber'], 0, [
    'Correcto: ~p es F y q es F; F ∨ F es F.',
    'Las dos partes son falsas, así que la disyunción es falsa.',
    'Solo depende de p y q.',
    'Con p y q conocidos, se puede calcular.',
  ], {formato: 'completamiento'}),

  // ── Tautologías, contradicciones y contingencias
  q('fil-si-09', `${SI}-3`, D, 1, 'Una fórmula que es verdadera en todas las filas de su tabla es ____.', ['una tautología', 'una contradicción', 'una contingencia', 'una falacia'], 0, [
    'Correcto: como p ∨ ~p.',
    'La contradicción es siempre falsa.',
    'La contingencia tiene V y F.',
    'La falacia es un razonamiento incorrecto.',
  ], {formato: 'completamiento'}),
  q('fil-si-10', `${SI}-3`, PP, 1, 'La fórmula p ∧ ~p es ____.', ['una contradicción', 'una tautología', 'una contingencia', 'un condicional'], 0, [
    'Correcto: es falsa en todas las filas.',
    'Nunca es verdadera.',
    'Nunca toma el valor V.',
    'Su conectivo principal es la conjunción.',
  ], {formato: 'completamiento'}),
  q('fil-si-11', `${SI}-3`, PP, 2, 'La fórmula p → q, por sí sola, es ____.', ['una contingencia', 'una tautología', 'una contradicción', 'una paradoja'], 0, [
    'Correcto: tiene tres V y una F.',
    'Tiene una fila falsa.',
    'Tiene filas verdaderas.',
    'No es una paradoja.',
  ], {formato: 'completamiento'}),
  q('fil-si-12', `${SI}-3`, PP, 2, 'La tautología p ∨ ~p expresa el principio de ____.', ['tercero excluido', 'identidad', 'razón suficiente', 'causalidad'], 0, [
    'Correcto: p es verdadera o falsa, sin tercera opción.',
    'Identidad se expresa como p → p.',
    'No es un principio formal de este tipo.',
    'No es un principio lógico formal.',
  ], {formato: 'completamiento'}),

  // ── Clases de ética
  q('fil-et-01', `${ET}-1`, D, 1, 'Cuando la norma moral la da la propia razón del sujeto, la ética es ____.', ['autónoma', 'heterónoma', 'empírica', 'hedonista'], 0, [
    'Correcto: como en Kant.',
    'En la heterónoma la norma viene de fuera.',
    'La empírica se basa en la experiencia.',
    'La hedonista pone el placer como fin.',
  ], {formato: 'completamiento'}),
  q('fil-et-02', `${ET}-1`, PP, 1, 'Una ética que se basa en mandatos de una autoridad externa es ____.', ['heterónoma', 'autónoma', 'racional', 'formal'], 0, [
    'Correcto: hetero significa «otro».',
    'En la autónoma la norma la da uno mismo.',
    'La racional se basa en principios de la razón.',
    'La formal, como la de Kant, es autónoma.',
  ], {formato: 'completamiento'}),
  q('fil-et-03', `${ET}-1`, PP, 2, 'El utilitarismo, que juzga por la experiencia y las consecuencias, es una ética ____.', ['empírica', 'racional a priori', 'heterónoma religiosa', 'del deber kantiana'], 0, [
    'Correcto: se apoya en los resultados observables.',
    'No parte de principios a priori.',
    'No se basa en mandatos religiosos.',
    'La ética del deber no mira las consecuencias.',
  ], {formato: 'completamiento'}),
  q('fil-et-04', `${ET}-1`, PP, 2, 'Une cada clase de ética con su rasgo.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: autónoma-la propia razón, heterónoma-de fuera, empírica-la experiencia.',
    'La autónoma no recibe la norma de fuera.',
    'La autónoma no se basa en las consecuencias.',
    'La heterónoma no se basa en la experiencia.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ética autónoma', 'Ética heterónoma', 'Ética empírica'], derecha: ['Se basa en la experiencia y las consecuencias', 'La norma viene de la propia razón', 'La norma viene de fuera']}, solucion: [1, 2, 0]}),

  // ── Acto moral
  q('fil-et-05', `${ET}-2`, D, 1, 'Para que un acto sea moral debe ser ____.', ['consciente y libre', 'obligatorio', 'público', 'exitoso'], 0, [
    'Correcto: solo así hay responsabilidad.',
    'Un acto puede ser moral sin ser obligatorio.',
    'Puede ser privado.',
    'El éxito no lo hace moral.',
  ], {formato: 'completamiento'}),
  q('fil-et-06', `${ET}-2`, PP, 1, 'Según el eudemonismo, el fin de la vida moral es ____.', ['la felicidad', 'el placer inmediato', 'el deber por el deber', 'el poder'], 0, [
    'Correcto: la eudaimonía de Aristóteles.',
    'Eso es hedonismo.',
    'Eso es la ética de Kant.',
    'No es su fin.',
  ], {formato: 'completamiento'}),
  q('fil-et-07', `${ET}-2`, PP, 2, 'El determinismo afirma que ____.', ['todo acto está causado y no hay libertad plena', 'la felicidad es el fin de la vida', 'los valores son subjetivos', 'la norma viene de la razón'], 0, [
    'Correcto: por eso pone en duda la responsabilidad.',
    'Eso es eudemonismo.',
    'Eso es subjetivismo axiológico.',
    'Eso es ética autónoma.',
  ], {formato: 'completamiento'}),
  q('fil-et-08', `${ET}-2`, PP, 2, '¿Cuáles son fuentes de la moralidad?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: objeto, intención y circunstancias.',
    'El precio no determina la moralidad.',
    'El precio no determina la moralidad.',
    'El precio no es una fuente y faltan la intención y las circunstancias.',
  ], {formato: 'seleccion', elementos: ['El objeto', 'La intención', 'El precio', 'Las circunstancias'], solucion: [0, 1, 3]}),

  // ── Valores
  q('fil-et-09', `${ET}-3`, D, 2, 'Para el objetivismo axiológico, los valores ____.', ['existen en sí, independientes de quien valora', 'dependen del deseo de cada persona', 'son inventos del mercado', 'no existen'], 0, [
    'Correcto: deseamos las cosas porque valen.',
    'Eso afirma el subjetivismo.',
    'No es su tesis.',
    'Los afirma como reales.',
  ], {formato: 'completamiento'}),
  q('fil-et-10', `${ET}-3`, PP, 1, '«Las cosas valen porque las deseamos» resume la postura ____.', ['subjetivista', 'objetivista', 'racionalista', 'determinista'], 0, [
    'Correcto: el valor depende del sujeto.',
    'El objetivismo dice lo contrario.',
    'No es una teoría de los valores.',
    'No es una teoría de los valores.',
  ], {formato: 'completamiento'}),
  q('fil-et-11', `${ET}-3`, PP, 1, 'Que cada valor tenga su contrario, como justo e injusto, se llama ____.', ['polaridad', 'jerarquía', 'objetividad', 'universalidad'], 0, [
    'Correcto: todo valor tiene un polo positivo y uno negativo.',
    'La jerarquía ordena los valores.',
    'No describe este rasgo.',
    'No describe este rasgo.',
  ], {formato: 'completamiento'}),
  q('fil-et-12', `${ET}-3`, PP, 2, 'Dos defensores del objetivismo de los valores son ____.', ['Max Scheler y Nicolai Hartmann', 'Meinong y Ehrenfels', 'Bentham y Mill', 'Marx y Engels'], 0, [
    'Correcto: la ética material de los valores.',
    'Son subjetivistas.',
    'Son utilitaristas.',
    'Son materialistas dialécticos.',
  ], {formato: 'completamiento'}),
];
