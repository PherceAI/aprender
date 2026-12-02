import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Estudios Sociales (EGB Superior) · Convivencia (ficha 4.2.1, pág. 8). Los artículos citados son de la
// Constitución de 2008.

export const LECCIONES_CONVIVENCIA: Record<string, TemaAbierto> = {
  'soc-diversidad': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Constitución de 2008 define al Ecuador como un Estado intercultural y plurinacional. En el país conviven mestizos, indígenas, afroecuatorianos, montubios y blancos; la mayoría se identifica como mestiza, pero cada grupo aporta su historia, sus fiestas y sus saberes.'},
        {
          tipo: 'puntos',
          titulo: 'Los grupos étnicos del Ecuador',
          puntos: [
            'Mestizos: el grupo más numeroso, nacido de la mezcla de indígenas y españoles.',
            'Indígenas: organizados en 14 nacionalidades y 18 pueblos, con idiomas propios.',
            'Afroecuatorianos: descendientes de africanos traídos durante la Colonia; viven sobre todo en Esmeraldas y el valle del Chota.',
            'Montubios: campesinos de la Costa, reconocidos como pueblo en la Constitución de 2008.',
            'Blancos: descendientes de europeos, en su mayoría en las ciudades.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Pueblo afroecuatoriano y pueblo montubio',
          columnas: ['Pueblo afroecuatoriano', 'Pueblo montubio'],
          filas: [
            {aspecto: 'Dónde vive', a: 'La provincia de Esmeraldas y el valle del Chota.', b: 'El campo de Manabí, Los Ríos y Guayas.'},
            {aspecto: 'Expresiones', a: 'La marimba y la bomba.', b: 'El amorfino y el rodeo.'},
            {aspecto: 'Origen', a: 'Africanos esclavizados durante la Colonia.', b: 'La mezcla campesina de la Costa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una fiesta en la escuela',
          situacion: 'En una escuela de Imbabura estudian niños kichwa, afroecuatorianos del valle del Chota y mestizos. La docente organiza una feria de saberes. ¿Qué gana el grupo?',
          explicacion: 'Identidad: cada estudiante muestra con orgullo su música, su comida y su historia. Respeto: los demás conocen culturas distintas a la suya. Constitución: así se vive el Estado intercultural y plurinacional.',
        },
        {tipo: 'clave', texto: 'Ecuador es un Estado intercultural y plurinacional (Constitución de 2008). Grupos: mestizos (la mayoría), indígenas (14 nacionalidades y 18 pueblos), afroecuatorianos (Esmeraldas y el Chota), montubios (campo de la Costa) y blancos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Ecuador reconoce 14 nacionalidades y 18 pueblos indígenas. Una nacionalidad tiene historia, idioma, cultura y territorio propios; un pueblo es una comunidad con identidad propia dentro de una nacionalidad, como los pueblos de la nacionalidad kichwa en la Sierra. La CONAIE, fundada en 1986, es su principal organización.'},
        {
          tipo: 'puntos',
          titulo: 'Las nacionalidades por región',
          puntos: [
            'Costa: Awá, Chachi, Épera y Tsáchila.',
            'Sierra: la nacionalidad Kichwa, con pueblos como Otavalo, Saraguro, Cañari y Puruhá.',
            'Amazonía: Shuar, Achuar, Waorani, Cofán, Siona, Secoya, Shiwiar, Zápara, Andoa y Kichwa amazónica.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Nacionalidad y pueblo',
          columnas: ['Nacionalidad', 'Pueblo'],
          filas: [
            {aspecto: 'Qué es', a: 'Un colectivo con historia, idioma y territorio propios.', b: 'Una comunidad con identidad propia dentro de una nacionalidad.'},
            {aspecto: 'Ejemplos', a: 'Shuar, Waorani y Tsáchila.', b: 'Otavalo, Saraguro y Puruhá.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Idiomas y educación',
          puntos: [
            'Idioma oficial: el castellano.',
            'Idiomas de relación intercultural: el castellano, el kichwa y el shuar.',
            'Educación intercultural bilingüe: enseña en la lengua de cada nacionalidad y en castellano.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una escuela en Pastaza',
          situacion: 'En una comunidad shuar de Pastaza, los niños aprenden a leer en shuar chicham y en castellano. ¿Por qué?',
          explicacion: 'Derecho: la Constitución garantiza la educación intercultural bilingüe. Identidad: aprender en su propia lengua protege su cultura. Diálogo: el castellano les permite relacionarse con el resto del país.',
        },
        {tipo: 'clave', texto: '14 nacionalidades y 18 pueblos. Costa: Awá, Chachi, Épera y Tsáchila. Sierra: Kichwa (Otavalo, Saraguro, Cañari, Puruhá). Amazonía: Shuar, Achuar, Waorani, Cofán y otras. Kichwa y shuar son idiomas oficiales de relación intercultural.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La interculturalidad es la relación de diálogo, respeto y aprendizaje mutuo entre culturas, en igualdad de condiciones. Va más allá de que varias culturas vivan juntas: busca que se conozcan y se enriquezcan. En la escuela se practica valorando los saberes de cada estudiante.'},
        {
          tipo: 'puntos',
          titulo: 'Principios de la interculturalidad',
          puntos: [
            'Respeto: valorar las costumbres y creencias de los demás.',
            'Diálogo: conversar para entenderse, sin imponer una sola visión.',
            'Igualdad: ninguna cultura vale más que otra.',
            'Reciprocidad: dar y recibir, como en la minga.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Multiculturalidad e interculturalidad',
          columnas: ['Multiculturalidad', 'Interculturalidad'],
          filas: [
            {aspecto: 'Qué es', a: 'Varias culturas conviven en un territorio.', b: 'Las culturas dialogan y aprenden entre sí.'},
            {aspecto: 'Relación', a: 'Pueden vivir separadas, sin intercambio.', b: 'Hay intercambio en igualdad y respeto.'},
            {aspecto: 'Ejemplo', a: 'Barrios de distintas culturas que no se mezclan.', b: 'Una escuela que enseña los saberes de todos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una broma en el aula',
          situacion: 'Un estudiante se burla del acento de un compañero que habla kichwa. ¿Cómo actúa una docente con enfoque intercultural?',
          explicacion: 'Detiene: no permite la burla, porque es discriminación. Explica: el kichwa es un idioma oficial de relación intercultural y una riqueza del país. Propone: invita al compañero a enseñar algunas palabras al grupo.',
        },
        {tipo: 'clave', texto: 'Interculturalidad: diálogo y aprendizaje mutuo entre culturas, en igualdad. Multiculturalidad: solo convivencia. Plurinacionalidad: el Estado reconoce varias nacionalidades. Principios: respeto, diálogo, igualdad y reciprocidad.'},
      ],
    },
  },

  'soc-democracia': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La democracia nació en Atenas, en el siglo V a. C. La palabra viene del griego demos (pueblo) y kratos (poder): es el gobierno del pueblo. Hoy es el sistema político del Ecuador y de la mayoría de países de América.'},
        {
          tipo: 'puntos',
          titulo: 'Principios de la democracia',
          puntos: [
            'Soberanía popular: el poder nace del pueblo.',
            'Igualdad ante la ley: las mismas normas valen para todos.',
            'Separación de poderes: ninguna autoridad concentra todo el poder.',
            'Elecciones libres: se vota de forma periódica, secreta y universal.',
            'Pluralismo: se respetan las distintas ideas y partidos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Democracia directa y democracia representativa',
          columnas: ['Directa', 'Representativa'],
          filas: [
            {aspecto: 'Quién decide', a: 'Los ciudadanos, sin intermediarios.', b: 'Los representantes que elige el pueblo.'},
            {aspecto: 'En Ecuador', a: 'La consulta popular.', b: 'La Asamblea Nacional.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Mecanismos de democracia directa',
          puntos: [
            'Consulta popular: el pueblo vota sí o no sobre un asunto.',
            'Revocatoria del mandato: se vota para retirar a una autoridad elegida.',
            'Iniciativa popular normativa: los ciudadanos presentan proyectos de ley.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una consulta popular',
          situacion: 'Los ecuatorianos votan sí o no sobre si se debe proteger una zona de la explotación minera. ¿Qué tipo de democracia es?',
          explicacion: 'Tipo: democracia directa, porque decide el pueblo sin intermediarios. Base: la Constitución la reconoce como mecanismo de participación. Contraste: cuando la Asamblea aprueba una ley, actúa la democracia representativa.',
        },
        {tipo: 'clave', texto: 'Democracia: gobierno del pueblo (Atenas, siglo V a. C.). Principios: soberanía popular, igualdad ante la ley, separación de poderes, elecciones libres y pluralismo. Directa (consulta popular, revocatoria) y representativa (Asamblea).'},
      ],
      2: [
        {tipo: 'texto', texto: 'La Constitución de 2008, redactada en Montecristi y aprobada en referéndum, es garantista: reconoce muchos derechos y los organiza en grupos. Fue la primera del mundo en reconocer derechos a la naturaleza. También fija deberes para todos los ecuatorianos.'},
        {
          tipo: 'puntos',
          titulo: 'Los grupos de derechos',
          puntos: [
            'Buen vivir: agua, alimentación, educación, salud, vivienda y trabajo.',
            'Atención prioritaria: adultos mayores, niños, embarazadas y personas con discapacidad.',
            'Participación: elegir y ser elegido, presentar proyectos y ser consultado.',
            'Libertad: expresarse, opinar, asociarse y vivir sin violencia.',
            'Naturaleza: que se respeten sus ciclos y se la restaure si se daña.',
            'Protección: acceso a la justicia y debido proceso.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Derechos y deberes',
          columnas: ['Derechos', 'Deberes'],
          filas: [
            {aspecto: 'Qué son', a: 'Lo que toda persona puede exigir.', b: 'Lo que toda persona debe cumplir.'},
            {aspecto: 'Con el Estado', a: 'Recibir educación pública gratuita.', b: 'Pagar los tributos que manda la ley.'},
            {aspecto: 'Con la naturaleza', a: 'Vivir en un ambiente sano.', b: 'Respetar los derechos de la naturaleza.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los deberes andinos',
          situacion: 'El artículo 83 de la Constitución recoge el principio andino ama killa, ama llulla, ama shwa. ¿Qué significa?',
          explicacion: 'Ama killa: no ser ocioso. Ama llulla: no mentir. Ama shwa: no robar. Valor: son principios de los pueblos andinos que la Constitución convirtió en deberes de todos.',
        },
        {tipo: 'clave', texto: 'Constitución de 2008 (Montecristi): derechos del buen vivir, de atención prioritaria, de participación, de libertad, de la naturaleza y de protección. Deberes (art. 83): cumplir la ley, pagar tributos, cuidar la naturaleza; ama killa, ama llulla, ama shwa.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los derechos colectivos pertenecen a las comunas, comunidades, pueblos y nacionalidades, no a una sola persona. La Constitución los reconoce en su artículo 57 para proteger su identidad, su territorio y su forma de vida; también los tienen el pueblo afroecuatoriano y el pueblo montubio.'},
        {
          tipo: 'puntos',
          titulo: 'Los principales derechos colectivos',
          puntos: [
            'Identidad: mantener su cultura, su idioma y sus tradiciones.',
            'Tierras comunitarias: no se pueden vender, embargar ni dividir.',
            'Consulta previa: ser consultados antes de explotar recursos no renovables en sus tierras.',
            'Justicia indígena: aplicar su derecho propio, respetando la Constitución y los derechos humanos.',
            'Educación: recibir educación intercultural bilingüe.',
            'Aislamiento voluntario: los pueblos aislados, como los tagaeri y taromenane, viven en territorios intangibles.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Derechos individuales y colectivos',
          columnas: ['Individuales', 'Colectivos'],
          filas: [
            {aspecto: 'Titular', a: 'Cada persona.', b: 'Una comunidad, pueblo o nacionalidad.'},
            {aspecto: 'Ejemplo', a: 'La libertad de expresión.', b: 'La propiedad de las tierras comunitarias.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La consulta previa',
          situacion: 'Una empresa quiere explorar petróleo en el territorio de una nacionalidad amazónica. ¿Qué debe ocurrir antes?',
          explicacion: 'Derecho: la comunidad tiene derecho a una consulta previa, libre e informada. Momento: se hace antes de la exploración, no después. Beneficio: la comunidad conoce los impactos, participa de los beneficios y recibe una indemnización si hay daños.',
        },
        {tipo: 'clave', texto: 'Derechos colectivos (art. 57): identidad, tierras comunitarias (inalienables, inembargables e indivisibles), consulta previa, libre e informada, justicia indígena, educación intercultural bilingüe y territorios intangibles para los pueblos en aislamiento.'},
      ],
    },
  },

  'soc-estado': {
    abierto: true,
    minutos: {1: 11, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La Constitución de 2008 organiza el Estado en cinco funciones que se controlan entre sí. A las tres clásicas, Ejecutiva, Legislativa y Judicial, sumó la Electoral y la de Transparencia y Control Social. Además, la Corte Constitucional interpreta la Constitución y vigila que las leyes la respeten.'},
        {
          tipo: 'puntos',
          titulo: 'Las cinco funciones',
          puntos: [
            'Ejecutiva: el presidente de la República, elegido por cuatro años, dirige la administración pública.',
            'Legislativa: la Asamblea Nacional hace las leyes y fiscaliza al gobierno.',
            'Judicial: la Corte Nacional de Justicia y los jueces administran justicia.',
            'Electoral: el Consejo Nacional Electoral organiza las elecciones y el Tribunal Contencioso Electoral resuelve sus conflictos.',
            'Transparencia y Control Social: el Consejo de Participación Ciudadana, la Defensoría del Pueblo, la Contraloría y las superintendencias.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los pasos para hacer una ley',
          puntos: [
            'Iniciativa: se presenta el proyecto de ley a la Asamblea Nacional.',
            'Primer debate: el Pleno discute el informe de la comisión.',
            'Segundo debate: el Pleno vota el proyecto.',
            'Sanción u objeción: el presidente lo aprueba o lo veta.',
            'Publicación: la ley entra en vigencia en el Registro Oficial.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Función Legislativa y Función Ejecutiva',
          columnas: ['Función Legislativa', 'Función Ejecutiva'],
          filas: [
            {aspecto: 'Quién la ejerce', a: 'La Asamblea Nacional.', b: 'El presidente de la República.'},
            {aspecto: 'Qué hace', a: 'Hace las leyes y fiscaliza.', b: 'Administra el Estado y ejecuta las políticas públicas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El veto a una ley',
          situacion: 'La Asamblea aprueba una ley de educación, pero el presidente no está de acuerdo con un artículo. ¿Qué puede hacer?',
          explicacion: 'Objeción parcial: el presidente propone cambios a ese artículo. Regreso: la Asamblea puede aceptarlos o insistir en su texto con dos tercios de los votos. Equilibrio: así cada función controla a la otra.',
        },
        {tipo: 'clave', texto: 'Cinco funciones: Ejecutiva (presidente), Legislativa (Asamblea Nacional), Judicial (Corte Nacional de Justicia), Electoral (CNE y Tribunal Contencioso Electoral) y de Transparencia y Control Social (CPCCS, Defensoría, Contraloría y superintendencias).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Además de las cinco funciones, el Estado tiene instituciones que defienden el territorio, cuidan la seguridad, persiguen los delitos y controlan el uso del dinero público. La Constitución fija la tarea de cada una.'},
        {
          tipo: 'puntos',
          titulo: 'Las instituciones y sus tareas',
          puntos: [
            'Fuerzas Armadas: defienden la soberanía y la integridad territorial.',
            'Policía Nacional: protege la seguridad ciudadana y el orden público.',
            'Fiscalía General del Estado: investiga los delitos y acusa a los responsables ante los jueces.',
            'Contraloría General del Estado: controla el uso de los recursos públicos.',
            'Procuraduría General del Estado: representa judicialmente al Estado y lo asesora en lo legal.',
            'Superintendencias: vigilan a los bancos, las compañías, las cooperativas y otros sectores.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Fiscalía y Contraloría',
          columnas: ['Fiscalía', 'Contraloría'],
          filas: [
            {aspecto: 'Qué controla', a: 'Los delitos.', b: 'El uso de los recursos públicos.'},
            {aspecto: 'A quién', a: 'A cualquier persona.', b: 'A las instituciones y a quienes manejan fondos públicos.'},
            {aspecto: 'Resultado', a: 'Acusa ante un juez penal.', b: 'Establece responsabilidades administrativas y civiles.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una obra que nunca se hizo',
          situacion: 'En un municipio se descubre que se pagó un puente que nunca se construyó. ¿Qué instituciones actúan?',
          explicacion: 'Contraloría: audita la obra y establece responsabilidades por el mal uso del dinero público. Fiscalía: si hay indicios de delito, investiga y acusa ante un juez. Lección: controlar los recursos y perseguir los delitos son tareas distintas.',
        },
        {tipo: 'clave', texto: 'Fuerzas Armadas: soberanía. Policía: seguridad ciudadana. Fiscalía: investiga y acusa los delitos. Contraloría: recursos públicos. Procuraduría: defensa legal del Estado. Superintendencias: control de bancos, compañías y cooperativas.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const DV = 'soc-diversidad';
const DE = 'soc-democracia';
const ES = 'soc-estado';

export const PREGUNTAS_CONVIVENCIA: Pregunta[] = [
  // ── Grupos étnicos
  q('soc-dv-01', `${DV}-1`, D, 1, 'La Constitución de 2008 define al Ecuador como un Estado ____.', ['intercultural y plurinacional', 'monocultural', 'federal', 'confesional'], 0, [
    'Correcto: lo dice su artículo 1.',
    'Reconoce muchas culturas.',
    'Ecuador es un Estado unitario.',
    'Ecuador es un Estado laico.',
  ], {formato: 'completamiento'}),
  q('soc-dv-02', `${DV}-1`, PP, 1, 'El pueblo afroecuatoriano vive sobre todo en ____.', ['Esmeraldas y el valle del Chota', 'Galápagos', 'el centro de la Amazonía', 'Loja y Zamora Chinchipe'], 0, [
    'Correcto: son sus territorios históricos.',
    'No es su territorio principal.',
    'No es su territorio principal.',
    'No es su territorio principal.',
  ], {formato: 'completamiento'}),
  q('soc-dv-03', `${DV}-1`, PP, 1, 'Los campesinos de la Costa, con tradiciones como el amorfino y el rodeo, forman el pueblo ____.', ['montubio', 'tsáchila', 'saraguro', 'cañari'], 0, [
    'Correcto: fue reconocido como pueblo en 2008.',
    'Los tsáchila son una nacionalidad indígena.',
    'Los saraguro son un pueblo kichwa de la Sierra.',
    'Los cañari son un pueblo kichwa de la Sierra.',
  ], {formato: 'completamiento'}),
  q('soc-dv-04', `${DV}-1`, PP, 2, 'Une cada grupo con una de sus expresiones culturales.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: afroecuatorianos-marimba y bomba, montubios-amorfino y rodeo, kichwa-Inti Raymi.',
    'El amorfino es montubio.',
    'El Inti Raymi es andino.',
    'El Inti Raymi no es montubio.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Afroecuatorianos', 'Montubios', 'Kichwa de la Sierra'], derecha: ['El Inti Raymi', 'La marimba y la bomba', 'El amorfino y el rodeo']}, solucion: [1, 2, 0]}),

  // ── Pueblos y nacionalidades
  q('soc-dv-05', `${DV}-2`, D, 1, 'Ecuador reconoce oficialmente ____ nacionalidades indígenas.', ['14', '5', '24', '50'], 0, [
    'Correcto: además de 18 pueblos.',
    'Son más.',
    'Son menos.',
    'Son muchas menos.',
  ], {formato: 'completamiento'}),
  q('soc-dv-06', `${DV}-2`, PP, 1, 'Una nacionalidad indígena de la Costa es la ____.', ['tsáchila', 'shuar', 'waorani', 'cofán'], 0, [
    'Correcto: vive en Santo Domingo de los Tsáchilas.',
    'Los shuar viven en la Amazonía.',
    'Los waorani viven en la Amazonía.',
    'Los cofán viven en la Amazonía.',
  ], {formato: 'completamiento'}),
  q('soc-dv-07', `${DV}-2`, PP, 2, '¿Cuáles son nacionalidades de la Amazonía?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: shuar, waorani y achuar.',
    'Los chachi viven en la Costa, en Esmeraldas.',
    'Los chachi viven en la Costa, en Esmeraldas.',
    'Los chachi son de la Costa y falta el achuar.',
  ], {formato: 'seleccion', elementos: ['Shuar', 'Waorani', 'Chachi', 'Achuar'], solucion: [0, 1, 3]}),
  q('soc-dv-08', `${DV}-2`, PP, 1, 'Además del castellano, la Constitución reconoce como idiomas oficiales de relación intercultural ____.', ['el kichwa y el shuar', 'el inglés y el francés', 'el portugués y el kichwa', 'el latín y el griego'], 0, [
    'Correcto: lo dice su artículo 2.',
    'No son idiomas ancestrales del Ecuador.',
    'El portugués no es un idioma ancestral del Ecuador.',
    'No se hablan en el Ecuador.',
  ], {formato: 'completamiento'}),

  // ── Interculturalidad
  q('soc-dv-09', `${DV}-3`, D, 1, 'La relación de diálogo y aprendizaje mutuo entre culturas, en igualdad, se llama ____.', ['interculturalidad', 'multiculturalidad', 'aculturación', 'globalización'], 0, [
    'Correcto: las culturas se enriquecen entre sí.',
    'Es solo la convivencia de culturas.',
    'Es perder la cultura propia ante otra.',
    'Es la conexión mundial de los países.',
  ], {formato: 'completamiento'}),
  q('soc-dv-10', `${DV}-3`, PP, 1, 'La simple convivencia de varias culturas en un territorio, sin intercambio, se llama ____.', ['multiculturalidad', 'interculturalidad', 'plurinacionalidad', 'reciprocidad'], 0, [
    'Correcto: conviven, pero no dialogan.',
    'Implica diálogo e intercambio.',
    'Es el reconocimiento de varias nacionalidades.',
    'Es dar y recibir.',
  ], {formato: 'completamiento'}),
  q('soc-dv-11', `${DV}-3`, PP, 2, 'La plurinacionalidad significa que ____.', ['el Estado reconoce varias nacionalidades dentro de él', 'el país tiene varias capitales', 'hay varios presidentes a la vez', 'se usan varias monedas'], 0, [
    'Correcto: lo establece la Constitución de 2008.',
    'Ecuador tiene una sola capital.',
    'Hay un solo presidente.',
    'No tiene relación.',
  ], {formato: 'completamiento'}),
  q('soc-dv-12', `${DV}-3`, PP, 1, 'Ante la burla a un compañero que habla kichwa, una docente con enfoque intercultural ____.', ['detiene la burla y valora el idioma del compañero', 'ignora la situación', 'pide al compañero que no hable kichwa', 'cambia al compañero de curso'], 0, [
    'Correcto: frena la discriminación y enseña respeto.',
    'Ignorarla permite la discriminación.',
    'Eso niega su identidad.',
    'Eso no resuelve la discriminación.',
  ], {formato: 'completamiento'}),

  // ── Democracia
  q('soc-de-01', `${DE}-1`, D, 1, 'La democracia nació en ____, en el siglo V a. C.', ['Atenas', 'Roma', 'Esparta', 'Egipto'], 0, [
    'Correcto: los ciudadanos decidían en asamblea.',
    'Roma fue una república, pero la democracia nació antes en Grecia.',
    'Esparta era una oligarquía militar.',
    'Egipto era gobernado por el faraón.',
  ], {formato: 'completamiento'}),
  q('soc-de-02', `${DE}-1`, PP, 1, 'La palabra democracia significa ____.', ['gobierno del pueblo', 'gobierno de uno solo', 'gobierno de los ricos', 'gobierno de los sabios'], 0, [
    'Correcto: demos (pueblo) y kratos (poder).',
    'Eso es la monarquía o la autocracia.',
    'Eso es la plutocracia.',
    'Eso sería una aristocracia del saber.',
  ], {formato: 'completamiento'}),
  q('soc-de-03', `${DE}-1`, PP, 1, 'En la democracia ____, los ciudadanos eligen a quienes deciden por ellos.', ['representativa', 'directa', 'absoluta', 'feudal'], 0, [
    'Correcto: como la Asamblea Nacional.',
    'En la directa decide el pueblo sin intermediarios.',
    'No es un tipo de democracia.',
    'No es un tipo de democracia.',
  ], {formato: 'completamiento'}),
  q('soc-de-04', `${DE}-1`, PP, 2, '¿Cuáles son mecanismos de democracia directa en Ecuador?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: consulta popular, revocatoria del mandato e iniciativa popular normativa.',
    'El decreto ejecutivo lo firma el presidente: no es democracia directa.',
    'El decreto ejecutivo lo firma el presidente: no es democracia directa.',
    'El decreto ejecutivo no es democracia directa.',
  ], {formato: 'seleccion', elementos: ['La consulta popular', 'La revocatoria del mandato', 'El decreto ejecutivo', 'La iniciativa popular normativa'], solucion: [0, 1, 3]}),

  // ── Derechos y deberes
  q('soc-de-05', `${DE}-2`, D, 1, 'La Constitución vigente del Ecuador se aprobó en el año ____.', ['2008', '1998', '1979', '1830'], 0, [
    'Correcto: se redactó en Montecristi.',
    'Fue la anterior.',
    'Fue la del retorno a la democracia.',
    'Fue la primera.',
  ], {formato: 'completamiento'}),
  q('soc-de-06', `${DE}-2`, PP, 1, 'Ecuador fue el primer país en reconocer en su Constitución los derechos de ____.', ['la naturaleza', 'las empresas', 'los extranjeros', 'los partidos políticos'], 0, [
    'Correcto: la naturaleza es sujeto de derechos.',
    'No es esa novedad.',
    'No es esa novedad.',
    'No es esa novedad.',
  ], {formato: 'completamiento'}),
  q('soc-de-07', `${DE}-2`, PP, 1, 'El principio andino ama killa, ama llulla, ama shwa, recogido como deber, significa ____.', ['no ser ocioso, no mentir, no robar', 'trabajar, estudiar, descansar', 'respetar a los mayores, a la tierra y al sol', 'cantar, bailar y compartir'], 0, [
    'Correcto: está en el artículo 83.',
    'No es su significado.',
    'No es su significado.',
    'No es su significado.',
  ], {formato: 'completamiento'}),
  q('soc-de-08', `${DE}-2`, PP, 2, 'Une cada grupo de derechos con su ejemplo.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: buen vivir-salud y educación, participación-elegir y ser elegido, libertad-expresarse.',
    'Elegir y ser elegido es participación.',
    'Expresarse es un derecho de libertad.',
    'Elegir y ser elegido no es libertad de expresión.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Buen vivir', 'Participación', 'Libertad'], derecha: ['Expresarse libremente', 'Salud, educación y vivienda', 'Elegir y ser elegido']}, solucion: [1, 2, 0]}),

  // ── Derechos colectivos
  q('soc-de-09', `${DE}-3`, D, 1, 'Los derechos que pertenecen a una comunidad, pueblo o nacionalidad, y no a una sola persona, se llaman derechos ____.', ['colectivos', 'individuales', 'laborales', 'civiles'], 0, [
    'Correcto: están en el artículo 57.',
    'Pertenecen a cada persona.',
    'Son los del trabajo.',
    'Son derechos de cada persona.',
  ], {formato: 'completamiento'}),
  q('soc-de-10', `${DE}-3`, PP, 1, 'Antes de explotar recursos no renovables en territorios indígenas, el Estado debe hacer una ____.', ['consulta previa, libre e informada', 'licitación internacional', 'consulta a las Fuerzas Armadas', 'encuesta de mercado'], 0, [
    'Correcto: es un derecho colectivo.',
    'No reemplaza la consulta a la comunidad.',
    'No corresponde.',
    'No corresponde.',
  ], {formato: 'completamiento'}),
  q('soc-de-11', `${DE}-3`, PP, 2, 'Las tierras comunitarias de los pueblos y nacionalidades son ____.', ['inalienables, inembargables e indivisibles', 'de libre venta', 'propiedad de las empresas petroleras', 'divisibles entre herederos'], 0, [
    'Correcto: no se pueden vender, embargar ni dividir.',
    'No se pueden vender.',
    'Son de la comunidad.',
    'No se pueden dividir.',
  ], {formato: 'completamiento'}),
  q('soc-de-12', `${DE}-3`, PP, 2, 'Los territorios de los pueblos en aislamiento voluntario, como los tagaeri y taromenane, son ____.', ['intangibles: se prohíbe en ellos toda actividad extractiva', 'zonas abiertas al turismo', 'propiedad privada', 'zonas de explotación minera'], 0, [
    'Correcto: lo dice el artículo 57.',
    'Se protege su aislamiento.',
    'Son de posesión ancestral.',
    'Está prohibida.',
  ], {formato: 'completamiento'}),

  // ── Las cinco funciones
  q('soc-es-01', `${ES}-1`, D, 1, 'La Constitución de 2008 organiza el Estado en ____ funciones.', ['cinco', 'tres', 'cuatro', 'seis'], 0, [
    'Correcto: Ejecutiva, Legislativa, Judicial, Electoral y de Transparencia y Control Social.',
    'Son las tres clásicas; se sumaron dos.',
    'Falta una.',
    'Sobra una.',
  ], {formato: 'completamiento'}),
  q('soc-es-02', `${ES}-1`, D, 1, 'La función del Estado que hace las leyes y fiscaliza es la Función ____.', ['Legislativa', 'Ejecutiva', 'Judicial', 'Electoral'], 0, [
    'Correcto: la ejerce la Asamblea Nacional.',
    'La Ejecutiva administra el Estado.',
    'La Judicial administra justicia.',
    'La Electoral organiza las elecciones.',
  ], {formato: 'completamiento'}),
  q('soc-es-03', `${ES}-1`, PP, 2, 'Une cada función con el órgano que la ejerce.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: Ejecutiva-presidente, Electoral-CNE, Transparencia-CPCCS.',
    'El presidente ejerce la Ejecutiva.',
    'El CPCCS no es la Función Ejecutiva.',
    'El CNE es la Función Electoral.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Función Ejecutiva', 'Función Electoral', 'Función de Transparencia y Control Social'], derecha: ['Consejo de Participación Ciudadana y Control Social', 'Presidente de la República', 'Consejo Nacional Electoral']}, solucion: [1, 2, 0]}),
  q('soc-es-04', `${ES}-1`, PP, 2, 'Ordena los pasos para hacer una ley.', ['3, 4, 1, 2', '3, 1, 4, 2', '4, 3, 1, 2', '3, 4, 2, 1'], 0, [
    'Correcto: proyecto, primer debate, segundo debate y sanción u objeción.',
    'El primer debate va antes del segundo.',
    'Primero se presenta el proyecto.',
    'El presidente actúa al final.',
  ], {formato: 'ordenamiento', elementos: ['Segundo debate', 'Sanción u objeción del presidente', 'Presentación del proyecto', 'Primer debate'], solucion: [2, 3, 0, 1]}),
  q('soc-es-05', `${ES}-1`, PP, 1, 'El presidente de la República dura en sus funciones ____ años y puede ser reelegido una sola vez.', ['cuatro', 'seis', 'cinco', 'dos'], 0, [
    'Correcto: lo dice el artículo 144.',
    'No es el período.',
    'No es el período.',
    'No es el período.',
  ], {formato: 'completamiento'}),
  q('soc-es-06', `${ES}-1`, PP, 1, 'El Consejo Nacional Electoral forma parte de la Función ____.', ['Electoral', 'Judicial', 'Ejecutiva', 'Legislativa'], 0, [
    'Correcto: junto con el Tribunal Contencioso Electoral.',
    'La Judicial administra justicia.',
    'La Ejecutiva la ejerce el presidente.',
    'La Legislativa la ejerce la Asamblea.',
  ], {formato: 'completamiento'}),
  q('soc-es-07', `${ES}-1`, PP, 2, 'El órgano que interpreta la Constitución y vigila que las leyes la respeten es ____.', ['la Corte Constitucional', 'la Asamblea Nacional', 'el Consejo Nacional Electoral', 'la Policía Nacional'], 0, [
    'Correcto: es el máximo órgano de control constitucional.',
    'Hace las leyes, pero no las controla.',
    'Organiza las elecciones.',
    'Cuida la seguridad ciudadana.',
  ], {formato: 'completamiento'}),

  // ── Instituciones de control y seguridad
  q('soc-es-08', `${ES}-2`, D, 1, 'La institución que controla el uso de los recursos públicos es ____.', ['la Contraloría General del Estado', 'la Fiscalía General del Estado', 'la Policía Nacional', 'el Consejo Nacional Electoral'], 0, [
    'Correcto: audita a las instituciones públicas.',
    'Investiga los delitos.',
    'Cuida la seguridad ciudadana.',
    'Organiza las elecciones.',
  ], {formato: 'completamiento'}),
  q('soc-es-09', `${ES}-2`, PP, 1, 'La misión fundamental de las Fuerzas Armadas es ____.', ['la defensa de la soberanía y la integridad territorial', 'el cobro de impuestos', 'la organización de elecciones', 'el control de los bancos'], 0, [
    'Correcto: lo dice el artículo 158.',
    'Lo hace el SRI.',
    'Lo hace el CNE.',
    'Lo hace la Superintendencia de Bancos.',
  ], {formato: 'completamiento'}),
  q('soc-es-10', `${ES}-2`, PP, 1, 'La institución que investiga los delitos y acusa a los responsables ante los jueces es ____.', ['la Fiscalía General del Estado', 'la Contraloría General del Estado', 'la Procuraduría General del Estado', 'la Superintendencia de Compañías'], 0, [
    'Correcto: dirige la investigación penal.',
    'Controla los recursos públicos.',
    'Defiende legalmente al Estado.',
    'Vigila a las compañías.',
  ], {formato: 'completamiento'}),
  q('soc-es-11', `${ES}-2`, PP, 2, 'La Procuraduría General del Estado se encarga de ____.', ['representar judicialmente al Estado y asesorarlo en lo legal', 'vigilar las fronteras', 'controlar a los bancos', 'organizar las elecciones'], 0, [
    'Correcto: es el abogado del Estado.',
    'Lo hacen las Fuerzas Armadas.',
    'Lo hace la Superintendencia de Bancos.',
    'Lo hace el CNE.',
  ], {formato: 'completamiento'}),
  q('soc-es-12', `${ES}-2`, PP, 1, 'La seguridad ciudadana y el orden público dentro del país corresponden a ____.', ['la Policía Nacional', 'la Contraloría', 'la Procuraduría', 'la Corte Constitucional'], 0, [
    'Correcto: protege a las personas en el día a día.',
    'Controla los recursos públicos.',
    'Defiende legalmente al Estado.',
    'Interpreta la Constitución.',
  ], {formato: 'completamiento'}),
  q('soc-es-13', `${ES}-2`, PP, 2, 'Se pagó un puente que nunca se construyó y hay indicios de delito. ¿Qué instituciones actúan?', ['1 y 2', '1 y 3', '2 y 4', '3 y 4'], 0, [
    'Correcto: la Contraloría audita y la Fiscalía investiga el delito.',
    'El CNE no controla obras.',
    'Las Fuerzas Armadas no investigan delitos de corrupción.',
    'Ninguna de las dos controla obras públicas.',
  ], {formato: 'seleccion', elementos: ['La Contraloría General del Estado', 'La Fiscalía General del Estado', 'El Consejo Nacional Electoral', 'Las Fuerzas Armadas'], solucion: [0, 1]}),
];
