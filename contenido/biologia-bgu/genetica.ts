import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Evolución de los seres vivos»: Procesos del ADN, Ciclo celular,
// Herencia y sus leyes, y Mutaciones y cambios del ADN (ficha 4.2.1, pág. 6). Lo revisa el docente experto.

export const LECCIONES_GENETICA: Record<string, TemaAbierto> = {
  'bio-adn': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El ADN guarda la información para fabricar las proteínas. Esa información fluye en tres procesos: la replicación copia el ADN antes de que la célula se divida; la transcripción copia un gen en ARN mensajero; y la traducción convierte ese mensaje en una cadena de aminoácidos. La replicación es semiconservativa: cada ADN nuevo tiene una cadena original y una cadena nueva.'},
        {
          tipo: 'comparacion',
          titulo: 'ADN y ARN',
          columnas: ['ADN', 'ARN'],
          filas: [
            {aspecto: 'Azúcar', a: 'Desoxirribosa.', b: 'Ribosa.'},
            {aspecto: 'Bases', a: 'Adenina, timina, guanina y citosina.', b: 'Adenina, uracilo, guanina y citosina.'},
            {aspecto: 'Estructura', a: 'Doble hélice.', b: 'Una sola cadena.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las enzimas de la replicación',
          puntos: [
            'Helicasa: separa las dos cadenas rompiendo los puentes de hidrógeno.',
            'Primasa: coloca un pequeño cebador de ARN para que empiece la copia.',
            'ADN polimerasa: añade nucleótidos complementarios, siempre en dirección 5′ a 3′.',
            'Ligasa: une los fragmentos de Okazaki de la cadena retrasada.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De gen a proteína, en orden',
          puntos: [
            'Transcripción: la ARN polimerasa copia un gen en ARN mensajero, dentro del núcleo.',
            'Salida: el ARN mensajero sale al citoplasma por los poros del núcleo.',
            'Traducción: el ribosoma lee el ARN mensajero de tres en tres bases y une aminoácidos.',
            'Plegamiento: la cadena de aminoácidos se pliega y toma la forma de la proteína.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Claves de la traducción',
          puntos: [
            'Codón: tres bases del ARN mensajero que indican un aminoácido.',
            'Anticodón: tres bases del ARN de transferencia, complementarias al codón.',
            'Codón de inicio: AUG, que codifica metionina.',
            'Codones de parada: UAA, UAG y UGA; terminan la proteína.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Del ADN a la proteína',
          situacion: 'La cadena molde de un gen es 3′-TAC GGA TTC-5′. ¿Qué ARN mensajero se forma y qué aminoácidos codifica? (AUG = metionina, CCU = prolina, AAG = lisina)',
          explicacion: 'Transcripción: se aparean las bases complementarias, con U en lugar de T, y el ARN mensajero queda 5′-AUG CCU AAG-3′. Lectura: se separa en codones AUG, CCU y AAG. Traducción: metionina, prolina y lisina, en ese orden.',
        },
        {tipo: 'clave', texto: 'Replicación: ADN → ADN, semiconservativa. Transcripción: ADN → ARN mensajero, en el núcleo. Traducción: ARN mensajero → proteína, en el ribosoma. En el ARN, el uracilo reemplaza a la timina.'},
      ],
    },
  },

  'bio-ciclo-celular': {
    abierto: true,
    minutos: {1: 9, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El ciclo celular tiene dos grandes etapas: la interfase (G1, S y G2), en la que la célula crece y copia su ADN, y la fase M, en la que se divide. La mitosis reparte el ADN ya copiado en dos núcleos idénticos con el mismo número de cromosomas que la célula madre. Sirve para crecer, reparar tejidos y en la reproducción asexual.'},
        {
          tipo: 'puntos',
          titulo: 'Las fases de la mitosis, en orden',
          puntos: [
            'Profase: los cromosomas se condensan, se forma el huso y desaparece la membrana nuclear.',
            'Metafase: los cromosomas se alinean en el centro de la célula, en la placa ecuatorial.',
            'Anafase: las cromátidas hermanas se separan y van hacia los polos.',
            'Telofase: se forman dos núcleos nuevos y los cromosomas se descondensan.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'La división del citoplasma',
          columnas: ['Célula animal', 'Célula vegetal'],
          filas: [
            {aspecto: 'Citocinesis', a: 'Un anillo contráctil estrangula la célula en dos.', b: 'Se forma una placa celular en el centro, que luego será pared.'},
            {aspecto: 'Centriolos', a: 'Sí: organizan el huso desde los polos.', b: 'No tiene centriolos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Contar cromosomas en la mitosis',
          situacion: 'Una célula de la piel humana tiene 46 cromosomas y entra en mitosis. ¿Cuántas cromátidas se separan en la anafase y cuántos cromosomas tiene cada célula hija?',
          explicacion: 'En la fase S cada cromosoma se copió y quedó con dos cromátidas. En la anafase se separan 92 cromátidas, 46 hacia cada polo. Cada célula hija queda con 46 cromosomas, igual que la célula madre.',
        },
        {tipo: 'clave', texto: 'Profase, metafase, anafase y telofase. La mitosis conserva el número de cromosomas: de una célula 2n salen dos células 2n idénticas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los gametos (óvulos y espermatozoides) se forman por meiosis: dos divisiones seguidas que reducen a la mitad el número de cromosomas. En los humanos, de 46 a 23. En la meiosis I se separan los cromosomas homólogos, después del entrecruzamiento, que mezcla los genes y crea variabilidad; en la meiosis II se separan las cromátidas.'},
        {
          tipo: 'comparacion',
          titulo: 'Mitosis y meiosis',
          columnas: ['Mitosis', 'Meiosis'],
          filas: [
            {aspecto: 'Divisiones', a: 'Una.', b: 'Dos.'},
            {aspecto: 'Células hijas', a: 'Dos, idénticas a la madre.', b: 'Cuatro, distintas entre sí.'},
            {aspecto: 'Cromosomas', a: 'Los mismos (2n).', b: 'La mitad (n).'},
            {aspecto: 'Para qué sirve', a: 'Crecer y reparar tejidos.', b: 'Formar gametos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las etapas de la espermatogénesis, en orden',
          puntos: [
            'Espermatogonia: célula madre que se multiplica por mitosis.',
            'Espermatocito primario: entra en la meiosis I.',
            'Espermatocito secundario: hace la meiosis II.',
            'Espermátida: madura y se transforma en espermatozoide.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Espermatogénesis y ovogénesis',
          columnas: ['Espermatogénesis', 'Ovogénesis'],
          filas: [
            {aspecto: 'Dónde', a: 'En los túbulos seminíferos de los testículos.', b: 'En los ovarios.'},
            {aspecto: 'Cuándo', a: 'Desde la pubertad, de forma continua.', b: 'Empieza antes del nacimiento y se completa ciclo a ciclo.'},
            {aspecto: 'Resultado', a: 'Cuatro espermatozoides por cada célula inicial.', b: 'Un óvulo y dos o tres cuerpos polares.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un solo óvulo',
          situacion: 'De un espermatocito primario salen cuatro espermatozoides, pero de un ovocito primario sale un solo óvulo. ¿Por qué?',
          explicacion: 'En la ovogénesis las divisiones son desiguales: casi todo el citoplasma queda en una sola célula. Así el óvulo guarda nutrientes y organelos para el embrión. Las células pequeñas, los cuerpos polares, se degeneran.',
        },
        {tipo: 'clave', texto: 'La meiosis forma cuatro células haploides (n) y genera variabilidad por el entrecruzamiento. Espermatogénesis: cuatro espermatozoides. Ovogénesis: un óvulo.'},
      ],
    },
  },

  'bio-herencia': {
    abierto: true,
    minutos: {1: 11, 2: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Gregor Mendel cruzó plantas de arveja y descubrió que los caracteres se heredan por «factores», hoy llamados genes, que vienen en pares: uno del padre y otro de la madre. Cada versión de un gen es un alelo.'},
        {
          tipo: 'puntos',
          titulo: 'Los conceptos básicos',
          puntos: [
            'Alelo dominante: se expresa aunque haya una sola copia; se escribe con mayúscula (A).',
            'Alelo recesivo: solo se expresa si hay dos copias; se escribe con minúscula (a).',
            'Homocigoto: tiene dos alelos iguales, AA o aa.',
            'Heterocigoto: tiene dos alelos distintos, Aa.',
            'Genotipo: los alelos que tiene el individuo.',
            'Fenotipo: el carácter que se observa.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las leyes de Mendel',
          puntos: [
            'Primera ley (uniformidad): al cruzar dos razas puras distintas, toda la primera generación es igual.',
            'Segunda ley (segregación): los alelos se separan al formar los gametos; en la F2 sale 3:1 en el fenotipo.',
            'Tercera ley (transmisión independiente): dos caracteres se heredan por separado; en la F2 sale 9:3:3:1.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'El cruce de prueba con un recesivo (aa)',
          columnas: ['Si el dominante es AA', 'Si el dominante es Aa'],
          filas: [
            {aspecto: 'Descendencia', a: 'Toda Aa.', b: 'La mitad Aa y la mitad aa.'},
            {aspecto: 'Fenotipo', a: 'Todo dominante.', b: 'La mitad dominante y la mitad recesivo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Arvejas amarillas y verdes',
          situacion: 'En las arvejas, el color amarillo (A) domina sobre el verde (a). Se cruzan dos plantas heterocigotas, Aa × Aa. ¿Qué proporciones salen en la descendencia?',
          explicacion: 'Gametos: cada planta forma gametos A y a. Cuadro de Punnett: AA, Aa, Aa y aa. Genotipo: 1 AA : 2 Aa : 1 aa. Fenotipo: 3 amarillas : 1 verde, es decir, 75 % amarillas y 25 % verdes.',
        },
        {tipo: 'clave', texto: 'Aa × Aa da 3:1 en el fenotipo y 1:2:1 en el genotipo. AaBb × AaBb da 9:3:3:1. El cruce de prueba con aa revela si un dominante es AA o Aa.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Muchos caracteres no siguen las proporciones de Mendel. Ocurre cuando ningún alelo domina por completo, cuando hay más de dos alelos, cuando el gen está en un cromosoma sexual o cuando varios genes suman su efecto.'},
        {
          tipo: 'puntos',
          titulo: 'Los principios no mendelianos',
          puntos: [
            'Dominancia incompleta: el heterocigoto tiene un fenotipo intermedio, como flores rosadas de rojo × blanco.',
            'Codominancia: los dos alelos se expresan a la vez, como en el grupo sanguíneo AB.',
            'Alelos múltiples: hay más de dos alelos para un gen, como IA, IB e i del grupo ABO.',
            'Herencia ligada al sexo: el gen está en el cromosoma X, como el daltonismo y la hemofilia.',
            'Herencia poligénica: varios genes suman su efecto, como en la estatura y el color de la piel.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dominancia incompleta y codominancia',
          columnas: ['Dominancia incompleta', 'Codominancia'],
          filas: [
            {aspecto: 'El heterocigoto', a: 'Es intermedio entre los dos padres.', b: 'Muestra los dos caracteres a la vez.'},
            {aspecto: 'Ejemplo', a: 'Flor de dondiego rosada.', b: 'Grupo sanguíneo AB.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El daltonismo en una familia',
          situacion: 'Una mujer portadora del daltonismo (XD Xd) tiene hijos con un hombre de visión normal (XD Y). XD es el alelo normal y Xd el del daltonismo. ¿Qué probabilidad hay de que un hijo varón sea daltónico?',
          explicacion: 'Gametos: la madre da XD o Xd; el padre, XD o Y. Hijos varones: reciben la Y del padre y una X de la madre, así que la mitad recibe Xd y es daltónica: 50 %. Hijas: reciben el XD del padre, así que ninguna es daltónica, pero la mitad es portadora.',
        },
        {tipo: 'clave', texto: 'Grupo AB: codominancia. Flor rosada de rojo × blanco: dominancia incompleta. Daltonismo y hemofilia: ligados al cromosoma X; los varones los manifiestan con una sola copia.'},
      ],
    },
  },

  'bio-mutaciones': {
    abierto: true,
    minutos: {1: 9, 2: 8, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Una mutación es un cambio en el ADN. Las mutaciones génicas, o puntuales, afectan a una o pocas bases de un gen. Pueden deberse a errores al copiar el ADN o a agentes mutágenos, como la radiación ultravioleta, los rayos X y sustancias del humo del tabaco. Son la fuente original de la variabilidad que aprovecha la evolución.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de mutaciones génicas',
          puntos: [
            'Sustitución: una base se cambia por otra.',
            'Inserción: se agregan una o más bases.',
            'Deleción: se pierden una o más bases.',
            'Corrimiento del marco de lectura: una inserción o deleción que cambia todos los codones siguientes.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Qué efecto tiene una sustitución',
          puntos: [
            'Silenciosa: el codón cambia pero codifica el mismo aminoácido.',
            'De sentido erróneo: un aminoácido cambia por otro.',
            'Sin sentido: aparece un codón de parada y la proteína queda incompleta.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La anemia falciforme',
          situacion: 'En la anemia falciforme, el gen de la hemoglobina tiene un solo cambio: el codón GAG pasa a ser GTG. ¿Qué tipo de mutación es y qué provoca?',
          explicacion: 'Es una mutación génica por sustitución de una sola base. El ácido glutámico cambia por valina: es una mutación de sentido erróneo. La hemoglobina alterada deforma los glóbulos rojos en forma de hoz, que se rompen y tapan los vasos pequeños.',
        },
        {tipo: 'clave', texto: 'Las mutaciones génicas cambian bases de un gen. Una inserción o deleción de una base corre el marco de lectura y suele ser más grave que una sustitución.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las alteraciones cromosómicas estructurales cambian la forma de un cromosoma: se pierde, se repite, gira o se mueve un fragmento con muchos genes. Se ven en el cariotipo y suelen ocurrir por roturas del cromosoma que se reparan mal.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de alteraciones cromosómicas',
          puntos: [
            'Deleción: se pierde un fragmento, como en el síndrome del maullido de gato (cromosoma 5).',
            'Duplicación: un fragmento aparece repetido.',
            'Inversión: un fragmento gira y queda al revés dentro del mismo cromosoma.',
            'Translocación: un fragmento pasa a otro cromosoma no homólogo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Deleción y duplicación',
          columnas: ['Deleción', 'Duplicación'],
          filas: [
            {aspecto: 'El fragmento', a: 'Se pierde.', b: 'Se repite.'},
            {aspecto: 'Los genes', a: 'Faltan copias.', b: 'Sobran copias.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El cromosoma Filadelfia',
          situacion: 'En la leucemia mieloide crónica, un fragmento del cromosoma 9 y otro del cromosoma 22 intercambian su lugar. ¿Qué alteración es y por qué causa cáncer?',
          explicacion: 'Es una alteración cromosómica estructural: una translocación entre cromosomas no homólogos. Al unirse, dos genes (BCR y ABL) forman un gen de fusión. Ese gen produce una proteína que hace que las células de la sangre se dividan sin control.',
        },
        {tipo: 'clave', texto: 'Deleción: se pierde. Duplicación: se repite. Inversión: gira en el mismo cromosoma. Translocación: pasa a otro cromosoma no homólogo.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las alteraciones genómicas cambian el número de cromosomas. La causa más frecuente es la no disyunción: en la meiosis, un par de cromosomas no se separa y se forman gametos con un cromosoma de más o de menos.'},
        {
          tipo: 'puntos',
          titulo: 'Aneuploidías en los humanos',
          puntos: [
            'Síndrome de Down: trisomía del cromosoma 21; 47 cromosomas.',
            'Síndrome de Edwards: trisomía del cromosoma 18.',
            'Síndrome de Patau: trisomía del cromosoma 13.',
            'Síndrome de Turner: mujeres con un solo cromosoma X (45, X).',
            'Síndrome de Klinefelter: varones con un X de más (47, XXY).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Aneuploidía y poliploidía',
          columnas: ['Aneuploidía', 'Poliploidía'],
          filas: [
            {aspecto: 'Qué cambia', a: 'Uno o pocos cromosomas de más o de menos.', b: 'Juegos completos de cromosomas (3n, 4n).'},
            {aspecto: 'Dónde es frecuente', a: 'Causa síndromes en animales y humanos.', b: 'En plantas cultivadas.'},
            {aspecto: 'Ejemplo', a: 'Síndrome de Down.', b: 'El trigo y el banano.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Un cromosoma de más',
          situacion: 'Un óvulo con dos cromosomas 21 es fecundado por un espermatozoide normal. ¿Cuántos cromosomas tiene el cigoto y qué síndrome resulta?',
          explicacion: 'El óvulo tiene 24 cromosomas porque el par 21 no se separó en la meiosis. El espermatozoide aporta 23. El cigoto queda con 47: tres copias del cromosoma 21, el síndrome de Down.',
        },
        {tipo: 'clave', texto: 'Genómicas = número de cromosomas. Down, Edwards y Patau son trisomías (21, 18 y 13); Turner es 45, X; Klinefelter es 47, XXY. La poliploidía es frecuente en las plantas.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AD = 'bio-adn';
const CC = 'bio-ciclo-celular';
const HE = 'bio-herencia';
const MU = 'bio-mutaciones';

export const PREGUNTAS_GENETICA: Pregunta[] = [
  // ── Procesos del ADN
  q('bio-adn-01', `${AD}-1`, D, 2, 'Se dice que la replicación del ADN es semiconservativa porque ____.', ['cada ADN nuevo tiene una cadena original y una nueva', 'se conserva solo la mitad de los genes', 'las dos cadenas nuevas quedan juntas en una molécula', 'solo se copia una de las dos cadenas'], 0, [
    'Correcto: cada cadena original sirve de molde para una nueva.',
    'Se copian todos los genes.',
    'Las cadenas nuevas quedan separadas, cada una con una original.',
    'Se copian las dos cadenas.',
  ], {formato: 'completamiento'}),
  q('bio-adn-02', `${AD}-1`, D, 2, 'Si una cadena de ADN es 5′-ATG CCA-3′, su cadena complementaria es ____.', ['3′-TAC GGT-5′', '3′-UAC GGU-5′', '3′-ATG CCA-5′', '3′-TAG GGT-5′'], 0, [
    'Correcto: A con T y G con C.',
    'El uracilo es del ARN, no del ADN.',
    'Es la misma secuencia, no la complementaria.',
    'La G de la tercera posición se aparea con C, no con G.',
  ], {formato: 'completamiento'}),
  q('bio-adn-03', `${AD}-1`, D, 2, 'Relaciona cada enzima con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: helicasa separa, ADN polimerasa añade nucleótidos, ligasa une fragmentos y ARN polimerasa transcribe.',
    'La helicasa separa las cadenas; la ADN polimerasa añade nucleótidos.',
    'La ligasa une los fragmentos de Okazaki; la ARN polimerasa hace el ARN.',
    'La ADN polimerasa añade nucleótidos; no une fragmentos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Helicasa', 'ADN polimerasa', 'Ligasa', 'ARN polimerasa'], derecha: ['Une los fragmentos de Okazaki', 'Separa las dos cadenas', 'Copia un gen en ARN mensajero', 'Añade nucleótidos complementarios']}, solucion: [1, 3, 0, 2]}),
  q('bio-adn-04', `${AD}-1`, PP, 1, '¿Dónde ocurre la traducción?', ['En los ribosomas', 'En el núcleo', 'En las mitocondrias', 'En la membrana celular'], 0, [
    'Correcto: el ribosoma lee el ARN mensajero y une los aminoácidos.',
    'En el núcleo ocurren la replicación y la transcripción.',
    'Las mitocondrias producen energía.',
    'La membrana controla el paso de sustancias.',
  ]),
  q('bio-adn-05', `${AD}-1`, PP, 2, 'Si un tramo de la cadena molde del ADN es 3′-TAC-5′, el codón del ARN mensajero es ____.', ['5′-AUG-3′', '5′-ATG-3′', '5′-UAC-3′', '5′-TAC-3′'], 0, [
    'Correcto: T con A, A con U y C con G.',
    'En el ARN no hay timina: va uracilo.',
    'Es la misma secuencia de bases, no la complementaria.',
    'Es la misma secuencia y además el ARN no tiene timina.',
  ], {formato: 'completamiento'}),
  q('bio-adn-06', `${AD}-1`, PP, 2, 'Ordena los pasos para pasar de un gen a una proteína.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: transcripción, salida del ARN mensajero, traducción y plegamiento.',
    'Primero se transcribe el gen dentro del núcleo.',
    'El ARN mensajero sale al citoplasma antes de traducirse.',
    'El plegamiento es lo último.',
  ], {formato: 'ordenamiento', elementos: ['Traducción en el ribosoma', 'Transcripción en el núcleo', 'La proteína se pliega', 'El ARN mensajero sale al citoplasma'], solucion: [1, 3, 0, 2]}),
  q('bio-adn-07', `${AD}-1`, PP, 2, '¿Cuáles son diferencias del ARN respecto del ADN?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: tiene uracilo, ribosa y suele ser de una sola cadena.',
    'El ADN es el de doble cadena.',
    'La doble cadena es del ADN.',
    'La doble cadena no es del ARN y faltan la ribosa y la cadena única.',
  ], {formato: 'seleccion', elementos: ['Tiene uracilo en lugar de timina', 'Su azúcar es la ribosa', 'Es de doble cadena', 'Suele ser de una sola cadena'], solucion: [0, 1, 3]}),
  q('bio-adn-08', `${AD}-1`, PP, 2, 'El ARN de transferencia ____.', ['lleva aminoácidos al ribosoma y reconoce el codón con su anticodón', 'copia el gen en el núcleo', 'forma la estructura del ribosoma', 'une los fragmentos de Okazaki'], 0, [
    'Correcto: es el traductor entre el código del ARN y los aminoácidos.',
    'Eso lo hace la ARN polimerasa al formar el ARN mensajero.',
    'Eso es el ARN ribosómico.',
    'Eso lo hace la ligasa.',
  ], {formato: 'completamiento'}),
  q('bio-adn-09', `${AD}-1`, PP, 3, 'Un gen tiene 300 bases que codifican, sin contar el codón de parada. La proteína tendrá ____ aminoácidos.', ['100', '300', '900', '150'], 0, [
    'Correcto: cada codón de tres bases codifica un aminoácido; 300 ÷ 3 = 100.',
    'Cada aminoácido necesita tres bases, no una.',
    'Sería multiplicar por tres en lugar de dividir.',
    'Sería contar dos bases por aminoácido.',
  ], {formato: 'completamiento'}),
  q('bio-adn-10', `${AD}-1`, PP, 1, '¿Qué codón inicia la traducción?', ['AUG', 'UAA', 'UGA', 'TAC'], 0, [
    'Correcto: codifica metionina y marca el inicio.',
    'UAA es un codón de parada.',
    'UGA es un codón de parada.',
    'TAC es una secuencia de ADN, no un codón del ARN.',
  ]),

  // ── Ciclo celular: mitosis
  q('bio-cc-01', `${CC}-1`, D, 1, '¿En qué fase de la mitosis se alinean los cromosomas en el centro de la célula?', ['Metafase', 'Profase', 'Anafase', 'Telofase'], 0, [
    'Correcto: forman la placa ecuatorial.',
    'En la profase se condensan y desaparece la membrana nuclear.',
    'En la anafase se separan las cromátidas.',
    'En la telofase se forman los núcleos nuevos.',
  ]),
  q('bio-cc-02', `${CC}-1`, D, 1, 'Ordena las fases de la mitosis.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: profase, metafase, anafase y telofase.',
    'La profase es la primera.',
    'La metafase va antes de la anafase.',
    'La telofase es la última.',
  ], {formato: 'ordenamiento', elementos: ['Anafase', 'Profase', 'Telofase', 'Metafase'], solucion: [1, 3, 0, 2]}),
  q('bio-cc-03', `${CC}-1`, PP, 1, 'Una célula con 46 cromosomas hace mitosis. Cada célula hija tiene ____ cromosomas.', ['46', '23', '92', '69'], 0, [
    'Correcto: la mitosis conserva el número de cromosomas.',
    'La mitad resulta en la meiosis, no en la mitosis.',
    '92 son las cromátidas que se separan en la anafase, no los cromosomas de cada hija.',
    'No hay ningún paso que dé ese número.',
  ], {formato: 'completamiento'}),
  q('bio-cc-04', `${CC}-1`, PP, 2, 'En la anafase de la mitosis ____.', ['las cromátidas hermanas se separan hacia los polos', 'los cromosomas se alinean en el centro', 'se forma la membrana nuclear', 'se copia el ADN'], 0, [
    'Correcto: cada polo recibe una copia de cada cromosoma.',
    'Eso ocurre en la metafase.',
    'Eso ocurre en la telofase.',
    'El ADN se copia antes, en la fase S de la interfase.',
  ], {formato: 'completamiento'}),
  q('bio-cc-05', `${CC}-1`, PP, 2, 'En las células vegetales, la citocinesis ocurre por ____.', ['la formación de una placa celular en el centro', 'un anillo que estrangula la célula', 'la acción de los centriolos', 'la desaparición de la pared'], 0, [
    'Correcto: la placa se convierte en la nueva pared.',
    'El anillo contráctil es de las células animales.',
    'Las células vegetales no tienen centriolos.',
    'La pared no desaparece: se forma una nueva en el medio.',
  ], {formato: 'completamiento'}),
  q('bio-cc-06', `${CC}-1`, PP, 2, 'Relaciona cada fase con lo que ocurre en ella.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: profase-desaparece la membrana, metafase-placa ecuatorial, anafase-se separan cromátidas, telofase-dos núcleos.',
    'La placa ecuatorial es de la metafase.',
    'Las cromátidas se separan en la anafase.',
    'En la metafase los cromosomas se alinean; no se separan.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Profase', 'Metafase', 'Anafase', 'Telofase'], derecha: ['Los cromosomas forman la placa ecuatorial', 'Se forman dos núcleos nuevos', 'Desaparece la membrana nuclear', 'Se separan las cromátidas hermanas']}, solucion: [2, 0, 3, 1]}),

  // ── Ciclo celular: gametogénesis
  q('bio-cc-07', `${CC}-2`, D, 2, 'La meiosis produce células ____.', ['haploides, con la mitad de los cromosomas', 'diploides, idénticas a la madre', 'con el doble de cromosomas', 'sin núcleo'], 0, [
    'Correcto: en los humanos pasan de 46 a 23 cromosomas.',
    'Eso produce la mitosis.',
    'Ninguna división duplica los cromosomas de las hijas.',
    'Los gametos tienen núcleo.',
  ], {formato: 'completamiento'}),
  q('bio-cc-08', `${CC}-2`, PP, 1, '¿Cuántos espermatozoides se forman a partir de un espermatocito primario?', ['Cuatro', 'Uno', 'Dos', 'Ocho'], 0, [
    'Correcto: la meiosis da cuatro células que maduran como espermatozoides.',
    'Uno es lo que se forma en la ovogénesis.',
    'Dos sería el resultado de una sola división.',
    'Una meiosis no da ocho células.',
  ]),
  q('bio-cc-09', `${CC}-2`, PP, 2, 'Ordena las células de la espermatogénesis.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: espermatogonia, espermatocito primario, espermátida y espermatozoide.',
    'La espermatogonia es la célula inicial.',
    'El espermatocito va antes que la espermátida.',
    'El espermatozoide es el final del proceso.',
  ], {formato: 'ordenamiento', elementos: ['Espermatocito primario', 'Espermatozoide', 'Espermatogonia', 'Espermátida'], solucion: [2, 0, 3, 1]}),
  q('bio-cc-10', `${CC}-2`, PP, 3, '¿Cuáles ocurren en la meiosis pero no en la mitosis?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: entrecruzamiento, separación de homólogos y reducción a la mitad.',
    'Las cromátidas hermanas se separan en las dos divisiones: en la mitosis y en la meiosis II.',
    'La separación de cromátidas también ocurre en la mitosis.',
    'Falta la separación de homólogos y sobra la de cromátidas.',
  ], {formato: 'seleccion', elementos: ['Entrecruzamiento entre cromosomas homólogos', 'Separación de los cromosomas homólogos', 'Separación de las cromátidas hermanas', 'Reducción del número de cromosomas a la mitad'], solucion: [0, 1, 3]}),

  // ── Herencia: Mendel
  q('bio-he-01', `${HE}-1`, D, 1, 'Un individuo con genotipo Aa es ____.', ['heterocigoto', 'homocigoto dominante', 'homocigoto recesivo', 'haploide'], 0, [
    'Correcto: tiene dos alelos distintos.',
    'El homocigoto dominante es AA.',
    'El homocigoto recesivo es aa.',
    'Tiene dos alelos, así que es diploide para ese gen.',
  ], {formato: 'completamiento'}),
  q('bio-he-02', `${HE}-1`, D, 2, 'Al cruzar dos heterocigotos (Aa × Aa), la proporción de fenotipos en la descendencia es:', ['3 dominantes : 1 recesivo', '1 dominante : 1 recesivo', 'Todos dominantes', '1 : 2 : 1'], 0, [
    'Correcto: AA, Aa y Aa muestran el dominante; solo aa el recesivo.',
    '1:1 sale en el cruce Aa × aa.',
    'Todos dominantes sale si uno de los padres es AA.',
    '1:2:1 es la proporción de genotipos, no de fenotipos.',
  ]),
  q('bio-he-03', `${HE}-1`, PP, 1, 'Al cruzar una planta AA con una aa, toda la primera generación es ____.', ['Aa', 'AA', 'aa', 'mitad AA y mitad aa'], 0, [
    'Correcto: es la primera ley de Mendel, la uniformidad.',
    'Cada hijo recibe un alelo a del padre aa.',
    'Cada hijo recibe un alelo A del padre AA.',
    'Todos reciben un A y un a.',
  ], {formato: 'completamiento'}),
  q('bio-he-04', `${HE}-1`, PP, 2, 'Una planta de flor púrpura (dominante) se cruza con una blanca (aa) y la mitad de la descendencia sale blanca. La planta púrpura era ____.', ['heterocigota (Aa)', 'homocigota dominante (AA)', 'homocigota recesiva (aa)', 'de raza pura'], 0, [
    'Correcto: solo un Aa puede dar gametos a que producen hijos aa.',
    'Un AA daría toda la descendencia púrpura.',
    'Una aa sería blanca.',
    'Una de raza pura (AA) daría solo púrpuras.',
  ], {formato: 'completamiento'}),
  q('bio-he-05', `${HE}-1`, PP, 3, 'Al cruzar dos dihíbridos (AaBb × AaBb), la proporción de fenotipos es:', ['9 : 3 : 3 : 1', '3 : 1', '1 : 1 : 1 : 1', '1 : 2 : 1'], 0, [
    'Correcto: es la tercera ley de Mendel, la transmisión independiente.',
    '3:1 es para un solo carácter.',
    '1:1:1:1 sale al cruzar AaBb × aabb.',
    '1:2:1 es la proporción de genotipos de un solo carácter.',
  ]),
  q('bio-he-06', `${HE}-1`, PP, 1, 'Relaciona cada concepto con su significado.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: genotipo-alelos, fenotipo-lo que se ve, homocigoto-alelos iguales, heterocigoto-alelos distintos.',
    'El genotipo son los alelos; el fenotipo, lo que se observa.',
    'Homocigoto: alelos iguales; heterocigoto: distintos.',
    'El fenotipo es lo que se ve, no los alelos iguales.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Genotipo', 'Fenotipo', 'Homocigoto', 'Heterocigoto'], derecha: ['Dos alelos iguales', 'Los alelos que tiene el individuo', 'Dos alelos distintos', 'El carácter que se observa']}, solucion: [1, 3, 0, 2]}),

  // ── Herencia no mendeliana
  q('bio-he-07', `${HE}-2`, D, 3, 'Un padre de grupo AB y una madre de grupo O tienen hijos. ¿Qué grupos pueden tener?', ['Solo A o B', 'Solo AB', 'A, B, AB u O', 'Solo O'], 0, [
    'Correcto: el padre da IA o IB y la madre siempre i; los hijos son IAi (A) o IBi (B).',
    'Para ser AB el hijo necesitaría IA y IB, y la madre solo da i.',
    'Ningún hijo puede ser AB ni O: siempre recibe IA o IB del padre.',
    'Para ser O necesitaría ii, y el padre no tiene i.',
  ]),
  q('bio-he-08', `${HE}-2`, PP, 2, 'Al cruzar flores rojas con flores blancas, todas las hijas salen rosadas. Es un caso de ____.', ['dominancia incompleta', 'codominancia', 'herencia ligada al sexo', 'herencia poligénica'], 0, [
    'Correcto: el heterocigoto tiene un fenotipo intermedio.',
    'En la codominancia se verían los dos colores a la vez, no un tono intermedio.',
    'El color de la flor no depende del cromosoma X.',
    'Aquí actúa un solo gen.',
  ], {formato: 'completamiento'}),
  q('bio-he-09', `${HE}-2`, PP, 3, 'Una mujer portadora del daltonismo tiene hijos con un hombre de visión normal. ¿Qué probabilidad hay de que un hijo varón sea daltónico?', ['50 %', '25 %', '100 %', '0 %'], 0, [
    'Correcto: el varón recibe una de las dos X de la madre, y una de ellas lleva el alelo.',
    '25 % es la probabilidad sobre todos los hijos, contando a las mujeres.',
    'Solo la mitad de las X de la madre llevan el alelo.',
    'La madre portadora sí puede pasarle el alelo.',
  ]),
  q('bio-he-10', `${HE}-2`, PP, 2, '¿Cuáles son ejemplos de herencia poligénica?', ['1 y 2', '1 y 3', '2 y 4', '3 y 4'], 0, [
    'Correcto: la estatura y el color de la piel dependen de varios genes.',
    'El grupo ABO es un caso de alelos múltiples.',
    'El daltonismo es herencia ligada al sexo.',
    'Son ejemplos de alelos múltiples y herencia ligada al sexo.',
  ], {formato: 'seleccion', elementos: ['La estatura', 'El color de la piel', 'El grupo sanguíneo ABO', 'El daltonismo'], solucion: [0, 1]}),

  // ── Mutaciones génicas
  q('bio-mu-01', `${MU}-1`, D, 2, 'Una mutación que cambia un aminoácido por otro en la proteína es ____.', ['de sentido erróneo', 'silenciosa', 'sin sentido', 'una translocación'], 0, [
    'Correcto: como en la anemia falciforme.',
    'En la silenciosa el aminoácido no cambia.',
    'En la sin sentido aparece un codón de parada.',
    'La translocación es una alteración cromosómica.',
  ], {formato: 'completamiento'}),
  q('bio-mu-02', `${MU}-1`, PP, 3, 'Perder una sola base en medio de un gen suele ser más grave que cambiarla por otra porque ____.', ['corre el marco de lectura y cambia todos los codones siguientes', 'elimina el gen completo', 'cambia el número de cromosomas', 'solo afecta a un aminoácido'], 0, [
    'Correcto: desde ese punto se leen de tres en tres bases distintas.',
    'El gen sigue ahí, aunque mal leído.',
    'El número de cromosomas no cambia.',
    'Afectar a un solo aminoácido es lo propio de una sustitución.',
  ], {formato: 'completamiento'}),
  q('bio-mu-03', `${MU}-1`, PP, 2, 'Relaciona cada mutación con su efecto.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: silenciosa-mismo aminoácido, sentido erróneo-otro aminoácido, sin sentido-codón de parada, corrimiento-cambian todos los codones.',
    'La silenciosa no cambia el aminoácido.',
    'La sin sentido introduce un codón de parada.',
    'El corrimiento cambia todos los codones siguientes.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Silenciosa', 'De sentido erróneo', 'Sin sentido', 'Corrimiento del marco'], derecha: ['Cambia un aminoácido por otro', 'Cambian todos los codones siguientes', 'Mismo aminoácido', 'Aparece un codón de parada']}, solucion: [2, 0, 3, 1]}),
  q('bio-mu-04', `${MU}-1`, PP, 1, '¿Cuáles son agentes mutágenos?', ['1, 2 y 3', '1, 2 y 4', '2, 3 y 4', '1 y 4'], 0, [
    'Correcto: la radiación ultravioleta, los rayos X y el humo del tabaco dañan el ADN.',
    'La vitamina C no daña el ADN.',
    'La vitamina C no es mutágena.',
    'Faltan los rayos X y el humo del tabaco.',
  ], {formato: 'seleccion', elementos: ['La radiación ultravioleta', 'Los rayos X', 'El humo del tabaco', 'La vitamina C'], solucion: [0, 1, 2]}),

  // ── Alteraciones cromosómicas
  q('bio-mu-05', `${MU}-2`, D, 2, 'Cuando un fragmento de un cromosoma pasa a otro cromosoma no homólogo, la alteración es una ____.', ['translocación', 'inversión', 'duplicación', 'trisomía'], 0, [
    'Correcto: como el cromosoma Filadelfia (9 y 22).',
    'En la inversión el fragmento gira dentro del mismo cromosoma.',
    'En la duplicación el fragmento se repite.',
    'La trisomía es un cromosoma completo de más.',
  ], {formato: 'completamiento'}),
  q('bio-mu-06', `${MU}-2`, PP, 2, 'El síndrome del maullido de gato se debe a ____.', ['la pérdida de un fragmento del cromosoma 5', 'una trisomía del cromosoma 5', 'una mutación silenciosa', 'un cromosoma X de más'], 0, [
    'Correcto: es una deleción.',
    'No hay un cromosoma completo de más.',
    'Una mutación silenciosa no causa un síndrome.',
    'Un X de más en varones es el síndrome de Klinefelter.',
  ], {formato: 'completamiento'}),
  q('bio-mu-07', `${MU}-2`, PP, 2, 'Relaciona cada alteración con lo que le pasa al fragmento.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: deleción-se pierde, duplicación-se repite, inversión-gira, translocación-pasa a otro cromosoma.',
    'En la deleción se pierde; en la duplicación se repite.',
    'En la inversión gira; en la translocación cambia de cromosoma.',
    'En la duplicación el fragmento se repite, no gira.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Deleción', 'Duplicación', 'Inversión', 'Translocación'], derecha: ['Gira dentro del mismo cromosoma', 'Se pierde', 'Pasa a otro cromosoma no homólogo', 'Se repite']}, solucion: [1, 3, 0, 2]}),
  q('bio-mu-08', `${MU}-2`, PP, 3, 'El cromosoma Filadelfia de la leucemia mieloide crónica se forma por ____.', ['una translocación entre los cromosomas 9 y 22', 'una trisomía del cromosoma 22', 'una deleción del cromosoma 5', 'una mutación silenciosa'], 0, [
    'Correcto: se forma el gen de fusión BCR-ABL.',
    'No hay un cromosoma completo de más.',
    'La deleción del 5 es el síndrome del maullido de gato.',
    'Una mutación silenciosa no cambia la proteína.',
  ], {formato: 'completamiento'}),

  // ── Alteraciones genómicas
  q('bio-mu-09', `${MU}-3`, D, 1, 'El síndrome de Down se debe a ____.', ['una trisomía del cromosoma 21', 'una deleción del cromosoma 21', 'la falta de un cromosoma X', 'una translocación entre el 9 y el 22'], 0, [
    'Correcto: hay tres copias del cromosoma 21, 47 en total.',
    'No falta un fragmento: sobra un cromosoma.',
    'La falta de un X es el síndrome de Turner.',
    'Esa translocación es la de la leucemia mieloide crónica.',
  ], {formato: 'completamiento'}),
  q('bio-mu-10', `${MU}-3`, PP, 2, 'Una mujer con cariotipo 45, X tiene síndrome de ____.', ['Turner', 'Klinefelter', 'Down', 'Edwards'], 0, [
    'Correcto: tiene un solo cromosoma X.',
    'Klinefelter es 47, XXY, en varones.',
    'Down es la trisomía 21.',
    'Edwards es la trisomía 18.',
  ], {formato: 'completamiento'}),
  q('bio-mu-11', `${MU}-3`, PP, 2, 'La no disyunción es ____.', ['una falla en la separación de los cromosomas durante la meiosis', 'la unión de dos fragmentos de cromosomas distintos', 'el cambio de una base por otra', 'la copia del ADN en la fase S'], 0, [
    'Correcto: origina gametos con un cromosoma de más o de menos.',
    'Eso describe una translocación.',
    'Eso es una sustitución, una mutación génica.',
    'Eso es la replicación normal del ADN.',
  ], {formato: 'completamiento'}),
  q('bio-mu-12', `${MU}-3`, PP, 3, '¿Cuáles son alteraciones genómicas (del número de cromosomas)?', ['1, 3 y 4', '1, 2 y 3', '2, 4 y 5', '1, 4 y 5'], 0, [
    'Correcto: la trisomía 21, el cariotipo 47, XXY y la poliploidía del trigo cambian el número de cromosomas.',
    'La translocación es estructural: no cambia el número.',
    'La translocación y la deleción son alteraciones estructurales.',
    'La deleción del cromosoma 5 es estructural.',
  ], {formato: 'seleccion', elementos: ['Trisomía 21', 'Translocación entre el 9 y el 22', 'Cariotipo 47, XXY', 'Poliploidía del trigo', 'Deleción del cromosoma 5'], solucion: [0, 2, 3]}),
];
