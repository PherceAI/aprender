import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Ciencias Naturales EGB Superior · Unidad «Cuerpo humano y salud» (ficha 4.2, pág. 7).
// Escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

export const LECCIONES_CUERPO_HUMANO: Record<string, TemaAbierto> = {
  'reproduccion-humana': {
    abierto: true,
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El aparato reproductor masculino produce los espermatozoides y la hormona testosterona, y los lleva hacia el exterior. Sus órganos se agrupan en tres: los que producen, los conductos y las glándulas que forman el semen.'},
        {
          tipo: 'puntos',
          titulo: 'Sus partes y su función',
          puntos: [
            'Testículos: producen espermatozoides (en los túbulos seminíferos) y testosterona. Están en el escroto, unos grados más frío que el cuerpo.',
            'Epidídimo: ahí maduran y se guardan los espermatozoides.',
            'Conductos deferentes: llevan los espermatozoides hacia la uretra.',
            'Vesículas seminales, próstata y glándulas bulbouretrales: forman el líquido seminal, que nutre y protege a los espermatozoides.',
            'Uretra y pene: la uretra conduce el semen y también la orina.',
          ],
        },
        {tipo: 'clave', texto: 'Trampa típica: la próstata no produce espermatozoides; produce parte del líquido del semen. Los espermatozoides se forman solo en los testículos.'},
        {tipo: 'aula', texto: 'Con estudiantes de EGB Superior, usa los nombres científicos con naturalidad y un esquema rotulado: baja la vergüenza y evita los apodos que generan burlas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El aparato reproductor femenino produce los óvulos y las hormonas estrógeno y progesterona, recibe a los espermatozoides y alberga al embrión durante el embarazo.'},
        {
          tipo: 'puntos',
          titulo: 'Sus partes y su función',
          puntos: [
            'Ovarios: producen los óvulos y las hormonas femeninas.',
            'Trompas de Falopio: llevan el óvulo hacia el útero; en ellas ocurre la fecundación.',
            'Útero: órgano muscular donde se implanta y se desarrolla el embrión. Su capa interna es el endometrio.',
            'Cuello uterino (cérvix): comunica el útero con la vagina.',
            'Vagina: conducto que recibe el pene y es el canal del parto.',
            'Vulva: los genitales externos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La menstruación',
          situacion: '¿Qué se elimina en la menstruación?',
          explicacion: 'Si no hubo fecundación, bajan las hormonas y se desprende el endometrio que se había engrosado para recibir un embrión. Se elimina con un poco de sangre.',
        },
        {tipo: 'clave', texto: 'La fecundación no ocurre en el útero sino en la trompa de Falopio; al útero llega después el embrión a implantarse.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La ovogénesis es la formación de los óvulos en los ovarios por meiosis. Empieza antes del nacimiento, se detiene y se reanuda en cada ciclo menstrual desde la pubertad hasta la menopausia.'},
        {
          tipo: 'puntos',
          titulo: 'El proceso',
          puntos: [
            'Antes de nacer: las ovogonias se multiplican y forman ovocitos primarios, que se detienen en la primera división de la meiosis.',
            'Desde la pubertad, en cada ciclo: un ovocito termina la meiosis I y da un ovocito secundario y un cuerpo polar pequeño.',
            'Ovulación (hacia el día 14 de un ciclo de 28): el ovocito secundario sale del ovario a la trompa.',
            'Solo si hay fecundación termina la meiosis II: queda un óvulo y otro cuerpo polar.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La edad y los óvulos',
          situacion: '¿Por qué una mujer no produce óvulos nuevos durante toda su vida, como el hombre produce espermatozoides?',
          explicacion: 'Porque nace con todos sus ovocitos primarios ya formados y detenidos; en cada ciclo madura uno. Con los años se agotan y llega la menopausia.',
        },
        {tipo: 'clave', texto: 'De cada ovocito resulta un solo óvulo funcional (más los cuerpos polares, que se degeneran); en el hombre, de cada célula resultan cuatro espermatozoides.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La espermatogénesis es la formación de espermatozoides en los túbulos seminíferos de los testículos. Empieza en la pubertad y continúa toda la vida; cada día se producen millones.'},
        {
          tipo: 'puntos',
          titulo: 'El proceso',
          puntos: [
            'Las espermatogonias se multiplican por mitosis.',
            'Un espermatocito primario (46 cromosomas) hace la meiosis I y da dos espermatocitos secundarios (23).',
            'La meiosis II da cuatro espermátidas.',
            'Las espermátidas maduran (espermiogénesis) y se convierten en cuatro espermatozoides.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El espermatozoide',
          puntos: [
            'Cabeza: el núcleo con 23 cromosomas y el acrosoma, con enzimas para atravesar las capas del óvulo.',
            'Pieza media: llena de mitocondrias, que dan energía para nadar.',
            'Cola o flagelo: el movimiento.',
          ],
        },
        {tipo: 'clave', texto: 'Las células de Sertoli nutren a los espermatozoides en formación; las de Leydig producen la testosterona.'},
      ],
      5: [
        {tipo: 'texto', texto: 'La fecundación es la unión de un espermatozoide con un óvulo. Ocurre en el tercio externo de la trompa de Falopio y forma el cigoto, la primera célula del nuevo ser, con 46 cromosomas.'},
        {
          tipo: 'puntos',
          titulo: 'Paso a paso',
          puntos: [
            'Los espermatozoides llegan a la trompa; solo unos cientos alcanzan el óvulo.',
            'El acrosoma libera enzimas que abren paso entre las capas que rodean al óvulo.',
            'Entra un solo espermatozoide; el óvulo cambia su cubierta para impedir que entren otros.',
            'Se unen los dos núcleos de 23 cromosomas: se forma el cigoto (23 + 23 = 46).',
            'El cigoto se divide mientras baja por la trompa y hacia el día 6 o 7 se implanta en el endometrio.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿Niño o niña?',
          situacion: '¿De quién depende el sexo del bebé?',
          explicacion: 'Del espermatozoide. El óvulo siempre lleva un cromosoma X; el espermatozoide puede llevar X (cigoto XX, niña) o Y (cigoto XY, niño).',
        },
        {tipo: 'clave', texto: 'Cigoto = primera célula, resultado de la fecundación. La implantación (anidación) en el útero ocurre días después.'},
      ],
      6: [
        {tipo: 'texto', texto: 'El embarazo dura unas 38 a 40 semanas y se divide en tres etapas según lo que se está formando. Al final llega el parto.'},
        {
          tipo: 'comparacion',
          titulo: 'Las etapas del desarrollo',
          columnas: ['Cuándo', 'Qué pasa'],
          filas: [
            {aspecto: 'Germinal o preembrionaria', a: 'Semanas 1 y 2.', b: 'Cigoto, segmentación (mórula, blastocisto) e implantación en el endometrio.'},
            {aspecto: 'Embrionaria', a: 'Semanas 3 a 8.', b: 'Se forman los órganos (organogénesis), la placenta y el cordón umbilical. Es la etapa más sensible al alcohol y a los medicamentos.'},
            {aspecto: 'Fetal', a: 'Semana 9 hasta el nacimiento.', b: 'El feto crece y sus órganos maduran.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El parto',
          puntos: [
            'Dilatación: las contracciones abren el cuello uterino.',
            'Expulsión: sale el bebé.',
            'Alumbramiento: sale la placenta.',
          ],
        },
        {tipo: 'clave', texto: 'Se habla de embrión hasta la semana 8 y de feto desde la semana 9.'},
      ],
    },
  },

  'aparatos-sistemas': {
    abierto: true,
    minutos: {1: 7, 2: 6, 3: 7, 4: 7, 5: 7, 6: 6, 7: 6},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El aparato digestivo transforma los alimentos en nutrientes que pasan a la sangre. Hay digestión mecánica (masticar, mezclar) y química (enzimas que rompen las moléculas).'},
        {
          tipo: 'puntos',
          titulo: 'Órgano por órgano',
          puntos: [
            'Boca: masticación y saliva; la amilasa salival empieza a digerir el almidón.',
            'Faringe y esófago: la deglución y los movimientos peristálticos llevan el bolo al estómago.',
            'Estómago: el jugo gástrico (ácido clorhídrico y pepsina) digiere proteínas; el bolo se vuelve quimo.',
            'Intestino delgado: con la bilis del hígado (emulsiona grasas) y el jugo pancreático termina la digestión; las vellosidades absorben los nutrientes.',
            'Intestino grueso: absorbe agua y sales, alberga bacterias útiles y forma las heces.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El pan dulce en la boca',
          situacion: 'Si mastica un pedazo de pan sin azúcar durante un minuto, empieza a saber dulce.',
          explicacion: 'La amilasa de la saliva rompe el almidón en azúcares más simples: es la digestión química que empieza en la boca.',
        },
        {tipo: 'clave', texto: 'La mayor parte de la absorción de nutrientes ocurre en el intestino delgado; el grueso absorbe sobre todo agua.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El aparato respiratorio lleva el oxígeno del aire a la sangre y saca el dióxido de carbono. El intercambio ocurre en los alvéolos.'},
        {
          tipo: 'puntos',
          titulo: 'El camino del aire',
          puntos: [
            'Fosas nasales: filtran, calientan y humedecen el aire.',
            'Faringe y laringe: en la laringe están las cuerdas vocales; la epiglotis tapa la vía al tragar.',
            'Tráquea, bronquios y bronquiolos: conductos que se ramifican dentro de los pulmones.',
            'Alvéolos: sacos diminutos rodeados de capilares; el oxígeno pasa a la sangre y el CO₂ sale, por difusión.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los movimientos respiratorios',
          columnas: ['Inspiración', 'Espiración'],
          filas: [
            {aspecto: 'Diafragma', a: 'Se contrae y baja.', b: 'Se relaja y sube.'},
            {aspecto: 'Volumen del tórax', a: 'Aumenta: entra aire.', b: 'Disminuye: sale aire.'},
          ],
        },
        {tipo: 'clave', texto: 'El intercambio de gases no ocurre en la tráquea ni en los bronquios: solo en los alvéolos.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El aparato circulatorio transporta oxígeno, nutrientes, hormonas y desechos. Está formado por el corazón, los vasos sanguíneos y la sangre. La circulación humana es doble y cerrada.'},
        {
          tipo: 'puntos',
          titulo: 'Corazón y vasos',
          puntos: [
            'Corazón: cuatro cavidades, dos aurículas (reciben) y dos ventrículos (impulsan), con válvulas que evitan el retroceso.',
            'Arterias: salen del corazón; paredes gruesas y elásticas.',
            'Venas: llegan al corazón; tienen válvulas.',
            'Capilares: muy finos; ahí se intercambian sustancias con las células.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las dos circulaciones',
          columnas: ['Menor o pulmonar', 'Mayor o sistémica'],
          filas: [
            {aspecto: 'Sale de', a: 'Ventrículo derecho, por la arteria pulmonar.', b: 'Ventrículo izquierdo, por la aorta.'},
            {aspecto: 'Va a', a: 'Los pulmones, a recoger oxígeno.', b: 'Todo el cuerpo, a repartir oxígeno.'},
            {aspecto: 'Regresa a', a: 'Aurícula izquierda, por las venas pulmonares.', b: 'Aurícula derecha, por las venas cavas.'},
          ],
        },
        {tipo: 'clave', texto: 'Trampa típica: la arteria pulmonar lleva sangre pobre en oxígeno. Arteria significa que sale del corazón, no que lleve sangre oxigenada.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las glándulas endocrinas liberan hormonas directamente en la sangre; las hormonas actúan sobre órganos lejanos. El hipotálamo conecta el sistema nervioso con el endocrino y controla a la hipófisis.'},
        {
          tipo: 'comparacion',
          titulo: 'Glándula, hormona y función',
          columnas: ['Hormona principal', 'Función'],
          filas: [
            {aspecto: 'Hipófisis', a: 'Hormona del crecimiento; hormonas que controlan otras glándulas (FSH, LH, TSH).', b: 'Crecimiento y control de otras glándulas: la «glándula maestra».'},
            {aspecto: 'Tiroides', a: 'Tiroxina (necesita yodo).', b: 'Regula el metabolismo.'},
            {aspecto: 'Paratiroides', a: 'Parathormona.', b: 'Regula el calcio de la sangre.'},
            {aspecto: 'Páncreas', a: 'Insulina y glucagón.', b: 'Regula la glucosa de la sangre.'},
            {aspecto: 'Suprarrenales', a: 'Adrenalina y cortisol.', b: 'Respuesta al estrés y a la emergencia.'},
            {aspecto: 'Ovarios y testículos', a: 'Estrógeno y progesterona; testosterona.', b: 'Caracteres sexuales y reproducción.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La sal yodada',
          situacion: '¿Por qué en Ecuador la sal de mesa lleva yodo?',
          explicacion: 'Sin yodo la tiroides no produce suficiente tiroxina y crece para compensar: aparece el bocio, que fue común en la Sierra.',
        },
        {tipo: 'clave', texto: 'El páncreas es glándula mixta: endocrina (insulina y glucagón a la sangre) y exocrina (jugo pancreático al intestino).'},
      ],
      5: [
        {tipo: 'texto', texto: 'El sistema nervioso recibe información, la procesa y da respuestas. Su unidad es la neurona: recibe el impulso por las dendritas y lo envía por el axón. Dos neuronas se comunican en la sinapsis.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo está organizado',
          puntos: [
            'Sistema nervioso central: encéfalo (cerebro, cerebelo y tronco encefálico) y médula espinal.',
            'Cerebro: pensamiento, memoria, lenguaje y movimientos voluntarios.',
            'Cerebelo: equilibrio y coordinación de los movimientos.',
            'Bulbo raquídeo (tronco encefálico): funciones vitales, como la respiración y el latido.',
            'Médula espinal: conduce impulsos y controla los actos reflejos.',
            'Sistema nervioso periférico: los nervios craneales y raquídeos; incluye el autónomo, simpático (activa, prepara para huir) y parasimpático (calma).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La olla caliente',
          situacion: 'Tocas una olla caliente y retiras la mano antes de sentir el dolor.',
          explicacion: 'Es un acto reflejo: receptor de la piel → neurona sensitiva → médula espinal → neurona motora → músculo. La orden sale de la médula, sin esperar al cerebro.',
        },
        {tipo: 'clave', texto: 'Equilibrio y coordinación = cerebelo. Respirar y latir sin pensarlo = bulbo raquídeo.'},
      ],
      6: [
        {tipo: 'texto', texto: 'El sistema osteoartromuscular une huesos, articulaciones y músculos para sostener el cuerpo, protegerlo y moverlo. El adulto tiene 206 huesos.'},
        {
          tipo: 'puntos',
          titulo: 'Sus partes',
          puntos: [
            'Huesos: sostén, protección (el cráneo protege el encéfalo), movimiento, reserva de calcio y producción de células de la sangre en la médula ósea roja.',
            'Articulaciones: inmóviles (huesos del cráneo), semimóviles (entre vértebras) y móviles (rodilla, codo, hombro).',
            'Ligamentos: unen hueso con hueso en las articulaciones.',
            'Músculos esqueléticos: se unen a los huesos por los tendones y trabajan en pares antagónicos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Doblar el brazo',
          situacion: 'Al doblar el codo, ¿qué músculo se contrae y cuál se relaja?',
          explicacion: 'Se contrae el bíceps (flexor) y se relaja el tríceps (extensor). Para estirar el brazo es al revés: son antagónicos.',
        },
        {tipo: 'clave', texto: 'Tendón: músculo con hueso. Ligamento: hueso con hueso.'},
      ],
      7: [
        {tipo: 'texto', texto: 'El sistema inmunológico defiende al cuerpo de patógenos y células anormales. No es un solo órgano: es una red de órganos, vasos linfáticos y células, sobre todo los glóbulos blancos.'},
        {
          tipo: 'puntos',
          titulo: 'Sus partes',
          puntos: [
            'Barreras: la piel y las mucosas, con su moco, cilios y secreciones.',
            'Órganos linfoides primarios: la médula ósea roja (produce los glóbulos blancos) y el timo (maduran los linfocitos T).',
            'Órganos linfoides secundarios: ganglios linfáticos, bazo, amígdalas y placas del intestino; ahí se encuentran los linfocitos con los patógenos.',
            'Vasos linfáticos: transportan la linfa y los linfocitos.',
            'Células: fagocitos (neutrófilos y macrófagos, que «comen» microbios), linfocitos B (producen anticuerpos) y linfocitos T (coordinan y destruyen células infectadas).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las «pepas» del cuello',
          situacion: 'Con una amigdalitis se sienten bolitas dolorosas bajo la mandíbula.',
          explicacion: 'Son ganglios linfáticos inflamados: ahí se multiplican los linfocitos que combaten la infección.',
        },
        {tipo: 'clave', texto: 'Los anticuerpos los producen los linfocitos B; los linfocitos T maduran en el timo.'},
      ],
    },
  },

  'sistema-inmunologico': {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La inmunidad es la capacidad de defenderse de una enfermedad. Hay una inmunidad innata, con la que nacemos, y una adaptativa, que se adquiere al encontrarse con cada patógeno y deja memoria.'},
        {
          tipo: 'comparacion',
          titulo: 'Innata frente a adaptativa',
          columnas: ['Innata (natural, inespecífica)', 'Adaptativa (adquirida, específica)'],
          filas: [
            {aspecto: 'Contra qué', a: 'Cualquier invasor, igual para todos.', b: 'Un patógeno concreto.'},
            {aspecto: 'Rapidez', a: 'Inmediata.', b: 'Tarda días la primera vez.'},
            {aspecto: 'Memoria', a: 'No tiene.', b: 'Sí: la segunda vez responde más rápido.'},
            {aspecto: 'Ejemplos', a: 'Piel, mucosas, fiebre, inflamación, fagocitos.', b: 'Linfocitos B (anticuerpos) y linfocitos T.'},
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las cuatro formas de la inmunidad adquirida',
          columnas: ['Natural', 'Artificial'],
          filas: [
            {aspecto: 'Activa (el cuerpo fabrica sus anticuerpos; dura mucho)', a: 'Haber tenido la enfermedad (varicela).', b: 'La vacuna.'},
            {aspecto: 'Pasiva (recibe anticuerpos ya hechos; inmediata pero corta)', a: 'Anticuerpos de la madre por la placenta y la leche materna.', b: 'El suero antiofídico tras la mordedura de una serpiente.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La mordedura de equis',
          situacion: 'A un agricultor de Santo Domingo lo muerde una serpiente equis. ¿Le ponen una vacuna o un suero?',
          explicacion: 'Un suero: necesita anticuerpos ya hechos de inmediato (inmunidad pasiva artificial). Una vacuna tardaría semanas en hacer efecto.',
        },
        {tipo: 'clave', texto: 'Activa = el cuerpo produce sus anticuerpos. Pasiva = los recibe. Vacuna = activa artificial.'},
      ],
    },
  },

  'salud-sexual': {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los métodos anticonceptivos evitan el embarazo. Se diferencian por cómo actúan, por su eficacia y por si protegen o no de las infecciones de transmisión sexual.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tipos de métodos',
          columnas: ['Cómo actúan', 'Ejemplos'],
          filas: [
            {aspecto: 'De barrera', a: 'Impiden que los espermatozoides lleguen al óvulo.', b: 'Preservativo masculino y femenino, diafragma.'},
            {aspecto: 'Hormonales', a: 'Impiden la ovulación o espesan el moco del cuello uterino.', b: 'Píldora, inyección, implante subdérmico, parche, anillo.'},
            {aspecto: 'Dispositivo intrauterino (DIU)', a: 'Se coloca en el útero e impide la fecundación.', b: 'DIU de cobre u hormonal.'},
            {aspecto: 'Naturales', a: 'Evitan las relaciones en los días fértiles; baja eficacia.', b: 'Ritmo o calendario, temperatura basal, moco cervical.'},
            {aspecto: 'Definitivos', a: 'Cirugía que impide el paso de los gametos.', b: 'Vasectomía y ligadura de trompas.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La pregunta en el aula',
          situacion: 'Una estudiante pregunta si la píldora también la protege del VIH.',
          explicacion: 'No. Solo los métodos de barrera, sobre todo el preservativo, protegen a la vez del embarazo y de las infecciones de transmisión sexual.',
        },
        {tipo: 'clave', texto: 'El preservativo es el único método que protege a la vez del embarazo y de las ITS.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las infecciones de transmisión sexual (ITS) se contagian sobre todo por contacto sexual sin protección; algunas también por la sangre o de la madre al bebé. Se agrupan según el organismo que las causa.'},
        {
          tipo: 'comparacion',
          titulo: 'Las más comunes',
          columnas: ['Causa', '¿Se cura?'],
          filas: [
            {aspecto: 'Sífilis, gonorrea, clamidia', a: 'Bacterias.', b: 'Sí, con antibióticos.'},
            {aspecto: 'VIH (que puede llevar al sida)', a: 'Virus.', b: 'No, pero el tratamiento antirretroviral lo controla.'},
            {aspecto: 'Virus del papiloma humano (VPH)', a: 'Virus. Puede causar cáncer de cuello uterino.', b: 'No hay cura; existe vacuna.'},
            {aspecto: 'Herpes genital, hepatitis B', a: 'Virus.', b: 'No se curan; hay tratamiento (y vacuna para la hepatitis B).'},
            {aspecto: 'Tricomoniasis', a: 'Protozoo (Trichomonas).', b: 'Sí, con medicamento.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Prevención',
          puntos: [
            'Uso correcto del preservativo.',
            'Vacunas: VPH (el Ministerio de Salud vacuna a niñas y niños en edad escolar) y hepatitis B.',
            'Pruebas y tratamiento oportuno, también de la pareja.',
          ],
        },
        {tipo: 'clave', texto: 'Los antibióticos curan las ITS bacterianas, pero no sirven contra las virales (VIH, VPH, herpes).'},
      ],
    },
  },

  patogenos: {
    abierto: true,
    minutos: {1: 6, 2: 7, 3: 6, 4: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las bacterias patógenas son células procariotas: no tienen núcleo ni orgánulos con membrana. Su estructura explica cómo causan enfermedad y cómo actúan los antibióticos.'},
        {
          tipo: 'puntos',
          titulo: 'Las partes de una bacteria',
          puntos: [
            'Pared celular de peptidoglucano: da forma y protege. Muchos antibióticos, como la penicilina, la atacan.',
            'Membrana plasmática y citoplasma, con ribosomas más pequeños que los de nuestras células.',
            'Nucleoide: el ADN circular, sin envoltura.',
            'Plásmidos: pequeños anillos de ADN que pueden llevar genes de resistencia a antibióticos.',
            'Cápsula: capa externa que la protege de las defensas.',
            'Flagelos (movimiento) y pili (adherirse y pasar ADN a otras bacterias).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La penicilina',
          situacion: '¿Por qué la penicilina mata a muchas bacterias y no daña nuestras células?',
          explicacion: 'Porque ataca la pared de peptidoglucano, que las bacterias tienen y nuestras células no.',
        },
        {tipo: 'clave', texto: 'Si una estructura tiene núcleo con membrana, no es bacteria. Lo que define a la bacteria es el nucleoide.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Un antibiótico mata bacterias o frena su multiplicación atacando estructuras que nuestras células no tienen, como la pared de peptidoglucano. La resistencia aparece cuando algunas bacterias sobreviven al antibiótico y se multiplican.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se produce la resistencia',
          puntos: [
            'En una población de bacterias hay variación: por mutación, algunas resisten el antibiótico.',
            'El antibiótico elimina a las sensibles y deja vivas a las resistentes: es selección natural.',
            'Las resistentes se multiplican y pueden pasar sus genes a otras bacterias por plásmidos.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Lo que la acelera',
          puntos: [
            'Automedicarse o tomar antibióticos para una gripe, que es viral.',
            'Dejar el tratamiento a la mitad porque ya se siente mejor.',
            'El uso excesivo de antibióticos en la cría de animales.',
          ],
        },
        {tipo: 'clave', texto: 'La que se vuelve resistente es la bacteria, no la persona. Y los antibióticos no sirven contra los virus.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los virus no son células: son partículas formadas por material genético y una cubierta de proteína. Solo se reproducen dentro de una célula viva; por eso se los llama parásitos intracelulares obligados.'},
        {
          tipo: 'puntos',
          titulo: 'Su estructura',
          puntos: [
            'Ácido nucleico: ADN o ARN, nunca los dos.',
            'Cápside: cubierta de proteína formada por capsómeros.',
            'Envoltura: capa de lípidos con espículas, solo en algunos (VIH, influenza, coronavirus).',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo se multiplican (ciclo lítico)',
          puntos: [
            'Se fijan a la célula y meten su material genético.',
            'Obligan a la célula a copiar su ácido nucleico y fabricar sus proteínas.',
            'Se ensamblan virus nuevos y salen, muchas veces rompiendo la célula.',
          ],
        },
        {tipo: 'clave', texto: 'Los virus no tienen ribosomas ni metabolismo propio: fuera de una célula no se reproducen.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Los patógenos llegan a una persona por distintas vías. Conocer la vía de cada enfermedad dice cómo prevenirla.'},
        {
          tipo: 'comparacion',
          titulo: 'Vías de contagio',
          columnas: ['Ejemplos', 'Cómo prevenir'],
          filas: [
            {aspecto: 'Gotitas y aire', a: 'Gripe, COVID-19, tuberculosis, sarampión.', b: 'Vacunas, ventilación, mascarilla, toser en el codo.'},
            {aspecto: 'Agua y alimentos (fecal-oral)', a: 'Cólera, fiebre tifoidea, hepatitis A, salmonelosis.', b: 'Agua segura, lavado de manos, alimentos bien cocidos.'},
            {aspecto: 'Vectores', a: 'Dengue, zika y chikungunya (mosquito Aedes aegypti).', b: 'Eliminar recipientes con agua estancada, toldos, repelente.'},
            {aspecto: 'Sangre y contacto sexual', a: 'VIH, hepatitis B y C, sífilis.', b: 'Preservativo, no compartir jeringas, sangre analizada.'},
            {aspecto: 'Contacto directo y objetos', a: 'Conjuntivitis, hongos de la piel.', b: 'No compartir toallas, lavado de manos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Después del invierno en la Costa',
          situacion: 'Tras las lluvias, en Machala aumentan los casos de dengue.',
          explicacion: 'El mosquito Aedes aegypti pone sus huevos en el agua acumulada en llantas, tarrinas y tanques. Sin criaderos, no hay mosquitos.',
        },
        {tipo: 'clave', texto: 'El mosquito es el vector: transporta el virus del dengue, no lo causa.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const RH = 'reproduccion-humana';
const AS = 'aparatos-sistemas';
const SI = 'sistema-inmunologico';
const SS = 'salud-sexual';
const PT = 'patogenos';

export const PREGUNTAS_CUERPO_HUMANO: Pregunta[] = [
  // ── Reproducción humana
  q('cn-rh-01', `${RH}-1`, D, 1, '¿Qué órgano del aparato reproductor masculino produce los espermatozoides?', ['Los testículos', 'La próstata', 'Las vesículas seminales', 'El epidídimo'], 0, [
    'Correcto: en los túbulos seminíferos de los testículos.',
    'La próstata produce parte del líquido seminal.',
    'Las vesículas seminales aportan líquido nutritivo, no espermatozoides.',
    'En el epidídimo maduran y se guardan, pero no se producen.',
  ]),
  q('cn-rh-02', `${RH}-1`, PP, 2, 'Relaciona cada órgano con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: epidídimo-maduración, conducto deferente-transporte, próstata-líquido seminal, uretra-salida del semen y la orina.',
    'El epidídimo madura y guarda; el conducto deferente transporta.',
    'La próstata produce líquido; el conducto deferente transporta.',
    'La uretra conduce semen y orina; la próstata produce líquido.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Epidídimo', 'Conducto deferente', 'Próstata', 'Uretra'], derecha: ['Lleva los espermatozoides hacia la uretra', 'Conduce el semen y la orina al exterior', 'Maduran y se guardan los espermatozoides', 'Produce parte del líquido seminal']}, solucion: [2, 0, 3, 1]}),
  q('cn-rh-03', `${RH}-2`, D, 2, '¿Dónde ocurre normalmente la fecundación?', ['En la trompa de Falopio', 'En el útero', 'En el ovario', 'En la vagina'], 0, [
    'Correcto: en el tercio externo de la trompa.',
    'Al útero llega después el embrión, a implantarse.',
    'En el ovario se forma el óvulo, pero no se fecunda ahí.',
    'Los espermatozoides deben subir hasta la trompa.',
  ]),
  q('cn-rh-04', `${RH}-2`, PP, 1, 'La capa interna del útero, donde se implanta el embrión y que se desprende en la menstruación, es el ____.', ['endometrio', 'miometrio', 'cérvix', 'ovario'], 0, [
    'Correcto: el endometrio se engrosa cada ciclo.',
    'El miometrio es la capa muscular, la de las contracciones del parto.',
    'El cérvix es el cuello del útero.',
    'El ovario es otro órgano.',
  ], {formato: 'completamiento'}),
  q('cn-rh-05', `${RH}-3`, PP, 2, '¿Cuántos óvulos funcionales resultan de un ovocito primario?', ['Uno', 'Dos', 'Cuatro', 'Ocho'], 0, [
    'Correcto: uno, más los cuerpos polares que se degeneran.',
    'La meiosis da cuatro células, pero solo una es óvulo funcional.',
    'Cuatro gametos funcionales resultan en la espermatogénesis.',
    'Una meiosis no da ocho células.',
  ]),
  q('cn-rh-06', `${RH}-3`, PP, 3, '¿Cuándo termina la segunda división meiótica en la ovogénesis?', ['Solo si hay fecundación', 'Antes del nacimiento', 'En la pubertad', 'En cada menstruación'], 0, [
    'Correcto: el ovocito secundario se detiene en la meiosis II hasta que entra un espermatozoide.',
    'Antes del nacimiento se detiene en la meiosis I.',
    'En la pubertad se reanuda la meiosis I, ciclo a ciclo.',
    'La menstruación ocurre justamente cuando no hubo fecundación.',
  ]),
  q('cn-rh-07', `${RH}-4`, D, 2, 'Ordena las células de la espermatogénesis.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: espermatogonia, espermatocito, espermátida y espermatozoide.',
    'La espermatogonia es la célula inicial.',
    'El espermatocito hace la meiosis y da las espermátidas.',
    'El espermatozoide es el final del proceso.',
  ], {formato: 'ordenamiento', elementos: ['Espermatocito', 'Espermatozoide', 'Espermatogonia', 'Espermátida'], solucion: [2, 0, 3, 1]}),
  q('cn-rh-08', `${RH}-4`, PP, 2, 'La pieza media del espermatozoide está llena de mitocondrias porque ____.', ['aportan la energía para que nade', 'contienen el ADN del padre', 'disuelven las capas del óvulo', 'producen testosterona'], 0, [
    'Correcto: el flagelo necesita ATP para moverse.',
    'El ADN está en el núcleo de la cabeza.',
    'Eso lo hacen las enzimas del acrosoma.',
    'La testosterona la producen las células de Leydig del testículo.',
  ], {formato: 'completamiento'}),
  q('cn-rh-09', `${RH}-5`, PP, 2, 'Un óvulo (23 cromosomas) es fecundado por un espermatozoide (23). El cigoto tiene ____ cromosomas.', ['46', '23', '92', '69'], 0, [
    'Correcto: 23 + 23 = 46.',
    'Ese es el número de cada gameto.',
    'Se suman los núcleos de dos gametos haploides, no de dos células diploides.',
    'No se suman tres juegos de cromosomas.',
  ], {formato: 'completamiento'}),
  q('cn-rh-10', `${RH}-5`, PP, 2, '¿De qué depende que el bebé sea niño o niña?', ['Del cromosoma sexual del espermatozoide', 'Del cromosoma sexual del óvulo', 'De la alimentación de la madre', 'Del día del ciclo en que ocurre la fecundación'], 0, [
    'Correcto: el espermatozoide puede llevar X o Y; el óvulo siempre lleva X.',
    'El óvulo siempre aporta un X.',
    'La alimentación no determina el sexo.',
    'El día del ciclo no determina el sexo.',
  ]),
  q('cn-rh-11', `${RH}-6`, D, 2, 'Ordena las etapas del desarrollo prenatal.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: germinal, embrionaria y fetal.',
    'La etapa germinal (cigoto e implantación) va primero.',
    'La etapa fetal es la última.',
    'La etapa fetal no va primero.',
  ], {formato: 'ordenamiento', elementos: ['Fetal', 'Germinal o preembrionaria', 'Embrionaria'], solucion: [1, 2, 0]}),
  q('cn-rh-12', `${RH}-6`, PP, 2, '¿En qué etapa se forman los órganos del bebé y es más dañino el consumo de alcohol?', ['Embrionaria (semanas 3 a 8)', 'Germinal (semanas 1 y 2)', 'Fetal (desde la semana 9)', 'Durante el parto'], 0, [
    'Correcto: en la organogénesis cualquier daño puede causar malformaciones.',
    'En la germinal ocurren la segmentación y la implantación.',
    'En la fetal los órganos ya formados crecen y maduran.',
    'El alcohol afecta durante el embarazo, sobre todo al inicio.',
  ]),
  q('cn-rh-13', `${RH}-6`, PP, 1, 'La salida de la placenta después del nacimiento se llama ____.', ['alumbramiento', 'dilatación', 'expulsión', 'implantación'], 0, [
    'Correcto: es la tercera etapa del parto.',
    'La dilatación es la apertura del cuello uterino.',
    'La expulsión es la salida del bebé.',
    'La implantación ocurre al inicio del embarazo.',
  ], {formato: 'completamiento'}),

  // ── Aparatos y sistemas
  q('cn-as-01', `${AS}-1`, D, 2, '¿En qué órgano se absorbe la mayor parte de los nutrientes?', ['Intestino delgado', 'Estómago', 'Intestino grueso', 'Esófago'], 0, [
    'Correcto: sus vellosidades multiplican la superficie de absorción.',
    'El estómago digiere, pero absorbe muy poco.',
    'El intestino grueso absorbe sobre todo agua y sales.',
    'El esófago solo transporta el bolo.',
  ]),
  q('cn-as-02', `${AS}-1`, PP, 2, 'La bilis, producida por el hígado, sirve para ____.', ['emulsionar las grasas', 'digerir las proteínas', 'absorber el agua', 'digerir el almidón'], 0, [
    'Correcto: las divide en gotitas para que las enzimas actúen.',
    'Las proteínas las digieren la pepsina y las enzimas del páncreas.',
    'El agua se absorbe en el intestino grueso.',
    'El almidón lo digieren la amilasa salival y la pancreática.',
  ], {formato: 'completamiento'}),
  q('cn-as-03', `${AS}-2`, D, 2, '¿Dónde ocurre el intercambio de oxígeno y dióxido de carbono?', ['En los alvéolos pulmonares', 'En la tráquea', 'En los bronquios', 'En la laringe'], 0, [
    'Correcto: están rodeados de capilares y los gases pasan por difusión.',
    'La tráquea solo conduce el aire.',
    'Los bronquios conducen el aire hacia los pulmones.',
    'En la laringe están las cuerdas vocales.',
  ]),
  q('cn-as-04', `${AS}-2`, PP, 2, 'Durante la inspiración, el diafragma ____.', ['se contrae y baja', 'se relaja y sube', 'no se mueve', 'empuja el aire hacia afuera'], 0, [
    'Correcto: el tórax aumenta de volumen y entra el aire.',
    'Eso pasa en la espiración.',
    'Es el músculo principal de la respiración.',
    'Al bajar, deja entrar el aire.',
  ], {formato: 'completamiento'}),
  q('cn-as-05', `${AS}-3`, D, 3, '¿Qué vaso lleva sangre pobre en oxígeno desde el corazón a los pulmones?', ['La arteria pulmonar', 'La vena pulmonar', 'La aorta', 'La vena cava'], 0, [
    'Correcto: sale del ventrículo derecho hacia los pulmones.',
    'Las venas pulmonares traen sangre oxigenada al corazón.',
    'La aorta lleva sangre oxigenada a todo el cuerpo.',
    'Las venas cavas traen sangre al corazón desde el cuerpo.',
  ]),
  q('cn-as-06', `${AS}-3`, PP, 2, 'Ordena el recorrido de la circulación menor desde el corazón.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: ventrículo derecho, arteria pulmonar, pulmones, venas pulmonares (y llega a la aurícula izquierda).',
    'La sangre sale del ventrículo derecho.',
    'Primero pasa por la arteria pulmonar, luego por los pulmones.',
    'Las venas pulmonares cierran el recorrido.',
  ], {formato: 'ordenamiento', elementos: ['Pulmones', 'Ventrículo derecho', 'Venas pulmonares', 'Arteria pulmonar'], solucion: [1, 3, 0, 2]}),
  q('cn-as-07', `${AS}-4`, D, 2, 'Relaciona cada glándula con su hormona.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: tiroides-tiroxina, páncreas-insulina, suprarrenales-adrenalina, hipófisis-hormona del crecimiento.',
    'La tiroides produce tiroxina y el páncreas, insulina.',
    'El páncreas produce insulina y las suprarrenales, adrenalina.',
    'Las suprarrenales producen adrenalina y la hipófisis, hormona del crecimiento.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Tiroides', 'Páncreas', 'Suprarrenales', 'Hipófisis'], derecha: ['Adrenalina', 'Tiroxina', 'Hormona del crecimiento', 'Insulina']}, solucion: [1, 3, 0, 2]}),
  q('cn-as-08', `${AS}-4`, PP, 2, 'La falta de yodo en la dieta afecta a la glándula ____ y puede causar bocio.', ['tiroides', 'hipófisis', 'paratiroides', 'suprarrenal'], 0, [
    'Correcto: la tiroides necesita yodo para fabricar tiroxina.',
    'La hipófisis controla a la tiroides, pero no usa yodo.',
    'Las paratiroides regulan el calcio.',
    'Las suprarrenales producen adrenalina y cortisol.',
  ], {formato: 'completamiento'}),
  q('cn-as-09', `${AS}-5`, D, 2, 'Una persona con una lesión en el cerebelo tendrá problemas de ____.', ['equilibrio y coordinación', 'memoria', 'respiración', 'visión'], 0, [
    'Correcto: el cerebelo coordina los movimientos y el equilibrio.',
    'La memoria depende del cerebro.',
    'La respiración la controla el bulbo raquídeo.',
    'La visión se procesa en el cerebro.',
  ], {formato: 'completamiento'}),
  q('cn-as-10', `${AS}-5`, PP, 2, 'Ordena el recorrido del impulso en un acto reflejo.', ['3, 1, 4, 2, 5', '1, 3, 4, 2, 5', '3, 4, 1, 2, 5', '3, 1, 2, 4, 5'], 0, [
    'Correcto: receptor, neurona sensitiva, médula espinal, neurona motora y músculo.',
    'Todo empieza en el receptor de la piel.',
    'La neurona sensitiva lleva el impulso a la médula.',
    'La médula procesa antes de que actúe la neurona motora.',
  ], {formato: 'ordenamiento', elementos: ['Neurona sensitiva', 'Neurona motora', 'Receptor de la piel', 'Médula espinal', 'Músculo'], solucion: [2, 0, 3, 1, 4]}),
  q('cn-as-11', `${AS}-5`, PP, 2, 'Ante un susto, el corazón se acelera y se dilatan las pupilas. ¿Qué parte del sistema nervioso actúa?', ['El sistema simpático', 'El sistema parasimpático', 'El cerebelo', 'Los nervios craneales del olfato'], 0, [
    'Correcto: el simpático prepara al cuerpo para huir o defenderse.',
    'El parasimpático calma: baja el ritmo cardíaco.',
    'El cerebelo coordina el movimiento.',
    'El olfato no participa en esta respuesta.',
  ]),
  q('cn-as-12', `${AS}-6`, PP, 2, '¿Qué estructura une un músculo con un hueso?', ['El tendón', 'El ligamento', 'El cartílago', 'La médula ósea'], 0, [
    'Correcto: como el tendón de Aquiles.',
    'El ligamento une hueso con hueso.',
    'El cartílago cubre las superficies de las articulaciones.',
    'La médula ósea está dentro del hueso y produce células sanguíneas.',
  ]),
  q('cn-as-13', `${AS}-6`, PP, 2, 'Las articulaciones entre los huesos del cráneo de un adulto son ____.', ['inmóviles', 'móviles', 'semimóviles', 'ligamentos'], 0, [
    'Correcto: protegen el encéfalo y no se mueven.',
    'Las móviles son como la rodilla o el codo.',
    'Las semimóviles son como las de la columna.',
    'Los ligamentos son estructuras, no un tipo de articulación.',
  ], {formato: 'completamiento'}),
  q('cn-as-14', `${AS}-7`, D, 2, '¿Qué células del sistema inmunológico producen anticuerpos?', ['Los linfocitos B', 'Los glóbulos rojos', 'Las plaquetas', 'Las neuronas'], 0, [
    'Correcto: los linfocitos B (y las células plasmáticas que forman).',
    'Los glóbulos rojos transportan oxígeno.',
    'Las plaquetas participan en la coagulación.',
    'Las neuronas transmiten impulsos.',
  ]),
  q('cn-as-15', `${AS}-7`, PP, 2, '¿Cuáles son órganos del sistema inmunológico?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: el timo, los ganglios linfáticos y el bazo.',
    'El páncreas es una glándula digestiva y endocrina.',
    'El páncreas no forma parte del sistema inmunológico.',
    'El páncreas no forma parte del sistema inmunológico.',
  ], {formato: 'seleccion', elementos: ['Timo', 'Páncreas', 'Ganglios linfáticos', 'Bazo'], solucion: [0, 2, 3]}),

  // ── Sistema inmunológico
  q('cn-si-01', `${SI}-1`, D, 2, 'Un niño recibe la vacuna contra el sarampión. ¿Qué tipo de inmunidad adquiere?', ['Activa artificial', 'Pasiva artificial', 'Activa natural', 'Pasiva natural'], 0, [
    'Correcto: su cuerpo fabrica los anticuerpos a partir de la vacuna.',
    'Pasiva sería recibir anticuerpos ya hechos.',
    'La activa natural se logra al tener la enfermedad.',
    'La pasiva natural se recibe de la madre.',
  ]),
  q('cn-si-02', `${SI}-1`, D, 2, 'Un bebé recibe anticuerpos de su madre a través de la leche materna. Es inmunidad ____.', ['pasiva natural', 'activa natural', 'activa artificial', 'innata'], 0, [
    'Correcto: recibe anticuerpos ya hechos de forma natural.',
    'No fabrica él los anticuerpos.',
    'No es una vacuna.',
    'La innata no depende de anticuerpos específicos recibidos.',
  ], {formato: 'completamiento'}),
  q('cn-si-03', `${SI}-1`, D, 2, '¿Qué característica es propia de la inmunidad adaptativa?', ['Tiene memoria', 'Es igual contra cualquier invasor', 'Es la primera barrera', 'Actúa solo con la fiebre'], 0, [
    'Correcto: la segunda vez reconoce al patógeno y responde más rápido.',
    'Eso describe la inmunidad innata.',
    'La primera barrera son la piel y las mucosas (innata).',
    'La fiebre es parte de la respuesta innata.',
  ]),
  q('cn-si-04', `${SI}-1`, PP, 2, 'Tras la mordedura de una serpiente venenosa se aplica suero antiofídico porque ____.', ['aporta anticuerpos ya hechos de inmediato', 'enseña al cuerpo a fabricar anticuerpos', 'deja memoria de por vida', 'es una vacuna'], 0, [
    'Correcto: es inmunidad pasiva artificial, inmediata pero corta.',
    'Eso lo hace una vacuna, que tarda semanas.',
    'La inmunidad pasiva dura poco.',
    'Es un suero, no una vacuna.',
  ], {formato: 'completamiento'}),
  q('cn-si-05', `${SI}-1`, PP, 2, 'Relaciona cada caso con su tipo de inmunidad.', ['1a, 2c, 3d, 4b', '1c, 2a, 3d, 4b', '1a, 2d, 3c, 4b', '1a, 2c, 3b, 4d'], 0, [
    'Correcto: varicela pasada-activa natural, vacuna-activa artificial, leche materna-pasiva natural, suero-pasiva artificial.',
    'Haber tenido la enfermedad es activa natural; la vacuna, activa artificial.',
    'La vacuna es activa artificial y la leche materna, pasiva natural.',
    'La leche materna es pasiva natural y el suero, pasiva artificial.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Haber tenido varicela', 'Vacuna contra la influenza', 'Leche materna', 'Suero antiofídico'], derecha: ['Activa natural', 'Pasiva artificial', 'Activa artificial', 'Pasiva natural']}, solucion: [0, 2, 3, 1]}),
  q('cn-si-06', `${SI}-1`, PP, 1, '¿Cuáles forman parte de la inmunidad innata?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: la piel, la fiebre y la fagocitosis actúan contra cualquier invasor.',
    'Los anticuerpos de una vacuna son de la inmunidad adaptativa.',
    'Los anticuerpos de una vacuna son de la inmunidad adaptativa.',
    'Los anticuerpos de una vacuna son de la inmunidad adaptativa.',
  ], {formato: 'seleccion', elementos: ['La piel', 'La fiebre', 'Los anticuerpos producidos tras una vacuna', 'La fagocitosis'], solucion: [0, 1, 3]}),
  q('cn-si-07', `${SI}-1`, PP, 2, '¿Por qué la inmunidad pasiva dura poco?', ['Porque el cuerpo no fabrica esos anticuerpos ni guarda memoria', 'Porque los anticuerpos son muy fuertes', 'Porque solo funciona en bebés', 'Porque se elimina con la fiebre'], 0, [
    'Correcto: los anticuerpos recibidos se degradan en semanas o meses.',
    'Su fuerza no es la razón: es que no se renuevan.',
    'También se aplica en adultos (sueros).',
    'La fiebre no elimina los anticuerpos.',
  ]),
  q('cn-si-08', `${SI}-1`, PP, 2, 'Una persona que ya tuvo paperas no vuelve a enfermar de paperas porque ____.', ['sus linfocitos de memoria reconocen al virus', 'el virus desapareció del mundo', 'recibió anticuerpos de otra persona', 'su piel es más gruesa'], 0, [
    'Correcto: es inmunidad activa natural con memoria.',
    'El virus sigue existiendo; ella está protegida.',
    'Fabricó sus propios anticuerpos al enfermar.',
    'La piel no cambia por haber tenido la enfermedad.',
  ], {formato: 'completamiento'}),

  // ── Salud sexual
  q('cn-ss-01', `${SS}-1`, D, 1, '¿Qué método protege a la vez del embarazo y de las infecciones de transmisión sexual?', ['El preservativo', 'La píldora anticonceptiva', 'El DIU', 'El método del ritmo'], 0, [
    'Correcto: es una barrera física.',
    'La píldora no protege de las ITS.',
    'El DIU no protege de las ITS.',
    'El ritmo no protege de las ITS y es poco eficaz.',
  ]),
  q('cn-ss-02', `${SS}-1`, PP, 2, 'El implante subdérmico es un método anticonceptivo ____.', ['hormonal', 'de barrera', 'natural', 'definitivo'], 0, [
    'Correcto: libera hormonas que impiden la ovulación.',
    'No es una barrera física.',
    'No depende de calcular los días fértiles.',
    'Se puede retirar: no es definitivo.',
  ], {formato: 'completamiento'}),
  q('cn-ss-03', `${SS}-1`, PP, 2, 'Relaciona cada método con su tipo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: vasectomía-definitivo, preservativo-barrera, píldora-hormonal, calendario-natural.',
    'La vasectomía es definitiva y el preservativo, de barrera.',
    'El preservativo es de barrera y la píldora, hormonal.',
    'El calendario es natural; la píldora, hormonal.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Vasectomía', 'Preservativo', 'Píldora', 'Método del calendario'], derecha: ['De barrera', 'Natural', 'Definitivo', 'Hormonal']}, solucion: [2, 0, 3, 1]}),
  q('cn-ss-04', `${SS}-2`, D, 2, '¿Cuál de estas infecciones de transmisión sexual es causada por una bacteria y se cura con antibióticos?', ['Sífilis', 'VIH', 'Virus del papiloma humano', 'Herpes genital'], 0, [
    'Correcto: la causa la bacteria Treponema pallidum.',
    'El VIH es un virus: no se cura con antibióticos.',
    'El VPH es un virus.',
    'El herpes es un virus.',
  ]),
  q('cn-ss-05', `${SS}-2`, D, 2, '¿Qué ITS puede causar cáncer de cuello uterino y tiene vacuna?', ['El virus del papiloma humano (VPH)', 'La gonorrea', 'La sífilis', 'La tricomoniasis'], 0, [
    'Correcto: por eso se vacuna en la edad escolar.',
    'La gonorrea es bacteriana y no se asocia con ese cáncer.',
    'La sífilis es bacteriana.',
    'La tricomoniasis la causa un protozoo.',
  ]),
  q('cn-ss-06', `${SS}-2`, PP, 2, '¿Cuáles son ITS causadas por virus?', ['1, 3 y 4', '1 y 2', '2 y 4', '1, 2 y 3'], 0, [
    'Correcto: VIH, herpes genital y hepatitis B.',
    'La gonorrea es bacteriana.',
    'La gonorrea es bacteriana.',
    'La gonorrea es bacteriana.',
  ], {formato: 'seleccion', elementos: ['VIH', 'Gonorrea', 'Herpes genital', 'Hepatitis B'], solucion: [0, 2, 3]}),
  q('cn-ss-07', `${SS}-2`, PP, 1, 'La tricomoniasis es causada por un ____.', ['protozoo', 'virus', 'hongo', 'gusano'], 0, [
    'Correcto: Trichomonas vaginalis, un protozoo flagelado.',
    'No es un virus.',
    'No es un hongo.',
    'No es un gusano.',
  ], {formato: 'completamiento'}),
  q('cn-ss-08', `${SS}-2`, PP, 2, '¿Por qué los antibióticos no curan el VIH?', ['Porque es un virus y los antibióticos actúan contra bacterias', 'Porque el VIH es un hongo', 'Porque el VIH no causa enfermedad', 'Porque solo se curan las ITS de los hombres'], 0, [
    'Correcto: el VIH se controla con antirretrovirales.',
    'El VIH es un virus.',
    'Sin tratamiento puede llevar al sida.',
    'El sexo de la persona no cambia el tratamiento.',
  ]),

  // ── Patógenos
  q('cn-pt-01', `${PT}-1`, D, 2, '¿Qué estructura de la bacteria contiene su ADN principal?', ['El nucleoide', 'El núcleo con membrana', 'La cápsula', 'El flagelo'], 0, [
    'Correcto: el ADN circular está libre en el citoplasma, en el nucleoide.',
    'Las bacterias no tienen núcleo con membrana.',
    'La cápsula es una capa externa de protección.',
    'El flagelo sirve para moverse.',
  ]),
  q('cn-pt-02', `${PT}-1`, PP, 2, 'Los pequeños anillos de ADN que pueden llevar genes de resistencia a antibióticos se llaman ____.', ['plásmidos', 'ribosomas', 'pili', 'capsómeros'], 0, [
    'Correcto: pueden pasar de una bacteria a otra.',
    'Los ribosomas fabrican proteínas.',
    'Los pili son filamentos para adherirse y pasar ADN, no el ADN mismo.',
    'Los capsómeros forman la cápside de los virus.',
  ], {formato: 'completamiento'}),
  q('cn-pt-03', `${PT}-2`, D, 2, '¿Por qué tomar un antibiótico para la gripe favorece la resistencia bacteriana?', ['Porque no sirve contra el virus y selecciona a las bacterias resistentes del cuerpo', 'Porque el virus se vuelve resistente', 'Porque la persona se vuelve resistente', 'Porque cura la gripe más rápido'], 0, [
    'Correcto: el uso innecesario elimina bacterias sensibles y deja a las resistentes.',
    'Los antibióticos no actúan sobre los virus.',
    'La que se vuelve resistente es la bacteria, no la persona.',
    'No cura la gripe: es una infección viral.',
  ]),
  q('cn-pt-04', `${PT}-2`, PP, 2, '¿Cuáles de estas prácticas aumentan la resistencia a los antibióticos?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: automedicarse, dejar el tratamiento a la mitad y usar antibióticos para engordar animales.',
    'Completar el tratamiento ayuda a evitar la resistencia.',
    'Completar el tratamiento ayuda a evitar la resistencia.',
    'Completar el tratamiento ayuda a evitar la resistencia.',
  ], {formato: 'seleccion', elementos: ['Automedicarse con antibióticos', 'Dejar el tratamiento cuando uno se siente mejor', 'Completar el tratamiento indicado por el médico', 'Dar antibióticos a los animales para que engorden'], solucion: [0, 1, 3]}),
  q('cn-pt-05', `${PT}-3`, D, 2, '¿Qué afirmación sobre los virus es correcta?', ['Solo se reproducen dentro de una célula viva', 'Son células procariotas', 'Tienen ribosomas propios', 'Tienen ADN y ARN a la vez'], 0, [
    'Correcto: son parásitos intracelulares obligados.',
    'No son células.',
    'Usan los ribosomas de la célula que infectan.',
    'Tienen ADN o ARN, no los dos.',
  ]),
  q('cn-pt-06', `${PT}-3`, PP, 2, 'La cubierta de proteína que protege el material genético de un virus se llama ____.', ['cápside', 'pared celular', 'membrana nuclear', 'cápsula'], 0, [
    'Correcto: formada por unidades llamadas capsómeros.',
    'La pared celular es propia de bacterias, hongos y plantas.',
    'Los virus no tienen núcleo.',
    'La cápsula es una capa de algunas bacterias.',
  ], {formato: 'completamiento'}),
  q('cn-pt-07', `${PT}-3`, PP, 3, 'Ordena las etapas del ciclo lítico de un virus.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: fijación, penetración del material genético, replicación y ensamblaje, y liberación.',
    'Primero el virus debe fijarse a la célula.',
    'Después de fijarse, introduce su material genético.',
    'La liberación es la última etapa.',
  ], {formato: 'ordenamiento', elementos: ['Replicación y ensamblaje de virus nuevos', 'Fijación a la célula', 'Liberación de los virus', 'Penetración del material genético'], solucion: [1, 3, 0, 2]}),
  q('cn-pt-08', `${PT}-4`, D, 1, 'El dengue se transmite por ____.', ['la picadura del mosquito Aedes aegypti', 'el agua contaminada', 'las gotitas al toser', 'el contacto con la piel'], 0, [
    'Correcto: el mosquito es el vector del virus.',
    'El agua contaminada transmite cólera o tifoidea.',
    'Las gotitas transmiten la gripe o la tuberculosis.',
    'El dengue no se contagia por contacto directo.',
  ], {formato: 'completamiento'}),
  q('cn-pt-09', `${PT}-4`, PP, 2, 'Relaciona cada enfermedad con su vía de contagio.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: cólera-agua y alimentos, tuberculosis-aire, dengue-vector, hepatitis B-sangre y contacto sexual.',
    'El cólera se contagia por agua y la tuberculosis por el aire.',
    'La tuberculosis es por el aire y el dengue por un vector.',
    'El dengue es por un vector y la hepatitis B por la sangre.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cólera', 'Tuberculosis', 'Dengue', 'Hepatitis B'], derecha: ['Picadura de mosquito', 'Agua y alimentos contaminados', 'Sangre y contacto sexual', 'Gotitas en el aire']}, solucion: [1, 3, 0, 2]}),
  q('cn-pt-10', `${PT}-4`, PP, 2, '¿Cuál es la medida más eficaz para prevenir la fiebre tifoidea y el cólera?', ['Consumir agua segura y lavarse las manos', 'Usar mascarilla', 'Usar repelente', 'Usar preservativo'], 0, [
    'Correcto: se contagian por agua y alimentos contaminados con heces.',
    'La mascarilla protege de lo que se contagia por el aire.',
    'El repelente protege de los vectores.',
    'El preservativo protege de las ITS.',
  ]),
  // ── Refuerzo: cada tema llega a 10 preguntas de prueba
  q('cn-si-09', `${SI}-1`, PP, 2, 'La fiebre y la inflamación de una herida forman parte de la inmunidad ____.', ['innata', 'adaptativa', 'pasiva artificial', 'activa artificial'], 0, [
    'Correcto: son respuestas generales, iguales ante cualquier invasor.',
    'La adaptativa es específica y la realizan los linfocitos.',
    'No se recibieron anticuerpos ya hechos.',
    'No hubo vacuna.',
  ], {formato: 'completamiento'}),
  q('cn-si-10', `${SI}-1`, PP, 3, '¿Por qué una vacuna tarda semanas en proteger y un suero protege de inmediato?', ['La vacuna hace que el cuerpo fabrique sus anticuerpos; el suero ya trae anticuerpos hechos', 'El suero es más fuerte', 'La vacuna solo funciona en niños', 'El suero deja memoria y la vacuna no'], 0, [
    'Correcto: inmunidad activa frente a pasiva.',
    'No es cuestión de fuerza, sino de quién produce los anticuerpos.',
    'Las vacunas también se aplican a adultos.',
    'Es al revés: la vacuna deja memoria.',
  ]),
  q('cn-ss-09', `${SS}-1`, PP, 2, 'La vasectomía y la ligadura de trompas son métodos ____.', ['definitivos', 'naturales', 'de barrera', 'hormonales temporales'], 0, [
    'Correcto: son quirúrgicos y permanentes.',
    'Los naturales se basan en el ciclo menstrual.',
    'Los de barrera impiden el paso de los espermatozoides durante la relación.',
    'No usan hormonas.',
  ], {formato: 'completamiento'}),
  q('cn-ss-10', `${SS}-2`, PP, 2, '¿Cuáles medidas previenen las infecciones de transmisión sexual?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: preservativo, vacunas (VPH y hepatitis B) y pruebas con tratamiento oportuno.',
    'La píldora anticonceptiva no protege de las ITS.',
    'La píldora no protege de las ITS.',
    'La píldora no protege de las ITS.',
  ], {formato: 'seleccion', elementos: ['Usar preservativo', 'Vacunarse contra el VPH y la hepatitis B', 'Tomar la píldora anticonceptiva', 'Hacerse pruebas y tratarse a tiempo'], solucion: [0, 1, 3]}),
  // ── Una pregunta más en las lecciones que tenían dos
  q('cn-rh-14', `${RH}-1`, PP, 2, '¿Por qué los testículos están en el escroto, fuera de la cavidad abdominal?', ['Porque los espermatozoides se forman mejor a una temperatura algo menor que la del cuerpo', 'Para producir orina', 'Para fabricar óvulos', 'Porque ahí se produce la insulina'], 0, [
    'Correcto: unos grados menos favorecen la espermatogénesis.',
    'La orina la producen los riñones.',
    'Los óvulos se forman en los ovarios.',
    'La insulina la produce el páncreas.',
  ]),
  q('cn-rh-15', `${RH}-2`, PP, 2, 'Relaciona cada órgano femenino con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: ovario-produce óvulos y hormonas, trompa-lugar de la fecundación, útero-desarrollo del embrión, vagina-canal del parto.',
    'El ovario produce óvulos; la trompa es donde ocurre la fecundación.',
    'La trompa es el lugar de la fecundación; el útero alberga al embrión.',
    'El útero alberga al embrión; la vagina es el canal del parto.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ovario', 'Trompa de Falopio', 'Útero', 'Vagina'], derecha: ['Ahí se desarrolla el embrión', 'Produce óvulos y hormonas', 'Canal del parto', 'Ahí ocurre la fecundación']}, solucion: [1, 3, 0, 2]}),
  q('cn-rh-16', `${RH}-3`, PP, 2, 'La salida del ovocito del ovario hacia la trompa se llama ____.', ['ovulación', 'menstruación', 'implantación', 'fecundación'], 0, [
    'Correcto: ocurre hacia la mitad del ciclo.',
    'La menstruación es la salida del endometrio.',
    'La implantación es del embrión en el útero.',
    'La fecundación es la unión con el espermatozoide.',
  ], {formato: 'completamiento'}),
  q('cn-as-16', `${AS}-1`, PP, 2, 'Ordena el recorrido del alimento por el aparato digestivo.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: boca, esófago, estómago e intestino delgado.',
    'El alimento entra por la boca.',
    'Del esófago pasa al estómago.',
    'El intestino delgado va después del estómago.',
  ], {formato: 'ordenamiento', elementos: ['Esófago', 'Intestino delgado', 'Boca', 'Estómago'], solucion: [2, 0, 3, 1]}),
  q('cn-as-17', `${AS}-3`, PP, 2, '¿Qué vasos sanguíneos permiten el intercambio de sustancias con las células?', ['Los capilares', 'Las arterias', 'Las venas', 'La aorta'], 0, [
    'Correcto: sus paredes son tan finas que dejan pasar oxígeno, nutrientes y desechos.',
    'Las arterias llevan la sangre desde el corazón.',
    'Las venas la regresan al corazón.',
    'La aorta es la arteria principal.',
  ]),
  q('cn-as-18', `${AS}-6`, PP, 1, 'Además de sostener y proteger, los huesos ____.', ['producen células de la sangre en la médula ósea roja', 'producen hormonas digestivas', 'transmiten impulsos nerviosos', 'absorben nutrientes'], 0, [
    'Correcto: y guardan calcio.',
    'Las hormonas digestivas no se producen en el hueso.',
    'Eso lo hace el sistema nervioso.',
    'Eso lo hace el intestino delgado.',
  ], {formato: 'completamiento'}),
  q('cn-as-19', `${AS}-7`, PP, 2, '¿En qué órgano maduran los linfocitos T?', ['En el timo', 'En el bazo', 'En el hígado', 'En los riñones'], 0, [
    'Correcto: de ahí viene la letra T.',
    'El bazo filtra la sangre y alberga linfocitos, pero no es donde maduran los T.',
    'El hígado no es un órgano linfoide.',
    'Los riñones filtran la sangre y forman la orina.',
  ]),
  q('cn-pt-11', `${PT}-1`, PP, 2, '¿Para qué le sirven los flagelos a una bacteria?', ['Para moverse', 'Para guardar su ADN', 'Para fabricar proteínas', 'Para hacer fotosíntesis'], 0, [
    'Correcto: son estructuras de locomoción.',
    'El ADN está en el nucleoide y los plásmidos.',
    'Las proteínas se fabrican en los ribosomas.',
    'Los flagelos no hacen fotosíntesis.',
  ]),
];
