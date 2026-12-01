import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Investigación de mercado y estadística aplicada»
// (ficha 4.2.1, pág. 6). Cada cálculo se revisó dos veces.

export const LECCIONES_MERCADO: Record<string, TemaAbierto> = {
  'emp-investigacion': {
    abierto: true,
    minutos: {1: 8, 2: 10, 3: 9, 4: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un emprendimiento existe para resolver una necesidad o un problema de sus clientes. Antes de producir, hay que conocer qué necesitan, qué les molesta y qué valoran, para ofrecer algo que de verdad quieran comprar.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Necesidad: una carencia que la persona siente, como alimentarse o comunicarse.',
            'Deseo: la forma concreta de satisfacer una necesidad, como un almuerzo casero.',
            'Demanda: el deseo respaldado por la capacidad de pagar.',
            'Problema del cliente: lo que hoy le cuesta, le molesta o no puede hacer.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Necesidad y deseo',
          columnas: ['Necesidad', 'Deseo'],
          filas: [
            {aspecto: 'Qué es', a: 'Una carencia básica.', b: 'La forma concreta de satisfacerla.'},
            {aspecto: 'Ejemplo', a: 'Tener sed.', b: 'Tomar un jugo de naranjilla.'},
            {aspecto: 'Depende de', a: 'La naturaleza humana.', b: 'La cultura y cada persona.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Escuchar al cliente',
          situacion: 'Una estudiante quiere vender almuerzos a oficinistas. Hace entrevistas y descubre que su mayor problema es el poco tiempo para salir a comer. ¿Qué propuesta tiene más sentido?',
          explicacion: 'Necesidad: alimentarse bien. Problema real: la falta de tiempo. Propuesta: almuerzos a domicilio, con pedido previo por mensaje, que lleguen a la hora exacta. Lección: la idea parte del problema del cliente y no solo del producto.',
        },
        {tipo: 'clave', texto: 'Necesidad: carencia. Deseo: forma concreta de satisfacerla. Demanda: deseo con capacidad de pago. Un emprendimiento parte del problema real del cliente.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La investigación de campo recoge datos directamente donde ocurren los hechos: en la calle, en el negocio o con los clientes. Según su propósito puede ser exploratoria, descriptiva o explicativa; según sus datos, cualitativa o cuantitativa.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos según su propósito',
          puntos: [
            'Exploratoria: se acerca a un tema poco conocido para encontrar ideas.',
            'Descriptiva: describe cómo es un mercado o un grupo de clientes.',
            'Explicativa: busca las causas de un fenómeno.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Investigación cualitativa y cuantitativa',
          columnas: ['Cualitativa', 'Cuantitativa'],
          filas: [
            {aspecto: 'Qué busca', a: 'Comprender opiniones, motivos y experiencias.', b: 'Medir y contar con números.'},
            {aspecto: 'Técnicas', a: 'Entrevistas en profundidad y grupos focales.', b: 'Encuestas con preguntas cerradas.'},
            {aspecto: 'Muestra', a: 'Pequeña.', b: 'Grande, para poder generalizar.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Dos preguntas, dos métodos',
          situacion: 'Un emprendedor quiere saber por qué los jóvenes prefieren ciertas zapatillas y cuántos jóvenes de su ciudad las comprarían. ¿Qué investigación usa para cada pregunta?',
          explicacion: 'Por qué las prefieren: investigación cualitativa, con entrevistas o un grupo focal. Cuántos las comprarían: investigación cuantitativa, con una encuesta a una muestra grande. Lo mejor: combinarlas, primero para entender y luego para medir.',
        },
        {tipo: 'clave', texto: 'Investigación de campo: datos recogidos donde ocurren los hechos. Por su propósito: exploratoria, descriptiva o explicativa. Por sus datos: cualitativa (comprender) o cuantitativa (medir).'},
      ],
      3: [
        {tipo: 'texto', texto: 'La técnica es la forma de recoger los datos; el instrumento es la herramienta concreta que se usa. Por ejemplo, la encuesta es una técnica y el cuestionario es su instrumento.'},
        {
          tipo: 'puntos',
          titulo: 'Técnicas y sus instrumentos',
          puntos: [
            'Encuesta: se aplica con un cuestionario de preguntas iguales para todos.',
            'Entrevista: se guía con una lista de preguntas abiertas.',
            'Observación: se registra con una ficha o una lista de cotejo.',
            'Grupo focal: se conduce con una guía de temas para un grupo pequeño.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Encuesta y entrevista',
          columnas: ['Encuesta', 'Entrevista'],
          filas: [
            {aspecto: 'Tipo de preguntas', a: 'Sobre todo cerradas.', b: 'Abiertas.'},
            {aspecto: 'Número de personas', a: 'Muchas.', b: 'Pocas.'},
            {aspecto: 'Datos que da', a: 'Números y porcentajes.', b: 'Opiniones y razones.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Elegir la técnica',
          situacion: 'Una tienda quiere saber a qué horas entran más clientes. ¿Qué técnica e instrumento le conviene?',
          explicacion: 'Técnica: la observación, porque el comportamiento se puede ver sin preguntar. Instrumento: una ficha de registro donde se anota la hora y el número de clientes. Ventaja: da datos reales y no depende de lo que la gente recuerde.',
        },
        {tipo: 'clave', texto: 'Técnica: la forma de recoger datos; instrumento: la herramienta. Encuesta y cuestionario; entrevista y guía de preguntas; observación y ficha o lista de cotejo; grupo focal y guía de temas.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La información para investigar puede ser nueva, recogida por el propio emprendedor, o ya existente, publicada por otros. Saber distinguirlas ayuda a ahorrar tiempo y dinero.'},
        {
          tipo: 'comparacion',
          titulo: 'Fuentes primarias y secundarias',
          columnas: ['Fuentes primarias', 'Fuentes secundarias'],
          filas: [
            {aspecto: 'Origen', a: 'Datos que recoge el propio investigador.', b: 'Datos ya publicados por otros.'},
            {aspecto: 'Ejemplos', a: 'Encuestas y entrevistas propias.', b: 'Datos del INEC, libros y estudios.'},
            {aspecto: 'Costo', a: 'Mayor: hay que levantarlos.', b: 'Menor: ya existen.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Fuentes útiles en Ecuador',
          puntos: [
            'INEC: el Instituto Nacional de Estadística y Censos, con datos de población y empleo.',
            'Banco Central del Ecuador: datos de la economía, como la inflación o el PIB.',
            'SRI: estadísticas de recaudación y de contribuyentes.',
            'Superintendencia de Compañías: información de las empresas registradas.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Contar a los posibles clientes',
          situacion: 'Un emprendedor quiere saber cuántas familias viven en su parroquia antes de abrir una panadería. ¿Qué fuente usa primero?',
          explicacion: 'Fuente secundaria: los datos del censo del INEC, que ya existen y son gratuitos. Luego, fuente primaria: una encuesta propia para saber cuánto pan compran esas familias. Lección: empezar por las fuentes secundarias ahorra tiempo y dinero.',
        },
        {tipo: 'clave', texto: 'Fuentes primarias: datos que recoge el propio investigador (encuestas, entrevistas). Secundarias: datos ya publicados (INEC, Banco Central, estudios). Conviene empezar por las secundarias.'},
      ],
    },
  },

  'emp-estadistica': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 11, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La estadística descriptiva organiza y resume datos para entenderlos. Casi nunca se puede preguntar a todos, así que se trabaja con una parte que represente bien al conjunto.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Población: el conjunto completo de personas u objetos que se quiere estudiar.',
            'Muestra: una parte representativa de la población.',
            'Variable: la característica que se mide, como la edad o el producto preferido.',
            'Dato: el valor que toma la variable en cada caso.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Variables cualitativas y cuantitativas',
          columnas: ['Cualitativas', 'Cuantitativas'],
          filas: [
            {aspecto: 'Qué expresan', a: 'Cualidades o categorías.', b: 'Cantidades con números.'},
            {aspecto: 'Ejemplos', a: 'El color preferido y el barrio.', b: 'La edad, los ingresos y el número de hijos.'},
            {aspecto: 'Subtipos', a: 'Nominales y ordinales.', b: 'Discretas y continuas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una encuesta en el colegio',
          situacion: 'Un emprendedor quiere conocer los gustos de los 1 200 estudiantes de un colegio y encuesta a 150 de ellos. Les pregunta su edad y su snack favorito.',
          explicacion: 'Población: los 1 200 estudiantes. Muestra: los 150 encuestados. Variable cuantitativa: la edad. Variable cualitativa: el snack favorito.',
        },
        {tipo: 'clave', texto: 'Población: todos. Muestra: una parte representativa. Variable cualitativa (categorías: nominal u ordinal) o cuantitativa (números: discreta o continua).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Tabular es ordenar los datos en una tabla de frecuencias para ver cuántas veces aparece cada valor. Cuando hay muchos valores distintos, se agrupan en intervalos.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos para tabular, en orden',
          puntos: [
            'Recoger los datos: con el instrumento elegido.',
            'Ordenar los valores: de menor a mayor o por categoría.',
            'Contar la frecuencia: cuántas veces aparece cada valor.',
            'Calcular las demás frecuencias: la relativa y la acumulada.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las frecuencias',
          puntos: [
            'Frecuencia absoluta: cuántas veces aparece un valor.',
            'Frecuencia relativa: la absoluta dividida para el total; se puede expresar en porcentaje.',
            'Frecuencia acumulada: la suma de las frecuencias hasta ese valor.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Datos sin agrupar y agrupados',
          columnas: ['Sin agrupar', 'Agrupados en intervalos'],
          filas: [
            {aspecto: 'Cuándo se usan', a: 'Con pocos valores distintos.', b: 'Con muchos valores distintos.'},
            {aspecto: 'Ejemplo', a: 'Número de hijos: 0, 1, 2 o 3.', b: 'Edades: 15-19, 20-24 y 25-29.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una tabla de frecuencias',
          situacion: 'Se preguntó a 20 clientes su sabor de helado favorito: 8 eligieron mora, 6 coco, 4 chocolate y 2 vainilla. ¿Cuál es la frecuencia relativa de mora?',
          explicacion: 'Frecuencia absoluta de mora: 8. Total: 8 + 6 + 4 + 2 = 20. Frecuencia relativa: 8 ÷ 20 = 0,4, es decir, el 40 %. Acumulada hasta coco: 8 + 6 = 14.',
        },
        {tipo: 'clave', texto: 'Tabular: ordenar los datos en una tabla de frecuencias. Absoluta: cuántas veces. Relativa: absoluta ÷ total (en %). Acumulada: suma hasta ese valor. Con muchos valores, se agrupan en intervalos.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las medidas estadísticas resumen un conjunto de datos en un solo número. Las de tendencia central dicen alrededor de qué valor se concentran los datos; las de dispersión, cuánto se separan entre sí.'},
        {
          tipo: 'puntos',
          titulo: 'Las medidas más usadas',
          puntos: [
            'Media: la suma de los datos dividida para el número de datos.',
            'Mediana: el valor del centro cuando los datos están ordenados.',
            'Moda: el valor que más se repite.',
            'Rango: la diferencia entre el mayor y el menor valor; mide la dispersión.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Media y mediana',
          columnas: ['Media', 'Mediana'],
          filas: [
            {aspecto: 'Cómo se calcula', a: 'Se suman los datos y se divide para cuántos son.', b: 'Se ordenan los datos y se toma el del centro.'},
            {aspecto: 'Con un valor muy alto', a: 'Se desvía hacia él.', b: 'Casi no cambia.'},
            {aspecto: 'Con 2, 3, 4, 5 y 16', a: 'Vale 6.', b: 'Vale 4.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las ventas de una semana',
          situacion: 'Un kiosco vendió en 5 días: 20, 25, 25, 30 y 50 dólares. Calcula la media, la mediana, la moda y el rango.',
          explicacion: 'Media: (20 + 25 + 25 + 30 + 50) ÷ 5 = 150 ÷ 5 = $30. Mediana: el valor del centro es $25. Moda: $25, que se repite dos veces. Rango: 50 − 20 = $30.',
        },
        {tipo: 'clave', texto: 'Media = suma ÷ número de datos. Mediana: el valor central de los datos ordenados. Moda: el más repetido. Rango = mayor − menor. La mediana resiste mejor los valores extremos.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Un buen gráfico muestra de un vistazo lo que dicen los datos. Cada tipo sirve para una clase de variable y para un mensaje distinto.'},
        {
          tipo: 'puntos',
          titulo: 'Los gráficos y su uso',
          puntos: [
            'Diagrama de barras: compara categorías o valores sueltos, con barras separadas.',
            'Histograma: muestra datos cuantitativos agrupados en intervalos, con barras juntas.',
            'Polígono de frecuencias: une con líneas los puntos medios de las barras del histograma.',
            'Gráfico circular: muestra cómo se reparte un total en partes o porcentajes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Diagrama de barras e histograma',
          columnas: ['Diagrama de barras', 'Histograma'],
          filas: [
            {aspecto: 'Tipo de datos', a: 'Categorías o valores sueltos.', b: 'Intervalos de datos continuos.'},
            {aspecto: 'Barras', a: 'Separadas.', b: 'Juntas, sin espacios.'},
            {aspecto: 'Ejemplo', a: 'Las ventas por sabor de helado.', b: 'Las edades de los clientes por intervalos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un gráfico circular',
          situacion: 'De 20 clientes, 8 prefieren mora, es decir, el 40 %. ¿Qué ángulo le corresponde a mora en un gráfico circular?',
          explicacion: 'Regla: el círculo completo tiene 360°. Cálculo: el 40 % de 360° = 0,4 × 360 = 144°. Comprobación: los ángulos de todos los sabores deben sumar 360°.',
        },
        {tipo: 'clave', texto: 'Barras: comparar categorías (barras separadas). Histograma: intervalos (barras juntas). Polígono: une los puntos medios del histograma. Circular: partes de un total; ángulo = porcentaje × 360°.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const IN = 'emp-investigacion';
const ES = 'emp-estadistica';

export const PREGUNTAS_MERCADO: Pregunta[] = [
  // ── Necesidades
  q('emp-in-01', `${IN}-1`, D, 1, 'La demanda es ____.', ['el deseo respaldado por la capacidad de pagar', 'una carencia básica', 'la publicidad de un producto', 'el total de productos fabricados'], 0, [
    'Correcto: no basta con desear; hay que poder pagar.',
    'Eso es una necesidad.',
    'La publicidad busca generar demanda, pero no lo es.',
    'Eso es la producción u oferta.',
  ], {formato: 'completamiento'}),
  q('emp-in-02', `${IN}-1`, PP, 1, 'Tener sed es un ejemplo de ____.', ['necesidad', 'deseo', 'demanda', 'oferta'], 0, [
    'Correcto: es una carencia básica.',
    'El deseo sería, por ejemplo, un jugo de naranjilla.',
    'La demanda requiere capacidad de pago.',
    'La oferta es lo que venden las empresas.',
  ], {formato: 'completamiento'}),
  q('emp-in-03', `${IN}-1`, PP, 1, 'Un emprendimiento debería partir de ____.', ['un problema real de sus clientes', 'lo que más le gusta producir al dueño', 'el precio de la competencia', 'el logotipo del negocio'], 0, [
    'Correcto: así ofrece algo que la gente quiera comprar.',
    'El gusto del dueño no garantiza clientes.',
    'El precio importa, pero no es el punto de partida.',
    'El logotipo viene después.',
  ], {formato: 'completamiento'}),
  q('emp-in-04', `${IN}-1`, PP, 2, 'Une cada concepto con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: necesidad-carencia, deseo-forma concreta, demanda-deseo con capacidad de pago.',
    'La necesidad no es la forma concreta: eso es el deseo.',
    'La necesidad no requiere capacidad de pago.',
    'El deseo no incluye la capacidad de pago.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Necesidad', 'Deseo', 'Demanda'], derecha: ['Deseo con capacidad de pago', 'Carencia que la persona siente', 'Forma concreta de satisfacer una carencia']}, solucion: [1, 2, 0]}),

  // ── Investigación de campo
  q('emp-in-05', `${IN}-2`, D, 1, 'La investigación que busca medir y contar con números es la ____.', ['cuantitativa', 'cualitativa', 'exploratoria', 'documental'], 0, [
    'Correcto: usa encuestas y estadística.',
    'La cualitativa busca comprender opiniones.',
    'La exploratoria busca ideas sobre un tema poco conocido.',
    'La documental usa fuentes escritas.',
  ], {formato: 'completamiento'}),
  q('emp-in-06', `${IN}-2`, PP, 1, 'Un grupo focal es una técnica de investigación ____.', ['cualitativa', 'cuantitativa', 'contable', 'tributaria'], 0, [
    'Correcto: busca opiniones y motivos en un grupo pequeño.',
    'No mide con muestras grandes.',
    'No es contable.',
    'No es tributaria.',
  ], {formato: 'completamiento'}),
  q('emp-in-07', `${IN}-2`, PP, 1, 'La investigación que se acerca a un tema poco conocido para encontrar ideas es la ____.', ['exploratoria', 'explicativa', 'descriptiva', 'cuantitativa'], 0, [
    'Correcto: es el primer acercamiento.',
    'La explicativa busca causas.',
    'La descriptiva describe un mercado ya delimitado.',
    'La cuantitativa mide con números.',
  ], {formato: 'completamiento'}),
  q('emp-in-08', `${IN}-2`, PP, 2, 'Para saber cuántos jóvenes de una ciudad comprarían un producto conviene ____.', ['una encuesta a una muestra grande', 'una sola entrevista', 'un grupo focal de cinco personas', 'preguntar a los amigos del dueño'], 0, [
    'Correcto: permite generalizar con números.',
    'Una persona no representa a la ciudad.',
    'Sirve para entender motivos, no para contar.',
    'No es una muestra representativa.',
  ], {formato: 'completamiento'}),

  // ── Técnicas e instrumentos
  q('emp-in-09', `${IN}-3`, D, 1, 'En una encuesta, el instrumento es ____.', ['el cuestionario', 'la observación', 'el grupo focal', 'la entrevista'], 0, [
    'Correcto: la encuesta es la técnica; el cuestionario, la herramienta.',
    'La observación es otra técnica.',
    'El grupo focal es otra técnica.',
    'La entrevista es otra técnica.',
  ], {formato: 'completamiento'}),
  q('emp-in-10', `${IN}-3`, PP, 1, 'Para saber a qué horas entran más clientes a una tienda conviene la técnica de ____.', ['observación', 'entrevista en profundidad', 'grupo focal', 'encuesta por correo'], 0, [
    'Correcto: se registra lo que se ve.',
    'No hace falta preguntar opiniones.',
    'No hace falta reunir a un grupo.',
    'Los clientes no recordarían la hora con precisión.',
  ], {formato: 'completamiento'}),
  q('emp-in-11', `${IN}-3`, PP, 2, 'Une cada técnica con su instrumento.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: encuesta-cuestionario, entrevista-guía de preguntas, observación-ficha.',
    'La encuesta no usa una guía de preguntas abiertas.',
    'La entrevista no usa una ficha de observación.',
    'La encuesta no usa una ficha de observación.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Encuesta', 'Entrevista', 'Observación'], derecha: ['Guía de preguntas abiertas', 'Ficha de registro o lista de cotejo', 'Cuestionario']}, solucion: [2, 0, 1]}),
  q('emp-in-12', `${IN}-3`, PP, 1, 'Frente a la encuesta, la entrevista ____.', ['usa preguntas abiertas y llega a pocas personas', 'usa solo preguntas cerradas', 'llega a miles de personas', 'solo da números'], 0, [
    'Correcto: profundiza en opiniones y razones.',
    'Eso es propio de la encuesta.',
    'Eso es propio de la encuesta.',
    'Da sobre todo opiniones.',
  ], {formato: 'completamiento'}),

  // ── Fuentes
  q('emp-in-13', `${IN}-4`, PP, 1, 'Los datos del censo del INEC son una fuente ____.', ['secundaria', 'primaria', 'cualitativa', 'contable'], 0, [
    'Correcto: ya existen y los publicó otro.',
    'No los recogió el propio emprendedor.',
    'Son datos numéricos.',
    'No son registros contables.',
  ], {formato: 'completamiento'}),
  q('emp-in-14', `${IN}-4`, PP, 1, 'Una encuesta que el propio emprendedor aplica a sus clientes es una fuente ____.', ['primaria', 'secundaria', 'terciaria', 'pública'], 0, [
    'Correcto: él mismo recoge los datos.',
    'No es información ya publicada.',
    'No es una fuente terciaria.',
    'No la publicó una entidad pública.',
  ], {formato: 'completamiento'}),
  q('emp-in-15', `${IN}-4`, PP, 2, '¿Cuáles son fuentes secundarias?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: Banco Central, estudios publicados e INEC.',
    'Una entrevista propia es una fuente primaria.',
    'Una entrevista propia es una fuente primaria.',
    'Una entrevista propia es una fuente primaria.',
  ], {formato: 'seleccion', elementos: ['Los datos del Banco Central', 'Una entrevista propia a un cliente', 'Un estudio publicado por una universidad', 'Las estadísticas del INEC'], solucion: [0, 2, 3]}),

  // ── Población y variables
  q('emp-es-01', `${ES}-1`, D, 1, 'Una parte representativa de la población que se estudia se llama ____.', ['muestra', 'variable', 'dato', 'frecuencia'], 0, [
    'Correcto: se estudia una parte para conocer al todo.',
    'La variable es la característica que se mide.',
    'El dato es el valor de la variable.',
    'La frecuencia cuenta cuántas veces aparece un valor.',
  ], {formato: 'completamiento'}),
  q('emp-es-02', `${ES}-1`, PP, 1, 'La edad de los clientes es una variable ____.', ['cuantitativa', 'cualitativa nominal', 'cualitativa ordinal', 'categórica'], 0, [
    'Correcto: se expresa con números.',
    'No es una categoría sin orden.',
    'No es una categoría con orden.',
    'Se mide con números.',
  ], {formato: 'completamiento'}),
  q('emp-es-03', `${ES}-1`, PP, 1, 'El snack favorito de los estudiantes es una variable ____.', ['cualitativa', 'cuantitativa continua', 'cuantitativa discreta', 'numérica'], 0, [
    'Correcto: es una categoría.',
    'No se mide con números.',
    'No se cuenta con números.',
    'No es numérica.',
  ], {formato: 'completamiento'}),
  q('emp-es-04', `${ES}-1`, PP, 2, 'Si se encuesta a 150 de los 1 200 estudiantes de un colegio, la población es ____.', ['los 1 200 estudiantes', 'los 150 encuestados', 'las preguntas de la encuesta', 'el snack favorito'], 0, [
    'Correcto: es el conjunto completo que se quiere conocer.',
    'Esa es la muestra.',
    'Son el instrumento.',
    'Es una variable.',
  ], {formato: 'completamiento'}),

  // ── Tabulación
  q('emp-es-05', `${ES}-2`, D, 1, 'La frecuencia relativa se obtiene ____.', ['dividiendo la frecuencia absoluta para el total', 'sumando todas las frecuencias', 'restando el mayor y el menor valor', 'multiplicando por el número de datos'], 0, [
    'Correcto: se puede expresar en porcentaje.',
    'Esa suma da el total.',
    'Eso es el rango.',
    'No es la forma de calcularla.',
  ], {formato: 'completamiento'}),
  q('emp-es-06', `${ES}-2`, PP, 1, 'De 20 clientes, 8 prefieren mora. La frecuencia relativa de mora es ____.', ['40 %', '8 %', '20 %', '80 %'], 0, [
    'Correcto: 8 ÷ 20 = 0,4.',
    'El 8 es la frecuencia absoluta.',
    '20 es el total de clientes.',
    'Sería el doble de lo correcto.',
  ], {formato: 'completamiento'}),
  q('emp-es-07', `${ES}-2`, PP, 2, 'Con frecuencias de 8, 6, 4 y 2, la frecuencia acumulada hasta el segundo valor es ____.', ['14', '6', '8', '20'], 0, [
    'Correcto: 8 + 6 = 14.',
    'Es solo la frecuencia del segundo valor.',
    'Es solo la del primero.',
    'Es el total de todos.',
  ], {formato: 'completamiento'}),
  q('emp-es-08', `${ES}-2`, PP, 2, 'Ordena los pasos para tabular datos.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: recoger, ordenar, contar y calcular las demás frecuencias.',
    'Primero hay que recoger los datos.',
    'Antes de contar conviene ordenar los valores.',
    'Las frecuencias relativas se calculan al final.',
  ], {formato: 'ordenamiento', elementos: ['Contar la frecuencia de cada valor', 'Recoger los datos', 'Calcular las frecuencias relativas y acumuladas', 'Ordenar los valores'], solucion: [1, 3, 0, 2]}),

  // ── Medidas
  q('emp-es-09', `${ES}-3`, D, 2, 'La media de 20, 25, 25, 30 y 50 es ____.', ['30', '25', '50', '150'], 0, [
    'Correcto: 150 ÷ 5 = 30.',
    'Es la mediana y la moda.',
    'Es el valor mayor.',
    'Es la suma, falta dividir para 5.',
  ], {formato: 'completamiento'}),
  q('emp-es-10', `${ES}-3`, PP, 1, 'La moda de 20, 25, 25, 30 y 50 es ____.', ['25', '30', '20', '50'], 0, [
    'Correcto: es el valor que más se repite.',
    'Es la media.',
    'Aparece una sola vez.',
    'Aparece una sola vez.',
  ], {formato: 'completamiento'}),
  q('emp-es-11', `${ES}-3`, PP, 1, 'El rango de 20, 25, 25, 30 y 50 es ____.', ['30', '50', '25', '70'], 0, [
    'Correcto: 50 − 20 = 30.',
    'Es el valor mayor.',
    'Es la mediana.',
    'Sería sumar en lugar de restar.',
  ], {formato: 'completamiento'}),
  q('emp-es-12', `${ES}-3`, PP, 2, 'Con los datos 2, 3, 4, 5 y 16, la medida que mejor resiste el valor extremo es ____.', ['la mediana', 'la media', 'el rango', 'la suma'], 0, [
    'Correcto: vale 4 y no se mueve por el 16.',
    'La media sube a 6 por el 16.',
    'El rango depende justamente del extremo.',
    'La suma no es una medida de tendencia central.',
  ], {formato: 'completamiento'}),

  // ── Gráficos
  q('emp-es-13', `${ES}-4`, PP, 1, 'Para mostrar cómo se reparte un total en porcentajes conviene ____.', ['un gráfico circular', 'un histograma', 'un polígono de frecuencias', 'una lista de cotejo'], 0, [
    'Correcto: cada parte es un sector del círculo.',
    'El histograma muestra intervalos.',
    'El polígono muestra la forma de una distribución.',
    'La lista de cotejo es un instrumento de observación.',
  ], {formato: 'completamiento'}),
  q('emp-es-14', `${ES}-4`, PP, 2, 'En un gráfico circular, una categoría con el 25 % ocupa un ángulo de ____.', ['90°', '25°', '180°', '45°'], 0, [
    'Correcto: 0,25 × 360° = 90°.',
    'El porcentaje no es igual al ángulo.',
    'Ese sería el 50 %.',
    'Ese sería el 12,5 %.',
  ], {formato: 'completamiento'}),
  q('emp-es-15', `${ES}-4`, PP, 2, 'La diferencia entre un diagrama de barras y un histograma es que el histograma ____.', ['representa intervalos con barras juntas', 'tiene barras separadas para categorías', 'no usa barras', 'solo muestra porcentajes'], 0, [
    'Correcto: los intervalos son continuos.',
    'Eso describe el diagrama de barras.',
    'Sí usa barras.',
    'Muestra frecuencias por intervalo.',
  ], {formato: 'completamiento'}),
];
