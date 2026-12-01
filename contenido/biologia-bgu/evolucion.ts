import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Evolución de los seres vivos» (ficha 4.2.1, pág. 6).
// Escrito a partir de los subtemas de la ficha, a nivel de Bachillerato: lo revisa el docente experto.
// Las listas «término: explicación», las comparaciones y los ejemplos alimentan solos las tarjetas,
// las actividades y el mapa del tema (contenido/tarjetas.ts y contenido/actividades.ts).

export const LECCIONES_EVOLUCION: Record<string, TemaAbierto> = {
  'bio-origen-vida': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Desde la antigüedad se ha intentado explicar cómo apareció la vida en la Tierra. Algunas teorías cayeron con experimentos sencillos y bien diseñados; otras siguen en estudio. La más aceptada hoy propone que la vida surgió de la materia inorgánica, paso a paso, en la Tierra primitiva.'},
        {
          tipo: 'comparacion',
          titulo: 'Las teorías clásicas',
          columnas: ['Qué propone', 'Quién la sostuvo y qué pasó'],
          filas: [
            {aspecto: 'Creacionismo', a: 'Un ser superior creó la vida.', b: 'Es una creencia religiosa: no se puede comprobar con experimentos.'},
            {aspecto: 'Generación espontánea', a: 'La vida surge de la materia sin vida.', b: 'Aristóteles. La refutaron Redi (1668) y Pasteur (1862).'},
            {aspecto: 'Panspermia', a: 'La vida llegó del espacio en meteoritos o polvo cósmico.', b: 'Arrhenius. No explica cómo empezó la vida.'},
            {aspecto: 'Quimiosintética', a: 'La vida surgió por evolución química de moléculas inorgánicas.', b: 'Oparin y Haldane. La apoya el experimento de Miller y Urey.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los experimentos clave',
          puntos: [
            'Redi (1668): tapó frascos con carne y no aparecieron gusanos; las larvas venían de huevos de mosca.',
            'Pasteur (1862): con matraces de cuello de cisne demostró que los microbios vienen de otros microbios del aire.',
            'Miller y Urey (1953): con chispas eléctricas sobre gases de la Tierra primitiva obtuvieron aminoácidos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De las moléculas a las células',
          puntos: [
            'Atmósfera primitiva: tenía metano, amoníaco, hidrógeno y vapor de agua, y casi nada de oxígeno libre.',
            'Coacervados: gotas de moléculas orgánicas rodeadas de agua que, según Oparin, antecedieron a las células.',
            'Mundo de ARN: hipótesis de que el ARN fue la primera molécula que guardaba información y aceleraba reacciones.',
            'Teoría endosimbiótica: Lynn Margulis propuso que mitocondrias y cloroplastos fueron bacterias que vivían dentro de otra célula.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El experimento de Miller y Urey',
          situacion: 'En 1953, en un aparato cerrado con metano, amoníaco, hidrógeno y vapor de agua, Miller y Urey hicieron saltar chispas eléctricas durante una semana. ¿Qué obtuvieron y qué demostraron?',
          explicacion: 'Imitaron la atmósfera primitiva y los rayos de las tormentas. Obtuvieron aminoácidos, las piezas de las proteínas. Demostraron que las moléculas orgánicas pueden formarse a partir de materia inorgánica, como proponían Oparin y Haldane.',
        },
        {tipo: 'aula', texto: 'Repite con tus estudiantes el experimento de Redi: dos frascos con un trozo de carne, uno abierto y otro tapado con gasa. En pocos días verán larvas solo en el abierto, y podrán explicar por qué la generación espontánea quedó descartada.'},
        {tipo: 'clave', texto: 'La generación espontánea cayó con Redi y Pasteur. La teoría más aceptada es la quimiosintética de Oparin y Haldane, apoyada por Miller y Urey. La endosimbiosis explica el origen de mitocondrias y cloroplastos.'},
      ],
    },
  },

  'bio-biomoleculas': {
    abierto: true,
    minutos: {1: 8, 2: 8, 3: 9, 4: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los carbohidratos o glúcidos están formados por carbono, hidrógeno y oxígeno. Son la fuente de energía más rápida de las células y, en algunos casos, forman estructuras como la pared de las células vegetales. Se clasifican según cuántas unidades de azúcar tienen.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tres grupos',
          columnas: ['Cómo son', 'Ejemplos'],
          filas: [
            {aspecto: 'Monosacáridos', a: 'Una sola unidad de azúcar; dulces y solubles en agua.', b: 'Glucosa, fructosa y galactosa; ribosa y desoxirribosa.'},
            {aspecto: 'Disacáridos', a: 'Dos monosacáridos unidos por un enlace glucosídico.', b: 'Sacarosa, lactosa y maltosa.'},
            {aspecto: 'Polisacáridos', a: 'Largas cadenas de monosacáridos; no son dulces.', b: 'Almidón, glucógeno, celulosa y quitina.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De qué está hecho cada disacárido',
          puntos: [
            'Sacarosa: glucosa más fructosa; es el azúcar de mesa, de la caña y la remolacha.',
            'Lactosa: glucosa más galactosa; es el azúcar de la leche.',
            'Maltosa: dos glucosas; aparece al germinar los granos, como en la cebada.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Polisacáridos de reserva y de estructura',
          puntos: [
            'Almidón: reserva de energía de las plantas, en la papa, el arroz y el maíz.',
            'Glucógeno: reserva de energía de los animales, en el hígado y los músculos.',
            'Celulosa: forma la pared de las células vegetales; no la digerimos, pero es fibra.',
            'Quitina: forma el exoesqueleto de los artrópodos y la pared celular de los hongos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La leche que cae mal',
          situacion: 'Una estudiante siente hinchazón y diarrea cada vez que toma leche, pero el yogur le cae bien. ¿Por qué?',
          explicacion: 'La lactosa es un disacárido: glucosa más galactosa. Para absorberla, la enzima lactasa debe separarla en sus dos monosacáridos. Si falta lactasa, la lactosa llega al intestino grueso y las bacterias la fermentan. En el yogur, las bacterias ya consumieron parte de la lactosa.',
        },
        {tipo: 'clave', texto: 'Almidón (plantas) y glucógeno (animales) son de reserva; celulosa y quitina son estructurales. Sacarosa = glucosa + fructosa; lactosa = glucosa + galactosa; maltosa = glucosa + glucosa.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los lípidos son un grupo muy variado de moléculas que no se disuelven en agua, pero sí en solventes como el éter o la gasolina. Guardan mucha energía (unas 9 kcal por gramo, más del doble que los carbohidratos), forman las membranas y actúan como hormonas.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de lípidos',
          puntos: [
            'Triglicéridos: glicerol unido a tres ácidos grasos; reserva de energía y aislante térmico.',
            'Fosfolípidos: cabeza que atrae el agua y dos colas que la repelen; forman la bicapa de las membranas.',
            'Ceras: un ácido graso unido a un alcohol largo; impermeabilizan hojas, plumas y el panal.',
            'Esteroides: cuatro anillos de carbono; el colesterol, las hormonas sexuales y el cortisol.',
            'Terpenos: derivan del isopreno; los carotenos y las vitaminas A, E y K.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Grasas saturadas e insaturadas',
          columnas: ['Saturadas', 'Insaturadas'],
          filas: [
            {aspecto: 'Enlaces', a: 'Solo enlaces simples entre carbonos.', b: 'Uno o más dobles enlaces.'},
            {aspecto: 'A temperatura ambiente', a: 'Sólidas, como la manteca.', b: 'Líquidas, como los aceites.'},
            {aspecto: 'Origen frecuente', a: 'Animal; también los aceites de coco y palma.', b: 'Vegetal y pescados.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El jabón casero',
          situacion: 'Antes se hacía jabón hirviendo sebo con lejía (hidróxido de sodio). ¿Qué reacción ocurre y qué lípidos sirven para hacerlo?',
          explicacion: 'Es la saponificación: la base rompe los triglicéridos en glicerol y sales de ácidos grasos, que son el jabón. Solo sirven los lípidos que tienen ácidos grasos, llamados saponificables. El colesterol y los demás esteroides no forman jabón.',
        },
        {tipo: 'clave', texto: 'Los fosfolípidos forman las membranas. Los esteroides, como el colesterol, y los terpenos son insaponificables: no tienen ácidos grasos.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las proteínas son cadenas de aminoácidos unidos por enlaces peptídicos. Existen 20 aminoácidos distintos y su orden decide la forma de la proteína; su forma decide su función. Además de carbono, hidrógeno y oxígeno, siempre tienen nitrógeno.'},
        {
          tipo: 'puntos',
          titulo: 'Los niveles de estructura, en orden',
          puntos: [
            'Primaria: la secuencia de aminoácidos de la cadena.',
            'Secundaria: la cadena se pliega en hélice alfa o lámina beta por puentes de hidrógeno.',
            'Terciaria: la forma tridimensional de la cadena completa.',
            'Cuaternaria: varias cadenas unidas, como las cuatro de la hemoglobina.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Proteínas según su forma',
          columnas: ['Fibrosas', 'Globulares'],
          filas: [
            {aspecto: 'Forma', a: 'Alargadas, en hebras.', b: 'Compactas, casi esféricas.'},
            {aspecto: 'En agua', a: 'Insolubles.', b: 'Solubles.'},
            {aspecto: 'Función', a: 'Estructura y sostén.', b: 'Enzimas, transporte, defensa y hormonas.'},
            {aspecto: 'Ejemplos', a: 'Colágeno, queratina y elastina.', b: 'Hemoglobina, anticuerpos e insulina.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Para qué sirven',
          puntos: [
            'Enzimática: aceleran las reacciones químicas, como la amilasa y la pepsina.',
            'Transporte: la hemoglobina lleva el oxígeno en la sangre.',
            'Defensa: los anticuerpos reconocen a los microbios.',
            'Hormonal: la insulina regula la glucosa de la sangre.',
            'Contráctil: la actina y la miosina mueven los músculos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El huevo frito',
          situacion: 'Al freír un huevo, la clara transparente se vuelve blanca y sólida, y aunque se enfríe ya no vuelve a ser transparente. ¿Qué le pasó a la proteína?',
          explicacion: 'El calor desnaturalizó la albúmina: rompió los enlaces que sostienen su forma. Se pierden las estructuras secundaria y terciaria, pero no los enlaces peptídicos. Sin su forma, la proteína pierde su función; en este caso el cambio no se revierte.',
        },
        {tipo: 'clave', texto: 'La desnaturalización cambia la forma de la proteína, no su secuencia de aminoácidos. Las enzimas son proteínas globulares.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las vitaminas son moléculas orgánicas que el cuerpo necesita en cantidades muy pequeñas y que no puede fabricar, o fabrica poco: hay que obtenerlas de los alimentos. No dan energía, pero muchas ayudan a las enzimas a trabajar. Se clasifican según si se disuelven en grasa o en agua.'},
        {
          tipo: 'comparacion',
          titulo: 'Liposolubles e hidrosolubles',
          columnas: ['Liposolubles (A, D, E y K)', 'Hidrosolubles (complejo B y C)'],
          filas: [
            {aspecto: 'Se disuelven en', a: 'Grasas.', b: 'Agua.'},
            {aspecto: 'Se almacenan', a: 'Sí, en el hígado y el tejido graso; en exceso pueden ser tóxicas.', b: 'Casi no (salvo la B12): el exceso sale por la orina.'},
            {aspecto: 'Fuentes', a: 'Zanahoria, aceites, verduras de hoja; la D se forma con el sol.', b: 'Cereales integrales, carnes, leguminosas y cítricos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Para qué sirve cada una',
          puntos: [
            'Vitamina A: visión y piel; su falta causa ceguera nocturna.',
            'Vitamina D: absorción del calcio; su falta causa raquitismo.',
            'Vitamina K: coagulación de la sangre; su falta causa hemorragias.',
            'Vitamina C: formación de colágeno y defensas; su falta causa escorbuto.',
            'Vitamina B1 (tiamina): uso de los carbohidratos; su falta causa beriberi.',
            'Vitamina B12 y ácido fólico: formación de glóbulos rojos; su falta causa anemia.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los marineros y los limones',
          situacion: 'En los viajes largos del siglo XVIII muchos marineros sufrían encías sangrantes y heridas que no sanaban. Cuando la marina británica empezó a darles jugo de limón, los casos casi desaparecieron. ¿Por qué?',
          explicacion: 'Tenían escorbuto, la falta de vitamina C. Sin vitamina C el cuerpo no forma bien el colágeno de las encías, los vasos y la piel. Los cítricos la aportan; como es hidrosoluble y no se guarda, hay que consumirla con frecuencia.',
        },
        {tipo: 'clave', texto: 'Liposolubles: A, D, E y K (se acumulan en el cuerpo). Hidrosolubles: complejo B y C (el exceso se elimina por la orina).'},
      ],
    },
  },

  'bio-proceso-evolutivo': {
    abierto: true,
    minutos: {1: 9, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La evolución es el cambio de las poblaciones de seres vivos a lo largo de muchas generaciones. Antes del siglo XIX dominaba el fijismo: las especies no cambian. Las teorías evolucionistas explican cómo y por qué cambian.'},
        {
          tipo: 'comparacion',
          titulo: 'Lamarck y Darwin',
          columnas: ['Lamarck (1809)', 'Darwin y Wallace (1859)'],
          filas: [
            {aspecto: 'Idea central', a: 'Uso y desuso: el órgano que se usa se desarrolla y el que no, se atrofia.', b: 'Selección natural: sobreviven y se reproducen más los mejor adaptados.'},
            {aspecto: 'Qué se hereda', a: 'Los caracteres adquiridos en vida.', b: 'Variaciones que ya existían entre los individuos.'},
            {aspecto: 'La jirafa', a: 'Estiraba el cuello para comer y sus crías nacían con él más largo.', b: 'Las de cuello más largo comían más y dejaban más crías.'},
            {aspecto: 'Hoy', a: 'Rechazada: lo adquirido en vida no pasa a los genes.', b: 'Aceptada y ampliada por la genética.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Otras teorías',
          puntos: [
            'Fijismo: las especies no cambian; así pensaban Linneo y Cuvier.',
            'Catastrofismo: Cuvier explicaba los fósiles con catástrofes que extinguían especies.',
            'Teoría sintética: une la selección natural con la genética de Mendel y las mutaciones.',
            'Equilibrio puntuado: Gould y Eldredge proponen largos periodos sin cambios y cambios rápidos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Pruebas de la evolución',
          puntos: [
            'Fósiles: muestran formas de vida que cambiaron con el tiempo.',
            'Órganos homólogos: mismo origen y distinta función, como el brazo humano y el ala del murciélago.',
            'Órganos análogos: misma función y distinto origen, como el ala del ave y la del insecto.',
            'Órganos vestigiales: restos sin función clara, como el apéndice o el cóccix.',
            'Pruebas moleculares: cuanto más parecido es el ADN de dos especies, más cercano es su parentesco.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las polillas de Mánchester',
          situacion: 'Antes de la Revolución Industrial casi todas las polillas Biston betularia de Inglaterra eran claras. El hollín de las fábricas oscureció los troncos y en pocas décadas la mayoría eran oscuras. ¿Cómo lo explica Darwin?',
          explicacion: 'Ya existían polillas claras y oscuras antes del cambio. Sobre los troncos oscuros, las aves veían y comían más a las claras. Las oscuras sobrevivían y dejaban más crías. El ambiente no creó el color: eligió entre los que ya había.',
        },
        {tipo: 'clave', texto: 'Para Lamarck el ambiente crea la necesidad y el cambio; para Darwin el ambiente selecciona entre variaciones que ya existen. Homólogos: mismo origen; análogos: misma función.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Una especie es un grupo de individuos que pueden cruzarse entre sí y tener descendencia fértil. La especiación es la formación de especies nuevas: ocurre cuando dos grupos de una población dejan de intercambiar genes y acumulan diferencias hasta que ya no pueden reproducirse entre sí.'},
        {
          tipo: 'comparacion',
          titulo: 'Alopátrica y simpátrica',
          columnas: ['Alopátrica', 'Simpátrica'],
          filas: [
            {aspecto: 'Qué separa a los grupos', a: 'Una barrera geográfica: un río, una cordillera o el mar.', b: 'Nada geográfico: viven en el mismo lugar.'},
            {aspecto: 'Cómo surge', a: 'Cada grupo cambia por su lado hasta que ya no pueden cruzarse.', b: 'Por poliploidía o por usar recursos y épocas distintas.'},
            {aspecto: 'Ejemplo', a: 'Los pinzones de Darwin en las islas Galápagos.', b: 'Plantas poliploides, como el trigo.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Barreras que impiden el cruce',
          puntos: [
            'Aislamiento temporal: se reproducen en épocas distintas.',
            'Aislamiento etológico: sus cortejos no se reconocen entre sí.',
            'Aislamiento mecánico: sus órganos reproductores no encajan.',
            'Esterilidad del híbrido: la mula, cruce de yegua y burro, no puede reproducirse.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los pasos de la especiación alopátrica',
          puntos: [
            'Una población ocupa un solo territorio.',
            'Una barrera geográfica la divide en dos grupos.',
            'Cada grupo acumula mutaciones y adaptaciones distintas.',
            'Aunque vuelvan a encontrarse, ya no pueden cruzarse.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los pinzones de Galápagos',
          situacion: 'Hace millones de años, pinzones del continente llegaron a las Galápagos. Hoy hay más de una docena de especies, cada una con un pico distinto según su alimento. ¿Cómo pasó?',
          explicacion: 'Los grupos quedaron separados en islas distintas: el mar fue la barrera. En cada isla la selección natural favoreció el pico más útil para la comida disponible. Con el tiempo dejaron de cruzarse: es especiación alopátrica.',
        },
        {tipo: 'clave', texto: 'Alopátrica: hay una barrera geográfica. Simpátrica: ocurre en el mismo lugar, sobre todo por poliploidía en las plantas.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const OV = 'bio-origen-vida';
const BM = 'bio-biomoleculas';
const PE = 'bio-proceso-evolutivo';

export const PREGUNTAS_EVOLUCION: Pregunta[] = [
  // ── Origen de la vida
  q('bio-ov-01', `${OV}-1`, D, 2, '¿Qué experimento refutó la generación espontánea de los microorganismos?', ['Los matraces de cuello de cisne de Pasteur', 'Los frascos con carne de Redi', 'Las chispas eléctricas de Miller y Urey', 'Los coacervados de Oparin'], 0, [
    'Correcto: el caldo no se descomponía mientras el cuello de cisne atrapaba los microbios del aire.',
    'Redi lo demostró con gusanos y moscas, no con microorganismos.',
    'Miller y Urey estudiaron la formación de moléculas orgánicas, no los microbios.',
    'Oparin propuso los coacervados; no refutó la generación espontánea.',
  ]),
  q('bio-ov-02', `${OV}-1`, D, 2, 'La teoría quimiosintética de Oparin y Haldane propone que la vida se originó ____.', ['por evolución química de moléculas inorgánicas en la Tierra primitiva', 'a partir de esporas llegadas en meteoritos', 'de la materia en descomposición, de forma espontánea', 'por la acción de un ser superior'], 0, [
    'Correcto: de moléculas inorgánicas se formaron orgánicas y luego estructuras cada vez más complejas.',
    'Eso propone la panspermia de Arrhenius.',
    'Eso propone la generación espontánea, ya refutada.',
    'Eso propone el creacionismo, que no se puede comprobar con experimentos.',
  ], {formato: 'completamiento'}),
  q('bio-ov-03', `${OV}-1`, D, 2, 'Relaciona a cada científico con su aporte.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1a, 2d, 3b, 4c'], 0, [
    'Correcto: Redi con la carne, Pasteur con los matraces, Miller y Urey con los aminoácidos y Margulis con la endosimbiosis.',
    'Redi usó frascos con carne; los matraces de cuello de cisne son de Pasteur.',
    'Miller y Urey obtuvieron aminoácidos; la endosimbiosis es de Margulis.',
    'Redi no obtuvo aminoácidos: tapó frascos con carne.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Redi', 'Pasteur', 'Miller y Urey', 'Lynn Margulis'], derecha: ['Obtuvieron aminoácidos con chispas eléctricas', 'Frascos tapados con carne', 'Mitocondrias y cloroplastos fueron bacterias', 'Matraces de cuello de cisne']}, solucion: [1, 3, 0, 2]}),
  q('bio-ov-04', `${OV}-1`, PP, 1, 'La panspermia propone que la vida ____.', ['llegó a la Tierra desde el espacio', 'surgió de la materia en descomposición', 'se formó por evolución química en el mar primitivo', 'fue creada por un ser superior'], 0, [
    'Correcto: Arrhenius propuso que llegó en meteoritos o polvo cósmico.',
    'Eso es la generación espontánea.',
    'Eso es la teoría quimiosintética.',
    'Eso es el creacionismo.',
  ], {formato: 'completamiento'}),
  q('bio-ov-05', `${OV}-1`, PP, 2, 'En el experimento de Miller y Urey, a partir de gases y chispas eléctricas, se obtuvieron ____.', ['aminoácidos', 'células completas', 'bacterias', 'moléculas de ADN funcionales'], 0, [
    'Correcto: moléculas orgánicas sencillas, como los aminoácidos de las proteínas.',
    'No se formaron células: solo moléculas orgánicas.',
    'No aparecieron seres vivos; el aparato estaba cerrado y estéril.',
    'No se obtuvo ADN funcional; solo moléculas sencillas.',
  ], {formato: 'completamiento'}),
  q('bio-ov-06', `${OV}-1`, PP, 2, 'Ordena los pasos de la evolución química según Oparin.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: gases inorgánicos, moléculas orgánicas simples, coacervados y primeras células.',
    'Primero estaban los gases inorgánicos de la atmósfera primitiva.',
    'Los coacervados se forman a partir de moléculas orgánicas, no antes.',
    'Las primeras células son el final del proceso.',
  ], {formato: 'ordenamiento', elementos: ['Moléculas orgánicas simples, como aminoácidos', 'Primeras células procariotas', 'Gases inorgánicos de la atmósfera primitiva', 'Coacervados'], solucion: [2, 0, 3, 1]}),
  q('bio-ov-07', `${OV}-1`, PP, 3, '¿Cuáles son pruebas de la teoría endosimbiótica?', ['1, 2 y 3', '1, 2 y 4', '2, 3 y 4', '1 y 4'], 0, [
    'Correcto: ADN propio, doble membrana y división como las bacterias.',
    'Las células procariotas no tienen mitocondrias ni cloroplastos.',
    'La 4 es falsa: las procariotas no tienen esos organelos.',
    'Faltan la doble membrana y la división por fisión, que también son pruebas.',
  ], {formato: 'seleccion', elementos: ['Mitocondrias y cloroplastos tienen ADN propio y circular', 'Tienen doble membrana', 'Se dividen por fisión, como las bacterias', 'Están en todas las células procariotas'], solucion: [0, 1, 2]}),
  q('bio-ov-08', `${OV}-1`, PP, 2, 'La atmósfera de la Tierra primitiva se diferenciaba de la actual porque casi no tenía ____.', ['oxígeno libre', 'vapor de agua', 'metano', 'hidrógeno'], 0, [
    'Correcto: el oxígeno libre apareció después, con la fotosíntesis de las cianobacterias.',
    'Había mucho vapor de agua, de los volcanes.',
    'El metano formaba parte de esa atmósfera.',
    'El hidrógeno también estaba presente.',
  ], {formato: 'completamiento'}),
  q('bio-ov-09', `${OV}-1`, PP, 1, 'Un estudiante afirma que los gusanos nacen de la basura. ¿Qué experimento histórico sirve para mostrarle que no es así?', ['El de Redi con frascos de carne tapados y destapados', 'El de Miller y Urey con chispas eléctricas', 'El de Oparin con coacervados', 'El de Margulis con mitocondrias'], 0, [
    'Correcto: en los frascos tapados no aparecieron larvas porque las moscas no pudieron poner huevos.',
    'Ese experimento trata de la formación de moléculas orgánicas.',
    'Los coacervados explican el paso de las moléculas a las células.',
    'Margulis explicó el origen de los organelos, no el de los gusanos.',
  ]),
  q('bio-ov-10', `${OV}-1`, PP, 3, 'La hipótesis del mundo de ARN se apoya en que el ARN ____.', ['puede guardar información y acelerar reacciones', 'es más estable que el ADN', 'solo existe en los virus', 'forma la membrana de las células'], 0, [
    'Correcto: algunas moléculas de ARN (ribozimas) catalizan reacciones y además llevan información.',
    'El ARN es menos estable que el ADN.',
    'El ARN está en todas las células, no solo en los virus.',
    'La membrana la forman los fosfolípidos.',
  ], {formato: 'completamiento'}),

  // ── Biomoléculas: carbohidratos
  q('bio-bm-01', `${BM}-1`, D, 1, '¿Cuál es el polisacárido de reserva de los animales?', ['Glucógeno', 'Almidón', 'Celulosa', 'Sacarosa'], 0, [
    'Correcto: se guarda en el hígado y los músculos.',
    'El almidón es la reserva de las plantas.',
    'La celulosa es estructural, en la pared de las células vegetales.',
    'La sacarosa es un disacárido.',
  ]),
  q('bio-bm-02', `${BM}-1`, PP, 2, 'La sacarosa, el azúcar de mesa, está formada por ____.', ['glucosa y fructosa', 'glucosa y galactosa', 'dos glucosas', 'fructosa y galactosa'], 0, [
    'Correcto: un disacárido de glucosa y fructosa.',
    'Glucosa y galactosa forman la lactosa.',
    'Dos glucosas forman la maltosa.',
    'Esa combinación no forma ninguno de los disacáridos comunes.',
  ], {formato: 'completamiento'}),
  q('bio-bm-03', `${BM}-1`, PP, 2, 'Relaciona cada polisacárido con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: almidón y glucógeno son reservas; celulosa y quitina, estructuras.',
    'El almidón es la reserva vegetal; el glucógeno, la animal.',
    'La celulosa está en la pared vegetal; la quitina, en el exoesqueleto.',
    'El glucógeno no forma paredes: es reserva animal.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Almidón', 'Glucógeno', 'Celulosa', 'Quitina'], derecha: ['Reserva de energía en los animales', 'Exoesqueleto de los artrópodos', 'Reserva de energía en las plantas', 'Pared de las células vegetales']}, solucion: [2, 0, 3, 1]}),
  q('bio-bm-04', `${BM}-1`, PP, 2, '¿Cuáles son monosacáridos?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: glucosa, fructosa y ribosa tienen una sola unidad de azúcar.',
    'La sacarosa es un disacárido.',
    'La sacarosa no es monosacárido: es glucosa más fructosa.',
    'Falta la fructosa y sobra la sacarosa.',
  ], {formato: 'seleccion', elementos: ['Glucosa', 'Sacarosa', 'Fructosa', 'Ribosa'], solucion: [0, 2, 3]}),

  // ── Biomoléculas: lípidos
  q('bio-bm-05', `${BM}-2`, D, 2, '¿Qué lípidos forman la bicapa de las membranas celulares?', ['Los fosfolípidos', 'Los triglicéridos', 'Las ceras', 'Los terpenos'], 0, [
    'Correcto: su cabeza atrae el agua y sus colas la repelen, por eso se ordenan en dos capas.',
    'Los triglicéridos son reserva de energía.',
    'Las ceras impermeabilizan superficies.',
    'Los terpenos forman pigmentos y vitaminas, no la bicapa.',
  ]),
  q('bio-bm-06', `${BM}-2`, PP, 2, 'La manteca es sólida a temperatura ambiente porque tiene sobre todo ácidos grasos ____.', ['saturados', 'insaturados', 'esteroides', 'aminoácidos'], 0, [
    'Correcto: sin dobles enlaces, sus cadenas se empaquetan y quedan sólidas.',
    'Los insaturados forman aceites líquidos.',
    'Los esteroides no son ácidos grasos.',
    'Los aminoácidos forman proteínas.',
  ], {formato: 'completamiento'}),
  q('bio-bm-07', `${BM}-2`, PP, 3, 'Al hervir sebo con lejía se obtiene jabón, pero con colesterol no. Esto ocurre porque el colesterol ____.', ['no tiene ácidos grasos', 'es un carbohidrato', 'es soluble en agua', 'tiene demasiados ácidos grasos'], 0, [
    'Correcto: es un esteroide, un lípido insaponificable.',
    'El colesterol es un lípido.',
    'No se disuelve en agua, como todos los lípidos.',
    'No tiene ningún ácido graso.',
  ], {formato: 'completamiento'}),
  q('bio-bm-08', `${BM}-2`, PP, 2, '¿Cuáles son esteroides?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: colesterol, testosterona y cortisol tienen cuatro anillos de carbono.',
    'La cera de abeja no es un esteroide.',
    'Sobra la cera y falta el colesterol.',
    'La cera no es esteroide y faltan la testosterona y el cortisol.',
  ], {formato: 'seleccion', elementos: ['Colesterol', 'Testosterona', 'Cera de abeja', 'Cortisol'], solucion: [0, 1, 3]}),

  // ── Biomoléculas: proteínas
  q('bio-bm-09', `${BM}-3`, D, 1, 'Las proteínas están formadas por ____ unidos por enlaces peptídicos.', ['aminoácidos', 'monosacáridos', 'ácidos grasos', 'nucleótidos'], 0, [
    'Correcto: hay 20 aminoácidos distintos.',
    'Los monosacáridos forman los carbohidratos.',
    'Los ácidos grasos forman muchos lípidos.',
    'Los nucleótidos forman los ácidos nucleicos.',
  ], {formato: 'completamiento'}),
  q('bio-bm-10', `${BM}-3`, PP, 2, 'Ordena los niveles de estructura de una proteína, del más simple al más complejo.', ['2, 4, 1, 3', '2, 1, 4, 3', '4, 2, 1, 3', '2, 4, 3, 1'], 0, [
    'Correcto: primaria, secundaria, terciaria y cuaternaria.',
    'La secundaria va antes de la terciaria.',
    'La primaria, la secuencia de aminoácidos, es la base.',
    'La cuaternaria, con varias cadenas, es la más compleja.',
  ], {formato: 'ordenamiento', elementos: ['Terciaria', 'Primaria', 'Cuaternaria', 'Secundaria'], solucion: [1, 3, 0, 2]}),
  q('bio-bm-11', `${BM}-3`, PP, 2, 'Cuando una proteína se desnaturaliza por el calor, pierde ____.', ['su forma, pero no su secuencia de aminoácidos', 'sus aminoácidos', 'su nitrógeno', 'sus enlaces peptídicos'], 0, [
    'Correcto: se rompen los enlaces que mantienen su forma; la cadena de aminoácidos sigue igual.',
    'Los aminoácidos siguen en la cadena.',
    'Los átomos no se pierden.',
    'Los enlaces peptídicos no se rompen al desnaturalizarse.',
  ], {formato: 'completamiento'}),
  q('bio-bm-12', `${BM}-3`, PP, 2, 'Relaciona cada proteína con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: hemoglobina-transporte, anticuerpo-defensa, insulina-hormonal, queratina-estructural.',
    'La hemoglobina transporta oxígeno; los anticuerpos defienden.',
    'La insulina regula la glucosa; la queratina forma el pelo.',
    'Los anticuerpos defienden; la insulina regula la glucosa.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Hemoglobina', 'Anticuerpo', 'Insulina', 'Queratina'], derecha: ['Regula la glucosa de la sangre', 'Transporta el oxígeno', 'Forma el pelo y las uñas', 'Reconoce a los microbios']}, solucion: [1, 3, 0, 2]}),

  // ── Biomoléculas: vitaminas
  q('bio-bm-13', `${BM}-4`, PP, 1, '¿Cuál de estas vitaminas es liposoluble?', ['Vitamina D', 'Vitamina C', 'Vitamina B1', 'Vitamina B12'], 0, [
    'Correcto: A, D, E y K se disuelven en grasa.',
    'La vitamina C es hidrosoluble.',
    'Las del complejo B son hidrosolubles.',
    'La B12 es hidrosoluble, aunque el hígado guarda una reserva.',
  ]),
  q('bio-bm-14', `${BM}-4`, PP, 1, 'La falta de vitamina C produce ____.', ['escorbuto', 'raquitismo', 'ceguera nocturna', 'beriberi'], 0, [
    'Correcto: sin vitamina C falla el colágeno de las encías, la piel y los vasos.',
    'El raquitismo es por falta de vitamina D.',
    'La ceguera nocturna es por falta de vitamina A.',
    'El beriberi es por falta de vitamina B1.',
  ], {formato: 'completamiento'}),
  q('bio-bm-15', `${BM}-4`, PP, 2, 'Relaciona cada vitamina con la enfermedad que causa su falta.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: A-ceguera nocturna, D-raquitismo, C-escorbuto, B1-beriberi.',
    'La falta de A causa ceguera nocturna; la de D, raquitismo.',
    'La falta de C causa escorbuto; la de B1, beriberi.',
    'La falta de D causa raquitismo, no escorbuto.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Vitamina A', 'Vitamina D', 'Vitamina C', 'Vitamina B1'], derecha: ['Raquitismo', 'Beriberi', 'Ceguera nocturna', 'Escorbuto']}, solucion: [2, 0, 3, 1]}),

  // ── Proceso evolutivo: teorías
  q('bio-pe-01', `${PE}-1`, D, 2, 'Según Darwin, el motor de la evolución es ____.', ['la selección natural de variaciones que ya existen', 'el uso y desuso de los órganos', 'la herencia de los caracteres adquiridos en vida', 'las catástrofes que extinguen especies'], 0, [
    'Correcto: el ambiente favorece a los individuos con variaciones ventajosas.',
    'El uso y desuso es idea de Lamarck.',
    'La herencia de lo adquirido es de Lamarck y hoy está rechazada.',
    'Las catástrofes son la explicación de Cuvier.',
  ], {formato: 'completamiento'}),
  q('bio-pe-02', `${PE}-1`, PP, 2, 'El brazo humano y el ala del murciélago tienen los mismos huesos y distinta función. Son órganos ____.', ['homólogos', 'análogos', 'vestigiales', 'fósiles'], 0, [
    'Correcto: tienen el mismo origen y son prueba de un antepasado común.',
    'Los análogos tienen la misma función y distinto origen.',
    'Los vestigiales casi no tienen función.',
    'Los fósiles son restos de organismos antiguos.',
  ], {formato: 'completamiento'}),
  q('bio-pe-03', `${PE}-1`, PP, 2, 'Relaciona a cada autor con su idea.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: Lamarck-uso y desuso, Darwin-selección natural, Cuvier-catastrofismo, Gould y Eldredge-equilibrio puntuado.',
    'La selección natural es de Darwin, no de Lamarck.',
    'El catastrofismo es de Cuvier.',
    'Darwin propuso la selección natural, no el catastrofismo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Lamarck', 'Darwin', 'Cuvier', 'Gould y Eldredge'], derecha: ['Catastrofismo', 'Uso y desuso', 'Equilibrio puntuado', 'Selección natural']}, solucion: [1, 3, 0, 2]}),
  q('bio-pe-04', `${PE}-1`, PP, 2, 'Un estudiante explica: «los pinzones desarrollaron picos fuertes porque necesitaban romper semillas duras». Su explicación corresponde a la teoría de ____.', ['Lamarck', 'Darwin', 'Cuvier', 'la sintética'], 0, [
    'Correcto: supone que la necesidad provoca el cambio, como el uso y desuso.',
    'Darwin diría que ya había pinzones de pico fuerte y la selección los favoreció.',
    'Cuvier era fijista: no aceptaba que las especies cambiaran.',
    'La teoría sintética se basa en mutaciones al azar y selección natural.',
  ], {formato: 'completamiento'}),
  q('bio-pe-05', `${PE}-1`, PP, 2, '¿Cuáles son pruebas de la evolución?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: fósiles, órganos homólogos y semejanzas en el ADN.',
    'La herencia de lo adquirido es una idea rechazada, no una prueba.',
    'Sobra la herencia de lo adquirido y falta el registro fósil.',
    'La herencia de lo adquirido no es prueba y faltan los homólogos y el ADN.',
  ], {formato: 'seleccion', elementos: ['El registro fósil', 'Los órganos homólogos', 'La herencia de los caracteres adquiridos', 'Las semejanzas en el ADN'], solucion: [0, 1, 3]}),

  // ── Proceso evolutivo: especiación
  q('bio-pe-06', `${PE}-2`, D, 1, 'Cuando una barrera geográfica divide una población y los grupos terminan siendo especies distintas, la especiación es ____.', ['alopátrica', 'simpátrica', 'artificial', 'convergente'], 0, [
    'Correcto: «alo» significa otro; los grupos viven en lugares distintos.',
    'La simpátrica ocurre en el mismo lugar.',
    'La selección artificial la hace el ser humano.',
    'La convergencia produce órganos análogos, no especies por separación.',
  ], {formato: 'completamiento'}),
  q('bio-pe-07', `${PE}-2`, D, 2, 'La mula, cruce de yegua y burro, no puede reproducirse. Es un ejemplo de ____.', ['esterilidad del híbrido', 'aislamiento temporal', 'aislamiento etológico', 'especiación simpátrica'], 0, [
    'Correcto: el cruce ocurre, pero el híbrido es estéril; caballo y burro siguen siendo especies distintas.',
    'El aislamiento temporal impide el cruce por épocas distintas.',
    'El etológico impide el cruce por cortejos distintos.',
    'La mula no es una especie nueva: es estéril.',
  ], {formato: 'completamiento'}),
  q('bio-pe-08', `${PE}-2`, PP, 2, 'La especiación simpátrica es frecuente en las plantas por ____.', ['la poliploidía', 'las cordilleras', 'la selección artificial', 'la deriva de los continentes'], 0, [
    'Correcto: al duplicarse los cromosomas, la nueva planta ya no se cruza con la original.',
    'Una cordillera es una barrera geográfica: sería alopátrica.',
    'La selección artificial no forma especies simpátricas.',
    'La deriva continental separa poblaciones: sería alopátrica.',
  ], {formato: 'completamiento'}),
  q('bio-pe-09', `${PE}-2`, PP, 2, 'Relaciona cada barrera con su ejemplo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: temporal-épocas, etológica-cortejo, mecánica-órganos, híbrido estéril-mula.',
    'Las épocas distintas son aislamiento temporal.',
    'Los órganos que no encajan son aislamiento mecánico.',
    'El cortejo distinto es aislamiento etológico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Aislamiento temporal', 'Aislamiento etológico', 'Aislamiento mecánico', 'Esterilidad del híbrido'], derecha: ['Sus cortejos no se reconocen', 'La mula no puede reproducirse', 'Florecen en meses distintos', 'Sus órganos reproductores no encajan']}, solucion: [2, 0, 3, 1]}),
  q('bio-pe-10', `${PE}-2`, PP, 2, 'Ordena los pasos de la especiación alopátrica.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: una población, la barrera, los cambios por separado y ya no se cruzan.',
    'Primero la población vive en un solo territorio.',
    'La barrera aparece antes de que los grupos cambien.',
    'Que ya no puedan cruzarse es el final del proceso.',
  ], {formato: 'ordenamiento', elementos: ['Cada grupo acumula cambios distintos', 'Una población ocupa un solo territorio', 'Aunque se reencuentren, ya no se cruzan', 'Una barrera geográfica la divide'], solucion: [1, 3, 0, 2]}),
];
