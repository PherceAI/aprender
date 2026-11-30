import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Ciencias Naturales EGB Superior · Unidades «Materia y energía» y «La Tierra y el Universo» (ficha 4.2, págs. 7 y 8).
// Escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

export const LECCIONES_MATERIA_TIERRA: Record<string, TemaAbierto> = {
  'carbono-biomoleculas': {
    abierto: true,
    minutos: {1: 7, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El carbono (número atómico 6) es la base de la química orgánica y de la vida. Su secreto está en sus 4 electrones de valencia: puede formar 4 enlaces covalentes y unirse consigo mismo en cadenas larguísimas.'},
        {
          tipo: 'puntos',
          titulo: 'Propiedades químicas',
          puntos: [
            'Tetravalencia: forma 4 enlaces covalentes.',
            'Concatenación: se une a otros carbonos en cadenas lineales, ramificadas o en anillos.',
            'Forma enlaces simples, dobles y triples.',
            'Se combina sobre todo con hidrógeno, oxígeno, nitrógeno, azufre y fósforo.',
            'Combustión: con oxígeno suficiente produce CO₂; con poco oxígeno, monóxido de carbono (CO), un gas tóxico.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Propiedades físicas: sus formas (alótropos)',
          columnas: ['Diamante', 'Grafito'],
          filas: [
            {aspecto: 'Estructura', a: 'Cada carbono unido a otros 4 en una red rígida.', b: 'Capas planas que se deslizan entre sí.'},
            {aspecto: 'Dureza', a: 'El material natural más duro.', b: 'Blando: deja marca en el papel (mina del lápiz).'},
            {aspecto: 'Electricidad', a: 'No la conduce.', b: 'Sí la conduce.'},
          ],
        },
        {tipo: 'clave', texto: 'Diamante y grafito son el mismo elemento: cambian sus propiedades porque sus átomos se ordenan distinto. También son alótropos el grafeno, los fullerenos y el carbón amorfo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Las biomoléculas son las moléculas de los seres vivos. Las inorgánicas son el agua, las sales minerales y algunos gases; las orgánicas, formadas por cadenas de carbono, son cuatro grupos.'},
        {
          tipo: 'comparacion',
          titulo: 'Las cuatro biomoléculas orgánicas',
          columnas: ['Unidad y ejemplos', 'Función principal'],
          filas: [
            {aspecto: 'Carbohidratos (glúcidos)', a: 'Monosacáridos (glucosa, fructosa), disacáridos (sacarosa, lactosa) y polisacáridos (almidón, glucógeno, celulosa).', b: 'Energía inmediata; reserva (almidón en plantas, glucógeno en animales) y estructura (celulosa).'},
            {aspecto: 'Lípidos', a: 'Grasas y aceites, fosfolípidos, colesterol.', b: 'Reserva de energía a largo plazo, membranas y hormonas. No se disuelven en agua.'},
            {aspecto: 'Proteínas', a: 'Cadenas de aminoácidos unidos por enlaces peptídicos (hay 20 aminoácidos).', b: 'Estructura (colágeno, queratina), enzimas, transporte (hemoglobina), defensa (anticuerpos), hormonas (insulina).'},
            {aspecto: 'Ácidos nucleicos', a: 'ADN y ARN, formados por nucleótidos (azúcar, fosfato y base nitrogenada).', b: 'Guardar y expresar la información genética.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'ADN frente a ARN',
          puntos: [
            'ADN: doble hélice, azúcar desoxirribosa y bases A, T, G y C.',
            'ARN: una sola cadena, azúcar ribosa y uracilo (U) en lugar de timina.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El lugol en la papa',
          situacion: 'En el laboratorio, una gota de lugol sobre una rodaja de papa se pone azul oscura.',
          explicacion: 'El lugol detecta almidón, el polisacárido de reserva de las plantas. En un pedazo de carne no pasaría: los animales guardan glucógeno.',
        },
        {tipo: 'clave', texto: 'Celulosa y quitina son estructurales; almidón y glucógeno son de reserva. Las enzimas son proteínas.'},
      ],
    },
  },

  'movimiento-fuerza': {
    abierto: true,
    minutos: {1: 8, 2: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un cuerpo está en movimiento cuando cambia de posición respecto a un punto de referencia. Para describirlo se usan cuatro ideas que el examen suele mezclar.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro ideas',
          puntos: [
            'Trayectoria: la línea que dibuja el cuerpo al moverse (recta, curva, circular).',
            'Distancia: la longitud total recorrida sobre la trayectoria. El desplazamiento, en cambio, es la línea recta del punto de partida al de llegada.',
            'Velocidad: el desplazamiento por unidad de tiempo, v = d ÷ t, en m/s o km/h. Tiene dirección; la rapidez solo dice cuán rápido.',
            'Aceleración: el cambio de la velocidad por unidad de tiempo, a = (v final − v inicial) ÷ t, en m/s².',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La pista del estadio',
          situacion: 'Una atleta da una vuelta completa a una pista de 400 m en 80 s y termina donde empezó. ¿Cuál fue su distancia, su desplazamiento y su rapidez media?',
          explicacion: 'Distancia: 400 m. Desplazamiento: 0 m, porque llegó al mismo punto. Rapidez media: 400 ÷ 80 = 5 m/s.',
        },
        {
          tipo: 'ejemplo',
          titulo: 'El bus que arranca',
          situacion: 'Un bus parte del reposo y a los 10 s va a 20 m/s. ¿Cuál es su aceleración?',
          explicacion: 'a = (20 − 0) ÷ 10 = 2 m/s²: cada segundo su velocidad aumenta 2 m/s.',
        },
        {tipo: 'clave', texto: 'Para pasar de km/h a m/s se divide para 3,6: 72 km/h = 20 m/s. Si la velocidad es constante, la aceleración es cero (movimiento rectilíneo uniforme).'},
      ],
      2: [
        {tipo: 'texto', texto: 'Una fuerza es una interacción que puede cambiar el estado de movimiento de un cuerpo (ponerlo en marcha, frenarlo, desviarlo) o deformarlo. Se mide en newtons (N) y tiene dirección y sentido.'},
        {
          tipo: 'puntos',
          titulo: 'Las leyes de Newton',
          puntos: [
            '1.ª, inercia: si la fuerza neta es cero, el cuerpo sigue en reposo o en movimiento rectilíneo uniforme.',
            '2.ª, F = m × a: cuanto mayor la fuerza, mayor la aceleración; cuanto mayor la masa, menor la aceleración.',
            '3.ª, acción y reacción: si A empuja a B, B empuja a A con la misma fuerza en sentido contrario.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Fuerzas que actúan sobre los objetos',
          puntos: [
            'Peso: la atracción de la Tierra, P = m × g, con g ≈ 9,8 m/s².',
            'Normal: la que hace una superficie para sostener lo que está apoyado.',
            'Rozamiento: se opone al movimiento entre dos superficies.',
            'Tensión: la que transmite una cuerda.',
            'A distancia: gravitatoria, magnética y eléctrica.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Masa y peso',
          situacion: 'Un astronauta de 70 kg viaja a la Luna, donde g ≈ 1,6 m/s². ¿Cambia su masa? ¿Y su peso?',
          explicacion: 'Su masa sigue siendo 70 kg. Su peso cambia: en la Tierra es 70 × 9,8 = 686 N y en la Luna 70 × 1,6 = 112 N.',
        },
        {tipo: 'clave', texto: 'Para que un cuerpo se mueva a velocidad constante no hace falta una fuerza neta: hace falta para cambiar su velocidad.'},
      ],
    },
  },

  'origen-universo': {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La ciencia propone varias teorías sobre el origen del universo. La más aceptada hoy es la del Big Bang, porque es la que mejor explica las pruebas observadas.'},
        {
          tipo: 'comparacion',
          titulo: 'Las teorías',
          columnas: ['Qué propone', 'Estado'],
          filas: [
            {aspecto: 'Big Bang (Gran Explosión)', a: 'El universo surgió hace unos 13 800 millones de años de un estado muy denso y caliente, y desde entonces se expande y se enfría.', b: 'La más aceptada.'},
            {aspecto: 'Inflacionaria', a: 'En la primera fracción de segundo el universo tuvo una expansión rapidísima.', b: 'Complementa al Big Bang.'},
            {aspecto: 'Estado estacionario', a: 'El universo no tuvo principio y siempre se ve igual; se crea materia nueva al expandirse.', b: 'Descartada por las pruebas.'},
            {aspecto: 'Universo oscilante', a: 'El universo se expande y se contrae en ciclos (Big Bang y Big Crunch).', b: 'Hipótesis sin pruebas suficientes.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las pruebas del Big Bang',
          puntos: [
            'Las galaxias se alejan entre sí: el universo se expande (Hubble, corrimiento al rojo).',
            'La radiación de fondo de microondas, un «eco» del calor inicial (1965).',
            'La abundancia de hidrógeno y helio que predice la teoría.',
          ],
        },
        {tipo: 'clave', texto: 'El Big Bang no fue una explosión en un lugar del espacio: fue la expansión del espacio mismo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El universo está formado por galaxias, y cada galaxia por miles de millones de estrellas con sus planetas y otros cuerpos. Nuestra galaxia es la Vía Láctea, de forma espiral.'},
        {
          tipo: 'comparacion',
          titulo: 'Los cuerpos celestes',
          columnas: ['Qué es', 'Ejemplo'],
          filas: [
            {aspecto: 'Estrella', a: 'Tiene luz propia: fusiona hidrógeno en helio.', b: 'El Sol, una estrella mediana.'},
            {aspecto: 'Planeta', a: 'Gira alrededor de una estrella, es casi esférico y limpió su órbita. Sin luz propia.', b: 'Rocosos: Mercurio, Venus, Tierra, Marte. Gaseosos: Júpiter, Saturno, Urano, Neptuno.'},
            {aspecto: 'Planeta enano', a: 'Como un planeta, pero no ha limpiado su órbita.', b: 'Plutón (desde 2006), Ceres, Eris.'},
            {aspecto: 'Satélite', a: 'Gira alrededor de un planeta.', b: 'La Luna.'},
            {aspecto: 'Asteroide', a: 'Cuerpo rocoso pequeño.', b: 'El cinturón entre Marte y Júpiter.'},
            {aspecto: 'Cometa', a: 'Hielo y polvo; forma una cola al acercarse al Sol.', b: 'El cometa Halley.'},
            {aspecto: 'Nebulosa', a: 'Nube de gas y polvo donde nacen estrellas.', b: 'La nebulosa de Orión.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La estrella de la tarde',
          situacion: 'Al anochecer se ve en el cielo de Quito un punto muy brillante que no titila: la gente lo llama «lucero».',
          explicacion: 'Es Venus, un planeta: no tiene luz propia y brilla porque refleja la luz del Sol. Las estrellas sí titilan y producen su propia luz.',
        },
        {tipo: 'clave', texto: 'Meteoro es la «estrella fugaz» que se ve al quemarse en la atmósfera; meteorito es el fragmento que llega al suelo.'},
      ],
    },
  },

  'ciclos-biogeoquimicos': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los ciclos biogeoquímicos son los recorridos de la materia entre los seres vivos, el aire, el agua y el suelo. La materia no se pierde: circula una y otra vez.'},
        {
          tipo: 'puntos',
          titulo: 'Ciclo del agua',
          puntos: [
            'Evaporación (del mar, ríos y suelo) y transpiración de las plantas.',
            'Condensación: el vapor forma las nubes.',
            'Precipitación: lluvia, granizo o nieve.',
            'Escorrentía (corre por la superficie) e infiltración (baja al subsuelo). El Sol da la energía.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Ciclo del oxígeno',
          puntos: [
            'La fotosíntesis libera oxígeno al aire.',
            'La respiración de los seres vivos y la combustión lo consumen y devuelven CO₂.',
            'Está unido al ciclo del carbono, y en la alta atmósfera forma la capa de ozono.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Ciclo del nitrógeno',
          puntos: [
            'El aire tiene 78 % de nitrógeno (N₂), pero plantas y animales no pueden usarlo así.',
            'Fijación: bacterias como Rhizobium (en las raíces del fréjol y la alfalfa) y los rayos lo convierten en amonio.',
            'Nitrificación: otras bacterias lo pasan a nitritos y nitratos, que absorben las plantas para fabricar proteínas.',
            'Los animales lo obtienen al comer; los descomponedores devuelven amonio al suelo.',
            'Desnitrificación: bacterias devuelven el N₂ a la atmósfera.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Ciclo del azufre',
          puntos: [
            'Está en las rocas y sale por los volcanes como gases (SO₂, H₂S).',
            'Las plantas absorben sulfatos del suelo y los usan en sus proteínas; los descomponedores lo liberan.',
            'Quemar combustibles fósiles libera SO₂, que forma lluvia ácida.',
          ],
        },
        {tipo: 'clave', texto: 'En el ciclo del nitrógeno, todo pasa por las bacterias: fijan, nitrifican y desnitrifican.'},
      ],
    },
  },

  'efectos-antropicos': {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los efectos antrópicos son los cambios que causa la actividad humana en los ecosistemas. Afectan a todos los biomas del mundo: selva, sabana, desierto, pradera, bosque templado, taiga, tundra y los océanos.'},
        {
          tipo: 'comparacion',
          titulo: 'Efecto, causa y ejemplo',
          columnas: ['Causa', 'Ejemplo'],
          filas: [
            {aspecto: 'Deforestación', a: 'Agricultura, ganadería, madera, minería, petróleo.', b: 'La selva amazónica y el bosque del Chocó.'},
            {aspecto: 'Desertificación', a: 'Sobrepastoreo, tala y sequías.', b: 'El bosque seco de Loja y Manabí; el Sahel africano.'},
            {aspecto: 'Cambio climático', a: 'Gases de efecto invernadero (CO₂, metano) por quemar combustibles fósiles y talar.', b: 'Los glaciares del Cotopaxi y del Chimborazo pierden hielo.'},
            {aspecto: 'Contaminación', a: 'Derrames de petróleo, plásticos, agroquímicos, aguas servidas.', b: 'Derrames en ríos amazónicos; plástico en el océano.'},
            {aspecto: 'Especies introducidas', a: 'Animales y plantas traídos por los humanos.', b: 'Cabras, ratas y mora en Galápagos.'},
            {aspecto: 'Sobreexplotación', a: 'Pesca y caza por encima de lo que la especie repone.', b: 'La pesca de tiburón y de pepino de mar.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La quema del páramo',
          situacion: 'Para que crezca pasto tierno para el ganado, algunas personas queman el pajonal del páramo.',
          explicacion: 'Se pierde la vegetación que retiene el agua y el suelo queda expuesto a la erosión: baja el agua que llega a las comunidades y a las ciudades.',
        },
        {tipo: 'clave', texto: 'El efecto invernadero es natural y necesario; el problema es su aumento por la actividad humana, que causa el calentamiento global.'},
      ],
    },
  },

  'origen-vida': {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Desde la antigüedad se ha intentado explicar cómo apareció la vida. Unas teorías fueron descartadas por experimentos y otras siguen en estudio.'},
        {
          tipo: 'comparacion',
          titulo: 'Las teorías',
          columnas: ['Qué propone', 'Quién y qué pasó con ella'],
          filas: [
            {aspecto: 'Creacionismo', a: 'Un ser superior creó la vida.', b: 'Es una creencia religiosa: no se puede comprobar con experimentos.'},
            {aspecto: 'Generación espontánea', a: 'La vida surge de la materia sin vida (gusanos de la carne podrida).', b: 'Aristóteles. La refutaron Redi (1668) y Pasteur (1862).'},
            {aspecto: 'Panspermia', a: 'La vida llegó del espacio en meteoritos.', b: 'Arrhenius. No explica cómo empezó la vida.'},
            {aspecto: 'Quimiosintética (evolución química)', a: 'En la Tierra primitiva, sin oxígeno libre, la energía de rayos y volcanes formó moléculas orgánicas que dieron origen a las primeras células.', b: 'Oparin y Haldane. Apoyada por el experimento de Miller y Urey (1953).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los matraces de Pasteur',
          situacion: 'Pasteur hirvió caldo en matraces con cuello de cisne: el aire entraba, pero el polvo y los microbios quedaban atrapados en la curva. El caldo no se pudrió. Al romper el cuello, sí.',
          explicacion: 'Demostró que los microbios vienen de otros microbios del aire, no del caldo: fue el fin de la generación espontánea.',
        },
        {
          tipo: 'ejemplo',
          titulo: 'El experimento de Miller y Urey',
          situacion: 'Pusieron metano, amoníaco, hidrógeno y vapor de agua en un aparato cerrado y aplicaron descargas eléctricas como rayos.',
          explicacion: 'En pocos días se formaron aminoácidos: mostró que las moléculas de la vida pueden formarse sin vida en condiciones como las de la Tierra primitiva.',
        },
        {tipo: 'clave', texto: 'La atmósfera primitiva no tenía oxígeno libre: lo produjeron después las cianobacterias con la fotosíntesis.'},
      ],
    },
  },

  'cambios-geologicos': {
    abierto: true,
    minutos: {1: 7, 2: 6, 3: 7, 4: 7, 5: 6},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La litosfera, la capa rígida de la Tierra, está partida en placas tectónicas que se mueven unos centímetros al año sobre la astenosfera. Las mueven las corrientes de convección del manto.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tres tipos de límite',
          columnas: ['Qué pasa', 'Ejemplo'],
          filas: [
            {aspecto: 'Divergente', a: 'Las placas se separan y sale magma: se forma corteza nueva.', b: 'Las dorsales oceánicas, como la del Atlántico.'},
            {aspecto: 'Convergente', a: 'Las placas chocan; una se hunde bajo la otra (subducción) o se pliegan.', b: 'La placa de Nazca bajo la Sudamericana forma los Andes.'},
            {aspecto: 'Transformante', a: 'Las placas se deslizan de lado.', b: 'La falla de San Andrés, en California.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El terremoto de 2016',
          situacion: '¿Por qué Ecuador tiene tantos volcanes y terremotos, como el de Pedernales del 16 de abril de 2016?',
          explicacion: 'Porque está sobre un límite convergente: la placa de Nazca se hunde bajo la Sudamericana. Ecuador es parte del Cinturón de Fuego del Pacífico.',
        },
        {tipo: 'clave', texto: 'Subducción = una placa (la oceánica, más densa) se mete debajo de otra. Ahí nacen cordilleras, volcanes y sismos.'},
      ],
      2: [
        {tipo: 'texto', texto: 'En 1912 Alfred Wegener propuso la deriva continental: hace unos 250 millones de años todos los continentes estaban unidos en un supercontinente, Pangea, que se fue separando hasta la forma actual.'},
        {
          tipo: 'puntos',
          titulo: 'Sus pruebas',
          puntos: [
            'Geográficas: las costas de Sudamérica y África encajan como piezas de rompecabezas.',
            'Paleontológicas: los mismos fósiles (el reptil Mesosaurus, la planta Glossopteris) en continentes hoy separados por el océano.',
            'Geológicas: rocas y cordilleras de igual edad que continúan de un continente a otro.',
            'Paleoclimáticas: huellas de glaciares en zonas hoy tropicales.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo se separó Pangea',
          puntos: [
            'Primero en dos: Laurasia, al norte, y Gondwana, al sur.',
            'Después en los continentes actuales, que siguen moviéndose.',
          ],
        },
        {tipo: 'clave', texto: 'Wegener no pudo explicar qué movía los continentes; eso lo explicó décadas después la tectónica de placas.'},
      ],
      3: [
        {tipo: 'texto', texto: 'La historia de la Tierra, de unos 4600 millones de años, se divide en eras geológicas según los grandes cambios de la vida y del planeta. Cada era termina con cambios bruscos, a veces extinciones masivas.'},
        {
          tipo: 'comparacion',
          titulo: 'Las eras, de la más antigua a la actual',
          columnas: ['Cuándo (millones de años)', 'Qué la caracteriza'],
          filas: [
            {aspecto: 'Precámbrico', a: '4600 a 541', b: 'Se forma la Tierra; aparecen las primeras células, las cianobacterias llenan el aire de oxígeno y surgen los primeros pluricelulares.'},
            {aspecto: 'Paleozoica', a: '541 a 252', b: 'Explosión de vida marina, peces, primeras plantas y animales terrestres, anfibios y reptiles; bosques de helechos que dieron el carbón. Termina con la mayor extinción.'},
            {aspecto: 'Mesozoica', a: '252 a 66', b: 'Era de los reptiles: dinosaurios. Aparecen mamíferos, aves y plantas con flor; se separa Pangea. Termina con el impacto de un meteorito.'},
            {aspecto: 'Cenozoica', a: '66 hasta hoy', b: 'Era de los mamíferos y de las plantas con flor; se elevan los Andes y aparece el ser humano.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los fósiles marinos en la Sierra',
          situacion: 'En rocas de las montañas de Loja y Azuay se encuentran fósiles de conchas marinas. ¿Cómo llegaron ahí?',
          explicacion: 'Esas rocas se formaron en el fondo del mar hace millones de años; el choque de placas levantó los Andes en la era Cenozoica y las subió a la cordillera.',
        },
        {tipo: 'clave', texto: 'Los dinosaurios son de la era Mesozoica; el ser humano, de la Cenozoica. Nunca convivieron.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las rocas se transforman unas en otras a lo largo de millones de años: es el ciclo de las rocas. Según cómo se forman, son ígneas, sedimentarias o metamórficas.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tres tipos de roca',
          columnas: ['Cómo se forman', 'Ejemplos'],
          filas: [
            {aspecto: 'Ígneas o magmáticas', a: 'Al enfriarse el magma. Dentro de la Tierra, lento (plutónicas); en la superficie, rápido (volcánicas).', b: 'Granito (plutónica); basalto, piedra pómez y obsidiana (volcánicas).'},
            {aspecto: 'Sedimentarias', a: 'Meteorización, erosión, transporte y depósito de sedimentos que se compactan y cementan.', b: 'Arenisca, caliza, lutita. Guardan los fósiles.'},
            {aspecto: 'Metamórficas', a: 'Otra roca soporta mucha presión y temperatura, sin fundirse.', b: 'Mármol (de caliza), pizarra (de lutita), gneis (de granito).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La piedra pómez que flota',
          situacion: 'En las faldas de un volcán se encuentra una roca tan liviana que flota en el agua.',
          explicacion: 'Es piedra pómez, una roca ígnea volcánica: la lava se enfrió tan rápido que atrapó burbujas de gas.',
        },
        {tipo: 'clave', texto: 'Cualquier roca puede convertirse en cualquier otra: el ciclo no tiene un único orden.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Un volcán es una abertura de la corteza por donde sale el magma del interior de la Tierra. Al salir a la superficie el magma se llama lava.'},
        {
          tipo: 'puntos',
          titulo: 'Sus partes',
          puntos: [
            'Cámara magmática: el depósito de magma bajo el volcán.',
            'Chimenea: el conducto por donde sube el magma.',
            'Cráter: la abertura en la cima.',
            'Cono volcánico: la montaña formada por la lava y los materiales acumulados.',
            'Chimeneas secundarias y fumarolas (salidas de gases).',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Lo que expulsa',
          puntos: [
            'Lava.',
            'Piroclastos: ceniza, lapilli y bombas volcánicas.',
            'Gases, como vapor de agua, CO₂ y SO₂.',
            'En volcanes con nieve, como el Cotopaxi, los lahares: flujos de lodo por el deshielo.',
          ],
        },
        {tipo: 'clave', texto: 'Magma dentro de la Tierra; lava fuera. Los volcanes de los Andes son estratovolcanes, cónicos y explosivos; los de Galápagos son en escudo, de laderas suaves.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CB = 'carbono-biomoleculas';
const MF = 'movimiento-fuerza';
const OU = 'origen-universo';
const CQ = 'ciclos-biogeoquimicos';
const EA = 'efectos-antropicos';
const OV = 'origen-vida';
const CG = 'cambios-geologicos';

export const PREGUNTAS_MATERIA_TIERRA: Pregunta[] = [
  // ── El carbono y biomoléculas
  q('cn-cb-01', `${CB}-1`, D, 2, '¿Qué propiedad permite al carbono formar cuatro enlaces covalentes?', ['Tener 4 electrones de valencia (tetravalencia)', 'Ser un metal', 'Tener 6 electrones de valencia', 'Ser un gas noble'], 0, [
    'Correcto: comparte sus 4 electrones de valencia.',
    'El carbono es un no metal.',
    'Tiene 6 electrones en total, pero 4 de valencia.',
    'Los gases nobles casi no forman enlaces.',
  ]),
  q('cn-cb-02', `${CB}-1`, PP, 2, 'El diamante y el grafito están formados solo por carbono, pero el grafito conduce la electricidad y el diamante no. Esto se debe a ____.', ['la distinta organización de sus átomos', 'que el grafito tiene impurezas metálicas', 'que el diamante tiene más protones', 'que son elementos distintos'], 0, [
    'Correcto: son alótropos; el grafito forma capas con electrones móviles.',
    'El grafito puro conduce: no depende de impurezas.',
    'Ambos tienen átomos de carbono, con 6 protones.',
    'Son el mismo elemento.',
  ], {formato: 'completamiento'}),
  q('cn-cb-03', `${CB}-1`, PP, 2, 'La combustión de carbón en un cuarto cerrado es peligrosa porque produce ____.', ['monóxido de carbono, un gas tóxico', 'oxígeno en exceso', 'vapor de agua', 'nitrógeno'], 0, [
    'Correcto: con poco oxígeno la combustión es incompleta y produce CO.',
    'La combustión consume oxígeno; no lo produce.',
    'El vapor de agua no es el peligro.',
    'El carbón no produce nitrógeno al quemarse.',
  ], {formato: 'completamiento'}),
  q('cn-cb-04', `${CB}-2`, D, 2, '¿Qué biomolécula es el polisacárido de reserva de los animales?', ['Glucógeno', 'Almidón', 'Celulosa', 'Quitina'], 0, [
    'Correcto: se guarda en el hígado y los músculos.',
    'El almidón es la reserva de las plantas.',
    'La celulosa es estructural, de las plantas.',
    'La quitina es estructural, de hongos e insectos.',
  ]),
  q('cn-cb-05', `${CB}-2`, D, 2, 'Las enzimas, la hemoglobina y los anticuerpos son ____.', ['proteínas', 'lípidos', 'carbohidratos', 'ácidos nucleicos'], 0, [
    'Correcto: están formados por aminoácidos.',
    'Los lípidos son grasas, aceites, fosfolípidos y esteroides.',
    'Los carbohidratos son azúcares y almidones.',
    'Los ácidos nucleicos son el ADN y el ARN.',
  ], {formato: 'completamiento'}),
  q('cn-cb-06', `${CB}-2`, PP, 2, 'Relaciona cada biomolécula con su unidad.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: proteína-aminoácido, ácido nucleico-nucleótido, almidón-glucosa y grasa-ácidos grasos y glicerol.',
    'Las proteínas se forman de aminoácidos; los ácidos nucleicos, de nucleótidos.',
    'Los ácidos nucleicos se forman de nucleótidos; el almidón, de glucosa.',
    'El almidón se forma de glucosa; las grasas, de ácidos grasos y glicerol.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Proteína', 'Ácido nucleico', 'Almidón', 'Grasa'], derecha: ['Glucosa', 'Aminoácido', 'Ácidos grasos y glicerol', 'Nucleótido']}, solucion: [1, 3, 0, 2]}),
  q('cn-cb-07', `${CB}-2`, PP, 2, '¿Qué diferencia al ARN del ADN?', ['Tiene una sola cadena, ribosa y uracilo', 'Tiene doble hélice y timina', 'Solo está en las bacterias', 'No tiene bases nitrogenadas'], 0, [
    'Correcto: el ADN tiene doble cadena, desoxirribosa y timina.',
    'Eso describe al ADN.',
    'El ARN está en todas las células.',
    'Sí tiene bases: A, U, G y C.',
  ]),
  q('cn-cb-08', `${CB}-2`, PP, 2, '¿Cuáles de estos son polisacáridos?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: almidón, celulosa y glucógeno son cadenas largas de glucosa.',
    'La sacarosa (azúcar de mesa) es un disacárido.',
    'La sacarosa es un disacárido.',
    'La sacarosa es un disacárido.',
  ], {formato: 'seleccion', elementos: ['Almidón', 'Sacarosa', 'Celulosa', 'Glucógeno'], solucion: [0, 2, 3]}),

  // ── El movimiento y la fuerza
  q('cn-mf-01', `${MF}-1`, D, 2, 'Una atleta da una vuelta completa a una pista de 400 m y llega al punto de partida. ¿Cuál es su desplazamiento?', ['0 m', '400 m', '200 m', '800 m'], 0, [
    'Correcto: terminó en el mismo lugar donde empezó.',
    'Esa es la distancia recorrida, no el desplazamiento.',
    'No hay razón para tomar la mitad.',
    'No dio dos vueltas.',
  ]),
  q('cn-mf-02', `${MF}-1`, D, 2, 'Un auto pasa de 0 a 30 m/s en 6 s. Su aceleración es ____.', ['5 m/s²', '180 m/s²', '0,2 m/s²', '30 m/s²'], 0, [
    'Correcto: a = (30 − 0) ÷ 6 = 5 m/s².',
    'Multiplicó en lugar de dividir.',
    'Dividió el tiempo para la velocidad.',
    'Esa es la velocidad final, no la aceleración.',
  ], {formato: 'completamiento'}),
  q('cn-mf-03', `${MF}-1`, PP, 2, 'Un bus viaja a 72 km/h. ¿Cuál es su velocidad en m/s?', ['20 m/s', '259,2 m/s', '72 m/s', '7,2 m/s'], 0, [
    'Correcto: 72 ÷ 3,6 = 20 m/s.',
    'Multiplicó por 3,6: eso convierte de m/s a km/h.',
    'No convirtió las unidades.',
    'Dividió para 10, no para 3,6.',
  ]),
  q('cn-mf-04', `${MF}-1`, PP, 1, 'Un ciclista recorre 1800 m en 6 minutos. ¿Cuál es su rapidez media en m/s?', ['5 m/s', '300 m/s', '30 m/s', '10 800 m/s'], 0, [
    'Correcto: 6 min = 360 s y 1800 ÷ 360 = 5 m/s.',
    'Dividió para 6 sin pasar los minutos a segundos.',
    'Dividió para 60 en lugar de 360.',
    'Multiplicó en lugar de dividir.',
  ]),
  q('cn-mf-05', `${MF}-2`, D, 2, '¿Qué fuerza neta se necesita para que un cuerpo de 10 kg acelere a 3 m/s²?', ['30 N', '3,3 N', '13 N', '0,3 N'], 0, [
    'Correcto: F = m × a = 10 × 3 = 30 N.',
    'Dividió la masa para la aceleración.',
    'Sumó en lugar de multiplicar.',
    'Dividió la aceleración para la masa.',
  ]),
  q('cn-mf-06', `${MF}-2`, PP, 2, 'Al remar, el remo empuja el agua hacia atrás y la canoa avanza. ¿Qué ley de Newton lo explica?', ['La tercera, acción y reacción', 'La primera, inercia', 'La segunda, F = m × a', 'La ley de gravitación'], 0, [
    'Correcto: el agua empuja al remo (y a la canoa) hacia adelante.',
    'La inercia explica que un cuerpo mantenga su estado de movimiento.',
    'La segunda relaciona fuerza, masa y aceleración, no el par de fuerzas.',
    'La gravitación es la atracción entre masas.',
  ]),
  q('cn-mf-07', `${MF}-2`, PP, 2, 'Un astronauta de 70 kg viaja a la Luna. ¿Qué pasa con su masa y su peso?', ['La masa no cambia y el peso disminuye', 'Cambian los dos', 'La masa disminuye y el peso no cambia', 'No cambia ninguno'], 0, [
    'Correcto: la masa es la cantidad de materia; el peso depende de la gravedad.',
    'La masa no depende del lugar.',
    'Es al revés: cambia el peso.',
    'El peso cambia porque la gravedad de la Luna es menor.',
  ]),
  q('cn-mf-08', `${MF}-2`, PP, 2, 'En un frenazo los pasajeros se van hacia adelante. Es un ejemplo de ____.', ['inercia', 'acción y reacción', 'rozamiento', 'peso'], 0, [
    'Correcto: su cuerpo tiende a seguir en movimiento (primera ley).',
    'No es un par de fuerzas entre dos cuerpos.',
    'El rozamiento es el que frena al bus, no el que mueve a los pasajeros.',
    'El peso actúa hacia abajo.',
  ], {formato: 'completamiento'}),

  // ── Origen y estructura del universo
  q('cn-ou-01', `${OU}-1`, D, 2, '¿Cuál de estas es una prueba de la teoría del Big Bang?', ['La radiación de fondo de microondas', 'La existencia de los volcanes', 'Que el universo no cambia', 'La forma de la Luna'], 0, [
    'Correcto: es el «eco» del calor del universo primitivo.',
    'Los volcanes dependen de la actividad interna de la Tierra.',
    'Las pruebas muestran lo contrario: el universo se expande.',
    'La forma de la Luna no tiene relación.',
  ]),
  q('cn-ou-02', `${OU}-1`, PP, 2, 'La teoría que propone un universo sin principio, que siempre se ve igual y crea materia nueva al expandirse, es la del ____.', ['estado estacionario', 'Big Bang', 'universo oscilante', 'inflacionaria'], 0, [
    'Correcto: fue descartada por las pruebas.',
    'El Big Bang propone un inicio hace unos 13 800 millones de años.',
    'El universo oscilante propone ciclos de expansión y contracción.',
    'La inflacionaria habla de una expansión rapidísima al inicio.',
  ], {formato: 'completamiento'}),
  q('cn-ou-03', `${OU}-1`, PP, 2, 'Relaciona cada teoría con su idea central.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: Big Bang-origen denso y caliente, inflacionaria-expansión rapidísima inicial, estado estacionario-sin principio, oscilante-ciclos.',
    'El Big Bang es el origen denso y caliente; la inflacionaria, la expansión rapidísima.',
    'La inflacionaria es la expansión rapidísima; el estado estacionario, sin principio.',
    'El estado estacionario no tiene principio; el oscilante tiene ciclos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Big Bang', 'Inflacionaria', 'Estado estacionario', 'Universo oscilante'], derecha: ['No tuvo principio', 'Surgió de un estado muy denso y caliente', 'Se expande y se contrae en ciclos', 'Expansión rapidísima en la primera fracción de segundo']}, solucion: [1, 3, 0, 2]}),
  q('cn-ou-08', `${OU}-1`, D, 2, '¿Hace cuánto tiempo, aproximadamente, surgió el universo según la teoría del Big Bang?', ['13 800 millones de años', '4600 millones de años', '6000 años', '250 millones de años'], 0, [
    'Correcto: es la edad estimada del universo.',
    'Esa es la edad de la Tierra y del sistema solar.',
    'Ese cálculo no tiene base científica.',
    'Hace 250 millones de años existía Pangea.',
  ]),
  q('cn-ou-04', `${OU}-2`, D, 1, '¿Qué cuerpo celeste tiene luz propia?', ['Una estrella', 'Un planeta', 'Un satélite', 'Un asteroide'], 0, [
    'Correcto: produce luz por fusión nuclear.',
    'Los planetas reflejan la luz de su estrella.',
    'Los satélites, como la Luna, reflejan la luz del Sol.',
    'Los asteroides no tienen luz propia.',
  ]),
  q('cn-ou-05', `${OU}-2`, PP, 2, 'Desde 2006 Plutón se considera planeta enano porque ____.', ['no ha limpiado su órbita de otros cuerpos', 'no gira alrededor del Sol', 'tiene luz propia', 'no tiene forma esférica'], 0, [
    'Correcto: comparte su zona con muchos otros cuerpos del cinturón de Kuiper.',
    'Sí gira alrededor del Sol.',
    'No tiene luz propia.',
    'Sí es casi esférico.',
  ], {formato: 'completamiento'}),
  q('cn-ou-06', `${OU}-2`, PP, 2, '¿Cuáles son planetas rocosos?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: Mercurio, Marte y Venus son rocosos, como la Tierra.',
    'Júpiter es gaseoso.',
    'Júpiter es gaseoso.',
    'Júpiter es gaseoso.',
  ], {formato: 'seleccion', elementos: ['Mercurio', 'Marte', 'Júpiter', 'Venus'], solucion: [0, 1, 3]}),
  q('cn-ou-07', `${OU}-2`, PP, 1, 'La «estrella fugaz» que se ve cuando un fragmento se quema en la atmósfera se llama ____.', ['meteoro', 'meteorito', 'cometa', 'nebulosa'], 0, [
    'Correcto: el meteoro es el rastro de luz.',
    'El meteorito es el fragmento que llega al suelo.',
    'El cometa tiene una órbita alrededor del Sol y una cola.',
    'La nebulosa es una nube de gas y polvo.',
  ], {formato: 'completamiento'}),

  // ── Ciclos biogeoquímicos
  q('cn-cq-01', `${CQ}-1`, D, 2, 'En el ciclo del nitrógeno, ¿quiénes convierten el N₂ del aire en compuestos que pueden usar las plantas?', ['Bacterias fijadoras como Rhizobium', 'Los animales herbívoros', 'Los hongos del pan', 'Las raíces por sí solas'], 0, [
    'Correcto: viven en las raíces de las leguminosas y fijan el nitrógeno.',
    'Los animales obtienen el nitrógeno al comer.',
    'Los mohos del pan no fijan nitrógeno.',
    'La planta sola no puede usar el N₂.',
  ]),
  q('cn-cq-02', `${CQ}-1`, D, 2, 'Ordena las etapas del ciclo del agua a partir del mar.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: evaporación, condensación, precipitación y escorrentía.',
    'Primero el agua se evapora; luego se condensa.',
    'La condensación forma nubes antes de la lluvia.',
    'La escorrentía ocurre después de la lluvia.',
  ], {formato: 'ordenamiento', elementos: ['Precipitación', 'Evaporación', 'Escorrentía', 'Condensación'], solucion: [1, 3, 0, 2]}),
  q('cn-cq-03', `${CQ}-1`, D, 2, 'La quema de combustibles fósiles libera SO₂, que forma ____.', ['lluvia ácida', 'la capa de ozono', 'nitratos para las plantas', 'oxígeno'], 0, [
    'Correcto: el SO₂ se combina con el agua y forma ácido sulfúrico.',
    'La capa de ozono se forma a partir del oxígeno.',
    'Los nitratos son parte del ciclo del nitrógeno.',
    'El SO₂ no produce oxígeno.',
  ], {formato: 'completamiento'}),
  q('cn-cq-04', `${CQ}-1`, PP, 2, '¿Qué procesos devuelven CO₂ a la atmósfera y consumen oxígeno?', ['La respiración y la combustión', 'La fotosíntesis y la transpiración', 'La fijación y la nitrificación', 'La condensación y la precipitación'], 0, [
    'Correcto: ambos usan oxígeno y liberan dióxido de carbono.',
    'La fotosíntesis hace lo contrario: consume CO₂ y libera oxígeno.',
    'Son etapas del ciclo del nitrógeno.',
    'Son etapas del ciclo del agua.',
  ]),
  q('cn-cq-05', `${CQ}-1`, PP, 2, 'Relaciona cada proceso con su ciclo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: nitrificación-nitrógeno, transpiración-agua, emisión volcánica de H₂S-azufre, fotosíntesis-oxígeno.',
    'La nitrificación es del ciclo del nitrógeno; la transpiración, del agua.',
    'La transpiración es del ciclo del agua; el H₂S volcánico, del azufre.',
    'El H₂S volcánico es del azufre; la fotosíntesis libera oxígeno.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Nitrificación', 'Transpiración de las plantas', 'Emisión volcánica de H₂S', 'Fotosíntesis'], derecha: ['Agua', 'Oxígeno', 'Nitrógeno', 'Azufre']}, solucion: [2, 0, 3, 1]}),
  q('cn-cq-06', `${CQ}-1`, PP, 2, 'El nitrógeno forma el 78 % del aire. ¿Por qué las plantas necesitan abonos con nitrógeno?', ['Porque no pueden usar el N₂ del aire directamente', 'Porque el nitrógeno del aire es tóxico', 'Porque respiran nitrógeno', 'Porque el nitrógeno les da color'], 0, [
    'Correcto: lo absorben como nitratos o amonio del suelo.',
    'El N₂ no es tóxico: lo respiramos todo el tiempo.',
    'Las plantas respiran oxígeno.',
    'Lo usan para fabricar proteínas y ácidos nucleicos.',
  ]),
  q('cn-cq-07', `${CQ}-1`, PP, 3, '¿Qué proceso del ciclo del nitrógeno devuelve el N₂ a la atmósfera?', ['La desnitrificación', 'La fijación', 'La nitrificación', 'La asimilación'], 0, [
    'Correcto: la hacen bacterias del suelo.',
    'La fijación saca nitrógeno del aire.',
    'La nitrificación produce nitritos y nitratos en el suelo.',
    'La asimilación es la absorción por las plantas.',
  ]),
  q('cn-cq-08', `${CQ}-1`, PP, 1, 'En el ciclo del agua, el paso del vapor a gotas que forman las nubes se llama ____.', ['condensación', 'evaporación', 'infiltración', 'precipitación'], 0, [
    'Correcto: el vapor se enfría y se condensa.',
    'La evaporación es el paso de líquido a vapor.',
    'La infiltración es el paso del agua al subsuelo.',
    'La precipitación es la caída del agua.',
  ], {formato: 'completamiento'}),

  // ── Efectos antrópicos
  q('cn-ea-01', `${EA}-1`, D, 2, 'La pérdida de hielo en los glaciares del Cotopaxi y del Chimborazo es consecuencia sobre todo de ____.', ['el calentamiento global por gases de efecto invernadero', 'las erupciones volcánicas', 'la lluvia ácida', 'las especies introducidas'], 0, [
    'Correcto: el aumento de CO₂ y metano eleva la temperatura.',
    'Las erupciones pueden derretir hielo puntualmente, pero la pérdida sostenida se debe al calentamiento.',
    'La lluvia ácida daña bosques y edificios, no derrite glaciares.',
    'Las especies introducidas afectan a los ecosistemas, no al hielo.',
  ], {formato: 'completamiento'}),
  q('cn-ea-02', `${EA}-1`, D, 2, 'La llegada de cabras y ratas a Galápagos es un ejemplo de ____.', ['especies introducidas', 'deforestación', 'desertificación natural', 'sobrepesca'], 0, [
    'Correcto: llegaron con los humanos y amenazan a las especies nativas.',
    'La deforestación es la tala de bosques.',
    'No es un proceso natural: lo causó el ser humano.',
    'La sobrepesca es la extracción excesiva de peces.',
  ]),
  q('cn-ea-03', `${EA}-1`, D, 2, '¿Cuáles son efectos antrópicos?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '1, 3 y 4'], 0, [
    'Correcto: derrames de petróleo, quema del páramo y sobrepesca los causa el ser humano.',
    'Un sismo es un fenómeno natural.',
    'Un sismo es un fenómeno natural.',
    'Un sismo es un fenómeno natural.',
  ], {formato: 'seleccion', elementos: ['Derrames de petróleo en ríos amazónicos', 'Quema del páramo', 'Un sismo por el movimiento de placas', 'Sobrepesca del tiburón'], solucion: [0, 1, 3]}),
  q('cn-ea-04', `${EA}-1`, PP, 2, 'El sobrepastoreo y la tala en el bosque seco de Loja pueden causar ____.', ['desertificación', 'aumento de la biodiversidad', 'formación de glaciares', 'más lluvias'], 0, [
    'Correcto: el suelo pierde vegetación y fertilidad.',
    'La biodiversidad disminuye.',
    'No tiene relación con los glaciares.',
    'Al perder vegetación, el clima local se vuelve más seco.',
  ], {formato: 'completamiento'}),
  q('cn-ea-05', `${EA}-1`, PP, 2, '¿Qué afirmación sobre el efecto invernadero es correcta?', ['Es natural, pero su aumento por la actividad humana calienta el planeta', 'Es causado solo por los volcanes', 'Enfría la Tierra', 'Lo produce la capa de ozono'], 0, [
    'Correcto: sin él la Tierra sería demasiado fría; el exceso causa el calentamiento global.',
    'Los volcanes aportan gases, pero el aumento actual es humano.',
    'Retiene calor: calienta.',
    'La capa de ozono filtra la radiación ultravioleta; es otro fenómeno.',
  ]),
  q('cn-ea-06', `${EA}-1`, PP, 2, 'Quemar el páramo para que crezca pasto tierno provoca ____.', ['menos agua para las comunidades y erosión del suelo', 'más agua en los ríos', 'suelos más fértiles a largo plazo', 'mayor biodiversidad'], 0, [
    'Correcto: se pierde la vegetación que retiene el agua.',
    'Disminuye el agua que el páramo regula.',
    'El suelo expuesto se erosiona y empobrece.',
    'Se pierden especies del pajonal.',
  ], {formato: 'completamiento'}),
  q('cn-ea-07', `${EA}-1`, PP, 2, 'Relaciona cada problema con su causa principal.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: deforestación-tala para agricultura, cambio climático-gases de efecto invernadero, contaminación del océano-plásticos, desertificación-sobrepastoreo.',
    'La deforestación se debe a la tala; el cambio climático, a los gases.',
    'El cambio climático se debe a los gases; la contaminación del océano, al plástico.',
    'La contaminación del océano viene del plástico; la desertificación, del sobrepastoreo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Deforestación', 'Cambio climático', 'Contaminación del océano', 'Desertificación'], derecha: ['Plásticos y desechos', 'Tala para agricultura y ganadería', 'Sobrepastoreo', 'Gases de efecto invernadero']}, solucion: [1, 3, 0, 2]}),
  q('cn-ea-08', `${EA}-1`, PP, 1, '¿Cuál de estas acciones ayuda a reducir los efectos antrópicos?', ['Reforestar con especies nativas', 'Introducir especies exóticas', 'Quemar los rastrojos', 'Aumentar el uso de combustibles fósiles'], 0, [
    'Correcto: recupera el ecosistema con plantas propias del lugar.',
    'Las especies exóticas pueden volverse invasoras.',
    'Las quemas dañan el suelo y contaminan el aire.',
    'Aumenta los gases de efecto invernadero.',
  ]),

  // ── Origen de la vida
  q('cn-ov-01', `${OV}-1`, D, 2, '¿Qué experimento refutó la generación espontánea con matraces de cuello de cisne?', ['El de Pasteur', 'El de Miller y Urey', 'El de Redi', 'El de Darwin'], 0, [
    'Correcto: el caldo no se pudrió mientras el cuello atrapaba los microbios.',
    'Miller y Urey formaron aminoácidos simulando la Tierra primitiva.',
    'Redi también la cuestionó, pero con carne y moscas.',
    'Darwin estudió la evolución, no este problema.',
  ]),
  q('cn-ov-02', `${OV}-1`, D, 2, 'La teoría de Oparin y Haldane propone que la vida surgió ____.', ['de moléculas orgánicas formadas en la Tierra primitiva por la energía de rayos y volcanes', 'de seres vivos llegados en meteoritos', 'de la carne en descomposición', 'por la acción de un ser superior'], 0, [
    'Correcto: es la teoría quimiosintética o de la evolución química.',
    'Esa es la panspermia.',
    'Esa es la generación espontánea.',
    'Ese es el creacionismo.',
  ], {formato: 'completamiento'}),
  q('cn-ov-03', `${OV}-1`, D, 2, 'Relaciona cada teoría con su autor.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: generación espontánea-Aristóteles, panspermia-Arrhenius, quimiosintética-Oparin, refutación de la generación espontánea-Pasteur.',
    'La generación espontánea se atribuye a Aristóteles; la panspermia, a Arrhenius.',
    'La panspermia es de Arrhenius; la quimiosintética, de Oparin.',
    'La quimiosintética es de Oparin; Pasteur refutó la generación espontánea.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Generación espontánea', 'Panspermia', 'Teoría quimiosintética', 'Refutación de la generación espontánea'], derecha: ['Arrhenius', 'Pasteur', 'Aristóteles', 'Oparin y Haldane']}, solucion: [2, 0, 3, 1]}),
  q('cn-ov-04', `${OV}-1`, PP, 2, '¿Qué gas faltaba en la atmósfera primitiva según la teoría quimiosintética?', ['El oxígeno libre', 'El metano', 'El vapor de agua', 'El amoníaco'], 0, [
    'Correcto: lo produjeron después las cianobacterias.',
    'El metano sí estaba, según la teoría.',
    'El vapor de agua sí estaba.',
    'El amoníaco sí estaba.',
  ]),
  q('cn-ov-05', `${OV}-1`, PP, 2, 'En el experimento de Miller y Urey se formaron ____ a partir de gases y descargas eléctricas.', ['aminoácidos', 'células completas', 'bacterias', 'virus'], 0, [
    'Correcto: moléculas orgánicas básicas de la vida.',
    'No se formaron células.',
    'No se formaron seres vivos.',
    'No se formaron virus.',
  ], {formato: 'completamiento'}),
  q('cn-ov-06', `${OV}-1`, PP, 2, '¿Por qué el creacionismo no se considera una teoría científica?', ['Porque no se puede comprobar con experimentos', 'Porque es muy antigua', 'Porque la propuso un solo científico', 'Porque fue refutada por Pasteur'], 0, [
    'Correcto: es una creencia de fe, respetable pero fuera del método científico.',
    'La antigüedad no define si algo es científico.',
    'No la propuso un científico.',
    'Pasteur refutó la generación espontánea.',
  ]),
  q('cn-ov-07', `${OV}-1`, PP, 1, 'La teoría que dice que la vida llegó a la Tierra desde el espacio es la ____.', ['panspermia', 'generación espontánea', 'teoría quimiosintética', 'teoría celular'], 0, [
    'Correcto: propuesta por Arrhenius.',
    'La generación espontánea dice que la vida surge de la materia sin vida.',
    'La quimiosintética explica un origen en la Tierra.',
    'La teoría celular dice que todo ser vivo está formado por células.',
  ], {formato: 'completamiento'}),
  q('cn-ov-08', `${OV}-1`, PP, 2, 'Redi puso carne en frascos abiertos y en frascos tapados con gasa: solo en los abiertos aparecieron gusanos. ¿Qué demostró?', ['Que los gusanos venían de huevos de moscas, no de la carne', 'Que la carne produce gusanos', 'Que la vida vino del espacio', 'Que los gusanos son bacterias'], 0, [
    'Correcto: fue una de las primeras pruebas contra la generación espontánea.',
    'Mostró justamente lo contrario.',
    'El experimento no trata de la panspermia.',
    'Los gusanos son larvas de mosca, no bacterias.',
  ]),

  // ── Cambios geológicos
  q('cn-cg-01', `${CG}-1`, D, 2, 'En Ecuador la placa de Nazca se hunde bajo la Sudamericana. ¿Qué tipo de límite es?', ['Convergente con subducción', 'Divergente', 'Transformante', 'No es un límite de placas'], 0, [
    'Correcto: por eso hay volcanes y sismos en el país.',
    'En los divergentes las placas se separan.',
    'En los transformantes se deslizan de lado.',
    'Sí es un límite: el de la costa del Pacífico.',
  ]),
  q('cn-cg-02', `${CG}-1`, PP, 2, '¿Qué mueve a las placas tectónicas?', ['Las corrientes de convección del manto', 'La rotación de la Luna', 'Los vientos', 'Las mareas'], 0, [
    'Correcto: el calor interno hace circular el material del manto.',
    'La Luna causa las mareas, no el movimiento de las placas.',
    'El viento no mueve la litosfera.',
    'Las mareas mueven el agua del mar.',
  ]),
  q('cn-cg-03', `${CG}-1`, PP, 2, 'En las dorsales oceánicas, donde las placas se separan y sale magma, el límite es ____.', ['divergente', 'convergente', 'transformante', 'de subducción'], 0, [
    'Correcto: se forma corteza oceánica nueva.',
    'En los convergentes las placas chocan.',
    'En los transformantes se deslizan de lado.',
    'La subducción ocurre en límites convergentes.',
  ], {formato: 'completamiento'}),
  q('cn-cg-04', `${CG}-2`, D, 2, '¿Cuál es una prueba de la deriva continental de Wegener?', ['Fósiles iguales en continentes separados por el océano', 'La existencia de la Luna', 'La rotación de la Tierra', 'Los cambios de estación'], 0, [
    'Correcto: como el Mesosaurus en Sudamérica y África.',
    'La Luna no se relaciona con la deriva.',
    'La rotación produce el día y la noche.',
    'Las estaciones se deben a la inclinación del eje terrestre.',
  ]),
  q('cn-cg-05', `${CG}-2`, PP, 2, 'El supercontinente que reunía todas las tierras hace unos 250 millones de años se llama ____.', ['Pangea', 'Gondwana', 'Laurasia', 'Panthalassa'], 0, [
    'Correcto: luego se separó en Laurasia y Gondwana.',
    'Gondwana fue la parte sur de Pangea.',
    'Laurasia fue la parte norte de Pangea.',
    'Panthalassa era el océano que rodeaba a Pangea.',
  ], {formato: 'completamiento'}),
  q('cn-cg-06', `${CG}-3`, D, 2, 'Ordena las eras geológicas de la más antigua a la más reciente.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: Precámbrico, Paleozoica, Mesozoica y Cenozoica.',
    'El Precámbrico es lo más antiguo.',
    'La Paleozoica va antes que la Mesozoica.',
    'La Cenozoica es la actual: va al final.',
  ], {formato: 'ordenamiento', elementos: ['Paleozoica', 'Cenozoica', 'Precámbrico', 'Mesozoica'], solucion: [2, 0, 3, 1]}),
  q('cn-cg-07', `${CG}-3`, PP, 2, 'Los dinosaurios dominaron la Tierra en la era ____.', ['Mesozoica', 'Paleozoica', 'Cenozoica', 'Precámbrica'], 0, [
    'Correcto: la era de los reptiles, que terminó hace 66 millones de años.',
    'En la Paleozoica aparecieron peces, anfibios y los primeros reptiles.',
    'En la Cenozoica dominan los mamíferos.',
    'En el Precámbrico solo había organismos muy simples.',
  ], {formato: 'completamiento'}),
  q('cn-cg-08', `${CG}-4`, PP, 2, 'El mármol se forma cuando la caliza soporta mucha presión y temperatura. Es una roca ____.', ['metamórfica', 'ígnea', 'sedimentaria', 'volcánica'], 0, [
    'Correcto: se transformó sin fundirse.',
    'Las ígneas se forman al enfriarse el magma.',
    'La caliza es sedimentaria; el mármol ya se transformó.',
    'Las volcánicas son ígneas.',
  ], {formato: 'completamiento'}),
  q('cn-cg-09', `${CG}-4`, PP, 2, 'Relaciona cada roca con su tipo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: granito-ígnea plutónica, arenisca-sedimentaria, pizarra-metamórfica, basalto-ígnea volcánica.',
    'El granito es ígneo plutónico; la arenisca, sedimentaria.',
    'La arenisca es sedimentaria; la pizarra, metamórfica.',
    'La pizarra es metamórfica; el basalto, volcánico.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Granito', 'Arenisca', 'Pizarra', 'Basalto'], derecha: ['Sedimentaria', 'Ígnea volcánica', 'Ígnea plutónica', 'Metamórfica']}, solucion: [2, 0, 3, 1]}),
  q('cn-cg-10', `${CG}-5`, PP, 1, 'El depósito de magma que alimenta a un volcán es la ____.', ['cámara magmática', 'chimenea', 'fumarola', 'caldera de lava'], 0, [
    'Correcto: está debajo del volcán.',
    'La chimenea es el conducto por donde sube.',
    'La fumarola es una salida de gases.',
    'No es el nombre del depósito.',
  ], {formato: 'completamiento'}),
  q('cn-cg-11', `${CG}-5`, PP, 2, 'Si el Cotopaxi entra en erupción, el mayor peligro para Latacunga y el valle de los Chillos son los lahares. ¿Qué son?', ['Flujos de lodo por el deshielo del glaciar', 'Gases que salen por las fumarolas', 'Rocas que forman el cono', 'Ríos de lava fluida'], 0, [
    'Correcto: el hielo derretido arrastra ceniza y rocas por los ríos.',
    'Las fumarolas expulsan gases.',
    'El cono es la estructura del volcán.',
    'La lava del Cotopaxi es viscosa; el lahar es lodo.',
  ]),
  // ── Refuerzo: cada tema llega a 10 preguntas de prueba
  q('cn-cb-09', `${CB}-2`, PP, 2, 'La función principal de los carbohidratos como la glucosa es ____.', ['dar energía inmediata', 'guardar la información genética', 'formar anticuerpos', 'acelerar las reacciones como enzimas'], 0, [
    'Correcto: la glucosa es el combustible de la respiración celular.',
    'Eso lo hacen los ácidos nucleicos.',
    'Los anticuerpos son proteínas.',
    'Las enzimas son proteínas.',
  ], {formato: 'completamiento'}),
  q('cn-cb-10', `${CB}-1`, PP, 2, '¿Qué propiedad del carbono explica la enorme variedad de compuestos orgánicos?', ['Puede unirse a otros carbonos en cadenas y anillos', 'Es un gas a temperatura ambiente', 'Solo forma enlaces iónicos', 'No se combina con el hidrógeno'], 0, [
    'Correcto: es la concatenación.',
    'El carbono es sólido a temperatura ambiente.',
    'Forma enlaces covalentes.',
    'Se combina con el hidrógeno en todos los hidrocarburos.',
  ]),
  q('cn-mf-09', `${MF}-2`, PP, 2, 'El peso de una mochila de 5 kg en la Tierra (g ≈ 9,8 m/s²) es aproximadamente ____.', ['49 N', '5 N', '0,5 N', '14,8 N'], 0, [
    'Correcto: P = m × g = 5 × 9,8 = 49 N.',
    'Esa es la masa expresada como si fuera fuerza.',
    'Dividió la masa para la gravedad.',
    'Sumó en lugar de multiplicar.',
  ], {formato: 'completamiento'}),
  q('cn-mf-10', `${MF}-1`, PP, 2, 'Un auto avanza en línea recta siempre a 60 km/h. ¿Cuál es su aceleración?', ['Cero', '60 km/h', '1 m/s²', '9,8 m/s²'], 0, [
    'Correcto: si la velocidad no cambia, no hay aceleración (movimiento rectilíneo uniforme).',
    'Esa es su velocidad.',
    'Su velocidad no cambia, así que no acelera.',
    'Esa es la aceleración de la gravedad.',
  ]),
  q('cn-ou-09', `${OU}-1`, PP, 2, '¿Qué indica que las galaxias se alejan unas de otras?', ['Que el universo se está expandiendo', 'Que el universo se está contrayendo', 'Que el universo no cambia', 'Que las galaxias se apagan'], 0, [
    'Correcto: es una de las pruebas del Big Bang.',
    'Se alejan: el universo se expande.',
    'Si se alejan, el universo cambia.',
    'Alejarse no significa apagarse.',
  ]),
  q('cn-ou-10', `${OU}-2`, PP, 1, '¿Cómo se llama la galaxia donde está el sistema solar?', ['Vía Láctea', 'Andrómeda', 'Nebulosa de Orión', 'Cinturón de Kuiper'], 0, [
    'Correcto: es una galaxia espiral.',
    'Andrómeda es la galaxia grande más cercana a la nuestra.',
    'Es una nebulosa dentro de la Vía Láctea.',
    'Es una región del sistema solar más allá de Neptuno.',
  ]),
  q('cn-cq-09', `${CQ}-1`, PP, 2, 'Las plantas devuelven agua a la atmósfera por sus hojas mediante la ____.', ['transpiración', 'infiltración', 'condensación', 'escorrentía'], 0, [
    'Correcto: el vapor sale por los estomas.',
    'La infiltración es el paso del agua al subsuelo.',
    'La condensación forma las nubes.',
    'La escorrentía es el agua que corre por la superficie.',
  ], {formato: 'completamiento'}),
  q('cn-cq-10', `${CQ}-1`, PP, 2, '¿Qué fuente natural libera azufre a la atmósfera?', ['Las erupciones volcánicas', 'La fotosíntesis', 'La transpiración', 'La fijación de nitrógeno'], 0, [
    'Correcto: expulsan SO₂ y H₂S.',
    'La fotosíntesis libera oxígeno.',
    'La transpiración libera vapor de agua.',
    'La fijación es parte del ciclo del nitrógeno.',
  ]),
  q('cn-ea-09', `${EA}-1`, PP, 2, 'La tala de la selva amazónica aumenta el cambio climático porque ____.', ['se pierden árboles que absorben CO₂ y se libera el carbono que guardaban', 'los árboles producen CO₂ al crecer', 'aumenta la lluvia', 'enfría el planeta'], 0, [
    'Correcto: el bosque es un gran almacén de carbono.',
    'Al crecer absorben CO₂ por la fotosíntesis.',
    'La deforestación reduce la lluvia en la región.',
    'Contribuye al calentamiento, no al enfriamiento.',
  ], {formato: 'completamiento'}),
  q('cn-ea-10', `${EA}-1`, PP, 2, 'La pesca de tiburones por encima de lo que la especie puede reponer es un ejemplo de ____.', ['sobreexplotación', 'especie introducida', 'desertificación', 'efecto invernadero'], 0, [
    'Correcto: se extrae más de lo que se renueva.',
    'No se trata de una especie traída de otro lugar.',
    'La desertificación afecta al suelo.',
    'El efecto invernadero se relaciona con los gases.',
  ], {formato: 'completamiento'}),
  q('cn-ov-09', `${OV}-1`, PP, 2, 'Según la teoría quimiosintética, ¿qué aportaba la energía para formar las primeras moléculas orgánicas?', ['Los rayos, la radiación ultravioleta y los volcanes', 'La fotosíntesis de las plantas', 'La respiración de los animales', 'Los meteoritos con vida'], 0, [
    'Correcto: la Tierra primitiva tenía mucha energía disponible.',
    'Aún no existían las plantas.',
    'Aún no existían los animales.',
    'Esa idea es de la panspermia.',
  ]),
  q('cn-ov-10', `${OV}-1`, PP, 2, 'Ordena cronológicamente estos aportes sobre el origen de la vida.', ['2, 3, 1', '3, 2, 1', '2, 1, 3', '1, 2, 3'], 0, [
    'Correcto: Redi (1668), Pasteur (1862) y Miller y Urey (1953).',
    'Redi fue anterior a Pasteur.',
    'Miller y Urey son del siglo XX: van al final.',
    'Miller y Urey no van primero.',
  ], {formato: 'ordenamiento', elementos: ['Experimento de Miller y Urey', 'Experimento de Redi con carne y moscas', 'Matraces de cuello de cisne de Pasteur'], solucion: [1, 2, 0]}),
  // ── Una pregunta más en las lecciones que tenían dos
  q('cn-cg-12', `${CG}-3`, PP, 2, '¿En qué era aparecieron los primeros seres humanos?', ['Cenozoica', 'Mesozoica', 'Paleozoica', 'Precámbrica'], 0, [
    'Correcto: es la era actual, la de los mamíferos.',
    'En la Mesozoica dominaban los dinosaurios.',
    'En la Paleozoica no existían mamíferos.',
    'En el Precámbrico solo había organismos simples.',
  ]),
  q('cn-cg-13', `${CG}-5`, PP, 2, 'Relaciona cada parte del volcán con su descripción.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: cámara magmática-depósito de magma, chimenea-conducto, cráter-abertura de la cima, fumarola-salida de gases.',
    'La cámara es el depósito; la chimenea, el conducto.',
    'La chimenea es el conducto; el cráter, la abertura de la cima.',
    'El cráter es la abertura; la fumarola, la salida de gases.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Cámara magmática', 'Chimenea', 'Cráter', 'Fumarola'], derecha: ['Conducto por donde sube el magma', 'Salida de gases', 'Depósito de magma bajo el volcán', 'Abertura en la cima']}, solucion: [2, 0, 3, 1]}),
];
