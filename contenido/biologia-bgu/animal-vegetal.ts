import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Biología animal y vegetal»: Fisiología animal y Fisiología vegetal
// (ficha 4.2.1, pág. 7). Lo revisa el docente experto.

export const LECCIONES_ANIMAL_VEGETAL: Record<string, TemaAbierto> = {
  'bio-fisiologia-animal': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 9, 4: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un tejido es un grupo de células parecidas que cumplen juntas una función. En los animales hay cuatro tejidos básicos; combinados forman los órganos, como el corazón, que tiene los cuatro.'},
        {
          tipo: 'puntos',
          titulo: 'Los cuatro tejidos',
          puntos: [
            'Epitelial: células muy juntas que cubren superficies y forman glándulas.',
            'Conectivo: células separadas por mucha matriz; une y sostiene, como el hueso, el cartílago, la sangre y la grasa.',
            'Muscular: células alargadas que se contraen y producen movimiento.',
            'Nervioso: neuronas que transmiten impulsos y células gliales que las sostienen.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los tipos de músculo',
          puntos: [
            'Esquelético: estriado y voluntario; mueve los huesos.',
            'Cardíaco: estriado e involuntario; solo en el corazón.',
            'Liso: sin estrías e involuntario; en el estómago, los intestinos y los vasos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tejido epitelial y conectivo',
          columnas: ['Epitelial', 'Conectivo'],
          filas: [
            {aspecto: 'Las células', a: 'Muy juntas, casi sin espacio.', b: 'Separadas por mucha matriz.'},
            {aspecto: 'Para qué sirve', a: 'Cubrir, proteger y secretar.', b: 'Unir, sostener y transportar.'},
            {aspecto: 'Dónde está', a: 'En la piel y el revestimiento del intestino.', b: 'En el hueso, el cartílago, la sangre y la grasa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La sangre también es un tejido',
          situacion: 'Un estudiante pregunta cómo la sangre, que es líquida, puede ser un tejido. ¿Qué le respondes?',
          explicacion: 'Un tejido es un grupo de células con un origen y una función comunes. La sangre tiene células (glóbulos rojos, glóbulos blancos y plaquetas) en una matriz líquida, el plasma. Por eso es un tejido conectivo, igual que el hueso, aunque su matriz sea líquida.',
        },
        {tipo: 'clave', texto: 'Epitelial: cubre y secreta. Conectivo: une y sostiene (incluye la sangre). Muscular: se contrae (esquelético, cardíaco y liso). Nervioso: transmite impulsos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los animales son heterótrofos: deben digerir el alimento, es decir, romperlo en moléculas pequeñas que puedan absorber. Según dónde ocurre, la digestión puede ser dentro de las células, fuera de ellas o de las dos formas.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de digestión',
          puntos: [
            'Intracelular: ocurre dentro de la célula, en vacuolas digestivas; esponjas y protozoos.',
            'Extracelular: ocurre en una cavidad o tubo digestivo, con enzimas; la mayoría de los animales.',
            'Mixta: empieza en una cavidad y termina dentro de las células, como en los cnidarios.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tubo digestivo incompleto y completo',
          columnas: ['Incompleto', 'Completo'],
          filas: [
            {aspecto: 'Aberturas', a: 'Una sola, que hace de boca y ano.', b: 'Dos: boca y ano.'},
            {aspecto: 'Animales', a: 'Cnidarios y platelmintos.', b: 'Nematodos, anélidos, artrópodos y vertebrados.'},
            {aspecto: 'Ventaja', a: 'Es más simple.', b: 'El alimento avanza en un sentido y se digiere por etapas.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Adaptaciones a la dieta',
          puntos: [
            'Rumiantes: estómago de cuatro cavidades con bacterias que digieren la celulosa.',
            'Aves: buche que guarda el alimento y molleja que lo tritura.',
            'Carnívoros: intestino corto y colmillos para desgarrar.',
            'Herbívoros: intestino largo para digerir los vegetales.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La vaca que rumia',
          situacion: 'Una vaca pasa horas masticando aunque no esté comiendo pasto nuevo. ¿Qué está haciendo?',
          explicacion: 'Está rumiando: regresa a la boca el alimento guardado en el rumen para masticarlo otra vez. En el rumen viven bacterias que digieren la celulosa, que la vaca no puede digerir sola. Después el alimento pasa al retículo, al omaso y al abomaso, el estómago verdadero.',
        },
        {tipo: 'clave', texto: 'Intracelular: en vacuolas (esponjas, protozoos). Extracelular: en un tubo digestivo. Mixta: las dos (cnidarios). Los rumiantes digieren la celulosa gracias a las bacterias del rumen.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Respirar es intercambiar gases: entra oxígeno para la respiración celular y sale dióxido de carbono. Todas las superficies respiratorias son finas, húmedas y tienen mucha área; cambian según el animal viva en el agua o en el aire.'},
        {
          tipo: 'puntos',
          titulo: 'Tipos de respiración',
          puntos: [
            'Cutánea: a través de la piel húmeda; lombrices y anfibios.',
            'Traqueal: tubos que llevan el aire directo a las células; insectos.',
            'Branquial: branquias que toman el oxígeno disuelto en el agua; peces, moluscos y crustáceos.',
            'Pulmonar: pulmones; reptiles, aves, mamíferos y anfibios adultos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Branquias y pulmones',
          columnas: ['Branquias', 'Pulmones'],
          filas: [
            {aspecto: 'Medio', a: 'Agua.', b: 'Aire.'},
            {aspecto: 'Estructura', a: 'Láminas finas muy irrigadas.', b: 'Alvéolos o sacos con mucha superficie.'},
            {aspecto: 'Animales', a: 'Peces y renacuajos.', b: 'Mamíferos, aves y reptiles.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La rana bajo el agua',
          situacion: 'Una rana puede pasar mucho tiempo sumergida en agua fría sin salir a respirar. ¿Cómo obtiene el oxígeno?',
          explicacion: 'Además de los pulmones, la rana respira por la piel, que es fina, húmeda y tiene muchos vasos sanguíneos. El oxígeno del agua pasa por difusión a la sangre. En agua fría su metabolismo es lento y ese oxígeno le alcanza.',
        },
        {tipo: 'clave', texto: 'Cutánea (lombrices, anfibios), traqueal (insectos), branquial (peces) y pulmonar (vertebrados terrestres). Las aves tienen sacos aéreos que hacen circular el aire en un solo sentido.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El sistema circulatorio lleva oxígeno, nutrientes y desechos por el cuerpo. Puede ser abierto o cerrado, y en los vertebrados el corazón tiene más cavidades a medida que el metabolismo es más alto.'},
        {
          tipo: 'comparacion',
          titulo: 'Circulación abierta y cerrada',
          columnas: ['Abierta', 'Cerrada'],
          filas: [
            {aspecto: 'Recorrido', a: 'El líquido sale de los vasos y baña los órganos.', b: 'La sangre siempre va dentro de vasos.'},
            {aspecto: 'Líquido', a: 'Hemolinfa.', b: 'Sangre.'},
            {aspecto: 'Animales', a: 'Artrópodos y la mayoría de los moluscos.', b: 'Anélidos, pulpos y calamares, y vertebrados.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El corazón de los vertebrados',
          puntos: [
            'Peces: dos cavidades y circulación simple.',
            'Anfibios: tres cavidades (dos aurículas y un ventrículo); circulación doble e incompleta.',
            'Reptiles: tres cavidades con el ventrículo parcialmente dividido; los cocodrilos tienen cuatro.',
            'Aves y mamíferos: cuatro cavidades; circulación doble y completa.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las palabras clave',
          puntos: [
            'Circulación simple: la sangre pasa una vez por el corazón en cada vuelta.',
            'Circulación doble: pasa dos veces, por el circuito pulmonar y por el general.',
            'Circulación completa: la sangre con oxígeno y la sin oxígeno nunca se mezclan.',
            'Circulación incompleta: las dos sangres se mezclan en el ventrículo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El corazón del colibrí',
          situacion: 'Un colibrí bate sus alas decenas de veces por segundo y mantiene su cuerpo caliente. ¿Qué ventaja le da su corazón de cuatro cavidades?',
          explicacion: 'Con cuatro cavidades, la sangre con oxígeno y la sin oxígeno no se mezclan: la circulación es doble y completa. Así llega a los músculos sangre con todo el oxígeno posible. Esa energía sostiene su metabolismo alto y su temperatura constante.',
        },
        {tipo: 'clave', texto: 'Abierta: hemolinfa fuera de los vasos (artrópodos). Cerrada: sangre en vasos. Peces: simple. Anfibios: doble e incompleta. Aves y mamíferos: doble y completa.'},
      ],
    },
  },

  'bio-fisiologia-vegetal': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 10, 4: 9, 5: 10, 6: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las plantas tienen tejidos especializados para crecer, protegerse, fabricar y guardar alimento, sostenerse y transportar agua y azúcares. Los meristemos son los únicos tejidos que siguen dividiéndose toda la vida: por eso una planta puede crecer mientras vive.'},
        {
          tipo: 'puntos',
          titulo: 'Los tejidos vegetales',
          puntos: [
            'Meristemos: tejidos de crecimiento; los apicales alargan y el cámbium engrosa.',
            'Epidermis: cubre la planta joven; tiene cutícula y estomas.',
            'Parénquima: fabrica y guarda alimento; el clorofílico hace la fotosíntesis.',
            'Colénquima: sostén flexible en tallos y hojas jóvenes.',
            'Esclerénquima: sostén rígido, con fibras de paredes gruesas.',
            'Súber o corcho: protege tallos y raíces viejos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los tejidos conductores',
          columnas: ['Xilema', 'Floema'],
          filas: [
            {aspecto: 'Qué transporta', a: 'Agua y sales minerales (savia bruta).', b: 'Azúcares de la fotosíntesis (savia elaborada).'},
            {aspecto: 'Dirección', a: 'De la raíz hacia las hojas.', b: 'De las hojas al resto de la planta.'},
            {aspecto: 'Sus células', a: 'Muertas, con paredes reforzadas de lignina.', b: 'Vivas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los anillos del tronco',
          situacion: 'Al cortar el tronco de un pino de un clima con estaciones se ven anillos. ¿Qué tejido los forma y qué indican?',
          explicacion: 'Los forma el cámbium, un meristemo lateral que cada año produce xilema nuevo hacia adentro. En la temporada de crecimiento rápido el xilema es claro y en la lenta, oscuro. Cada par de bandas suele indicar un año de vida.',
        },
        {tipo: 'clave', texto: 'Meristemos: crecimiento. Epidermis y súber: protección. Parénquima: fotosíntesis y reserva. Colénquima y esclerénquima: sostén. Xilema: savia bruta hacia arriba; floema: savia elaborada.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las plantas con flores tienen órganos vegetativos, que mantienen viva a la planta (raíz, tallo y hoja), y órganos reproductores (flor, fruto y semilla). Muchos se modifican para guardar reservas o para reproducirse sin semillas.'},
        {
          tipo: 'puntos',
          titulo: 'Los órganos de la planta',
          puntos: [
            'Raíz: fija la planta y absorbe agua y sales por sus pelos absorbentes.',
            'Tallo: sostiene la planta y conduce la savia.',
            'Hoja: hace la fotosíntesis y regula el agua con sus estomas.',
            'Flor: es el órgano de la reproducción sexual.',
            'Fruto: protege las semillas y ayuda a dispersarlas.',
            'Semilla: contiene el embrión y su reserva de alimento.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Tallos y raíces que guardan reservas',
          puntos: [
            'Tubérculo: tallo subterráneo engrosado, como la papa.',
            'Rizoma: tallo horizontal bajo tierra, como el jengibre.',
            'Estolón: tallo que corre sobre el suelo y echa raíces, como en la frutilla.',
            'Raíz tuberosa: raíz engrosada con reservas, como la yuca y la zanahoria.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Raíz y tallo',
          columnas: ['Raíz', 'Tallo'],
          filas: [
            {aspecto: 'Yemas', a: 'No tiene.', b: 'Sí: de ellas brotan hojas y ramas.'},
            {aspecto: 'Clorofila', a: 'No la forma.', b: 'Puede formarla si le da la luz.'},
            {aspecto: 'Función principal', a: 'Fijar y absorber.', b: 'Sostener y conducir.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿La papa es raíz o tallo?',
          situacion: 'Un estudiante dice que la papa es una raíz porque crece bajo tierra. ¿Cómo demuestras que es un tallo?',
          explicacion: 'La papa tiene «ojos», que son yemas: de ellos brotan tallos y hojas nuevas. Las raíces no tienen yemas. Además, si la papa queda expuesta a la luz se pone verde porque forma clorofila. Es un tallo subterráneo modificado: un tubérculo.',
        },
        {tipo: 'clave', texto: 'Raíz: fija y absorbe. Tallo: sostiene y conduce. Hoja: fotosíntesis. La papa es un tallo (tubérculo); la yuca y la zanahoria son raíces.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La fotosíntesis transforma la energía de la luz en energía química. Ocurre en los cloroplastos: con dióxido de carbono y agua, la planta forma glucosa y libera oxígeno. La ecuación general es 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.'},
        {
          tipo: 'comparacion',
          titulo: 'Las dos fases',
          columnas: ['Fase luminosa', 'Ciclo de Calvin'],
          filas: [
            {aspecto: 'Dónde', a: 'En los tilacoides del cloroplasto.', b: 'En el estroma del cloroplasto.'},
            {aspecto: 'Qué necesita', a: 'Luz y agua.', b: 'CO₂, ATP y NADPH.'},
            {aspecto: 'Qué produce', a: 'Oxígeno, ATP y NADPH.', b: 'Glucosa.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De qué depende',
          puntos: [
            'Luz: a más luz, más fotosíntesis, hasta un límite.',
            'Dióxido de carbono: aporta el carbono de la glucosa.',
            'Temperatura: las enzimas trabajan mejor a una temperatura óptima.',
            'Agua: si falta, los estomas se cierran y entra menos CO₂.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿De dónde sale el oxígeno?',
          situacion: 'En la fotosíntesis la planta toma CO₂ y agua, y libera oxígeno. ¿Ese oxígeno viene del CO₂ o del agua?',
          explicacion: 'Viene del agua. En la fase luminosa, la energía de la luz rompe las moléculas de agua y se libera el oxígeno. Se comprobó con agua marcada con un isótopo de oxígeno: el gas liberado tenía la marca. El carbono y el oxígeno del CO₂ terminan en la glucosa.',
        },
        {tipo: 'clave', texto: 'Fase luminosa (tilacoides): la luz rompe el agua, se libera O₂ y se forman ATP y NADPH. Ciclo de Calvin (estroma): con ese ATP y NADPH se fija el CO₂ y se forma glucosa.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Una planta mueve agua desde la raíz hasta hojas que pueden estar a decenas de metros, sin corazón ni bomba. Lo hace aprovechando las propiedades del agua y gastando energía solo en algunos pasos.'},
        {
          tipo: 'comparacion',
          titulo: 'Transporte pasivo y activo en la planta',
          columnas: ['Pasivo', 'Activo'],
          filas: [
            {aspecto: 'Energía', a: 'No gasta ATP.', b: 'Gasta ATP.'},
            {aspecto: 'Ejemplos', a: 'Entrada de agua por ósmosis y su ascenso por el xilema.', b: 'Entrada de sales minerales en la raíz y carga de azúcares en el floema.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo sube el agua',
          puntos: [
            'Transpiración: el agua se evapora por los estomas y «tira» de la columna de agua.',
            'Cohesión: las moléculas de agua se mantienen unidas dentro del xilema.',
            'Adhesión: el agua se pega a las paredes de los vasos.',
            'Presión radicular: la raíz empuja el agua hacia arriba; causa la gutación.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El clavel que se vuelve azul',
          situacion: 'Se pone un clavel blanco en agua con colorante azul. En unas horas los pétalos se tiñen. ¿Por qué tejido subió el colorante y qué fuerza lo hizo subir?',
          explicacion: 'Subió por el xilema, junto con el agua. La fuerza principal es la transpiración: al evaporarse agua por los estomas, la columna de agua sube unida por cohesión. Es transporte pasivo: la planta no gasta energía para subir el agua.',
        },
        {tipo: 'clave', texto: 'El agua sube por el xilema gracias a la transpiración y la cohesión (pasivo). Las sales entran a la raíz y los azúcares se cargan en el floema con gasto de ATP (activo).'},
      ],
      5: [
        {tipo: 'texto', texto: 'Las plantas se reproducen de dos formas. En la asexual, una parte de la planta forma una planta nueva idéntica. En la sexual, se unen gametos y la descendencia es distinta. En las angiospermas, la flor es el órgano de la reproducción sexual.'},
        {
          tipo: 'comparacion',
          titulo: 'Asexual y sexual',
          columnas: ['Asexual', 'Sexual'],
          filas: [
            {aspecto: 'Progenitores', a: 'Uno.', b: 'Dos, o una flor con los dos sexos.'},
            {aspecto: 'Descendencia', a: 'Idéntica a la planta madre: clones.', b: 'Distinta, con variabilidad.'},
            {aspecto: 'Cómo ocurre', a: 'Por esquejes, injertos, estolones o tubérculos.', b: 'Por semillas formadas tras la polinización.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las partes de la flor',
          puntos: [
            'Sépalos: hojas verdes que protegen el botón.',
            'Pétalos: atraen a los polinizadores.',
            'Estambres: parte masculina; la antera produce el polen.',
            'Pistilo: parte femenina; estigma, estilo y ovario con los óvulos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'De la flor al fruto, en orden',
          puntos: [
            'Polinización: el polen llega al estigma.',
            'Tubo polínico: crece por el estilo hasta el óvulo.',
            'Doble fecundación: un núcleo forma el cigoto y otro, el endospermo.',
            'Fruto: el ovario se convierte en fruto y los óvulos en semillas.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El injerto de durazno',
          situacion: 'Un agricultor de Tungurahua injerta una rama de un durazno de buena fruta sobre un patrón resistente. ¿Qué frutos dará la rama y por qué?',
          explicacion: 'Es reproducción asexual artificial: la rama injertada conserva sus propios genes. Dará los mismos frutos que el árbol del que se tomó. El patrón solo aporta raíces fuertes y resistencia.',
        },
        {tipo: 'clave', texto: 'Asexual: clones (esquejes, injertos, tubérculos). Sexual: polinización, tubo polínico y doble fecundación; el ovario forma el fruto y los óvulos, las semillas.'},
      ],
      6: [
        {tipo: 'texto', texto: 'Las hormonas vegetales, o fitohormonas, son sustancias que la planta produce en pequeñas cantidades y que regulan su crecimiento y su desarrollo. Explican por qué un tallo se dobla hacia la luz o por qué una fruta madura acelera a las demás.'},
        {
          tipo: 'puntos',
          titulo: 'Las hormonas vegetales',
          puntos: [
            'Auxinas: alargan las células, guían el crecimiento hacia la luz y favorecen las raíces de los esquejes.',
            'Giberelinas: alargan los tallos y estimulan la germinación de las semillas.',
            'Citoquininas: estimulan la división celular y retrasan el envejecimiento de las hojas.',
            'Ácido abscísico: cierra los estomas en la sequía y mantiene dormidas las semillas.',
            'Etileno: gas que madura los frutos y provoca la caída de las hojas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Auxinas y etileno',
          columnas: ['Auxinas', 'Etileno'],
          filas: [
            {aspecto: 'Qué estimulan', a: 'El alargamiento de las células y las raíces.', b: 'La maduración de los frutos y la caída de las hojas.'},
            {aspecto: 'Cómo viajan', a: 'Desde el ápice hacia abajo, por los tejidos.', b: 'Es un gas: se difunde por el aire.'},
            {aspecto: 'Uso agrícola', a: 'Enraizar esquejes.', b: 'Madurar frutas cosechadas verdes.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El aguacate y el plátano',
          situacion: 'Para que un aguacate madure más rápido, se guarda en una funda de papel junto con un plátano maduro. ¿Por qué funciona?',
          explicacion: 'El plátano maduro libera etileno, una hormona vegetal que es un gas. Dentro de la funda el etileno se concentra y acelera la maduración del aguacate. Por eso una fruta muy madura apresura a las que están a su lado.',
        },
        {tipo: 'clave', texto: 'Auxinas: crecimiento hacia la luz y raíces. Giberelinas: tallos y germinación. Citoquininas: división celular. Ácido abscísico: cierra estomas. Etileno: madura frutos.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const FA = 'bio-fisiologia-animal';
const FV = 'bio-fisiologia-vegetal';

export const PREGUNTAS_ANIMAL_VEGETAL: Pregunta[] = [
  // ── Tejidos animales
  q('bio-fa-01', `${FA}-1`, D, 1, 'El tejido que cubre las superficies del cuerpo y forma las glándulas es el ____.', ['epitelial', 'conectivo', 'muscular', 'nervioso'], 0, [
    'Correcto: sus células están muy juntas.',
    'El conectivo une y sostiene.',
    'El muscular se contrae.',
    'El nervioso transmite impulsos.',
  ], {formato: 'completamiento'}),
  q('bio-fa-02', `${FA}-1`, PP, 1, 'Relaciona cada tejido con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: epitelial-cubre, conectivo-sostiene, muscular-movimiento, nervioso-impulsos.',
    'El epitelial cubre; el conectivo une y sostiene.',
    'El muscular produce movimiento; el nervioso transmite impulsos.',
    'El conectivo no transmite impulsos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Epitelial', 'Conectivo', 'Muscular', 'Nervioso'], derecha: ['Une y sostiene', 'Transmite impulsos', 'Cubre superficies y secreta', 'Se contrae y produce movimiento']}, solucion: [2, 0, 3, 1]}),
  q('bio-fa-03', `${FA}-1`, PP, 2, '¿Qué tipo de músculo es estriado e involuntario?', ['Cardíaco', 'Esquelético', 'Liso', 'Ninguno'], 0, [
    'Correcto: el del corazón, que late sin que lo decidamos.',
    'El esquelético es estriado pero voluntario.',
    'El liso es involuntario pero no tiene estrías.',
    'El cardíaco cumple las dos condiciones.',
  ]),
  q('bio-fa-04', `${FA}-1`, PP, 2, 'Aunque es líquida, la sangre se clasifica como tejido ____.', ['conectivo', 'epitelial', 'muscular', 'nervioso'], 0, [
    'Correcto: tiene células en una matriz líquida, el plasma.',
    'El epitelial tiene células muy juntas que cubren superficies.',
    'El muscular se contrae.',
    'El nervioso transmite impulsos.',
  ], {formato: 'completamiento'}),

  // ── Digestión
  q('bio-fa-05', `${FA}-2`, D, 1, 'La digestión que ocurre dentro de vacuolas, en el interior de las células, es ____.', ['intracelular', 'extracelular', 'mixta', 'química externa'], 0, [
    'Correcto: es propia de esponjas y protozoos.',
    'La extracelular ocurre en una cavidad digestiva.',
    'La mixta combina las dos.',
    'Ese término no corresponde a un tipo de digestión.',
  ], {formato: 'completamiento'}),
  q('bio-fa-06', `${FA}-2`, PP, 2, '¿Qué animales tienen un tubo digestivo incompleto, con una sola abertura?', ['1 y 2', '1 y 3', '2 y 4', '3 y 4'], 0, [
    'Correcto: la medusa (cnidario) y la planaria (platelminto).',
    'La lombriz de tierra tiene boca y ano.',
    'El ser humano tiene tubo digestivo completo.',
    'Los dos tienen tubo completo.',
  ], {formato: 'seleccion', elementos: ['Medusa', 'Planaria', 'Lombriz de tierra', 'Ser humano'], solucion: [0, 1]}),
  q('bio-fa-07', `${FA}-2`, PP, 2, 'Los rumiantes aprovechan la celulosa del pasto gracias a ____.', ['las bacterias que viven en su rumen', 'sus dientes muy duros', 'una enzima propia que la digiere', 'su intestino corto'], 0, [
    'Correcto: los mamíferos no producen enzimas para digerir la celulosa.',
    'Masticar ayuda, pero no digiere la celulosa.',
    'Ningún mamífero produce esa enzima por sí mismo.',
    'Los herbívoros tienen intestino largo.',
  ], {formato: 'completamiento'}),
  q('bio-fa-08', `${FA}-2`, PP, 3, 'Ordena las cavidades del estómago de un rumiante en el recorrido del alimento.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: rumen, retículo, omaso y abomaso.',
    'El alimento llega primero al rumen.',
    'El retículo va antes del omaso.',
    'El abomaso, el estómago verdadero, es el último.',
  ], {formato: 'ordenamiento', elementos: ['Omaso', 'Rumen', 'Abomaso', 'Retículo'], solucion: [1, 3, 0, 2]}),

  // ── Respiración
  q('bio-fa-09', `${FA}-3`, D, 2, 'Relaciona cada animal con su tipo de respiración.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: lombriz-cutánea, saltamontes-traqueal, pez-branquial, perro-pulmonar.',
    'La lombriz respira por la piel; el saltamontes, por tráqueas.',
    'El pez usa branquias; el perro, pulmones.',
    'El saltamontes respira por tráqueas, no por branquias.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Lombriz de tierra', 'Saltamontes', 'Pez', 'Perro'], derecha: ['Traqueal', 'Pulmonar', 'Cutánea', 'Branquial']}, solucion: [2, 0, 3, 1]}),
  q('bio-fa-10', `${FA}-3`, PP, 2, 'Las branquias permiten respirar bajo el agua porque ____.', ['toman el oxígeno disuelto en el agua', 'separan el hidrógeno del agua', 'guardan aire en su interior', 'no necesitan oxígeno'], 0, [
    'Correcto: sus láminas finas y muy irrigadas absorben ese oxígeno.',
    'No rompen el agua: usan el oxígeno disuelto.',
    'No guardan aire.',
    'Los peces sí necesitan oxígeno.',
  ], {formato: 'completamiento'}),
  q('bio-fa-11', `${FA}-3`, PP, 2, 'En los insectos, el aire llega directamente a las células por ____.', ['tráqueas', 'pulmones', 'branquias', 'la sangre'], 0, [
    'Correcto: una red de tubos que se abre en los espiráculos.',
    'Los insectos no tienen pulmones.',
    'Las branquias son de animales acuáticos.',
    'En los insectos la sangre casi no transporta oxígeno.',
  ], {formato: 'completamiento'}),
  q('bio-fa-12', `${FA}-3`, PP, 3, 'Las aves tienen ____, que hacen circular el aire en un solo sentido por los pulmones.', ['sacos aéreos', 'branquias', 'tráqueas como los insectos', 'alvéolos'], 0, [
    'Correcto: por eso aprovechan muy bien el oxígeno, incluso en vuelo.',
    'Las aves no tienen branquias.',
    'Las tráqueas de los insectos son otro sistema.',
    'Los alvéolos son de los mamíferos.',
  ], {formato: 'completamiento'}),

  // ── Circulación
  q('bio-fa-13', `${FA}-4`, PP, 2, 'En la circulación abierta ____.', ['la hemolinfa sale de los vasos y baña los órganos', 'la sangre siempre va dentro de vasos', 'el corazón tiene cuatro cavidades', 'no hay corazón'], 0, [
    'Correcto: es propia de los artrópodos y la mayoría de los moluscos.',
    'Eso describe la circulación cerrada.',
    'Cuatro cavidades tienen las aves y los mamíferos, que tienen circulación cerrada.',
    'Sí hay un corazón que impulsa la hemolinfa.',
  ], {formato: 'completamiento'}),
  q('bio-fa-14', `${FA}-4`, PP, 2, '¿Qué grupo tiene corazón de tres cavidades y circulación doble e incompleta?', ['Anfibios', 'Peces', 'Aves', 'Mamíferos'], 0, [
    'Correcto: dos aurículas y un ventrículo, donde se mezclan las sangres.',
    'Los peces tienen dos cavidades y circulación simple.',
    'Las aves tienen cuatro cavidades y circulación completa.',
    'Los mamíferos tienen cuatro cavidades y circulación completa.',
  ]),
  q('bio-fa-15', `${FA}-4`, PP, 2, '¿Cuáles tienen circulación doble y completa?', ['1 y 3', '1 y 2', '2 y 4', '3 y 4'], 0, [
    'Correcto: aves y mamíferos, con corazón de cuatro cavidades.',
    'Los peces tienen circulación simple.',
    'Peces y anfibios no tienen circulación completa.',
    'Los anfibios tienen circulación incompleta.',
  ], {formato: 'seleccion', elementos: ['Aves', 'Peces', 'Mamíferos', 'Anfibios'], solucion: [0, 2]}),

  // ── Tejidos vegetales
  q('bio-fv-01', `${FV}-1`, D, 1, 'El tejido que transporta agua y sales minerales desde la raíz es el ____.', ['xilema', 'floema', 'parénquima', 'colénquima'], 0, [
    'Correcto: lleva la savia bruta hacia arriba.',
    'El floema lleva la savia elaborada.',
    'El parénquima fabrica y guarda alimento.',
    'El colénquima da sostén flexible.',
  ], {formato: 'completamiento'}),
  q('bio-fv-02', `${FV}-1`, PP, 1, 'Los meristemos son tejidos ____.', ['de crecimiento, con células que se dividen', 'de sostén rígido', 'que transportan azúcares', 'que protegen los troncos viejos'], 0, [
    'Correcto: permiten que la planta crezca toda su vida.',
    'El sostén rígido es el esclerénquima.',
    'Los azúcares van por el floema.',
    'Eso lo hace el súber o corcho.',
  ], {formato: 'completamiento'}),
  q('bio-fv-03', `${FV}-1`, PP, 2, 'Relaciona cada tejido con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: epidermis-protege con estomas, parénquima clorofílico-fotosíntesis, esclerénquima-sostén rígido, floema-savia elaborada.',
    'La epidermis protege; el parénquima clorofílico hace la fotosíntesis.',
    'El esclerénquima sostiene; el floema lleva azúcares.',
    'El parénquima no da sostén rígido.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Epidermis', 'Parénquima clorofílico', 'Esclerénquima', 'Floema'], derecha: ['Sostén rígido con fibras', 'Cubre la planta y tiene estomas', 'Transporta la savia elaborada', 'Hace la fotosíntesis']}, solucion: [1, 3, 0, 2]}),
  q('bio-fv-04', `${FV}-1`, PP, 2, 'Los anillos que se ven en un tronco los forma ____.', ['el cámbium, al producir xilema cada temporada', 'el floema al morir', 'la epidermis al engrosarse', 'el parénquima de reserva'], 0, [
    'Correcto: es un meristemo lateral que engrosa el tronco.',
    'El floema no forma los anillos.',
    'La epidermis no está en los troncos viejos: la reemplaza el súber.',
    'El parénquima guarda alimento; no forma anillos.',
  ], {formato: 'completamiento'}),

  // ── Estructuras vegetales
  q('bio-fv-05', `${FV}-2`, PP, 2, 'La papa es ____.', ['un tallo subterráneo llamado tubérculo', 'una raíz tuberosa', 'un fruto', 'una semilla'], 0, [
    'Correcto: tiene yemas («ojos») y se pone verde con la luz.',
    'La yuca y la zanahoria son raíces tuberosas; la papa no.',
    'El fruto se forma del ovario de la flor.',
    'La semilla contiene un embrión; la papa no.',
  ], {formato: 'completamiento'}),
  q('bio-fv-06', `${FV}-2`, PP, 1, 'Relaciona cada órgano con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: raíz-absorbe, hoja-fotosíntesis, fruto-protege semillas, semilla-embrión.',
    'La raíz absorbe; la hoja hace la fotosíntesis.',
    'El fruto protege las semillas; la semilla tiene el embrión.',
    'La hoja no contiene el embrión.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Raíz', 'Hoja', 'Fruto', 'Semilla'], derecha: ['Hace la fotosíntesis', 'Contiene el embrión y su reserva', 'Absorbe agua y sales', 'Protege y dispersa las semillas']}, solucion: [2, 0, 3, 1]}),
  q('bio-fv-07', `${FV}-2`, PP, 2, '¿Cuáles son tallos modificados?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: tubérculo, rizoma y estolón son tallos.',
    'La zanahoria es una raíz.',
    'La zanahoria no es un tallo.',
    'La zanahoria es raíz y faltan el rizoma y el estolón.',
  ], {formato: 'seleccion', elementos: ['El tubérculo de la papa', 'El rizoma del jengibre', 'La raíz de la zanahoria', 'El estolón de la frutilla'], solucion: [0, 1, 3]}),

  // ── Fotosíntesis
  q('bio-fv-08', `${FV}-3`, D, 2, '¿De dónde proviene el oxígeno que liberan las plantas en la fotosíntesis?', ['Del agua', 'Del dióxido de carbono', 'De la glucosa', 'Del suelo'], 0, [
    'Correcto: la luz rompe las moléculas de agua en la fase luminosa.',
    'El oxígeno del CO₂ termina en la glucosa.',
    'La glucosa es un producto, no la fuente del oxígeno.',
    'Del suelo la planta toma agua y sales, no oxígeno para liberar.',
  ]),
  q('bio-fv-09', `${FV}-3`, PP, 2, 'El ciclo de Calvin ocurre en ____.', ['el estroma del cloroplasto', 'los tilacoides', 'la mitocondria', 'el núcleo'], 0, [
    'Correcto: ahí se fija el CO₂ y se forma la glucosa.',
    'En los tilacoides ocurre la fase luminosa.',
    'En la mitocondria ocurre la respiración celular.',
    'El núcleo guarda el ADN.',
  ], {formato: 'completamiento'}),
  q('bio-fv-10', `${FV}-3`, PP, 3, 'Ordena los pasos de la fotosíntesis.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: la clorofila capta la luz, se rompe el agua, se fija el CO₂ y se forma glucosa.',
    'Sin luz captada no se rompe el agua.',
    'La fase luminosa va antes del ciclo de Calvin.',
    'La glucosa es el producto final.',
  ], {formato: 'ordenamiento', elementos: ['Se fija el CO₂ en el ciclo de Calvin', 'La clorofila capta la luz', 'Se forma la glucosa', 'Se rompe el agua y se libera oxígeno'], solucion: [1, 3, 0, 2]}),
  q('bio-fv-11', `${FV}-3`, PP, 2, 'La fase luminosa de la fotosíntesis produce ____.', ['oxígeno, ATP y NADPH', 'glucosa', 'dióxido de carbono', 'almidón y agua'], 0, [
    'Correcto: el ATP y el NADPH se usan después en el ciclo de Calvin.',
    'La glucosa se forma en el ciclo de Calvin.',
    'El CO₂ se consume; no se produce.',
    'El almidón se forma después, a partir de la glucosa.',
  ], {formato: 'completamiento'}),

  // ── Transporte en las plantas
  q('bio-fv-12', `${FV}-4`, PP, 2, 'La principal fuerza que hace subir el agua por el xilema es ____.', ['la transpiración en las hojas', 'el latido de un órgano parecido al corazón', 'la gravedad', 'la fotosíntesis de la raíz'], 0, [
    'Correcto: al evaporarse agua por los estomas, la columna sube unida por cohesión.',
    'Las plantas no tienen corazón.',
    'La gravedad empuja hacia abajo.',
    'La raíz no hace fotosíntesis.',
  ], {formato: 'completamiento'}),
  q('bio-fv-13', `${FV}-4`, PP, 2, 'Las sales minerales entran a la raíz en contra de su gradiente. Es un transporte ____.', ['activo, con gasto de ATP', 'pasivo, sin gasto de energía', 'por ósmosis', 'por transpiración'], 0, [
    'Correcto: ir en contra del gradiente necesita energía.',
    'Ir en contra del gradiente no puede ser pasivo.',
    'La ósmosis es el paso del agua.',
    'La transpiración mueve agua, no sales contra su gradiente.',
  ], {formato: 'completamiento'}),
  q('bio-fv-14', `${FV}-4`, PP, 2, 'Relaciona cada fenómeno con su descripción.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: transpiración-evaporación que tira, cohesión-agua unida, adhesión-agua pegada a las paredes, presión radicular-la raíz empuja.',
    'La transpiración es la evaporación por los estomas.',
    'La adhesión es el agua pegada a las paredes; la presión radicular, el empuje de la raíz.',
    'La cohesión une las moléculas de agua entre sí.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Transpiración', 'Cohesión', 'Adhesión', 'Presión radicular'], derecha: ['El agua se pega a las paredes de los vasos', 'Evaporación por los estomas que tira del agua', 'La raíz empuja el agua y causa la gutación', 'Las moléculas de agua se mantienen unidas']}, solucion: [1, 3, 0, 2]}),

  // ── Reproducción de las plantas
  q('bio-fv-15', `${FV}-5`, D, 1, 'Las plantas obtenidas por esquejes son ____.', ['idénticas a la planta madre', 'distintas por la mezcla de genes', 'siempre estériles', 'resultado de la polinización'], 0, [
    'Correcto: es reproducción asexual; no hay mezcla de genes.',
    'La mezcla de genes ocurre en la reproducción sexual.',
    'Pueden reproducirse con normalidad.',
    'Los esquejes no necesitan polinización.',
  ], {formato: 'completamiento'}),
  q('bio-fv-16', `${FV}-5`, PP, 2, 'Ordena los pasos desde la flor hasta el fruto.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: polinización, tubo polínico, doble fecundación y formación del fruto.',
    'Primero el polen debe llegar al estigma.',
    'El tubo polínico crece antes de la fecundación.',
    'El fruto se forma al final.',
  ], {formato: 'ordenamiento', elementos: ['Doble fecundación', 'Polinización', 'Formación del fruto', 'Crecimiento del tubo polínico'], solucion: [1, 3, 0, 2]}),
  q('bio-fv-17', `${FV}-5`, PP, 1, 'Después de la fecundación, el ovario de la flor se convierte en ____.', ['el fruto', 'la semilla', 'el polen', 'el pétalo'], 0, [
    'Correcto: y los óvulos se convierten en semillas.',
    'La semilla se forma a partir del óvulo.',
    'El polen se forma en la antera.',
    'Los pétalos suelen caer después de la fecundación.',
  ], {formato: 'completamiento'}),
  q('bio-fv-18', `${FV}-5`, PP, 2, '¿Cuáles son partes del pistilo?', ['1, 3 y 4', '1, 2 y 3', '2, 4 y 5', '1, 4 y 5'], 0, [
    'Correcto: estigma, estilo y ovario forman la parte femenina.',
    'La antera es parte del estambre.',
    'La antera y el filamento son del estambre.',
    'El filamento es parte del estambre.',
  ], {formato: 'seleccion', elementos: ['Estigma', 'Antera', 'Estilo', 'Ovario', 'Filamento'], solucion: [0, 2, 3]}),

  // ── Hormonas vegetales
  q('bio-fv-19', `${FV}-6`, PP, 1, '¿Qué hormona vegetal acelera la maduración de los frutos?', ['El etileno', 'La auxina', 'La citoquinina', 'La giberelina'], 0, [
    'Correcto: es un gas que liberan las frutas maduras.',
    'La auxina alarga las células y favorece las raíces.',
    'La citoquinina estimula la división celular.',
    'La giberelina alarga los tallos y estimula la germinación.',
  ]),
  q('bio-fv-20', `${FV}-6`, PP, 2, 'En época de sequía, la hormona que hace cerrar los estomas para no perder agua es ____.', ['el ácido abscísico', 'el etileno', 'la auxina', 'la giberelina'], 0, [
    'Correcto: también mantiene dormidas las semillas.',
    'El etileno madura los frutos.',
    'La auxina guía el crecimiento.',
    'La giberelina alarga los tallos.',
  ], {formato: 'completamiento'}),
  q('bio-fv-21', `${FV}-6`, PP, 2, 'Relaciona cada hormona con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: auxina-raíces y luz, giberelina-tallos y germinación, citoquinina-división celular, etileno-maduración.',
    'La auxina favorece las raíces; la giberelina, la germinación.',
    'La citoquinina estimula la división; el etileno, la maduración.',
    'La giberelina no estimula la división celular como función principal.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Auxina', 'Giberelina', 'Citoquinina', 'Etileno'], derecha: ['Alarga los tallos y estimula la germinación', 'Madura los frutos', 'Crecimiento hacia la luz y raíces en esquejes', 'Estimula la división celular']}, solucion: [2, 0, 3, 1]}),
];
