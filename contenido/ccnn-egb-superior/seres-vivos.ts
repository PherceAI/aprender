import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Ciencias Naturales EGB Superior · Unidad «Los seres vivos y su ambiente» (ficha 4.2, págs. 6 y 7).
// Lecciones y preguntas de los temas que faltaban; Anatomía celular está en anatomia-celular.ts.
// Escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

export const LECCIONES_SERES_VIVOS: Record<string, TemaAbierto> = {
  'propiedades-seres-vivos': {
    abierto: true,
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un tropismo es el crecimiento de una planta hacia un estímulo o en contra de él. Si crece hacia el estímulo es positivo; si crece alejándose, negativo. Es lento, porque es crecimiento, y siempre tiene dirección: eso lo distingue de una nastia.'},
        {
          tipo: 'puntos',
          titulo: 'Los tropismos que pregunta el examen',
          puntos: [
            'Fototropismo: respuesta a la luz. El tallo crece hacia ella (positivo).',
            'Geotropismo o gravitropismo: respuesta a la gravedad. La raíz crece hacia abajo (positivo) y el tallo hacia arriba (negativo).',
            'Hidrotropismo: respuesta al agua. La raíz crece hacia la humedad.',
            'Tigmotropismo: respuesta al contacto. Los zarcillos del maracuyá se enrollan en un soporte.',
            'Quimiotropismo: respuesta a sustancias químicas. El tubo polínico crece hacia el óvulo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La planta de la ventana',
          situacion: 'Una planta de fréjol en una maceta junto a la ventana termina con el tallo inclinado hacia el vidrio. ¿Por qué?',
          explicacion: 'Es fototropismo positivo. Una hormona, la auxina, se acumula en el lado del tallo que queda a la sombra; ahí las células se alargan más, y el tallo se curva hacia la luz.',
        },
        {tipo: 'clave', texto: 'Trampa típica: la dormilona (Mimosa pudica) que cierra sus hojas al tocarla no es un tropismo, es una nastia: un movimiento rápido que no depende de la dirección del estímulo.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La homeóstasis es la capacidad del organismo de mantener estables sus condiciones internas (temperatura, agua, glucosa, pH) aunque el ambiente cambie. Funciona con retroalimentación negativa: un cambio activa una respuesta que lo contrarresta.'},
        {
          tipo: 'puntos',
          titulo: 'Las tres partes del control',
          puntos: [
            'Receptor: detecta el cambio, como los termorreceptores de la piel.',
            'Centro de control: compara con el valor normal; en la temperatura es el hipotálamo.',
            'Efector: corrige el cambio, como las glándulas del sudor o los músculos que tiritan.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos ejemplos en el cuerpo humano',
          columnas: ['Si sube', 'Si baja'],
          filas: [
            {aspecto: 'Temperatura (unos 37 °C)', a: 'Sudor y vasodilatación: la piel se enrojece y pierde calor.', b: 'Escalofríos y vasoconstricción: se conserva el calor.'},
            {aspecto: 'Glucosa en la sangre', a: 'El páncreas libera insulina: la glucosa entra a las células.', b: 'El páncreas libera glucagón: el hígado suelta glucosa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Después del fútbol',
          situacion: 'Tras un partido al mediodía en Portoviejo, un estudiante suda mucho, tiene sed y orina poco y oscuro.',
          explicacion: 'Todo es homeóstasis. El sudor enfría el cuerpo; al perder agua, el riñón la ahorra (orina concentrada) y el cerebro activa la sed para reponerla.',
        },
        {tipo: 'clave', texto: 'Homeóstasis no es «quedarse quieto»: es un equilibrio dinámico que se corrige todo el tiempo.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Una adaptación es una característica heredada que ayuda a un organismo a sobrevivir y reproducirse en su ambiente. Aparece en la especie a lo largo de muchas generaciones; no la consigue un individuo porque la necesita.'},
        {
          tipo: 'comparacion',
          titulo: 'Los tres tipos de adaptación',
          columnas: ['Qué cambia', 'Ejemplo en Ecuador'],
          filas: [
            {aspecto: 'Morfológica o estructural', a: 'La forma o estructura del cuerpo.', b: 'El frailejón del páramo tiene hojas cubiertas de pelos que lo protegen del frío.'},
            {aspecto: 'Fisiológica o funcional', a: 'El funcionamiento interno.', b: 'La iguana marina de Galápagos expulsa por la nariz la sal que traga con las algas.'},
            {aspecto: 'Etológica o conductual', a: 'El comportamiento.', b: 'Las ballenas jorobadas migran a la costa de Ecuador para reproducirse.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El camaleón y el insecto palo',
          situacion: 'Un insecto palo parece una ramita seca y no se mueve cuando hay aves cerca. ¿Qué tipos de adaptación muestra?',
          explicacion: 'Dos: su forma de rama es una adaptación morfológica (mimetismo) y quedarse inmóvil ante el peligro es una adaptación conductual.',
        },
        {tipo: 'clave', texto: 'Trampa típica: que una persona se acostumbre a la altura de Quito en unas semanas es aclimatación de un individuo, no una adaptación de la especie.'},
      ],
    },
  },

  'organizacion-materia-viva': {
    abierto: true,
    minutos: {1: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La materia viva se organiza en niveles: cada uno está formado por los del nivel anterior y tiene propiedades nuevas que los anteriores no tenían. La vida aparece en el nivel celular: un átomo o una molécula no están vivos; una célula sí.'},
        {
          tipo: 'puntos',
          titulo: 'De lo más simple a lo más complejo',
          puntos: [
            'Químicos: átomo, molécula y macromolécula (como el ADN o una proteína).',
            'Celular: orgánulos y célula, la unidad básica de la vida.',
            'Del organismo: tejido, órgano, aparato o sistema, y organismo (individuo).',
            'Ecológicos: población (una especie en un lugar), comunidad (todas las especies), ecosistema (comunidad más el medio físico), bioma y biosfera.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Del corazón al Yasuní',
          situacion: 'Un mono aullador vive en el Parque Nacional Yasuní. Ubica: su músculo cardíaco, su corazón, la tropa de monos aulladores y todos los seres vivos del bosque junto con el suelo, el agua y el clima.',
          explicacion: 'Tejido (músculo cardíaco), órgano (corazón), población (la tropa, una sola especie) y ecosistema (los seres vivos más el medio físico).',
        },
        {tipo: 'clave', texto: 'La diferencia que más se pregunta: población es una sola especie; comunidad son todas las especies del lugar; ecosistema suma además lo no vivo (agua, suelo, luz, temperatura).'},
        {tipo: 'aula', texto: 'Con tus estudiantes funciona construir la escalera de niveles con tarjetas y un ejemplo cercano: de una célula de la hoja de un árbol del patio hasta la biosfera.'},
      ],
    },
  },

  'fisiologia-celular': {
    abierto: true,
    minutos: {1: 7, 2: 8, 3: 6, 4: 6, 5: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La membrana plasmática es semipermeable: deja pasar unas sustancias y otras no. Las sustancias se mueven por transporte pasivo, sin gastar energía y a favor del gradiente (de donde hay más a donde hay menos), o por transporte activo, gastando ATP.'},
        {
          tipo: 'puntos',
          titulo: 'Las formas de transporte',
          puntos: [
            'Difusión: moléculas pequeñas como el oxígeno y el CO₂ cruzan la membrana a favor del gradiente. Si necesitan una proteína de la membrana, es difusión facilitada (la glucosa).',
            'Ósmosis: el agua cruza la membrana hacia el lado con más solutos.',
            'Endocitosis: la membrana envuelve partículas grandes y las mete en una vesícula. Fagocitosis si son sólidas; pinocitosis si son líquidas.',
            'Exocitosis: una vesícula se une a la membrana y saca su contenido, como las hormonas o los neurotransmisores.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'La ósmosis en la práctica',
          columnas: ['Glóbulo rojo', 'Célula vegetal'],
          filas: [
            {aspecto: 'Medio hipotónico (menos solutos afuera)', a: 'Entra agua: se hincha y puede romperse.', b: 'Entra agua: queda turgente, firme.'},
            {aspecto: 'Medio hipertónico (más solutos afuera)', a: 'Sale agua: se arruga.', b: 'Sale agua: la membrana se despega de la pared (plasmólisis).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La ensalada con sal',
          situacion: 'Le pones sal a una ensalada de pepino y a los pocos minutos el plato tiene agua y el pepino está blando.',
          explicacion: 'Ósmosis: la sal deja el exterior hipertónico; el agua sale de las células del pepino hacia la sal y las células pierden turgencia.',
        },
        {tipo: 'clave', texto: 'En la ósmosis se mueve el agua, no los solutos, y va hacia donde hay más solutos. Endocitosis y exocitosis gastan energía.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El metabolismo es el conjunto de reacciones químicas de la célula, aceleradas por enzimas. Se divide en catabolismo, que degrada moléculas y libera energía, y anabolismo, que construye moléculas y gasta energía.'},
        {
          tipo: 'comparacion',
          titulo: 'Los dos procesos que más se preguntan',
          columnas: ['Fotosíntesis', 'Respiración celular'],
          filas: [
            {aspecto: 'Tipo', a: 'Anabolismo: fabrica glucosa.', b: 'Catabolismo: degrada glucosa.'},
            {aspecto: 'Dónde', a: 'Cloroplastos (plantas y algas).', b: 'Mitocondrias (casi todas las células eucariotas, también las vegetales).'},
            {aspecto: 'Ecuación', a: '6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂', b: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía (ATP)'},
            {aspecto: 'Etapas', a: 'Fase luminosa (tilacoides: se libera O₂) y fase oscura o ciclo de Calvin (estroma: se fija el CO₂).', b: 'Glucólisis (citoplasma), ciclo de Krebs y cadena respiratoria (mitocondria).'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Sin oxígeno: la fermentación',
          puntos: [
            'Láctica: en el músculo que trabaja sin suficiente oxígeno y en el yogur. Produce ácido láctico.',
            'Alcohólica: la hacen las levaduras en el pan y en la chicha. Produce etanol y CO₂.',
            'Rinde mucho menos energía (2 ATP por glucosa) que la respiración aerobia (unos 36 ATP).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El pan que crece',
          situacion: 'La masa del pan con levadura duplica su tamaño si se deja reposar en un lugar tibio.',
          explicacion: 'Las levaduras hacen fermentación alcohólica: el CO₂ que liberan queda atrapado en la masa y la infla; el alcohol se evapora al hornear.',
        },
        {tipo: 'clave', texto: 'Trampa típica: las plantas también respiran. De día hacen fotosíntesis y respiración; de noche, solo respiración.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El ciclo celular es la vida de una célula desde que se forma hasta que se divide. Tiene dos grandes etapas: la interfase, la más larga, y la fase M o de división (mitosis y citocinesis).'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas en orden',
          puntos: [
            'G1: la célula crece y fabrica proteínas y orgánulos.',
            'S: se replica (copia) el ADN; cada cromosoma queda con dos cromátidas.',
            'G2: la célula se prepara para dividirse.',
            'M: mitosis (se reparte el núcleo) y citocinesis (se divide el citoplasma).',
            'G0: las células que dejan de dividirse, como las neuronas, salen del ciclo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La herida que cierra',
          situacion: 'Te cortas el dedo y en una semana la piel está cerrada. ¿Qué pasó con las células de la piel?',
          explicacion: 'Las células cercanas a la herida entraron al ciclo celular: copiaron su ADN en la fase S y se dividieron por mitosis hasta reponer el tejido.',
        },
        {tipo: 'clave', texto: 'El ADN se copia en la fase S de la interfase, no durante la mitosis. La interfase ocupa cerca del 90 % del ciclo.'},
      ],
      4: [
        {tipo: 'texto', texto: 'La mitosis reparte el ADN ya copiado en dos núcleos idénticos. Tiene cuatro fases, en este orden: profase, metafase, anafase y telofase. Después, la citocinesis separa las dos células.'},
        {
          tipo: 'puntos',
          titulo: 'Qué pasa en cada fase',
          puntos: [
            'Profase: los cromosomas se condensan y se ven; desaparece la envoltura nuclear y se forma el huso.',
            'Metafase: los cromosomas se alinean en el centro, en la placa ecuatorial.',
            'Anafase: las cromátidas hermanas se separan y viajan a los polos.',
            'Telofase: se forman dos núcleos nuevos y los cromosomas se descondensan.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Para recordarlo',
          situacion: 'Un estudiante ve en el microscopio una célula de punta de raíz de cebolla con los cromosomas formando una línea en el centro.',
          explicacion: 'Es metafase: «M» de «en medio». Truco del orden: P-M-A-T (profase, metafase, anafase, telofase).',
        },
        {tipo: 'clave', texto: 'En la célula animal la citocinesis es por estrangulamiento (surco); en la vegetal, por la pared nueva que se forma en el centro (placa celular).'},
      ],
      5: [
        {tipo: 'texto', texto: 'La mitosis y la meiosis son divisiones del núcleo, pero tienen fines distintos. La mitosis produce células iguales para crecer y reparar; la meiosis produce gametos con la mitad de cromosomas para la reproducción sexual.'},
        {
          tipo: 'comparacion',
          titulo: 'Diferencias clave',
          columnas: ['Mitosis', 'Meiosis'],
          filas: [
            {aspecto: 'Divisiones', a: 'Una.', b: 'Dos (meiosis I y meiosis II).'},
            {aspecto: 'Células que resultan', a: '2, diploides (2n) e idénticas a la madre.', b: '4, haploides (n) y distintas entre sí.'},
            {aspecto: 'En el ser humano', a: 'De 46 cromosomas salen células de 46.', b: 'De 46 cromosomas salen gametos de 23.'},
            {aspecto: 'Dónde', a: 'Células somáticas (piel, hueso, raíz).', b: 'Células germinales (testículos y ovarios).'},
            {aspecto: 'Para qué', a: 'Crecimiento, reparación y reproducción asexual.', b: 'Formar gametos y dar variabilidad genética.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: '¿Por qué los hermanos no son iguales?',
          situacion: 'Dos hermanos de los mismos padres (que no son gemelos) tienen rasgos distintos.',
          explicacion: 'En la profase I de la meiosis los cromosomas intercambian fragmentos (entrecruzamiento) y luego se reparten al azar: cada gameto es único.',
        },
        {tipo: 'clave', texto: 'Si la pregunta habla de reducir el número de cromosomas a la mitad o de entrecruzamiento, es meiosis.'},
      ],
    },
  },

  histologia: {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un tejido es un grupo de células parecidas que cumplen la misma función. En las plantas se distinguen por lo que hacen: crecer, proteger, fabricar y guardar, sostener, conducir y secretar.'},
        {
          tipo: 'puntos',
          titulo: 'Tejidos vegetales y su función',
          puntos: [
            'Meristemático: crecimiento. El apical alarga raíz y tallo; el lateral (cámbium) los engrosa.',
            'Protector o dérmico: la epidermis, con cutícula y estomas, y el súber o corcho en los troncos.',
            'Parénquima: fotosíntesis (clorofílico), reserva (la papa), aire (aerénquima) o agua (acuífero, en los cactus).',
            'Sostén: el colénquima (células vivas, tallos jóvenes flexibles) y el esclerénquima (células muertas con lignina, duras).',
            'Conductor: el xilema lleva agua y sales desde la raíz (savia bruta); el floema lleva azúcares a toda la planta (savia elaborada).',
            'Secretor: produce sustancias como resinas, aceites o el látex del caucho.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El tallo cortado',
          situacion: 'Pones un tallo de apio en agua con colorante rojo y en unas horas las nervaduras de las hojas se ven rojas.',
          explicacion: 'El agua subió por el xilema, el tejido conductor de la savia bruta.',
        },
        {tipo: 'clave', texto: 'Para no confundirlos: xilema = agua hacia arriba; floema = alimento (azúcares) hacia toda la planta.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los animales tienen cuatro tipos básicos de tejido: epitelial, conectivo, muscular y nervioso. Cada órgano combina varios.'},
        {
          tipo: 'comparacion',
          titulo: 'Los cuatro tejidos animales',
          columnas: ['Función', 'Ejemplos'],
          filas: [
            {aspecto: 'Epitelial', a: 'Cubre, protege y secreta.', b: 'La piel, el revestimiento del intestino, las glándulas.'},
            {aspecto: 'Conectivo', a: 'Une, sostiene, transporta y reserva.', b: 'Hueso, cartílago, tejido adiposo, sangre.'},
            {aspecto: 'Muscular', a: 'Contracción y movimiento.', b: 'Esquelético (voluntario), liso (vísceras, involuntario) y cardíaco (involuntario).'},
            {aspecto: 'Nervioso', a: 'Recibe y transmite impulsos.', b: 'Neuronas y células gliales (sostén y nutrición).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La sangre',
          situacion: 'Un estudiante dice que la sangre no es un tejido porque es líquida.',
          explicacion: 'Sí es tejido: es conectivo, con células (glóbulos rojos y blancos, plaquetas) en una matriz líquida, el plasma.',
        },
        {tipo: 'clave', texto: 'El músculo cardíaco es estriado como el esquelético, pero involuntario como el liso.'},
      ],
    },
  },

  'clasificacion-seres-vivos': {
    abierto: true,
    minutos: {1: 7, 2: 7, 3: 6, 4: 7, 5: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Las bacterias son procariotas: células sin núcleo, con el ADN libre en el citoplasma. Son unicelulares y están en todas partes. Se clasifican por su forma, por cómo se alimentan y por la tinción de Gram.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se clasifican',
          puntos: [
            'Por la forma: cocos (esféricas), bacilos (bastón), espirilos (espiral) y vibriones (coma).',
            'Por la agrupación de los cocos: diplococos (en pares), estreptococos (en cadena) y estafilococos (en racimo).',
            'Por la nutrición: autótrofas, como las cianobacterias que hacen fotosíntesis, y heterótrofas: descomponedoras, parásitas o simbióticas (Rhizobium fija nitrógeno en las raíces del fréjol).',
            'Por la tinción de Gram: Gram positivas (pared gruesa, se tiñen violeta) y Gram negativas (pared delgada con membrana externa, se tiñen rosado).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El yogur casero',
          situacion: 'La leche se convierte en yogur cuando se le agrega un poco de yogur anterior y se deja tibia.',
          explicacion: 'Bacterias heterótrofas del ácido láctico, con forma de bacilo y de coco, fermentan el azúcar de la leche. No todas las bacterias causan enfermedades.',
        },
        {tipo: 'clave', texto: 'Si una pregunta dice «sin núcleo definido», la respuesta está en las bacterias (o arqueas), nunca en hongos ni protistas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los protistas son eucariotas, casi siempre unicelulares, que no encajan como plantas, hongos ni animales. Viven en el agua o en lugares húmedos. Se agrupan en protozoos (parecidos a animales) y algas (parecidas a plantas).'},
        {
          tipo: 'puntos',
          titulo: 'Protozoos, según cómo se mueven',
          puntos: [
            'Rizópodos o sarcodinos: con pseudópodos, como la ameba.',
            'Flagelados: con flagelos, como el tripanosoma (mal de Chagas) y la giardia.',
            'Ciliados: con cilios, como el paramecio.',
            'Esporozoos: sin estructuras para moverse y parásitos, como el Plasmodium, que causa el paludismo.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Algas',
          puntos: [
            'Unicelulares: diatomeas, dinoflagelados (la marea roja) y euglena.',
            'Pluricelulares: algas verdes, rojas y pardas. Hacen fotosíntesis, pero no tienen raíz, tallo ni hojas verdaderas.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El agua del río',
          situacion: 'Un niño de Esmeraldas tiene diarrea después de beber agua sin hervir; el laboratorio encuentra un protozoo con flagelos.',
          explicacion: 'Es Giardia, un flagelado. Hervir el agua lo destruye.',
        },
        {tipo: 'clave', texto: 'El paludismo (malaria) lo causa un protista, el Plasmodium; el mosquito Anopheles solo lo transmite.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los hongos son eucariotas heterótrofos que se alimentan por absorción: liberan enzimas sobre la materia y absorben lo digerido. Su pared celular es de quitina y se reproducen por esporas.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se clasifican',
          puntos: [
            'Por su cuerpo: unicelulares (levaduras) o pluricelulares, formados por hifas que juntas forman el micelio.',
            'Por su nutrición: saprófitos (descomponen materia muerta), parásitos (pie de atleta, roya del café) y simbióticos (micorrizas en las raíces; líquenes con un alga).',
            'Por su reproducción: zigomicetos (moho del pan), ascomicetos (levaduras y Penicillium) y basidiomicetos (champiñones y setas).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El pan con moho',
          situacion: 'Un pan olvidado en la funda se cubre de manchas verdes y negras con pelusa.',
          explicacion: 'Son mohos saprófitos: sus hifas crecen dentro del pan y la pelusa son sus esporas. Por eso no basta con quitar la parte manchada.',
        },
        {tipo: 'clave', texto: 'Los hongos no hacen fotosíntesis: no tienen clorofila. Pared de quitina = hongo; pared de celulosa = planta.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Las plantas son eucariotas pluricelulares y autótrofas: hacen fotosíntesis y su pared celular es de celulosa. Se clasifican según tengan vasos conductores, semillas y flores.'},
        {
          tipo: 'puntos',
          titulo: 'De la más simple a la más compleja',
          puntos: [
            'No vasculares (briofitas): musgos y hepáticas. Sin vasos ni raíz verdadera; viven en lugares húmedos.',
            'Vasculares sin semilla (pteridofitas): helechos. Se reproducen por esporas, en los soros del envés de la hoja.',
            'Gimnospermas: semilla desnuda, sin fruto. Pinos, cipreses y el romerillo (Podocarpus) de los Andes.',
            'Angiospermas: tienen flor y la semilla protegida dentro de un fruto. Son la mayoría.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Dos grupos de angiospermas',
          columnas: ['Monocotiledóneas', 'Dicotiledóneas'],
          filas: [
            {aspecto: 'Cotiledones', a: 'Uno.', b: 'Dos.'},
            {aspecto: 'Nervaduras de la hoja', a: 'Paralelas.', b: 'En red.'},
            {aspecto: 'Raíz', a: 'Fasciculada (en cabellera).', b: 'Pivotante (una principal).'},
            {aspecto: 'Ejemplos', a: 'Maíz, orquídeas, palmas.', b: 'Fréjol, rosa, cacao.'},
          ],
        },
        {tipo: 'clave', texto: 'La palabra «fruto» solo aparece en las angiospermas. Si la planta tiene semilla pero no fruto, es gimnosperma.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Los animales son eucariotas pluricelulares, heterótrofos por ingestión y sin pared celular. Se dividen en invertebrados, sin columna vertebral (cerca del 95 % de las especies), y vertebrados.'},
        {
          tipo: 'puntos',
          titulo: 'Los grupos de invertebrados',
          puntos: [
            'Poríferos (esponjas) y cnidarios (medusas y corales).',
            'Gusanos: platelmintos (planos, como la tenia), nematodos (redondos, como la lombriz intestinal) y anélidos (segmentados, como la lombriz de tierra).',
            'Moluscos: caracol, almeja y pulpo.',
            'Artrópodos, con patas articuladas: insectos (6 patas), arácnidos (8 patas), crustáceos y miriápodos.',
            'Equinodermos: estrella y erizo de mar.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Los vertebrados',
          columnas: ['Temperatura', 'Ejemplos'],
          filas: [
            {aspecto: 'Peces', a: 'Ectotermos (dependen del ambiente).', b: 'Tilapia, atún.'},
            {aspecto: 'Anfibios', a: 'Ectotermos.', b: 'Ranas, sapos.'},
            {aspecto: 'Reptiles', a: 'Ectotermos.', b: 'Tortugas gigantes, iguanas.'},
            {aspecto: 'Aves', a: 'Endotermos (producen su calor).', b: 'Cóndor andino, colibrí.'},
            {aspecto: 'Mamíferos', a: 'Endotermos.', b: 'Oso de anteojos, lobo marino.'},
          ],
        },
        {tipo: 'clave', texto: 'Trampa típica: la araña no es insecto (tiene 8 patas, es arácnido) y el murciélago no es ave (es mamífero).'},
      ],
    },
  },

  'flujos-energia': {
    abierto: true,
    minutos: {1: 7, 2: 6},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En un ecosistema la energía entra con la luz del sol, la captan los productores y pasa de un ser vivo a otro cuando uno se come a otro. Cada eslabón es un nivel trófico.'},
        {
          tipo: 'puntos',
          titulo: 'Los niveles tróficos',
          puntos: [
            'Productores: autótrofos que fabrican su alimento (plantas, algas, fitoplancton).',
            'Consumidores primarios: herbívoros.',
            'Consumidores secundarios: carnívoros que comen herbívoros.',
            'Consumidores terciarios: carnívoros que comen otros carnívoros.',
            'Descomponedores: hongos y bacterias que degradan restos y devuelven nutrientes al suelo.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La regla del 10 %',
          situacion: 'Si el pasto de un potrero tiene 10 000 unidades de energía, ¿cuánta llega aproximadamente al puma que se come al venado que comió ese pasto?',
          explicacion: 'Unas 100. Solo cerca del 10 % de la energía pasa de un nivel al siguiente (10 000 → 1000 → 100); el resto se gasta en vivir y se pierde como calor.',
        },
        {tipo: 'clave', texto: 'La energía fluye en una sola dirección y se pierde en cada nivel; la materia, en cambio, circula y se recicla gracias a los descomponedores.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Una red trófica es el conjunto de cadenas alimenticias de un ecosistema unidas entre sí. Es más real que una cadena, porque casi todos los animales comen más de una cosa y tienen más de un depredador.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo leer una red',
          puntos: [
            'Las flechas van del que es comido al que come: indican hacia dónde va la energía.',
            'Un omnívoro puede estar en varios niveles a la vez.',
            'Si desaparece una especie, cambian todas las que se relacionan con ella.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El mar de Galápagos',
          situacion: 'Fitoplancton → zooplancton → sardinas → lobos marinos → tiburones. Si la pesca ilegal elimina a los tiburones, ¿qué pasa primero?',
          explicacion: 'Aumentan los lobos marinos, que comen más sardinas; al bajar las sardinas, crece el zooplancton. Todo el sistema se desequilibra.',
        },
        {tipo: 'clave', texto: 'Trampa típica: la flecha «sardina → lobo marino» significa que el lobo marino se come a la sardina, no al revés.'},
      ],
    },
  },

  evolucion: {
    abierto: true,
    minutos: {1: 8},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La selección natural, propuesta por Charles Darwin y Alfred Wallace, explica cómo cambian las especies. Darwin reunió pruebas en su viaje en el Beagle, que en 1835 pasó por las islas Galápagos.'},
        {
          tipo: 'puntos',
          titulo: 'Los principios de la selección natural',
          puntos: [
            'Variación: los individuos de una población son distintos entre sí, y parte de esa variación se hereda.',
            'Sobreproducción: nacen más individuos de los que el ambiente puede sostener.',
            'Lucha por la existencia: compiten por alimento, espacio y pareja.',
            'Supervivencia diferencial: sobreviven y se reproducen más los mejor adaptados a ese ambiente.',
            'Herencia: pasan sus rasgos a la descendencia, y con las generaciones la población cambia.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los pinzones de Galápagos',
          situacion: 'En una sequía en la isla Daphne Mayor solo quedaron semillas grandes y duras. Al año siguiente, los pinzones de la isla tenían en promedio el pico más grande.',
          explicacion: 'Los pinzones de pico grande podían romper esas semillas y sobrevivieron más; sus crías heredaron el pico grande. La población cambió, no un pinzón.',
        },
        {
          tipo: 'comparacion',
          titulo: 'Darwin frente a Lamarck',
          columnas: ['Lamarck', 'Darwin'],
          filas: [
            {aspecto: 'Idea', a: 'El uso o desuso de un órgano lo cambia y ese cambio se hereda.', b: 'La variación ya existe y el ambiente selecciona a los mejor adaptados.'},
            {aspecto: 'La jirafa', a: 'Estiró el cuello para alcanzar las hojas.', b: 'Las de cuello más largo comieron mejor y dejaron más crías.'},
          ],
        },
        {tipo: 'clave', texto: 'Evolucionan las poblaciones, no los individuos; y la variación no aparece porque el organismo la necesite.'},
      ],
    },
  },

  'ambientes-interaccion': {
    abierto: true,
    minutos: {1: 7, 2: 7},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Ecuador es uno de los 17 países megadiversos del mundo. En poco territorio reúne ecosistemas muy distintos, porque la cordillera de los Andes, las corrientes marinas y la línea equinoccial cambian el clima en distancias cortas.'},
        {
          tipo: 'puntos',
          titulo: 'Los ecosistemas por región',
          puntos: [
            'Costa: manglares (protegen la costa y son criaderos de peces y conchas), bosque seco (Manabí, Loja) y bosque húmedo del Chocó (Esmeraldas).',
            'Sierra: páramo, sobre los 3000 a 3500 m, con pajonales y frailejones; funciona como esponja que regula el agua. Bosque andino y bosque nublado en las laderas.',
            'Amazonía: bosque húmedo tropical, el de mayor biodiversidad; el Yasuní es uno de los lugares más diversos del planeta.',
            'Galápagos: ecosistemas insulares con muchas especies endémicas (que solo existen allí).',
            'Marino-costero: arrecifes, playas y aguas abiertas.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El agua de Quito',
          situacion: '¿Por qué proteger el páramo de la Reserva Antisana importa a alguien que vive en Quito?',
          explicacion: 'Porque el páramo capta y guarda el agua de la lluvia y la niebla, y la suelta poco a poco: de ahí sale buena parte del agua potable de la ciudad.',
        },
        {tipo: 'clave', texto: 'Endémica es la especie que solo vive en un lugar (la tortuga gigante de Galápagos); nativa es la que vive ahí de forma natural, aunque también exista en otros lugares.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El Sistema Nacional de Áreas Protegidas (SNAP) reúne los espacios que Ecuador protege por su biodiversidad, su agua y su cultura. Se organiza en cuatro subsistemas: estatal, de los gobiernos autónomos descentralizados, comunitario y privado.'},
        {
          tipo: 'comparacion',
          titulo: 'Categorías de manejo (Código Orgánico del Ambiente)',
          columnas: ['Para qué', 'Ejemplo'],
          filas: [
            {aspecto: 'Parque nacional', a: 'Protege ecosistemas completos y extensos; casi sin intervención humana.', b: 'Yasuní, Sangay, Cotopaxi, Podocarpus, Galápagos.'},
            {aspecto: 'Refugio de vida silvestre', a: 'Protege especies o hábitats concretos.', b: 'Pasochoa, Isla Santa Clara.'},
            {aspecto: 'Reserva de producción de flora y fauna', a: 'Uso sostenible de los recursos por las comunidades.', b: 'Chimborazo (vicuñas), Cuyabeno.'},
            {aspecto: 'Área nacional de recreación', a: 'Recreación y turismo en la naturaleza, cerca de las ciudades.', b: 'El Boliche, Parque Lago.'},
            {aspecto: 'Reserva marina', a: 'Protege ecosistemas marinos y sus recursos.', b: 'Galápagos, Galera San Francisco.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Las vicuñas del Chimborazo',
          situacion: 'En la reserva del Chimborazo las comunidades crían alpacas y aprovechan la fibra de vicuña con control. ¿Por qué no es un parque nacional?',
          explicacion: 'Porque su fin es el uso sostenible de la fauna por la población local; por eso es reserva de producción. Un parque nacional busca la mínima intervención.',
        },
        {tipo: 'clave', texto: 'Todavía se oyen nombres anteriores al Código, como «reserva ecológica» (Cotacachi-Cayapas) o «reserva biológica» (Limoncocha): esas áreas pasan a las categorías actuales.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const PSV = 'propiedades-seres-vivos';
const OMV = 'organizacion-materia-viva';
const FC = 'fisiologia-celular';
const HI = 'histologia';
const CL = 'clasificacion-seres-vivos';
const FE = 'flujos-energia';
const EV = 'evolucion';
const AI = 'ambientes-interaccion';

export const PREGUNTAS_SERES_VIVOS: Pregunta[] = [
  // ── Propiedades de los seres vivos
  q('cn-psv-01', `${PSV}-1`, D, 1, 'La raíz de una planta crece hacia abajo y el tallo hacia arriba. ¿Qué tropismo explica los dos casos?', ['Geotropismo', 'Fototropismo', 'Hidrotropismo', 'Tigmotropismo'], 0, [
    'Correcto: es la respuesta a la gravedad; positiva en la raíz y negativa en el tallo.',
    'El fototropismo es la respuesta a la luz; la raíz crece hacia abajo aun en la oscuridad.',
    'El hidrotropismo responde al agua, no a la dirección de la gravedad.',
    'El tigmotropismo responde al contacto con un soporte.',
  ]),
  q('cn-psv-02', `${PSV}-1`, PP, 2, 'Los zarcillos del maracuyá se enrollan en el alambre de la cerca. Es un ejemplo de ____.', ['tigmotropismo', 'fototropismo', 'geotropismo negativo', 'nastia'], 0, [
    'Correcto: el contacto con el soporte dirige el crecimiento del zarcillo.',
    'La luz no es el estímulo: el zarcillo responde al alambre que toca.',
    'El geotropismo negativo es crecer contra la gravedad, como el tallo.',
    'La nastia no tiene dirección; el zarcillo crece rodeando el soporte.',
  ], {formato: 'completamiento'}),
  q('cn-psv-03', `${PSV}-1`, PP, 2, 'Relaciona cada respuesta de la planta con su estímulo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1d, 2a, 3c, 4b'], 0, [
    'Correcto: fototropismo-luz, hidrotropismo-agua, quimiotropismo-sustancias químicas y geotropismo-gravedad.',
    'El fototropismo responde a la luz, no al agua.',
    'El quimiotropismo responde a sustancias químicas, como el tubo polínico.',
    'El fototropismo responde a la luz.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Fototropismo', 'Hidrotropismo', 'Quimiotropismo', 'Geotropismo'], derecha: ['Agua', 'Gravedad', 'Luz', 'Sustancias químicas']}, solucion: [2, 0, 3, 1]}),
  q('cn-psv-04', `${PSV}-2`, D, 2, 'Cuando hace mucho calor, la piel se enrojece y aparece el sudor. ¿Qué proceso se cumple?', ['Homeóstasis por retroalimentación negativa', 'Adaptación etológica', 'Retroalimentación positiva', 'Tropismo'], 0, [
    'Correcto: el aumento de temperatura activa respuestas que la bajan.',
    'No es una conducta heredada de la especie, sino un ajuste interno automático.',
    'La retroalimentación positiva amplifica el cambio; aquí se contrarresta.',
    'Los tropismos son respuestas de crecimiento de las plantas.',
  ]),
  q('cn-psv-05', `${PSV}-2`, PP, 2, 'Después del almuerzo sube la glucosa en la sangre. ¿Qué hormona libera el páncreas para devolverla a su nivel normal?', ['Insulina', 'Glucagón', 'Adrenalina', 'Tiroxina'], 0, [
    'Correcto: la insulina hace que la glucosa entre a las células y baje en la sangre.',
    'El glucagón hace lo contrario: sube la glucosa cuando está baja.',
    'La adrenalina prepara para el estrés; no es la que baja la glucosa.',
    'La tiroxina regula el metabolismo general; no es del páncreas.',
  ]),
  q('cn-psv-06', `${PSV}-2`, PP, 1, 'En el control de la temperatura del cuerpo, ¿qué parte cumple el hipotálamo?', ['Centro de control', 'Receptor', 'Efector', 'Estímulo'], 0, [
    'Correcto: compara la temperatura con el valor normal y ordena la respuesta.',
    'Los receptores están en la piel y detectan el cambio.',
    'Los efectores (glándulas del sudor, músculos) ejecutan la corrección.',
    'El estímulo es el cambio de temperatura en sí.',
  ]),
  q('cn-psv-07', `${PSV}-3`, D, 2, 'La iguana marina de Galápagos elimina por la nariz el exceso de sal que ingiere con las algas. ¿Qué tipo de adaptación es?', ['Fisiológica', 'Morfológica', 'Etológica', 'Aclimatación'], 0, [
    'Correcto: es un funcionamiento interno del cuerpo, unas glándulas que excretan sal.',
    'Las morfológicas son de forma o estructura visible.',
    'Las etológicas son de comportamiento.',
    'La aclimatación es un ajuste de un individuo, no una característica heredada de la especie.',
  ]),
  q('cn-psv-08', `${PSV}-3`, PP, 1, 'Las ballenas jorobadas viajan cada año desde la Antártida hasta la costa de Ecuador para reproducirse. Es una adaptación ____.', ['etológica', 'morfológica', 'fisiológica', 'adquirida por el individuo'], 0, [
    'Correcto: la migración es un comportamiento.',
    'No cambia la forma del cuerpo.',
    'No es un funcionamiento interno, sino una conducta.',
    'Es una conducta heredada de la especie, no aprendida por una ballena.',
  ], {formato: 'completamiento'}),
  q('cn-psv-09', `${PSV}-3`, PP, 2, '¿Cuál de estos casos NO es una adaptación biológica?', ['Un turista que a las tres semanas ya no se agita al caminar en Quito', 'Las espinas del cactus que reducen la pérdida de agua', 'El color del insecto hoja que lo confunde con el follaje', 'Los osos que hibernan en invierno'], 0, [
    'Correcto: es aclimatación de un individuo, no una característica heredada de la especie.',
    'Las espinas son una adaptación morfológica de la especie.',
    'Es mimetismo, una adaptación morfológica.',
    'La hibernación es una adaptación de la especie.',
  ]),

  // ── Organización de la materia viva
  q('cn-omv-01', `${OMV}-1`, D, 1, 'Ordena estos niveles de organización del más simple al más complejo.', ['3, 1, 5, 2, 4', '1, 3, 5, 2, 4', '3, 5, 1, 2, 4', '3, 1, 5, 4, 2'], 0, [
    'Correcto: célula, tejido, órgano, organismo y población.',
    'La célula va antes que el tejido: el tejido está formado por células.',
    'El órgano está formado por tejidos: el tejido va primero.',
    'La población está formada por organismos: va al final.',
  ], {formato: 'ordenamiento', elementos: ['Tejido', 'Organismo', 'Célula', 'Población', 'Órgano'], solucion: [2, 0, 4, 1, 3]}),
  q('cn-omv-02', `${OMV}-1`, D, 2, 'Todos los osos de anteojos que viven en el Parque Nacional Llanganates forman una ____.', ['población', 'comunidad', 'especie aislada', 'biosfera'], 0, [
    'Correcto: individuos de una misma especie en un mismo lugar.',
    'La comunidad incluye a todas las especies del lugar, no solo a los osos.',
    'La especie existe en muchos lugares; el grupo de un lugar es la población.',
    'La biosfera es el conjunto de todos los ecosistemas del planeta.',
  ], {formato: 'completamiento'}),
  q('cn-omv-03', `${OMV}-1`, D, 2, '¿Qué diferencia a un ecosistema de una comunidad?', ['El ecosistema incluye además los factores físicos: agua, suelo, luz y clima', 'La comunidad tiene más especies que el ecosistema', 'El ecosistema tiene una sola especie', 'No hay diferencia: son sinónimos'], 0, [
    'Correcto: ecosistema = comunidad + medio físico.',
    'Es al revés: el ecosistema contiene a la comunidad.',
    'Una sola especie en un lugar es una población.',
    'Son niveles distintos: el ecosistema suma lo no vivo.',
  ]),
  q('cn-omv-04', `${OMV}-1`, PP, 1, '¿En qué nivel de organización aparece la vida?', ['Celular', 'Molecular', 'Atómico', 'Tisular'], 0, [
    'Correcto: la célula es la unidad más pequeña con vida.',
    'Una molécula, incluso el ADN, no está viva por sí sola.',
    'Los átomos no tienen vida.',
    'El tejido ya está formado por células vivas: la vida aparece antes.',
  ]),
  q('cn-omv-05', `${OMV}-1`, PP, 2, 'El corazón de un mono aullador corresponde al nivel de ____.', ['órgano', 'tejido', 'sistema', 'organismo'], 0, [
    'Correcto: el corazón es un órgano formado por varios tejidos.',
    'El tejido es, por ejemplo, el músculo cardíaco, una parte del corazón.',
    'El sistema circulatorio reúne corazón, vasos y sangre.',
    'El organismo es el mono completo.',
  ], {formato: 'completamiento'}),
  q('cn-omv-06', `${OMV}-1`, PP, 2, 'Relaciona cada ejemplo con su nivel.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1a, 2d, 3b, 4c'], 0, [
    'Correcto: molécula de ADN, neurona (célula), un bosque con sus seres vivos y su suelo (ecosistema) y el planeta vivo (biosfera).',
    'El ADN es una molécula; la neurona es una célula.',
    'El bosque con su suelo es un ecosistema y la Tierra viva es la biosfera.',
    'El ADN es una molécula, no un ecosistema.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['ADN', 'Neurona', 'Bosque con sus seres vivos, suelo y clima', 'Todos los ecosistemas de la Tierra'], derecha: ['Ecosistema', 'Molécula', 'Biosfera', 'Célula']}, solucion: [1, 3, 0, 2]}),
  q('cn-omv-07', `${OMV}-1`, PP, 2, 'Las garzas, los cangrejos, las conchas y los mangles de un manglar de El Oro forman una ____.', ['comunidad', 'población', 'biosfera', 'célula'], 0, [
    'Correcto: varias especies que viven en el mismo lugar.',
    'La población es de una sola especie.',
    'La biosfera es todo el planeta vivo.',
    'Son organismos completos, no células.',
  ], {formato: 'completamiento'}),
  q('cn-omv-08', `${OMV}-1`, PP, 1, '¿Qué nivel está formado por varios órganos que trabajan juntos?', ['Aparato o sistema', 'Tejido', 'Población', 'Organismo'], 0, [
    'Correcto: por ejemplo, el aparato digestivo.',
    'El tejido es un grupo de células.',
    'La población es un grupo de organismos de una especie.',
    'El organismo reúne todos los sistemas.',
  ]),

  // ── Fisiología celular
  q('cn-fc-01', `${FC}-1`, D, 2, 'Un glóbulo rojo se pone en agua destilada (medio hipotónico). ¿Qué le pasa?', ['Entra agua, se hincha y puede romperse', 'Sale agua y se arruga', 'No le pasa nada', 'Sale sal de la célula y se encoge'], 0, [
    'Correcto: el agua pasa por ósmosis hacia donde hay más solutos, el interior de la célula.',
    'Eso ocurre en un medio hipertónico, con más solutos afuera.',
    'Hay diferencia de concentración, así que hay ósmosis.',
    'En la ósmosis se mueve el agua, no los solutos.',
  ]),
  q('cn-fc-02', `${FC}-1`, PP, 2, 'Un glóbulo blanco envuelve a una bacteria con su membrana y la mete en una vesícula. Ese proceso es ____.', ['fagocitosis', 'exocitosis', 'ósmosis', 'difusión simple'], 0, [
    'Correcto: es endocitosis de partículas sólidas.',
    'La exocitosis saca sustancias de la célula.',
    'La ósmosis es el paso del agua.',
    'Una bacteria es demasiado grande para cruzar por difusión.',
  ], {formato: 'completamiento'}),
  q('cn-fc-03', `${FC}-1`, PP, 2, '¿Cuáles de estos transportes gastan energía (ATP)?', ['2, 3 y 4', '1 y 2', '1, 2 y 3', '3 y 4'], 0, [
    'Correcto: la bomba de sodio y potasio, la endocitosis y la exocitosis gastan ATP.',
    'La difusión simple es pasiva: no gasta energía.',
    'Falta la exocitosis, que también necesita energía; la difusión no la necesita.',
    'Falta la bomba de sodio y potasio, transporte activo.',
  ], {formato: 'seleccion', elementos: ['Difusión simple del oxígeno', 'Bomba de sodio y potasio', 'Endocitosis', 'Exocitosis'], solucion: [1, 2, 3]}),
  q('cn-fc-04', `${FC}-2`, D, 2, '¿En qué orgánulo ocurre la respiración celular aerobia?', ['Mitocondria', 'Cloroplasto', 'Ribosoma', 'Aparato de Golgi'], 0, [
    'Correcto: en la mitocondria se degrada la glucosa con oxígeno y se obtiene ATP.',
    'En el cloroplasto ocurre la fotosíntesis.',
    'Los ribosomas fabrican proteínas.',
    'El aparato de Golgi empaca y distribuye sustancias.',
  ]),
  q('cn-fc-05', `${FC}-2`, PP, 2, 'Al hacer pan, la masa crece porque las levaduras producen ____.', ['CO₂ por fermentación alcohólica', 'oxígeno por fotosíntesis', 'ácido láctico por fermentación láctica', 'agua por respiración aerobia'], 0, [
    'Correcto: la fermentación alcohólica libera CO₂ que infla la masa.',
    'Las levaduras son hongos: no hacen fotosíntesis.',
    'La fermentación láctica la hacen bacterias y el músculo; no produce gas.',
    'El agua no infla la masa; el gas sí.',
  ], {formato: 'completamiento'}),
  q('cn-fc-06', `${FC}-2`, PP, 2, '¿Cuál de estos procesos es anabólico?', ['La fotosíntesis', 'La respiración celular', 'La fermentación', 'La digestión de las proteínas'], 0, [
    'Correcto: construye glucosa a partir de CO₂ y agua, y gasta energía (la de la luz).',
    'La respiración degrada glucosa: es catabólica.',
    'La fermentación degrada glucosa: es catabólica.',
    'Digerir es romper moléculas: es catabólico.',
  ]),
  q('cn-fc-07', `${FC}-2`, PP, 3, 'En la fase luminosa de la fotosíntesis se libera oxígeno. ¿De qué molécula proviene?', ['Del agua', 'Del CO₂', 'De la glucosa', 'Del ATP'], 0, [
    'Correcto: la luz rompe la molécula de agua (fotólisis) y se libera su oxígeno.',
    'El CO₂ se fija en el ciclo de Calvin; su oxígeno queda en la glucosa.',
    'La glucosa se produce; no se rompe en la fotosíntesis.',
    'El ATP es energía que se forma; no libera oxígeno.',
  ]),
  q('cn-fc-08', `${FC}-3`, D, 2, '¿En qué etapa del ciclo celular se duplica el ADN?', ['Fase S de la interfase', 'Profase', 'Anafase', 'Citocinesis'], 0, [
    'Correcto: en la fase S (síntesis) se copia todo el ADN.',
    'En la profase el ADN ya está duplicado y se condensa.',
    'En la anafase se separan las copias que ya existen.',
    'La citocinesis divide el citoplasma.',
  ]),
  q('cn-fc-09', `${FC}-3`, PP, 1, 'Ordena las etapas del ciclo celular.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: G1, S, G2 y M.',
    'Primero la célula crece (G1) y después copia su ADN (S).',
    'Después de copiar el ADN (S) viene G2, no la división.',
    'La división (M) es la última.',
  ], {formato: 'ordenamiento', elementos: ['G2', 'G1', 'M (mitosis y citocinesis)', 'S'], solucion: [1, 3, 0, 2]}),
  q('cn-fc-10', `${FC}-3`, PP, 2, 'Las neuronas adultas casi no se dividen. Se dice que están en la fase ____.', ['G0', 'S', 'M', 'G2'], 0, [
    'Correcto: G0 es la salida del ciclo de las células que no se dividen.',
    'En S la célula copia su ADN para dividirse.',
    'M es la división.',
    'G2 es la preparación para dividirse.',
  ], {formato: 'completamiento'}),
  q('cn-fc-11', `${FC}-4`, PP, 2, 'En una fase de la mitosis las cromátidas hermanas se separan y viajan a los polos. ¿Cuál es?', ['Anafase', 'Metafase', 'Profase', 'Telofase'], 0, [
    'Correcto: en la anafase se separan las cromátidas.',
    'En la metafase los cromosomas se alinean en el centro.',
    'En la profase se condensan los cromosomas.',
    'En la telofase se forman los dos núcleos nuevos.',
  ]),
  q('cn-fc-12', `${FC}-4`, PP, 2, '¿Qué diferencia la citocinesis vegetal de la animal?', ['En la vegetal se forma una placa celular en el centro; en la animal, un surco que estrangula la célula', 'En la vegetal no hay citocinesis', 'En la animal se forma una pared nueva', 'Son idénticas'], 0, [
    'Correcto: la pared rígida impide el estrangulamiento, así que la planta construye una pared nueva desde el centro.',
    'Sí la hay; si no, quedaría una célula con dos núcleos.',
    'La célula animal no tiene pared celular.',
    'La pared celular de la planta obliga a un mecanismo distinto.',
  ]),
  q('cn-fc-13', `${FC}-5`, D, 2, 'Una célula humana con 46 cromosomas hace meiosis. ¿Qué resulta?', ['4 células con 23 cromosomas, distintas entre sí', '2 células con 46 cromosomas, idénticas', '4 células con 46 cromosomas', '2 células con 23 cromosomas, idénticas'], 0, [
    'Correcto: dos divisiones, cuatro gametos haploides y variados.',
    'Eso es la mitosis.',
    'La meiosis reduce los cromosomas a la mitad.',
    'La meiosis tiene dos divisiones y da cuatro células.',
  ]),
  q('cn-fc-14', `${FC}-5`, PP, 2, '¿Cuáles son características de la meiosis?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '1, 2 y 4'], 0, [
    'Correcto: dos divisiones, entrecruzamiento y formación de gametos.',
    'Las células hijas idénticas son propias de la mitosis.',
    'Las células idénticas son de la mitosis; falta la doble división.',
    'Las células hijas idénticas son de la mitosis; falta el entrecruzamiento.',
  ], {formato: 'seleccion', elementos: ['Tiene dos divisiones sucesivas', 'Las células hijas son idénticas a la madre', 'Hay entrecruzamiento de cromosomas', 'Forma gametos'], solucion: [0, 2, 3]}),
  q('cn-fc-15', `${FC}-5`, PP, 1, 'Una herida en la piel se cierra gracias a la ____.', ['mitosis', 'meiosis', 'fecundación', 'fermentación'], 0, [
    'Correcto: la mitosis produce células iguales para reparar tejidos.',
    'La meiosis solo forma gametos.',
    'La fecundación une gametos.',
    'La fermentación obtiene energía; no repara tejidos.',
  ], {formato: 'completamiento'}),

  // ── Histología
  q('cn-hi-01', `${HI}-1`, D, 2, '¿Qué tejido vegetal transporta el agua y las sales minerales desde la raíz?', ['Xilema', 'Floema', 'Parénquima', 'Meristemo'], 0, [
    'Correcto: el xilema lleva la savia bruta hacia arriba.',
    'El floema lleva la savia elaborada, con azúcares.',
    'El parénquima fabrica o guarda sustancias.',
    'El meristemo produce células nuevas para crecer.',
  ]),
  q('cn-hi-02', `${HI}-1`, PP, 2, 'Las papas guardan almidón en un tejido llamado ____.', ['parénquima de reserva', 'xilema', 'colénquima', 'epidermis'], 0, [
    'Correcto: el parénquima de reserva almacena sustancias.',
    'El xilema conduce agua.',
    'El colénquima sostiene tallos jóvenes.',
    'La epidermis protege la superficie.',
  ], {formato: 'completamiento'}),
  q('cn-hi-03', `${HI}-1`, PP, 2, 'Relaciona cada tejido vegetal con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2d, 3a, 4b', '1c, 2a, 3b, 4d'], 0, [
    'Correcto: meristemo-crecimiento, epidermis-protección, floema-transporte de azúcares, esclerénquima-sostén.',
    'La epidermis protege; el meristemo hace crecer.',
    'El floema transporta azúcares; la epidermis protege.',
    'El esclerénquima sostiene; el floema transporta.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Meristemático', 'Epidermis', 'Floema', 'Esclerénquima'], derecha: ['Protección', 'Sostén', 'Crecimiento', 'Transporte de azúcares']}, solucion: [2, 0, 3, 1]}),
  q('cn-hi-04', `${HI}-2`, D, 2, 'La sangre pertenece al tejido ____.', ['conectivo', 'epitelial', 'muscular', 'nervioso'], 0, [
    'Correcto: tiene células en una matriz líquida, el plasma.',
    'El epitelial cubre superficies.',
    'El muscular se contrae.',
    'El nervioso transmite impulsos.',
  ], {formato: 'completamiento'}),
  q('cn-hi-05', `${HI}-2`, D, 2, '¿Qué tipo de músculo es estriado e involuntario?', ['Cardíaco', 'Esquelético', 'Liso', 'Adiposo'], 0, [
    'Correcto: el del corazón tiene estrías y late sin que lo decidamos.',
    'El esquelético es estriado pero voluntario.',
    'El liso es involuntario pero no tiene estrías.',
    'El adiposo es tejido conectivo de reserva, no músculo.',
  ]),
  q('cn-hi-06', `${HI}-2`, PP, 1, 'La capa externa de la piel, que protege el cuerpo, es tejido ____.', ['epitelial', 'conectivo', 'muscular', 'nervioso'], 0, [
    'Correcto: la epidermis es un epitelio de revestimiento.',
    'Debajo de la epidermis hay tejido conectivo, pero la capa externa es epitelial.',
    'El músculo está más adentro.',
    'Hay terminaciones nerviosas, pero la capa protectora es epitelial.',
  ], {formato: 'completamiento'}),
  q('cn-hi-07', `${HI}-2`, PP, 2, '¿Cuáles de estos son tejidos conectivos?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '1, 3 y 4'], 0, [
    'Correcto: hueso, cartílago y tejido adiposo.',
    'Las neuronas forman tejido nervioso.',
    'Las neuronas no son tejido conectivo.',
    'Las neuronas son tejido nervioso; falta el cartílago.',
  ], {formato: 'seleccion', elementos: ['Hueso', 'Cartílago', 'Neuronas', 'Tejido adiposo'], solucion: [0, 1, 3]}),
  q('cn-hi-08', `${HI}-1`, PP, 3, 'Un tallo se engrosa año tras año gracias a un tejido llamado ____.', ['cámbium (meristemo lateral)', 'meristemo apical', 'súber', 'parénquima clorofílico'], 0, [
    'Correcto: el meristemo lateral o cámbium produce crecimiento en grosor.',
    'El apical produce crecimiento en longitud.',
    'El súber es corcho protector; no produce crecimiento.',
    'El parénquima clorofílico hace fotosíntesis.',
  ], {formato: 'completamiento'}),

  // ── Clasificación de los seres vivos
  q('cn-cl-01', `${CL}-1`, D, 1, 'Unas bacterias con forma de esfera agrupadas en racimo se llaman ____.', ['estafilococos', 'estreptococos', 'bacilos', 'espirilos'], 0, [
    'Correcto: cocos en racimo.',
    'Los estreptococos forman cadenas.',
    'Los bacilos tienen forma de bastón.',
    'Los espirilos tienen forma de espiral.',
  ], {formato: 'completamiento'}),
  q('cn-cl-02', `${CL}-1`, PP, 2, '¿Qué característica tienen todas las bacterias?', ['No tienen núcleo definido', 'Tienen pared de quitina', 'Son pluricelulares', 'Causan enfermedades'], 0, [
    'Correcto: son procariotas, con el ADN libre en el citoplasma.',
    'La quitina es de la pared de los hongos.',
    'Son unicelulares.',
    'La mayoría no causa enfermedades; muchas son útiles.',
  ]),
  q('cn-cl-03', `${CL}-1`, PP, 2, 'Las bacterias Rhizobium viven en las raíces del fréjol y le aportan nitrógeno. Según su nutrición, son ____.', ['simbióticas', 'parásitas', 'autótrofas fotosintéticas', 'descomponedoras'], 0, [
    'Correcto: ambos se benefician.',
    'Las parásitas dañan a su huésped.',
    'No hacen fotosíntesis; reciben alimento de la planta.',
    'Las descomponedoras degradan materia muerta.',
  ], {formato: 'completamiento'}),
  q('cn-cl-04', `${CL}-2`, D, 2, 'El paludismo (malaria) es causado por ____.', ['un protista esporozoo, el Plasmodium', 'el mosquito Anopheles', 'un virus', 'una bacteria'], 0, [
    'Correcto: el Plasmodium es un protozoo parásito.',
    'El mosquito solo lo transmite; es el vector.',
    'No es un virus: es un organismo eucariota.',
    'No es una bacteria: tiene núcleo.',
  ], {formato: 'completamiento'}),
  q('cn-cl-05', `${CL}-2`, PP, 2, 'Relaciona cada protozoo con su forma de moverse.', ['1b, 2c, 3a, 4d', '1c, 2b, 3a, 4d', '1b, 2a, 3c, 4d', '1b, 2c, 3d, 4a'], 0, [
    'Correcto: ameba-pseudópodos, paramecio-cilios, tripanosoma-flagelos, Plasmodium-sin locomoción.',
    'La ameba usa pseudópodos y el paramecio cilios.',
    'El paramecio usa cilios; el tripanosoma, flagelos.',
    'El tripanosoma usa flagelo; el Plasmodium no se mueve por sí mismo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Ameba', 'Paramecio', 'Tripanosoma', 'Plasmodium'], derecha: ['Flagelos', 'Pseudópodos', 'Cilios', 'No tiene estructuras para moverse']}, solucion: [1, 2, 0, 3]}),
  q('cn-cl-06', `${CL}-3`, D, 2, '¿De qué está hecha la pared celular de los hongos?', ['Quitina', 'Celulosa', 'Peptidoglucano', 'No tienen pared'], 0, [
    'Correcto: la quitina es la misma sustancia del exoesqueleto de los insectos.',
    'La celulosa es de las plantas.',
    'El peptidoglucano es de las bacterias.',
    'Sí tienen pared celular.',
  ]),
  q('cn-cl-07', `${CL}-3`, PP, 2, 'Un hongo que vive asociado a las raíces de un árbol, ayudándole a absorber agua y recibiendo azúcares, forma ____.', ['micorrizas', 'un liquen', 'una roya', 'una levadura'], 0, [
    'Correcto: es una simbiosis hongo-raíz.',
    'El liquen es la asociación de un hongo con un alga o cianobacteria.',
    'La roya es un hongo parásito.',
    'La levadura es un hongo unicelular de vida libre.',
  ], {formato: 'completamiento'}),
  q('cn-cl-08', `${CL}-4`, D, 2, 'Un pino produce semillas en conos, pero no forma flores ni frutos. ¿A qué grupo pertenece?', ['Gimnospermas', 'Angiospermas', 'Pteridofitas', 'Briofitas'], 0, [
    'Correcto: semilla desnuda, sin fruto.',
    'Las angiospermas tienen flores y frutos.',
    'Las pteridofitas (helechos) no tienen semillas.',
    'Las briofitas (musgos) no tienen semillas ni vasos.',
  ]),
  q('cn-cl-09', `${CL}-4`, PP, 2, '¿Cuáles son características de las monocotiledóneas?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '2 y 4'], 0, [
    'Correcto: un cotiledón, nervaduras paralelas y raíz fasciculada, como el maíz.',
    'La raíz pivotante es de las dicotiledóneas.',
    'La raíz pivotante es de las dicotiledóneas; falta el cotiledón único.',
    'La raíz pivotante es de las dicotiledóneas.',
  ], {formato: 'seleccion', elementos: ['Un solo cotiledón', 'Raíz pivotante', 'Hojas con nervaduras paralelas', 'Raíz fasciculada'], solucion: [0, 2, 3]}),
  q('cn-cl-10', `${CL}-4`, PP, 1, 'Los helechos se reproducen por ____ que se forman en los soros del envés de las hojas.', ['esporas', 'semillas', 'frutos', 'bulbos'], 0, [
    'Correcto: son plantas vasculares sin semilla.',
    'Los helechos no forman semillas.',
    'El fruto solo existe en las angiospermas.',
    'Los bulbos son tallos de reserva de algunas angiospermas.',
  ], {formato: 'completamiento'}),
  q('cn-cl-11', `${CL}-5`, D, 1, 'La araña de jardín tiene 8 patas. ¿A qué grupo pertenece?', ['Arácnidos', 'Insectos', 'Crustáceos', 'Miriápodos'], 0, [
    'Correcto: los arácnidos tienen 8 patas.',
    'Los insectos tienen 6 patas.',
    'Los crustáceos, como el cangrejo, viven sobre todo en el agua y tienen antenas.',
    'Los miriápodos tienen muchas patas, como el ciempiés.',
  ]),
  q('cn-cl-12', `${CL}-5`, PP, 2, 'Relaciona cada animal con su grupo.', ['1d, 2a, 3b, 4c', '1a, 2d, 3b, 4c', '1d, 2b, 3a, 4c', '1d, 2a, 3c, 4b'], 0, [
    'Correcto: lombriz de tierra-anélido, pulpo-molusco, coral-cnidario y estrella de mar-equinodermo.',
    'El pulpo es molusco; la lombriz de tierra, anélido.',
    'El pulpo es molusco y el coral, cnidario.',
    'El coral es cnidario y la estrella de mar, equinodermo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Lombriz de tierra', 'Pulpo', 'Coral', 'Estrella de mar'], derecha: ['Moluscos', 'Cnidarios', 'Equinodermos', 'Anélidos']}, solucion: [3, 0, 1, 2]}),
  q('cn-cl-13', `${CL}-5`, PP, 2, '¿Cuáles de estos vertebrados son endotermos (producen su propio calor)?', ['2 y 4', '1 y 3', '1, 2 y 4', '2, 3 y 4'], 0, [
    'Correcto: el cóndor (ave) y el oso de anteojos (mamífero).',
    'La tortuga y la rana dependen del calor del ambiente.',
    'La tortuga es ectoterma.',
    'La rana es ectoterma.',
  ], {formato: 'seleccion', elementos: ['Tortuga gigante', 'Cóndor andino', 'Rana', 'Oso de anteojos'], solucion: [1, 3]}),

  // ── Flujos de energía
  q('cn-fe-01', `${FE}-1`, D, 2, 'En la cadena pasto → conejo → zorro → puma, el zorro es ____.', ['consumidor secundario', 'consumidor primario', 'productor', 'consumidor terciario'], 0, [
    'Correcto: come al herbívoro (el conejo).',
    'El consumidor primario es el herbívoro, el conejo.',
    'El productor es el pasto.',
    'El consumidor terciario es el puma.',
  ], {formato: 'completamiento'}),
  q('cn-fe-02', `${FE}-1`, D, 2, 'Si los productores de un ecosistema tienen 20 000 kcal, ¿cuánta energía llega aproximadamente a los consumidores secundarios?', ['200 kcal', '2000 kcal', '20 kcal', '10 000 kcal'], 0, [
    'Correcto: 10 % de 20 000 es 2000 para los primarios, y 10 % de 2000 es 200 para los secundarios.',
    'Esa es la energía de los consumidores primarios.',
    'Ese valor corresponde al nivel terciario.',
    'Solo pasa cerca del 10 %, no la mitad.',
  ]),
  q('cn-fe-03', `${FE}-1`, PP, 2, '¿Qué papel cumplen los hongos y las bacterias descomponedoras en el ecosistema?', ['Devuelven al suelo los nutrientes de la materia muerta', 'Producen energía a partir de la luz', 'Son consumidores primarios', 'Aumentan la energía que pasa entre niveles'], 0, [
    'Correcto: cierran el ciclo de la materia.',
    'Eso lo hacen los productores.',
    'No comen plantas vivas; degradan restos.',
    'La energía no aumenta: se pierde en cada nivel.',
  ]),
  q('cn-fe-04', `${FE}-1`, PP, 2, '¿Por qué una cadena trófica rara vez tiene más de 4 o 5 niveles?', ['Porque la energía disponible se reduce en cada nivel', 'Porque los depredadores grandes no necesitan energía', 'Porque la materia se agota', 'Porque los productores no pueden alimentar a los herbívoros'], 0, [
    'Correcto: con solo un 10 % en cada paso, arriba queda muy poca energía.',
    'Todos los organismos necesitan energía.',
    'La materia se recicla; la que se acaba es la energía.',
    'Los productores sí alimentan a los herbívoros: es el primer paso de la cadena.',
  ]),
  q('cn-fe-05', `${FE}-2`, D, 2, 'En una red trófica, la flecha «sardina → lobo marino» significa que ____.', ['el lobo marino se come a la sardina', 'la sardina se come al lobo marino', 'compiten por el mismo alimento', 'la sardina es depredador'], 0, [
    'Correcto: la flecha indica hacia dónde va la energía.',
    'La flecha va del que es comido al que come.',
    'La flecha no representa competencia.',
    'El depredador es el lobo marino.',
  ], {formato: 'completamiento'}),
  q('cn-fe-06', `${FE}-2`, PP, 2, 'En una red del páramo, el curiquingue come insectos y ratones, y los ratones comen semillas e insectos. ¿Qué se puede afirmar del ratón?', ['Ocupa más de un nivel trófico', 'Es productor', 'Es consumidor terciario', 'No forma parte de la red'], 0, [
    'Correcto: como come semillas e insectos, es consumidor primario y secundario a la vez.',
    'Los productores hacen fotosíntesis.',
    'No se come a otros carnívoros.',
    'Está en la red porque come y es comido.',
  ]),
  q('cn-fe-07', `${FE}-2`, PP, 3, 'Si en una red trófica desaparece un depredador tope, ¿qué es lo más probable a corto plazo?', ['Aumentan sus presas y disminuye lo que esas presas comen', 'Disminuyen todas las especies', 'Aumentan los productores sin ningún cambio más', 'No cambia nada porque es un solo animal'], 0, [
    'Correcto: es el efecto en cascada sobre los niveles de abajo.',
    'Sus presas aumentan al quedar sin depredador.',
    'Al aumentar los herbívoros, los productores suelen disminuir.',
    'En una red, un cambio en una especie afecta a las demás.',
  ]),
  q('cn-fe-08', `${FE}-1`, PP, 1, 'Ordena la cadena alimenticia del mar.', ['3, 1, 4, 2', '1, 3, 4, 2', '3, 4, 1, 2', '3, 1, 2, 4'], 0, [
    'Correcto: fitoplancton, zooplancton, sardina y lobo marino.',
    'El fitoplancton, que hace fotosíntesis, va primero.',
    'El zooplancton come fitoplancton; la sardina come zooplancton.',
    'El lobo marino es el último eslabón.',
  ], {formato: 'ordenamiento', elementos: ['Zooplancton', 'Lobo marino', 'Fitoplancton', 'Sardina'], solucion: [2, 0, 3, 1]}),

  // ── Evolución
  q('cn-ev-01', `${EV}-1`, D, 2, '¿Qué explica la selección natural?', ['Que los individuos mejor adaptados sobreviven y dejan más descendencia', 'Que los organismos cambian porque lo necesitan', 'Que el uso de un órgano lo desarrolla y ese cambio se hereda', 'Que todas las especies fueron creadas iguales y no cambian'], 0, [
    'Correcto: es la idea central de Darwin y Wallace.',
    'La variación no aparece por necesidad.',
    'Esa es la idea de Lamarck, la herencia de caracteres adquiridos.',
    'La selección natural explica precisamente el cambio de las especies.',
  ]),
  q('cn-ev-02', `${EV}-1`, D, 2, 'Ordena los principios de la selección natural.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: variación, sobreproducción, lucha por la existencia y supervivencia de los mejor adaptados.',
    'Primero existe variación; luego hay más crías de las que caben.',
    'La lucha por la existencia ocurre porque hay sobreproducción.',
    'La supervivencia diferencial es el resultado final.',
  ], {formato: 'ordenamiento', elementos: ['Lucha por la existencia', 'Variación entre individuos', 'Supervivencia de los mejor adaptados', 'Sobreproducción de descendencia'], solucion: [1, 3, 0, 2]}),
  q('cn-ev-03', `${EV}-1`, D, 3, 'Después de una sequía en Galápagos, la población de pinzones tiene el pico más grande. ¿Cuál es la explicación correcta?', ['Los de pico grande rompían las semillas duras, sobrevivieron más y heredaron el pico a sus crías', 'Cada pinzón agrandó su pico al usarlo más', 'Los pinzones decidieron cambiar su pico', 'La sequía hizo crecer los picos'], 0, [
    'Correcto: es selección natural sobre una variación que ya existía.',
    'Esa es una explicación lamarckiana; el pico de un ave adulta no crece por uso.',
    'La evolución no depende de una decisión.',
    'El ambiente selecciona, no crea, la variación.',
  ]),
  q('cn-ev-04', `${EV}-1`, PP, 2, 'Una persona deja de tomar el antibiótico a mitad del tratamiento y luego la infección ya no responde a ese medicamento. Es un ejemplo de ____.', ['selección natural', 'herencia de caracteres adquiridos', 'generación espontánea', 'mutación provocada por la necesidad'], 0, [
    'Correcto: sobrevivieron las bacterias más resistentes y se multiplicaron.',
    'Las bacterias no «aprenden» a resistir; las resistentes ya existían.',
    'La generación espontánea fue refutada por Pasteur.',
    'Las mutaciones no aparecen porque la bacteria las necesite.',
  ], {formato: 'completamiento'}),
  q('cn-ev-05', `${EV}-1`, PP, 1, '¿Qué evoluciona, según la teoría de Darwin?', ['Las poblaciones, a lo largo de generaciones', 'Cada individuo durante su vida', 'Solo los animales grandes', 'Solo los organismos de Galápagos'], 0, [
    'Correcto: cambia la proporción de rasgos en la población.',
    'Un individuo no evoluciona; puede adaptarse un poco, pero no lo hereda.',
    'Evolucionan todos los seres vivos, incluidas las bacterias.',
    'Galápagos dio pruebas, pero la evolución ocurre en todos lados.',
  ]),
  q('cn-ev-06', `${EV}-1`, PP, 2, 'Según Lamarck, el cuello largo de la jirafa se explica porque ____.', ['se estiró para alcanzar las hojas y ese cambio se heredó', 'las de cuello largo sobrevivieron más', 'hubo mutaciones al azar', 'fue seleccionado por los depredadores'], 0, [
    'Correcto: uso y desuso, y herencia de caracteres adquiridos.',
    'Esa es la explicación de Darwin.',
    'Lamarck no habló de mutaciones; el término es posterior.',
    'Esa es una forma de explicar con selección natural, no la de Lamarck.',
  ], {formato: 'completamiento'}),
  q('cn-ev-07', `${EV}-1`, PP, 2, '¿Cuáles de estas afirmaciones corresponden a la teoría de Darwin?', ['1, 3 y 4', '1 y 2', '2, 3 y 4', '2 y 4'], 0, [
    'Correcto: variación heredable, más crías de las que sobreviven y reproducción de los mejor adaptados.',
    'La herencia de lo adquirido es de Lamarck.',
    'La herencia de lo adquirido es de Lamarck.',
    'La herencia de lo adquirido es de Lamarck.',
  ], {formato: 'seleccion', elementos: ['Los individuos de una especie varían entre sí', 'Los cambios logrados en vida se heredan', 'Nacen más individuos de los que sobreviven', 'Los mejor adaptados dejan más descendencia'], solucion: [0, 2, 3]}),
  q('cn-ev-08', `${EV}-1`, PP, 1, '¿Qué islas visitó Darwin en 1835 y le dieron pruebas para su teoría?', ['Galápagos', 'La Puná', 'Las Malvinas', 'La isla de la Plata'], 0, [
    'Correcto: el Beagle pasó por Galápagos, donde observó pinzones, tortugas y sinsontes.',
    'La Puná está en el golfo de Guayaquil; no es la que hizo famosa a Darwin.',
    'Pasó por otras islas, pero las pruebas célebres son de Galápagos.',
    'La isla de la Plata no fue el centro de sus observaciones.',
  ]),

  // ── Ambientes de interacción
  q('cn-ai-01', `${AI}-1`, D, 2, '¿Qué ecosistema de la Sierra, ubicado sobre los 3000 a 3500 m, regula el agua de las ciudades andinas?', ['El páramo', 'El manglar', 'El bosque seco', 'El bosque húmedo tropical'], 0, [
    'Correcto: el páramo capta y suelta poco a poco el agua.',
    'El manglar está en la costa.',
    'El bosque seco está en la costa sur y en Loja, a menor altura.',
    'El bosque húmedo tropical es de la Amazonía y del Chocó.',
  ]),
  q('cn-ai-02', `${AI}-1`, PP, 2, 'Los manglares de la costa son importantes porque ____.', ['protegen la costa y son criaderos de peces, conchas y cangrejos', 'regulan el agua de los Andes', 'tienen el clima más frío del país', 'solo existen en Galápagos'], 0, [
    'Correcto: frenan las olas y alimentan la pesca artesanal.',
    'Eso es función del páramo.',
    'Son ecosistemas cálidos.',
    'Están en Esmeraldas, Manabí, Guayas y El Oro.',
  ], {formato: 'completamiento'}),
  q('cn-ai-03', `${AI}-1`, PP, 2, 'Relaciona cada ecosistema con su región.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2a, 3d, 4c', '1b, 2d, 3c, 4a'], 0, [
    'Correcto: páramo-Sierra, manglar-Costa, bosque húmedo tropical-Amazonía y ecosistemas insulares-Galápagos.',
    'El páramo es de la Sierra y el manglar, de la Costa.',
    'El manglar está en la Costa.',
    'El bosque húmedo tropical es amazónico y los ecosistemas insulares, de Galápagos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Páramo', 'Manglar', 'Bosque húmedo tropical', 'Ecosistemas insulares con especies endémicas'], derecha: ['Amazonía', 'Sierra', 'Galápagos', 'Costa']}, solucion: [1, 3, 0, 2]}),
  q('cn-ai-04', `${AI}-1`, PP, 2, 'La tortuga gigante de Galápagos solo existe allí. Por eso se dice que es una especie ____.', ['endémica', 'introducida', 'migratoria', 'invasora'], 0, [
    'Correcto: endémica es la que vive solo en un lugar.',
    'Introducida es la que llegó traída por los humanos.',
    'Migratoria es la que viaja entre regiones.',
    'Invasora es una introducida que causa daño.',
  ], {formato: 'completamiento'}),
  q('cn-ai-05', `${AI}-2`, D, 2, '¿Qué categoría del SNAP protege ecosistemas completos y extensos con la mínima intervención humana?', ['Parque nacional', 'Área nacional de recreación', 'Reserva de producción de flora y fauna', 'Refugio de vida silvestre'], 0, [
    'Correcto: como el Yasuní o el Sangay.',
    'Las áreas de recreación son para el turismo cerca de las ciudades.',
    'Las reservas de producción permiten el uso sostenible por las comunidades.',
    'Los refugios protegen especies o hábitats puntuales.',
  ]),
  q('cn-ai-06', `${AI}-2`, D, 2, 'En la Reserva de Producción de Fauna Chimborazo las comunidades aprovechan con control la fibra de vicuña. ¿Qué la distingue de un parque nacional?', ['Permite el uso sostenible de los recursos por la población local', 'No tiene ninguna protección', 'Es privada', 'Solo protege el agua'], 0, [
    'Correcto: su fin es el manejo sostenible de la fauna.',
    'Es un área protegida del Estado.',
    'Pertenece al subsistema estatal.',
    'Protege fauna, flora y agua; su rasgo es el uso sostenible.',
  ]),
  q('cn-ai-07', `${AI}-2`, PP, 2, '¿Cuáles son subsistemas del Sistema Nacional de Áreas Protegidas?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '1, 3 y 4'], 0, [
    'Correcto: estatal, comunitario y privado (además del de los gobiernos autónomos descentralizados).',
    'Internacional no es un subsistema; falta el comunitario.',
    'Internacional no es un subsistema.',
    'Internacional no es un subsistema; falta el comunitario.',
  ], {formato: 'seleccion', elementos: ['Estatal', 'Comunitario', 'Internacional', 'Privado'], solucion: [0, 1, 3]}),
  q('cn-ai-08', `${AI}-2`, PP, 1, 'El Yasuní, el Cotopaxi y el Podocarpus tienen la misma categoría de manejo: son ____.', ['parques nacionales', 'refugios de vida silvestre', 'áreas nacionales de recreación', 'reservas marinas'], 0, [
    'Correcto: son tres parques nacionales.',
    'Los refugios son áreas más pequeñas para especies o hábitats puntuales.',
    'Las áreas de recreación están cerca de las ciudades, como El Boliche.',
    'Las reservas marinas protegen el mar.',
  ], {formato: 'completamiento'}),
  // ── Refuerzo: cada tema llega a 10 preguntas de prueba
  q('cn-psv-10', `${PSV}-1`, PP, 2, '¿Qué diferencia un tropismo de una nastia?', ['El tropismo es un crecimiento con dirección; la nastia es un movimiento que no depende de la dirección del estímulo', 'El tropismo es rápido y la nastia lenta', 'Solo los animales tienen nastias', 'Son lo mismo'], 0, [
    'Correcto: el tallo crece hacia la luz (tropismo); la dormilona cierra sus hojas al tocarla desde cualquier lado (nastia).',
    'Es al revés: el tropismo, al ser crecimiento, es lento.',
    'Las nastias son de las plantas.',
    'Son respuestas distintas.',
  ]),
  q('cn-omv-09', `${OMV}-1`, PP, 2, 'Una persona con todos sus sistemas funcionando corresponde al nivel de ____.', ['organismo', 'población', 'aparato', 'tejido'], 0, [
    'Correcto: es un individuo completo.',
    'La población es un grupo de individuos de la misma especie.',
    'Un aparato es solo una parte del organismo.',
    'El tejido es un grupo de células.',
  ], {formato: 'completamiento'}),
  q('cn-omv-10', `${OMV}-1`, PP, 3, '¿Qué afirmación sobre los niveles de organización es correcta?', ['Cada nivel tiene propiedades que no tienen sus partes por separado', 'Los niveles químicos ya están vivos', 'La comunidad incluye el suelo y el clima', 'El órgano está formado por poblaciones'], 0, [
    'Correcto: son las propiedades emergentes; la vida aparece en la célula.',
    'Átomos y moléculas no están vivos.',
    'Eso es el ecosistema.',
    'El órgano está formado por tejidos.',
  ]),
  q('cn-hi-09', `${HI}-2`, PP, 2, 'Las células gliales del tejido nervioso ____.', ['sostienen y nutren a las neuronas', 'transmiten el impulso nervioso', 'producen anticuerpos', 'se contraen para mover el cuerpo'], 0, [
    'Correcto: son células de apoyo.',
    'El impulso lo transmiten las neuronas.',
    'Los anticuerpos los producen los linfocitos B.',
    'Eso lo hace el tejido muscular.',
  ], {formato: 'completamiento'}),
  q('cn-hi-10', `${HI}-1`, PP, 2, 'Los estomas, que permiten el intercambio de gases en las hojas, están en el tejido ____.', ['epidérmico (protector)', 'conductor', 'meristemático', 'de sostén'], 0, [
    'Correcto: la epidermis de la hoja tiene estomas y cutícula.',
    'El tejido conductor transporta savia.',
    'El meristemático produce células nuevas.',
    'El de sostén da soporte.',
  ], {formato: 'completamiento'}),
  q('cn-fe-09', `${FE}-1`, PP, 2, 'En una pirámide de energía, ¿qué nivel tiene más energía disponible?', ['Los productores', 'Los consumidores terciarios', 'Los consumidores secundarios', 'Todos tienen la misma'], 0, [
    'Correcto: es la base de la pirámide; arriba llega cada vez menos.',
    'Arriba queda la menor cantidad de energía.',
    'Tienen menos que los productores y los consumidores primarios.',
    'En cada nivel se pierde cerca del 90 %.',
  ]),
  q('cn-fe-10', `${FE}-2`, PP, 2, '¿Por qué una red trófica representa mejor un ecosistema que una sola cadena?', ['Porque los organismos comen y son comidos por varias especies', 'Porque tiene menos especies', 'Porque no incluye a los productores', 'Porque la energía circula en ambos sentidos'], 0, [
    'Correcto: muestra todas las relaciones de alimentación.',
    'Incluye más especies, no menos.',
    'Siempre incluye a los productores.',
    'La energía va en un solo sentido.',
  ]),
  q('cn-ev-09', `${EV}-1`, PP, 2, 'Las polillas oscuras aumentaron en los bosques de Inglaterra cuando el hollín de las fábricas ennegreció los árboles. ¿Por qué?', ['Las aves veían menos a las oscuras sobre los troncos negros y estas sobrevivieron más', 'Las polillas se pintaron con el hollín', 'Las polillas claras decidieron cambiar de color', 'El hollín cambió el ADN de todas las polillas'], 0, [
    'Correcto: es selección natural; el ambiente favoreció una variación que ya existía.',
    'El color de las alas es heredado, no pintado.',
    'Los organismos no deciden su variación.',
    'El hollín no causa la variación; la selecciona.',
  ]),
  q('cn-ev-10', `${EV}-1`, PP, 2, '¿Cuáles son pruebas de la evolución?', ['1, 2 y 4', '1 y 3', '2, 3 y 4', '3 y 4'], 0, [
    'Correcto: fósiles, estructuras parecidas entre especies (homólogas) y semejanzas en el ADN.',
    'Que un animal se esfuerce no cambia lo que hereda.',
    'El esfuerzo de un individuo no es una prueba de evolución.',
    'El esfuerzo de un individuo no es una prueba de evolución.',
  ], {formato: 'seleccion', elementos: ['Los fósiles', 'Huesos parecidos en el brazo humano y el ala del murciélago', 'Que un animal se esfuerce por cambiar', 'Semejanzas en el ADN de distintas especies'], solucion: [0, 1, 3]}),
  q('cn-ai-09', `${AI}-1`, PP, 2, '¿Por qué Ecuador tiene tantos ecosistemas en poco territorio?', ['Por la cordillera de los Andes, las corrientes marinas y su ubicación en la línea equinoccial', 'Porque tiene muchas ciudades', 'Porque no tiene estaciones', 'Porque está lejos del mar'], 0, [
    'Correcto: la altitud y las corrientes cambian el clima en distancias cortas.',
    'Las ciudades no crean ecosistemas naturales.',
    'Influye el clima, pero lo decisivo es la variación por altura y corrientes.',
    'Tiene costa y además las islas Galápagos.',
  ]),
  q('cn-ai-10', `${AI}-2`, PP, 2, 'El Área Nacional de Recreación El Boliche, cerca de Latacunga, sirve sobre todo para ____.', ['la recreación y el turismo en contacto con la naturaleza', 'la producción de fauna por las comunidades', 'proteger solo especies marinas', 'la explotación minera'], 0, [
    'Correcto: es lo propio de esa categoría.',
    'Eso corresponde a las reservas de producción.',
    'Eso corresponde a las reservas marinas.',
    'Las áreas protegidas no se destinan a minería.',
  ], {formato: 'completamiento'}),
  q('cn-cl-14', `${CL}-2`, PP, 2, 'Las algas pluricelulares se diferencian de las plantas porque ____.', ['no tienen raíz, tallo ni hojas verdaderas', 'no hacen fotosíntesis', 'tienen pared de quitina', 'son procariotas'], 0, [
    'Correcto: su cuerpo no tiene tejidos ni órganos como los de las plantas.',
    'Sí hacen fotosíntesis.',
    'La quitina es de los hongos.',
    'Son eucariotas.',
  ], {formato: 'completamiento'}),
];
