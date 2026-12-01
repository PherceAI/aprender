import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Evolución de los seres vivos»: Clasificación taxonómica y Biomas y
// conservación de la biodiversidad (ficha 4.2.1, pág. 6). Lo revisa el docente experto.

export const LECCIONES_DIVERSIDAD: Record<string, TemaAbierto> = {
  'bio-taxonomia': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 8, 4: 9, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las bacterias son células procariotas: no tienen núcleo ni organelos con membrana, y su ADN es un cromosoma circular libre en el citoplasma. Casi todas tienen una pared de peptidoglucano y se reproducen por fisión binaria. Hoy se agrupan en el dominio Bacteria; en la clasificación de cinco reinos formaban, junto con las arqueas, el reino Monera.'},
        {
          tipo: 'puntos',
          titulo: 'Sus formas',
          puntos: [
            'Cocos: esféricas, como el estreptococo de la faringitis.',
            'Bacilos: en forma de bastón, como la de la tuberculosis.',
            'Espirilos: en espiral rígida.',
            'Vibrios: en forma de coma, como la del cólera.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'La tinción de Gram',
          columnas: ['Gram positivas', 'Gram negativas'],
          filas: [
            {aspecto: 'Pared', a: 'Gruesa capa de peptidoglucano.', b: 'Capa delgada de peptidoglucano y una membrana externa.'},
            {aspecto: 'Color al teñirlas', a: 'Violeta.', b: 'Rosado o rojo.'},
            {aspecto: 'Ejemplos', a: 'Estreptococos y estafilococos.', b: 'Escherichia coli y Salmonella.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo se nutren y respiran',
          puntos: [
            'Autótrofas: fabrican su alimento; las cianobacterias hacen fotosíntesis.',
            'Saprófitas: descomponen materia muerta y reciclan nutrientes.',
            'Parásitas: viven a costa de otro ser vivo y pueden causar enfermedades.',
            'Simbióticas: conviven con beneficio mutuo, como las del intestino o las raíces de las leguminosas.',
            'Aerobias o anaerobias: unas necesitan oxígeno y para otras es tóxico; las facultativas viven con o sin él.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Por qué la penicilina no sirve para todo',
          situacion: 'Un médico explica que la penicilina funciona muy bien contra un estreptococo, pero mucho menos contra Escherichia coli. ¿Qué tiene que ver la pared de cada bacteria?',
          explicacion: 'La penicilina impide que la bacteria construya su pared de peptidoglucano. El estreptococo es Gram positivo: su pared gruesa de peptidoglucano está expuesta. E. coli es Gram negativa: su membrana externa dificulta la entrada del antibiótico.',
        },
        {tipo: 'clave', texto: 'Bacterias: procariotas, sin núcleo, pared de peptidoglucano y fisión binaria. Gram positivas, pared gruesa (violeta); Gram negativas, pared delgada con membrana externa (rosado).'},
      ],
      2: [
        {tipo: 'texto', texto: 'El reino Protista reúne a los eucariotas que no son animales, plantas ni hongos. Es un grupo muy variado: la mayoría son unicelulares y viven en el agua o en lugares húmedos. Se agrupan por su forma de vida en protozoos, algas y protistas fungoides.'},
        {
          tipo: 'puntos',
          titulo: 'Los protozoos y cómo se mueven',
          puntos: [
            'Flagelados: se mueven con flagelos, como Trypanosoma, que causa la enfermedad de Chagas.',
            'Ciliados: se mueven con cilios, como el paramecio.',
            'Rizópodos: se mueven con seudópodos, como la ameba que causa la amebiasis.',
            'Esporozoarios: no se mueven y son parásitos, como Plasmodium, que causa la malaria.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Protozoos y algas',
          columnas: ['Protozoos', 'Algas'],
          filas: [
            {aspecto: 'Nutrición', a: 'Heterótrofos: ingieren alimento.', b: 'Autótrofas: hacen fotosíntesis.'},
            {aspecto: 'Se parecen a', a: 'Los animales.', b: 'Las plantas.'},
            {aspecto: 'Ejemplos', a: 'Ameba, paramecio y Plasmodium.', b: 'Euglena, diatomeas y algas pardas.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Más protistas que conviene conocer',
          puntos: [
            'Diatomeas: algas con caparazón de sílice; son parte clave del plancton.',
            'Dinoflagelados: algas que, al multiplicarse en exceso, causan la marea roja.',
            'Mohos acuáticos: protistas fungoides con pared de celulosa, como el del tizón de la papa.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La lancha de la papa',
          situacion: 'En la Sierra, la «lancha» o tizón tardío destruye cultivos de papa en temporada de lluvias. Muchos creen que lo causa un hongo. ¿Qué es en realidad?',
          explicacion: 'La causa Phytophthora infestans, un moho acuático: un protista fungoide. Se parece a un hongo porque forma filamentos, pero su pared es de celulosa, no de quitina. Por eso se clasifica entre los protistas.',
        },
        {tipo: 'clave', texto: 'Protistas: eucariotas, casi siempre unicelulares. Protozoos (heterótrofos, se clasifican por su movimiento), algas (autótrofas) y protistas fungoides.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los hongos son eucariotas heterótrofos que se alimentan por absorción: sueltan enzimas sobre el alimento y absorben lo ya digerido. Su pared celular es de quitina y guardan energía como glucógeno. Pueden ser unicelulares, como las levaduras, o pluricelulares, formados por hilos llamados hifas que en conjunto forman el micelio. Se reproducen por esporas.'},
        {
          tipo: 'puntos',
          titulo: 'Los grupos principales',
          puntos: [
            'Zigomicetos: mohos de esporas resistentes, como el moho negro del pan.',
            'Ascomicetos: forman sus esporas en sacos llamados ascas; la levadura y Penicillium.',
            'Basidiomicetos: forman sus esporas en basidios; los champiñones, las setas y las royas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Hongos y plantas',
          columnas: ['Hongos', 'Plantas'],
          filas: [
            {aspecto: 'Nutrición', a: 'Heterótrofos, por absorción.', b: 'Autótrofas, por fotosíntesis.'},
            {aspecto: 'Pared celular', a: 'De quitina.', b: 'De celulosa.'},
            {aspecto: 'Reserva', a: 'Glucógeno.', b: 'Almidón.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo viven',
          puntos: [
            'Saprófitos: descomponen materia muerta, como los mohos del pan.',
            'Parásitos: viven de otro ser vivo, como el hongo del pie de atleta.',
            'Líquenes: asociación de un hongo con un alga o una cianobacteria.',
            'Micorrizas: asociación de un hongo con las raíces de una planta.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El pan que se infla',
          situacion: 'Al preparar pan se agrega levadura a la masa y se deja reposar en un lugar tibio. ¿Por qué crece la masa?',
          explicacion: 'La levadura es un hongo unicelular, un ascomiceto. Sin suficiente oxígeno, fermenta los azúcares de la harina. Produce dióxido de carbono, que forma burbujas e infla la masa, y alcohol, que se evapora al hornear.',
        },
        {tipo: 'clave', texto: 'Hongos: eucariotas heterótrofos por absorción, pared de quitina, reserva de glucógeno y reproducción por esporas. No son plantas.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las plantas son eucariotas pluricelulares y autótrofas: hacen fotosíntesis con clorofila. Su pared celular es de celulosa y guardan energía como almidón. Se clasifican según tengan vasos conductores (xilema y floema) y según se reproduzcan por esporas o por semillas.'},
        {
          tipo: 'puntos',
          titulo: 'Los grandes grupos, del más simple al más complejo, en orden',
          puntos: [
            'Briofitas: sin vasos conductores y con esporas; los musgos.',
            'Pteridofitas: con vasos y esporas, sin semillas; los helechos.',
            'Gimnospermas: con semillas desnudas en conos; los pinos y el romerillo.',
            'Angiospermas: con flores y frutos que protegen la semilla.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las angiospermas',
          columnas: ['Monocotiledóneas', 'Dicotiledóneas'],
          filas: [
            {aspecto: 'Cotiledones', a: 'Uno.', b: 'Dos.'},
            {aspecto: 'Nervaduras', a: 'Paralelas.', b: 'Ramificadas, en red.'},
            {aspecto: 'Raíz', a: 'Fasciculada, en cabellera.', b: 'Pivotante, con una raíz principal.'},
            {aspecto: 'Piezas de la flor', a: 'En grupos de tres.', b: 'En grupos de cuatro o cinco.'},
            {aspecto: 'Ejemplos', a: 'Maíz, trigo y orquídeas.', b: 'Fréjol, rosa y papa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los musgos de la quebrada',
          situacion: 'En una salida de campo, los estudiantes notan que los musgos solo crecen pegados al suelo y en lugares muy húmedos, mientras los helechos de la misma quebrada son más altos. ¿Por qué?',
          explicacion: 'Los musgos son briofitas: no tienen vasos conductores, así que el agua pasa de célula a célula y no pueden crecer altos. Además, sus gametos masculinos nadan en el agua para fecundar. Los helechos sí tienen xilema y floema, y por eso alcanzan más altura.',
        },
        {tipo: 'clave', texto: 'Briofitas: sin vasos. Pteridofitas: vasos y esporas. Gimnospermas: semillas desnudas. Angiospermas: flores y frutos. Monocotiledóneas con nervaduras paralelas; dicotiledóneas en red.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Los animales son eucariotas pluricelulares, heterótrofos que ingieren su alimento, sin pared celular y casi todos capaces de moverse. Se clasifican por su simetría, por el número de capas de su embrión y por tener o no una cavidad corporal (celoma). El gran corte es entre invertebrados y vertebrados.'},
        {
          tipo: 'puntos',
          titulo: 'Los principales grupos de invertebrados',
          puntos: [
            'Poríferos: las esponjas; sin tejidos verdaderos, filtran agua por sus poros.',
            'Cnidarios: medusas y corales; simetría radial y células urticantes.',
            'Platelmintos: gusanos planos, como la tenia y la planaria.',
            'Nematodos: gusanos cilíndricos, como el áscaris.',
            'Anélidos: gusanos segmentados en anillos, como la lombriz de tierra.',
            'Moluscos: cuerpo blando, a menudo con concha; caracoles, almejas y pulpos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Artrópodos y equinodermos',
          puntos: [
            'Artrópodos: exoesqueleto de quitina y patas articuladas; el grupo con más especies.',
            'Insectos: tres pares de patas y cuerpo en cabeza, tórax y abdomen.',
            'Arácnidos: cuatro pares de patas, sin antenas.',
            'Equinodermos: estrellas y erizos de mar; simetría radial en el adulto.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Invertebrados y vertebrados',
          columnas: ['Invertebrados', 'Vertebrados'],
          filas: [
            {aspecto: 'Columna vertebral', a: 'No tienen; algunos tienen exoesqueleto o concha.', b: 'Sí: esqueleto interno de hueso o cartílago.'},
            {aspecto: 'Cuántas especies', a: 'La gran mayoría de los animales.', b: 'Una pequeña parte.'},
            {aspecto: 'Ejemplos', a: 'Esponjas, gusanos, insectos y moluscos.', b: 'Peces, anfibios, reptiles, aves y mamíferos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿La araña es un insecto?',
          situacion: 'Un estudiante dice que la araña es un insecto porque «es un bicho con patas». ¿Cómo lo corriges usando la clasificación?',
          explicacion: 'Los dos son artrópodos: tienen exoesqueleto y patas articuladas. Pero los insectos tienen tres pares de patas y antenas, y su cuerpo tiene cabeza, tórax y abdomen. La araña tiene cuatro pares de patas y no tiene antenas: es un arácnido.',
        },
        {tipo: 'clave', texto: 'Animales: eucariotas pluricelulares heterótrofos por ingestión, sin pared celular. Los artrópodos (exoesqueleto y patas articuladas) son el grupo con más especies; los cordados incluyen a los vertebrados.'},
      ],
    },
  },

  'bio-biomas': {
    abierto: true,
    minutos: {1: 10, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un bioma es una gran región de la Tierra con un clima parecido y, por eso, con plantas y animales adaptados de forma similar. Lo definen sobre todo la temperatura y la lluvia. La latitud y la altitud cambian el clima: en los Andes, subir la montaña se parece a viajar hacia los polos.'},
        {
          tipo: 'puntos',
          titulo: 'Los biomas fríos y templados',
          puntos: [
            'Tundra: muy fría, con suelo congelado (permafrost); musgos, líquenes y renos.',
            'Taiga: bosque de coníferas como pinos y abetos, con inviernos largos y nevados.',
            'Bosque templado: árboles que pierden sus hojas en otoño, como robles y arces.',
            'Chaparral: veranos secos y cálidos, inviernos lluviosos; arbustos de hojas duras.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los biomas de pastos y los secos',
          puntos: [
            'Estepa: pastos bajos, poca lluvia e inviernos fríos.',
            'Pradera: pastos altos en suelos muy fértiles, con lluvia moderada.',
            'Sabana: pastos con árboles dispersos, clima cálido y una larga época seca.',
            'Pastizal: zona dominada por gramíneas, sin árboles, que se mantiene por la sequía, el fuego o el pastoreo.',
            'Desierto: menos de 250 mm de lluvia al año; cactus y animales que ahorran agua.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tundra y taiga',
          columnas: ['Tundra', 'Taiga'],
          filas: [
            {aspecto: 'Vegetación', a: 'Musgos, líquenes y arbustos bajos; sin árboles.', b: 'Bosques densos de coníferas.'},
            {aspecto: 'Suelo', a: 'Congelado todo el año bajo la superficie.', b: 'Se descongela en verano; ácido y pobre.'},
            {aspecto: 'Fauna', a: 'Renos, zorros árticos y aves migratorias.', b: 'Alces, lobos y osos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El páramo de Chimborazo',
          situacion: 'Al subir el Chimborazo, el bosque andino queda atrás y aparece el páramo: pajonales, almohadillas y frailejones, frío y mucho viento. ¿A qué bioma se parece y por qué?',
          explicacion: 'Se parece a la tundra alpina: a mayor altitud, menor temperatura, igual que al acercarse a los polos. Las plantas son bajas, en almohadilla o con hojas peludas para soportar el frío y el sol intenso. Por eso el páramo y la tundra tienen adaptaciones parecidas aunque estén en latitudes distintas.',
        },
        {tipo: 'clave', texto: 'Tundra: sin árboles y con permafrost. Taiga: coníferas. Sabana: pastos con árboles dispersos y época seca. Desierto: menos de 250 mm de lluvia al año.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La biodiversidad está amenazada por la destrucción de hábitats, la contaminación, las especies invasoras y el cambio climático. Para protegerla hay dos estrategias que se complementan: conservar a las especies en su propio hábitat o fuera de él.'},
        {
          tipo: 'comparacion',
          titulo: 'Las dos estrategias',
          columnas: ['In situ', 'Ex situ'],
          filas: [
            {aspecto: 'Dónde', a: 'En el hábitat natural de la especie.', b: 'Fuera de su hábitat natural.'},
            {aspecto: 'Qué protege', a: 'El ecosistema completo y sus relaciones.', b: 'Especies o poblaciones concretas.'},
            {aspecto: 'Ejemplos', a: 'Parques nacionales y reservas, como el Yasuní.', b: 'Jardines botánicos, zoológicos y bancos de semillas.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Herramientas de conservación',
          puntos: [
            'Áreas protegidas: territorios con restricciones de uso; en Ecuador forman el SNAP.',
            'Corredores biológicos: franjas que unen áreas protegidas para que las especies se muevan.',
            'Bancos de germoplasma: guardan semillas y tejidos para el futuro.',
            'Crianza en cautiverio: reproduce especies amenazadas para devolverlas a su hábitat.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las tortugas de Española',
          situacion: 'En los años sesenta quedaban apenas 15 tortugas gigantes en la isla Española, en Galápagos. Se llevaron a un centro de crianza y, décadas después, más de 2 000 tortugas nacidas ahí volvieron a la isla. ¿Qué estrategias se combinaron?',
          explicacion: 'La crianza en el centro, fuera de su hábitat natural, es conservación ex situ. La devolución a la isla, protegida como parte del Parque Nacional Galápagos, es conservación in situ. Las dos juntas salvaron a la especie.',
        },
        {tipo: 'clave', texto: 'In situ: en su hábitat (áreas protegidas). Ex situ: fuera de él (zoológicos, jardines botánicos, bancos de semillas, crianza en cautiverio).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const TX = 'bio-taxonomia';
const BI = 'bio-biomas';

export const PREGUNTAS_DIVERSIDAD: Pregunta[] = [
  // ── Bacterias
  q('bio-tx-01', `${TX}-1`, D, 1, '¿Qué característica tienen todas las bacterias?', ['No tienen núcleo definido', 'Tienen pared de quitina', 'Son pluricelulares', 'Tienen mitocondrias'], 0, [
    'Correcto: son procariotas; su ADN está libre en el citoplasma.',
    'La pared de quitina es de los hongos; la de las bacterias es de peptidoglucano.',
    'Las bacterias son unicelulares.',
    'No tienen organelos con membrana, como las mitocondrias.',
  ]),
  q('bio-tx-02', `${TX}-1`, PP, 2, 'Una bacteria se tiñe de violeta con la tinción de Gram. Esto indica que su pared tiene ____.', ['una capa gruesa de peptidoglucano', 'una membrana externa', 'quitina', 'celulosa'], 0, [
    'Correcto: es Gram positiva y retiene el colorante violeta.',
    'La membrana externa es propia de las Gram negativas, que se tiñen de rosado.',
    'La quitina es de los hongos.',
    'La celulosa es de las plantas.',
  ], {formato: 'completamiento'}),
  q('bio-tx-03', `${TX}-1`, PP, 1, 'Relaciona cada forma bacteriana con su descripción.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: cocos esféricos, bacilos en bastón, espirilos en espiral y vibrios en coma.',
    'Los cocos son esféricos; los bacilos, bastones.',
    'Los espirilos son espirales; los vibrios, comas.',
    'Los bacilos son bastones, no espirales.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cocos', 'Bacilos', 'Espirilos', 'Vibrios'], derecha: ['En forma de bastón', 'En forma de coma', 'Esféricas', 'En espiral rígida']}, solucion: [2, 0, 3, 1]}),
  q('bio-tx-04', `${TX}-1`, PP, 2, 'Las cianobacterias se clasifican como bacterias ____ porque hacen fotosíntesis.', ['autótrofas', 'saprófitas', 'parásitas', 'anaerobias estrictas'], 0, [
    'Correcto: fabrican su propio alimento con la luz.',
    'Las saprófitas descomponen materia muerta.',
    'Las parásitas viven a costa de otro ser vivo.',
    'La fotosíntesis de las cianobacterias libera oxígeno; no son anaerobias estrictas.',
  ], {formato: 'completamiento'}),

  // ── Protistas
  q('bio-tx-05', `${TX}-2`, D, 2, 'Plasmodium, el protista que causa la malaria, se clasifica entre los ____.', ['esporozoarios', 'ciliados', 'flagelados', 'rizópodos'], 0, [
    'Correcto: no tienen estructuras para moverse y todos son parásitos.',
    'Los ciliados se mueven con cilios, como el paramecio.',
    'Los flagelados se mueven con flagelos, como Trypanosoma.',
    'Los rizópodos se mueven con seudópodos, como la ameba.',
  ], {formato: 'completamiento'}),
  q('bio-tx-06', `${TX}-2`, PP, 2, 'Relaciona cada protozoo con su forma de moverse.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: paramecio-cilios, ameba-seudópodos, Trypanosoma-flagelo, Plasmodium-no se mueve.',
    'El paramecio usa cilios; la ameba, seudópodos.',
    'Trypanosoma usa un flagelo; Plasmodium no se mueve.',
    'La ameba usa seudópodos, no flagelo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Paramecio', 'Ameba', 'Trypanosoma', 'Plasmodium'], derecha: ['Flagelo', 'Cilios', 'No se mueve por sí mismo', 'Seudópodos']}, solucion: [1, 3, 0, 2]}),
  q('bio-tx-07', `${TX}-2`, PP, 3, 'El tizón tardío de la papa lo causa Phytophthora infestans. No se clasifica como hongo porque ____.', ['su pared celular es de celulosa', 'es procariota', 'hace fotosíntesis', 'no forma filamentos'], 0, [
    'Correcto: es un moho acuático, un protista fungoide; los hongos tienen pared de quitina.',
    'Es eucariota, como todos los protistas.',
    'Es heterótrofo: vive de la planta de papa.',
    'Sí forma filamentos; por eso se parece a un hongo.',
  ], {formato: 'completamiento'}),
  q('bio-tx-08', `${TX}-2`, PP, 2, '¿Qué fenómeno causan los dinoflagelados cuando se multiplican en exceso?', ['La marea roja', 'La malaria', 'El tizón de la papa', 'La enfermedad de Chagas'], 0, [
    'Correcto: tiñen el agua y algunas especies producen toxinas.',
    'La malaria la causa Plasmodium, un esporozoario.',
    'El tizón lo causa un moho acuático.',
    'El Chagas lo causa Trypanosoma, un flagelado.',
  ]),

  // ── Hongos
  q('bio-tx-09', `${TX}-3`, D, 1, 'La pared celular de los hongos está formada por ____.', ['quitina', 'celulosa', 'peptidoglucano', 'almidón'], 0, [
    'Correcto: el mismo polisacárido del exoesqueleto de los artrópodos.',
    'La celulosa es de las plantas.',
    'El peptidoglucano es de las bacterias.',
    'El almidón es una reserva de las plantas, no una pared.',
  ], {formato: 'completamiento'}),
  q('bio-tx-10', `${TX}-3`, PP, 2, 'Los hongos se alimentan por absorción. Esto significa que ____.', ['sueltan enzimas sobre el alimento y absorben lo digerido', 'fabrican su alimento con la luz', 'ingieren el alimento y lo digieren por dentro', 'toman la energía del suelo sin digerir nada'], 0, [
    'Correcto: la digestión ocurre fuera de sus células.',
    'Eso es la fotosíntesis: los hongos son heterótrofos.',
    'Eso hacen los animales.',
    'Necesitan materia orgánica y la digieren con sus enzimas.',
  ], {formato: 'completamiento'}),
  q('bio-tx-11', `${TX}-3`, PP, 2, 'Relaciona cada grupo de hongos con su ejemplo.', ['1c, 2a, 3b', '1a, 2c, 3b', '1b, 2a, 3c', '1c, 2b, 3a'], 0, [
    'Correcto: zigomicetos-moho negro del pan, ascomicetos-levadura, basidiomicetos-champiñón.',
    'La levadura es ascomiceto; el moho negro, zigomiceto.',
    'El champiñón es basidiomiceto.',
    'La levadura es ascomiceto, no basidiomiceto.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Zigomicetos', 'Ascomicetos', 'Basidiomicetos'], derecha: ['Levadura de la panadería', 'Champiñón', 'Moho negro del pan']}, solucion: [2, 0, 1]}),
  q('bio-tx-12', `${TX}-3`, PP, 2, '¿Cuáles son asociaciones de un hongo con otro ser vivo?', ['1 y 3', '1 y 2', '2 y 4', '3 y 4'], 0, [
    'Correcto: el liquen (hongo con alga o cianobacteria) y las micorrizas (hongo con raíces).',
    'La levadura es un hongo solo, no una asociación.',
    'La levadura y el moho son hongos solos.',
    'El moho del pan es un hongo saprófito solo.',
  ], {formato: 'seleccion', elementos: ['Liquen', 'Levadura', 'Micorriza', 'Moho del pan'], solucion: [0, 2]}),

  // ── Plantas
  q('bio-tx-13', `${TX}-4`, PP, 2, 'Los musgos no pueden crecer altos porque ____.', ['no tienen vasos conductores', 'no hacen fotosíntesis', 'tienen semillas muy pequeñas', 'su pared es de quitina'], 0, [
    'Correcto: son briofitas; el agua pasa de célula a célula.',
    'Sí hacen fotosíntesis.',
    'No tienen semillas: se reproducen por esporas.',
    'Su pared es de celulosa, como la de todas las plantas.',
  ], {formato: 'completamiento'}),
  q('bio-tx-14', `${TX}-4`, PP, 2, 'Ordena los grupos de plantas de su aparición más antigua a la más reciente.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: briofitas, pteridofitas, gimnospermas y angiospermas.',
    'Las briofitas, sin vasos, son las más antiguas.',
    'Los helechos aparecieron antes que las plantas con semilla.',
    'Las angiospermas, con flores, son las más recientes.',
  ], {formato: 'ordenamiento', elementos: ['Gimnospermas', 'Briofitas', 'Angiospermas', 'Pteridofitas'], solucion: [1, 3, 0, 2]}),
  q('bio-tx-15', `${TX}-4`, PP, 2, 'Una planta tiene hojas con nervaduras paralelas, raíz en cabellera y flores con pétalos en grupos de tres. Es una ____.', ['monocotiledónea', 'dicotiledónea', 'gimnosperma', 'pteridofita'], 0, [
    'Correcto: como el maíz o las orquídeas.',
    'Las dicotiledóneas tienen nervaduras en red y raíz pivotante.',
    'Las gimnospermas no tienen flores.',
    'Las pteridofitas no tienen flores ni semillas.',
  ], {formato: 'completamiento'}),

  // ── Animales
  q('bio-tx-16', `${TX}-5`, D, 2, 'Un animal tiene exoesqueleto, cuatro pares de patas articuladas y no tiene antenas. Es un ____.', ['arácnido', 'insecto', 'crustáceo', 'molusco'], 0, [
    'Correcto: como las arañas y los escorpiones.',
    'Los insectos tienen tres pares de patas y antenas.',
    'Los crustáceos tienen dos pares de antenas.',
    'Los moluscos tienen cuerpo blando, no patas articuladas.',
  ], {formato: 'completamiento'}),
  q('bio-tx-17', `${TX}-5`, PP, 2, 'Relaciona cada grupo de invertebrados con su característica.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: poríferos-poros, cnidarios-células urticantes, anélidos-anillos, equinodermos-simetría radial y espinas.',
    'Los poríferos filtran agua por sus poros; los cnidarios tienen células urticantes.',
    'Los anélidos son segmentados; los equinodermos, estrellas y erizos.',
    'Las células urticantes son de los cnidarios.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Poríferos', 'Cnidarios', 'Anélidos', 'Equinodermos'], derecha: ['Cuerpo segmentado en anillos', 'Filtran agua por sus poros', 'Piel con espinas y simetría radial en el adulto', 'Células urticantes']}, solucion: [1, 3, 0, 2]}),
  q('bio-tx-18', `${TX}-5`, PP, 1, '¿Cuál es el grupo de animales con más especies conocidas?', ['Artrópodos', 'Mamíferos', 'Moluscos', 'Peces'], 0, [
    'Correcto: sobre todo por la enorme diversidad de insectos.',
    'Los mamíferos son pocas especies en comparación.',
    'Los moluscos son muchos, pero bastante menos que los artrópodos.',
    'Los peces son el grupo de vertebrados más diverso, pero no superan a los artrópodos.',
  ]),
  q('bio-tx-19', `${TX}-5`, PP, 2, '¿Cuáles son características de todos los animales?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: eucariotas, pluricelulares y heterótrofos.',
    'Los animales no tienen pared celular.',
    'La pared celular no es de los animales.',
    'No tienen pared celular y faltan otras características.',
  ], {formato: 'seleccion', elementos: ['Son eucariotas', 'Son pluricelulares', 'Tienen pared celular', 'Son heterótrofos'], solucion: [0, 1, 3]}),

  // ── Biomas
  q('bio-bi-01', `${BI}-1`, D, 1, 'Un bioma sin árboles, con suelo congelado todo el año bajo la superficie y vegetación de musgos y líquenes es la ____.', ['tundra', 'taiga', 'estepa', 'sabana'], 0, [
    'Correcto: el suelo congelado se llama permafrost.',
    'La taiga tiene bosques de coníferas.',
    'La estepa tiene pastos bajos.',
    'La sabana es cálida, con pastos y árboles dispersos.',
  ], {formato: 'completamiento'}),
  q('bio-bi-02', `${BI}-1`, D, 2, 'Relaciona cada bioma con su característica.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: taiga-coníferas, sabana-pastos con árboles dispersos, chaparral-arbustos de hojas duras, desierto-menos de 250 mm de lluvia.',
    'La taiga es bosque de coníferas; la sabana, pastos con árboles dispersos.',
    'El chaparral tiene arbustos; el desierto, muy poca lluvia.',
    'El desierto no tiene bosques de coníferas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Taiga', 'Sabana', 'Chaparral', 'Desierto'], derecha: ['Pastos con árboles dispersos y época seca', 'Menos de 250 mm de lluvia al año', 'Bosque de coníferas', 'Arbustos de hojas duras y veranos secos']}, solucion: [2, 0, 3, 1]}),
  q('bio-bi-03', `${BI}-1`, PP, 2, 'Al subir una montaña andina el clima se parece al de latitudes más frías porque ____.', ['la temperatura baja con la altitud', 'aumenta la lluvia', 'el suelo es más fértil', 'hay más oxígeno'], 0, [
    'Correcto: por eso el páramo se parece a la tundra alpina.',
    'La lluvia varía, pero lo que define el parecido es el frío.',
    'La fertilidad del suelo no explica el clima.',
    'Con la altitud hay menos presión de oxígeno, no más.',
  ], {formato: 'completamiento'}),
  q('bio-bi-04', `${BI}-1`, PP, 2, '¿Qué factores definen principalmente a un bioma?', ['La temperatura y la lluvia', 'La cantidad de animales', 'El tipo de roca', 'La cercanía a las ciudades'], 0, [
    'Correcto: el clima determina qué plantas y animales pueden vivir ahí.',
    'Los animales dependen del clima y la vegetación; no lo definen.',
    'La roca influye en el suelo, pero no define el bioma.',
    'Las ciudades no definen biomas.',
  ]),
  q('bio-bi-05', `${BI}-1`, PP, 2, 'La diferencia principal entre la estepa y la pradera es que la pradera tiene ____.', ['pastos más altos y suelos más fértiles', 'árboles de hoja perenne', 'suelo congelado', 'menos de 50 mm de lluvia al año'], 0, [
    'Correcto: recibe más lluvia que la estepa.',
    'Las dos son biomas de pastos sin bosques.',
    'El suelo congelado es de la tundra.',
    'Con tan poca lluvia sería un desierto.',
  ], {formato: 'completamiento'}),
  q('bio-bi-06', `${BI}-1`, PP, 3, '¿Cuáles son biomas dominados por pastos?', ['2, 3 y 4', '1, 2 y 3', '1, 3 y 4', '2 y 5'], 0, [
    'Correcto: estepa, pradera y sabana.',
    'La taiga es un bosque de coníferas.',
    'La taiga no es de pastos.',
    'Falta la sabana y sobra el desierto.',
  ], {formato: 'seleccion', elementos: ['Taiga', 'Estepa', 'Pradera', 'Sabana', 'Desierto'], solucion: [1, 2, 3]}),

  // ── Conservación
  q('bio-bi-07', `${BI}-2`, D, 1, 'Un banco de semillas que guarda variedades de maíz andino es un ejemplo de conservación ____.', ['ex situ', 'in situ', 'de corredor biológico', 'de área protegida'], 0, [
    'Correcto: se conservan fuera del hábitat natural.',
    'In situ es en el hábitat natural.',
    'Un corredor une áreas naturales.',
    'Un área protegida es conservación in situ.',
  ], {formato: 'completamiento'}),
  q('bio-bi-08', `${BI}-2`, PP, 2, '¿Cuáles son estrategias de conservación in situ?', ['2 y 4', '1 y 3', '2, 4 y 5', '1, 3 y 5'], 0, [
    'Correcto: el parque nacional y la reserva conservan a las especies en su hábitat.',
    'El zoológico y el jardín botánico conservan fuera del hábitat: son ex situ.',
    'El banco de semillas es ex situ.',
    'Son las tres estrategias ex situ.',
  ], {formato: 'seleccion', elementos: ['Zoológico', 'Parque Nacional Yasuní', 'Jardín botánico', 'Reserva ecológica', 'Banco de semillas'], solucion: [1, 3]}),
  q('bio-bi-09', `${BI}-2`, PP, 2, 'Un corredor biológico sirve para ____.', ['unir áreas protegidas para que las especies se muevan', 'guardar semillas a baja temperatura', 'criar animales en cautiverio', 'exhibir especies al público'], 0, [
    'Correcto: evita que las poblaciones queden aisladas.',
    'Eso hace un banco de germoplasma.',
    'Eso es la crianza en cautiverio, ex situ.',
    'Eso hacen los zoológicos.',
  ], {formato: 'completamiento'}),
  q('bio-bi-10', `${BI}-2`, PP, 2, 'Las tortugas de la isla Española se criaron en un centro y luego volvieron a su isla protegida. Se combinaron las estrategias ____.', ['ex situ e in situ', 'solo in situ', 'solo ex situ', 'de corredor biológico'], 0, [
    'Correcto: crianza fuera del hábitat (ex situ) y regreso a un área protegida (in situ).',
    'La crianza en el centro fue fuera de su hábitat.',
    'El regreso a la isla protegida es conservación in situ.',
    'No se trató de unir áreas protegidas.',
  ], {formato: 'completamiento'}),
];
