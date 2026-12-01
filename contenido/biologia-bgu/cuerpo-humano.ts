import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Biología (Bachillerato) · Unidad «Cuerpo humano y salud»: aparatos digestivo, excretor, circulatorio y
// respiratorio; sistema osteoartromuscular; sistema nervioso; sistema endocrino e inmune (ficha 4.2.1, pág. 7).
// Lo revisa el docente experto.

export const LECCIONES_CUERPO_HUMANO: Record<string, TemaAbierto> = {
  'bio-aparatos': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'En el ser humano la digestión es extracelular: ocurre dentro del tubo digestivo, con enzimas que rompen los alimentos en moléculas pequeñas. En otros animales es intracelular, dentro de vacuolas (como en las esponjas), o mixta (como en los cnidarios). Las glándulas anexas, el hígado y el páncreas, vierten sus jugos en el intestino.'},
        {
          tipo: 'puntos',
          titulo: 'El recorrido del alimento, en orden',
          puntos: [
            'Boca: se mastica y la amilasa de la saliva empieza a digerir el almidón.',
            'Esófago: el bolo baja por movimientos peristálticos.',
            'Estómago: el ácido clorhídrico y la pepsina empiezan a digerir las proteínas.',
            'Intestino delgado: termina la digestión con el jugo pancreático y la bilis, y se absorben los nutrientes.',
            'Intestino grueso: se absorbe el agua y se forman las heces.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Las glándulas anexas',
          columnas: ['Hígado', 'Páncreas'],
          filas: [
            {aspecto: 'Qué produce para digerir', a: 'Bilis.', b: 'Jugo pancreático con enzimas y bicarbonato.'},
            {aspecto: 'Para qué sirve', a: 'Emulsiona las grasas: las divide en gotas pequeñas.', b: 'Digiere almidón, proteínas y grasas, y neutraliza el ácido.'},
            {aspecto: 'Otra función', a: 'Guarda glucógeno y elimina tóxicos.', b: 'Produce insulina y glucagón.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Sin intestino suficiente',
          situacion: 'A una persona le extirparon una parte grande del intestino delgado y, aunque come bien, se desnutre. ¿Por qué?',
          explicacion: 'En el intestino delgado se absorbe la mayor parte de los nutrientes. Su pared tiene pliegues, vellosidades y microvellosidades que multiplican la superficie de absorción. Al perder una parte, pierde superficie y no alcanza a absorber lo que necesita.',
        },
        {tipo: 'clave', texto: 'Boca: almidón (amilasa). Estómago: proteínas (pepsina y ácido). Intestino delgado: termina la digestión y absorbe. Intestino grueso: absorbe agua. La bilis emulsiona las grasas.'},
      ],
      2: [
        {tipo: 'texto', texto: 'La excreción elimina los desechos del metabolismo, como la urea, que se forma en el hígado al degradar proteínas. El aparato urinario filtra la sangre y forma la orina; también participan la piel, con el sudor, y los pulmones, que expulsan el CO₂.'},
        {
          tipo: 'puntos',
          titulo: 'Las estructuras del aparato urinario, en orden',
          puntos: [
            'Riñones: filtran la sangre y forman la orina.',
            'Uréteres: llevan la orina de los riñones a la vejiga.',
            'Vejiga: guarda la orina.',
            'Uretra: lleva la orina al exterior.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cómo trabaja la nefrona',
          puntos: [
            'Filtración: en el glomérulo pasan agua, sales, glucosa y urea a la cápsula de Bowman.',
            'Reabsorción: los túbulos devuelven a la sangre el agua, la glucosa y las sales útiles.',
            'Secreción: los túbulos añaden a la orina otras sustancias que sobran.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Riñones y piel',
          columnas: ['Riñones', 'Piel'],
          filas: [
            {aspecto: 'Qué eliminan', a: 'Urea, agua y sales en la orina.', b: 'Agua, sales y un poco de urea en el sudor.'},
            {aspecto: 'Otra función', a: 'Regulan el agua y la presión de la sangre.', b: 'Regula la temperatura del cuerpo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Glucosa en la orina',
          situacion: 'En un examen de orina aparece glucosa, que normalmente no debería estar. ¿Qué indica?',
          explicacion: 'La glucosa se filtra en el glomérulo, pero los túbulos la reabsorben toda cuando su nivel en la sangre es normal. Si aparece en la orina, la glucosa de la sangre está tan alta que los túbulos no alcanzan a reabsorberla. Es una señal típica de diabetes no controlada.',
        },
        {tipo: 'clave', texto: 'Riñón → uréter → vejiga → uretra. La nefrona filtra (glomérulo), reabsorbe y secreta (túbulos). La urea se forma en el hígado y se elimina por la orina.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El aparato circulatorio transporta oxígeno, nutrientes, hormonas y desechos. Lo forman el corazón, los vasos sanguíneos y la sangre. La circulación humana es cerrada, doble y completa: la sangre pasa dos veces por el corazón en cada vuelta y la oxigenada nunca se mezcla con la que no lo está.'},
        {
          tipo: 'puntos',
          titulo: 'El recorrido de la sangre, en orden',
          puntos: [
            'Aurícula derecha: recibe la sangre sin oxígeno del cuerpo.',
            'Ventrículo derecho: la envía a los pulmones.',
            'Pulmones: la sangre deja el CO₂ y toma oxígeno.',
            'Aurícula izquierda: recibe la sangre oxigenada.',
            'Ventrículo izquierdo: la impulsa a todo el cuerpo por la aorta.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Arterias y venas',
          columnas: ['Arterias', 'Venas'],
          filas: [
            {aspecto: 'Dirección', a: 'Salen del corazón.', b: 'Llegan al corazón.'},
            {aspecto: 'Pared', a: 'Gruesa y elástica.', b: 'Más delgada, con válvulas.'},
            {aspecto: 'La sangre que llevan', a: 'Casi siempre oxigenada, salvo la arteria pulmonar.', b: 'Casi siempre sin oxígeno, salvo las venas pulmonares.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los componentes de la sangre',
          puntos: [
            'Plasma: parte líquida que transporta nutrientes, hormonas y desechos.',
            'Glóbulos rojos: llevan el oxígeno unido a la hemoglobina.',
            'Glóbulos blancos: defienden al cuerpo.',
            'Plaquetas: participan en la coagulación.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El ventrículo más grueso',
          situacion: 'Al observar un corazón de res, la pared del ventrículo izquierdo es mucho más gruesa que la del derecho. ¿Por qué?',
          explicacion: 'El ventrículo derecho solo envía la sangre a los pulmones, que están cerca. El izquierdo la impulsa a todo el cuerpo por la aorta y necesita más fuerza. Por eso tiene más músculo.',
        },
        {tipo: 'clave', texto: 'Circulación menor: ventrículo derecho → pulmones → aurícula izquierda. Circulación mayor: ventrículo izquierdo → cuerpo → aurícula derecha. Arterias salen del corazón; venas llegan.'},
      ],
      4: [
        {tipo: 'texto', texto: 'El aparato respiratorio lleva el aire hasta los alvéolos, donde el oxígeno pasa a la sangre y el CO₂ sale de ella. La ventilación depende sobre todo del diafragma, un músculo que separa el tórax del abdomen.'},
        {
          tipo: 'puntos',
          titulo: 'El camino del aire, en orden',
          puntos: [
            'Fosas nasales: filtran, calientan y humedecen el aire.',
            'Faringe: conducto que comparten el aire y el alimento.',
            'Laringe: tiene las cuerdas vocales.',
            'Tráquea: tubo reforzado con anillos de cartílago.',
            'Bronquios y bronquiolos: se ramifican dentro de los pulmones.',
            'Alvéolos: pequeños sacos donde ocurre el intercambio de gases.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Inspiración y espiración',
          columnas: ['Inspiración', 'Espiración'],
          filas: [
            {aspecto: 'El diafragma', a: 'Se contrae y baja.', b: 'Se relaja y sube.'},
            {aspecto: 'El tórax', a: 'Aumenta su volumen.', b: 'Disminuye su volumen.'},
            {aspecto: 'El aire', a: 'Entra a los pulmones.', b: 'Sale de los pulmones.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El intercambio en los alvéolos',
          situacion: '¿Por qué el oxígeno pasa del alvéolo a la sangre y el CO₂ hace el camino contrario, sin que el cuerpo gaste energía?',
          explicacion: 'Es difusión: cada gas va de donde está más concentrado a donde lo está menos. En el alvéolo hay más oxígeno que en la sangre que llega, y en la sangre hay más CO₂ que en el alvéolo. Las paredes del alvéolo y del capilar son muy finas, por eso el paso es rápido.',
        },
        {tipo: 'clave', texto: 'Fosas nasales → faringe → laringe → tráquea → bronquios → alvéolos. Inspirar: el diafragma se contrae y baja. El intercambio de gases es por difusión.'},
      ],
    },
  },

  'bio-osteoartromuscular': {
    abierto: true,
    minutos: {1: 10, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El esqueleto adulto tiene 206 huesos. El hueso es un tejido vivo: se forma y se destruye todo el tiempo. Las articulaciones son las uniones entre huesos y permiten distintos grados de movimiento.'},
        {
          tipo: 'puntos',
          titulo: 'Para qué sirve el sistema óseo',
          puntos: [
            'Sostén: da forma al cuerpo y lo mantiene erguido.',
            'Protección: el cráneo protege el encéfalo y las costillas, el corazón y los pulmones.',
            'Movimiento: los huesos funcionan como palancas que mueven los músculos.',
            'Reserva: guarda calcio y fósforo.',
            'Formación de sangre: la médula ósea roja produce las células sanguíneas.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los huesos según su forma',
          puntos: [
            'Largos: más largos que anchos, como el fémur y el húmero.',
            'Cortos: casi cúbicos, como los del carpo.',
            'Planos: delgados, como los del cráneo y el esternón.',
            'Irregulares: de formas variadas, como las vértebras.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Esqueleto axial y apendicular',
          columnas: ['Axial', 'Apendicular'],
          filas: [
            {aspecto: 'Qué incluye', a: 'Cráneo, columna vertebral, costillas y esternón.', b: 'Extremidades y las cinturas escapular y pélvica.'},
            {aspecto: 'Función principal', a: 'Sostener y proteger órganos.', b: 'Permitir el movimiento.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las articulaciones',
          puntos: [
            'Inmóviles: no se mueven, como las suturas del cráneo.',
            'Semimóviles: se mueven poco, como las uniones entre vértebras.',
            'Móviles: se mueven mucho, como la rodilla y el hombro.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La osteoporosis',
          situacion: 'A una señora de 70 años se le fractura la cadera con una caída leve. Su médico dice que tiene osteoporosis. ¿Qué pasó con sus huesos?',
          explicacion: 'El hueso se forma y se destruye todo el tiempo. Con la edad, y más en las mujeres después de la menopausia, se destruye más de lo que se forma y se pierde calcio. El hueso queda poroso y frágil. El calcio, la vitamina D y el ejercicio ayudan a prevenirla.',
        },
        {tipo: 'clave', texto: '206 huesos. Funciones: sostén, protección, movimiento, reserva de calcio y formación de sangre (médula roja). Articulaciones inmóviles, semimóviles y móviles.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El cuerpo tiene más de 600 músculos esqueléticos. Se unen a los huesos por los tendones y solo pueden tirar, nunca empujar: por eso trabajan en parejas que hacen movimientos opuestos.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se contrae un músculo, en orden',
          puntos: [
            'Impulso nervioso: una neurona motora estimula la fibra muscular.',
            'Calcio: se libera calcio dentro de la fibra.',
            'Deslizamiento: la actina y la miosina se deslizan una sobre otra usando ATP.',
            'Acortamiento: la fibra se acorta y tira del tendón y del hueso.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Bíceps y tríceps',
          columnas: ['Bíceps', 'Tríceps'],
          filas: [
            {aspecto: 'Ubicación', a: 'Parte delantera del brazo.', b: 'Parte trasera del brazo.'},
            {aspecto: 'Al contraerse', a: 'Flexiona el codo.', b: 'Extiende el codo.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Músculos que conviene ubicar',
          puntos: [
            'Deltoides: en el hombro; levanta el brazo.',
            'Pectoral mayor: en el pecho; lleva el brazo hacia adelante.',
            'Cuádriceps: en el muslo; extiende la rodilla.',
            'Gemelos: en la pantorrilla; elevan el talón.',
            'Diafragma: separa el tórax del abdomen; es el principal músculo de la respiración.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El brazo que se dobla',
          situacion: 'Al levantar un vaso doblando el codo, ¿qué músculos trabajan y por qué se dice que son antagonistas?',
          explicacion: 'El bíceps se contrae y flexiona el codo, mientras el tríceps se relaja. Para estirar el brazo pasa lo contrario: se contrae el tríceps y se relaja el bíceps. Hacen acciones opuestas sobre la misma articulación: por eso son antagonistas.',
        },
        {tipo: 'clave', texto: 'Los tendones unen músculo y hueso. La contracción necesita un impulso nervioso, calcio y ATP. Los músculos antagonistas, como bíceps y tríceps, hacen movimientos opuestos.'},
      ],
    },
  },

  'bio-nervioso': {
    abierto: true,
    minutos: {1: 10, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El sistema nervioso central lo forman el encéfalo y la médula espinal. Recibe la información de los sentidos, la interpreta y envía órdenes. Está protegido por el cráneo, la columna vertebral, las meninges y el líquido cefalorraquídeo. Su unidad es la neurona: recibe señales por las dendritas y las envía por el axón.'},
        {
          tipo: 'puntos',
          titulo: 'Las partes del encéfalo',
          puntos: [
            'Cerebro: razonamiento, memoria, lenguaje y movimientos voluntarios.',
            'Cerebelo: coordina los movimientos y mantiene el equilibrio.',
            'Bulbo raquídeo: controla la respiración y el ritmo del corazón.',
            'Hipotálamo: regula la temperatura, el hambre y la sed, y controla la hipófisis.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los lóbulos del cerebro',
          puntos: [
            'Frontal: razonamiento, planificación y movimiento voluntario.',
            'Parietal: sensaciones del cuerpo, como el tacto y el dolor.',
            'Temporal: audición y memoria.',
            'Occipital: visión.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Sustancia gris y blanca',
          columnas: ['Sustancia gris', 'Sustancia blanca'],
          filas: [
            {aspecto: 'Qué la forma', a: 'Cuerpos de las neuronas.', b: 'Axones cubiertos de mielina.'},
            {aspecto: 'En el cerebro', a: 'Por fuera, en la corteza.', b: 'Por dentro.'},
            {aspecto: 'En la médula', a: 'Por dentro, en forma de mariposa.', b: 'Por fuera.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El golpe en la nuca',
          situacion: 'Un motociclista sin casco sufre un golpe fuerte en la nuca y luego no puede mantener el equilibrio ni coordinar sus movimientos. ¿Qué parte del encéfalo pudo dañarse?',
          explicacion: 'El cerebelo, que está en la parte posterior e inferior del cráneo, cerca de la nuca. Coordina los movimientos y mantiene el equilibrio. Por eso su lesión produce torpeza y desequilibrio, aunque la persona pueda decidir moverse.',
        },
        {tipo: 'clave', texto: 'Cerebro: funciones superiores. Cerebelo: equilibrio y coordinación. Bulbo: respiración y ritmo cardíaco. En el cerebro la sustancia gris está por fuera; en la médula, por dentro.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El sistema nervioso periférico lo forman los nervios que conectan el sistema central con el resto del cuerpo: 12 pares de nervios craneales y 31 pares de nervios raquídeos. Se divide en somático, que controlamos a voluntad, y autónomo, que funciona sin que lo decidamos.'},
        {
          tipo: 'comparacion',
          titulo: 'Simpático y parasimpático',
          columnas: ['Simpático', 'Parasimpático'],
          filas: [
            {aspecto: 'Cuándo actúa', a: 'En situaciones de alerta o peligro.', b: 'En reposo.'},
            {aspecto: 'El corazón', a: 'Se acelera.', b: 'Se vuelve más lento.'},
            {aspecto: 'Las pupilas', a: 'Se dilatan.', b: 'Se contraen.'},
            {aspecto: 'La digestión', a: 'Se frena.', b: 'Se activa.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El arco reflejo, en orden',
          puntos: [
            'Receptor: la piel detecta el estímulo, como el calor.',
            'Neurona sensitiva: lleva el impulso a la médula espinal.',
            'Neurona de asociación: en la médula conecta con la motora.',
            'Neurona motora: lleva la orden al músculo.',
            'Efector: el músculo se contrae y retira la mano.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las divisiones del periférico',
          puntos: [
            'Nervios craneales: 12 pares que salen del encéfalo.',
            'Nervios raquídeos: 31 pares que salen de la médula espinal.',
            'Somático: controla los músculos esqueléticos de forma voluntaria.',
            'Autónomo: controla los órganos internos sin que lo decidamos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La mano en la olla',
          situacion: 'Una persona toca una olla caliente y retira la mano antes de sentir el dolor. ¿Por qué reacciona tan rápido?',
          explicacion: 'Es un acto reflejo: el impulso va del receptor a la médula espinal y de ahí directo al músculo, sin esperar al cerebro. Por eso la mano se retira en una fracción de segundo. Después la señal llega al cerebro y se siente el dolor.',
        },
        {tipo: 'clave', texto: '12 pares craneales y 31 raquídeos. Simpático: alerta (acelera el corazón, dilata pupilas). Parasimpático: reposo. El reflejo pasa por la médula, no por el cerebro.'},
      ],
    },
  },

  'bio-endocrino-inmune': {
    abierto: true,
    minutos: {1: 10, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El sistema endocrino lo forman glándulas que vierten hormonas a la sangre. Las hormonas viajan por todo el cuerpo, pero solo actúan en las células que tienen receptores para ellas. Muchas se regulan por retroalimentación negativa: cuando ya hay suficiente hormona, la glándula deja de producirla.'},
        {
          tipo: 'puntos',
          titulo: 'Las glándulas y sus hormonas',
          puntos: [
            'Hipófisis: la «glándula maestra»; produce la hormona del crecimiento y regula a otras glándulas.',
            'Tiroides: produce tiroxina, que regula el metabolismo; necesita yodo.',
            'Paratiroides: regulan el calcio de la sangre.',
            'Páncreas: produce insulina, que baja la glucosa, y glucagón, que la sube.',
            'Suprarrenales: producen adrenalina para la alerta y cortisol para el estrés.',
            'Gónadas: los testículos producen testosterona; los ovarios, estrógenos y progesterona.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Insulina y glucagón',
          columnas: ['Insulina', 'Glucagón'],
          filas: [
            {aspecto: 'Cuándo se libera', a: 'Cuando la glucosa sube, después de comer.', b: 'Cuando la glucosa baja, en ayunas.'},
            {aspecto: 'Qué hace', a: 'Las células toman glucosa y el hígado la guarda.', b: 'El hígado libera glucosa a la sangre.'},
            {aspecto: 'Efecto', a: 'Baja la glucosa.', b: 'Sube la glucosa.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El bocio en la Sierra',
          situacion: 'Hace décadas el bocio, un agrandamiento del cuello, era frecuente en zonas de la Sierra ecuatoriana. Hoy casi ha desaparecido gracias a la sal yodada. ¿Por qué?',
          explicacion: 'La tiroides necesita yodo para fabricar sus hormonas. En suelos pobres en yodo, la dieta no lo aportaba y la glándula crecía tratando de compensar. La sal yodada cubre esa falta y la tiroides funciona con normalidad.',
        },
        {tipo: 'clave', texto: 'Hipófisis: glándula maestra. Tiroides: tiroxina (yodo). Páncreas: insulina baja la glucosa; glucagón la sube. Suprarrenales: adrenalina.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El sistema inmune defiende al cuerpo de microbios y células anormales. Tiene defensas que actúan igual contra cualquier invasor (innatas) y otras que reconocen a un invasor concreto y lo recuerdan (adaptativas). Sus células son los glóbulos blancos.'},
        {
          tipo: 'puntos',
          titulo: 'Las líneas de defensa, en orden',
          puntos: [
            'Primera línea: barreras como la piel, las mucosas y el ácido del estómago.',
            'Segunda línea: la inflamación, la fiebre y los fagocitos, iguales para cualquier microbio.',
            'Tercera línea: los linfocitos atacan a un microbio específico y guardan memoria.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Linfocitos B y T',
          columnas: ['Linfocitos B', 'Linfocitos T'],
          filas: [
            {aspecto: 'Qué hacen', a: 'Producen anticuerpos.', b: 'Coordinan la respuesta o destruyen células infectadas.'},
            {aspecto: 'Dónde maduran', a: 'En la médula ósea.', b: 'En el timo.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Los órganos del sistema inmune',
          puntos: [
            'Médula ósea: produce los glóbulos blancos.',
            'Timo: madura los linfocitos T.',
            'Ganglios linfáticos: filtran la linfa y reúnen linfocitos.',
            'Bazo: filtra la sangre y elimina glóbulos rojos viejos.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Vacuna y suero antiofídico',
          situacion: 'A un niño se le vacuna contra el sarampión. A un agricultor mordido por una serpiente equis se le pone suero antiofídico. ¿Qué diferencia hay entre los dos?',
          explicacion: 'La vacuna da inmunidad activa: el cuerpo fabrica sus propios anticuerpos y células de memoria, y la protección dura años. El suero da inmunidad pasiva: trae anticuerpos ya hechos que actúan de inmediato. Pero esa protección dura poco, porque el cuerpo no aprende a producirlos.',
        },
        {tipo: 'clave', texto: 'Barreras, defensa innata (fagocitos, inflamación, fiebre) y defensa adaptativa (linfocitos B con anticuerpos y T). Vacuna: inmunidad activa con memoria. Suero: inmunidad pasiva y breve.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AP = 'bio-aparatos';
const OS = 'bio-osteoartromuscular';
const NE = 'bio-nervioso';
const EN = 'bio-endocrino-inmune';

export const PREGUNTAS_CUERPO_HUMANO: Pregunta[] = [
  // ── Aparato digestivo
  q('bio-ap-01', `${AP}-1`, D, 1, '¿Dónde se absorbe la mayor parte de los nutrientes?', ['En el intestino delgado', 'En el estómago', 'En el intestino grueso', 'En el esófago'], 0, [
    'Correcto: sus vellosidades multiplican la superficie de absorción.',
    'En el estómago se digieren proteínas, pero casi no se absorben nutrientes.',
    'En el intestino grueso se absorbe sobre todo agua.',
    'El esófago solo conduce el bolo.',
  ]),
  q('bio-ap-02', `${AP}-1`, PP, 2, 'La digestión de las proteínas empieza en el estómago gracias a ____.', ['la pepsina y el ácido clorhídrico', 'la amilasa de la saliva', 'la bilis', 'la insulina'], 0, [
    'Correcto: el ácido activa la pepsina, que corta las proteínas.',
    'La amilasa digiere el almidón, en la boca.',
    'La bilis emulsiona las grasas en el intestino.',
    'La insulina es una hormona, no una enzima digestiva.',
  ], {formato: 'completamiento'}),
  q('bio-ap-03', `${AP}-1`, PP, 1, 'Ordena el recorrido del alimento.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: boca, esófago, estómago e intestino delgado.',
    'El alimento entra por la boca.',
    'El esófago va antes del estómago.',
    'El intestino delgado viene después del estómago.',
  ], {formato: 'ordenamiento', elementos: ['Estómago', 'Boca', 'Intestino delgado', 'Esófago'], solucion: [1, 3, 0, 2]}),
  q('bio-ap-04', `${AP}-1`, PP, 2, 'La bilis, producida por el hígado, ____.', ['emulsiona las grasas', 'digiere las proteínas', 'produce insulina', 'absorbe el agua'], 0, [
    'Correcto: las divide en gotas pequeñas para que actúen las enzimas.',
    'Las proteínas las digieren la pepsina y las enzimas del páncreas.',
    'La insulina la produce el páncreas.',
    'El agua se absorbe en el intestino grueso.',
  ], {formato: 'completamiento'}),

  // ── Aparato excretor
  q('bio-ap-05', `${AP}-2`, D, 1, 'La unidad funcional del riñón, donde se filtra la sangre, es la ____.', ['nefrona', 'neurona', 'alvéolo', 'vellosidad'], 0, [
    'Correcto: cada riñón tiene alrededor de un millón.',
    'La neurona es la unidad del sistema nervioso.',
    'El alvéolo es del aparato respiratorio.',
    'La vellosidad es del intestino delgado.',
  ], {formato: 'completamiento'}),
  q('bio-ap-06', `${AP}-2`, PP, 1, 'Ordena el recorrido de la orina.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: riñones, uréteres, vejiga y uretra.',
    'La orina se forma en los riñones.',
    'Los uréteres llevan la orina antes de que llegue a la vejiga.',
    'La uretra es el último tramo.',
  ], {formato: 'ordenamiento', elementos: ['Vejiga', 'Riñones', 'Uretra', 'Uréteres'], solucion: [1, 3, 0, 2]}),
  q('bio-ap-07', `${AP}-2`, PP, 2, 'Relaciona cada estructura con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: glomérulo-filtra, túbulo-reabsorbe, uréter-lleva a la vejiga, uretra-lleva al exterior.',
    'El glomérulo filtra; el túbulo reabsorbe.',
    'El uréter lleva la orina a la vejiga; la uretra, al exterior.',
    'El túbulo no lleva la orina al exterior.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Glomérulo', 'Túbulo de la nefrona', 'Uréter', 'Uretra'], derecha: ['Reabsorbe agua, glucosa y sales', 'Lleva la orina al exterior', 'Filtra la sangre', 'Lleva la orina a la vejiga']}, solucion: [2, 0, 3, 1]}),
  q('bio-ap-08', `${AP}-2`, PP, 3, 'Si en un examen aparece glucosa en la orina, puede indicar ____.', ['diabetes no controlada', 'un exceso de agua en la dieta', 'una dieta alta en proteínas', 'el funcionamiento normal del riñón'], 0, [
    'Correcto: la glucosa de la sangre es tan alta que los túbulos no la reabsorben toda.',
    'Beber mucha agua diluye la orina, pero no hace aparecer glucosa.',
    'El exceso de proteínas aumenta la urea, no la glucosa.',
    'Normalmente toda la glucosa filtrada se reabsorbe.',
  ], {formato: 'completamiento'}),

  // ── Aparato circulatorio
  q('bio-ap-09', `${AP}-3`, D, 1, 'La cavidad del corazón que impulsa la sangre a todo el cuerpo es el ____.', ['ventrículo izquierdo', 'ventrículo derecho', 'aurícula derecha', 'aurícula izquierda'], 0, [
    'Correcto: la envía por la aorta; por eso tiene la pared más gruesa.',
    'El ventrículo derecho la envía a los pulmones.',
    'La aurícula derecha recibe la sangre del cuerpo.',
    'La aurícula izquierda recibe la sangre de los pulmones.',
  ], {formato: 'completamiento'}),
  q('bio-ap-10', `${AP}-3`, PP, 1, 'Relaciona cada componente de la sangre con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: glóbulos rojos-oxígeno, glóbulos blancos-defensa, plaquetas-coagulación, plasma-transporte.',
    'Los glóbulos rojos llevan oxígeno; los blancos defienden.',
    'Las plaquetas coagulan; el plasma transporta.',
    'Los glóbulos blancos defienden; no coagulan.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Glóbulos rojos', 'Glóbulos blancos', 'Plaquetas', 'Plasma'], derecha: ['Coagulación', 'Transporte de oxígeno', 'Transporte de nutrientes y hormonas', 'Defensa']}, solucion: [1, 3, 0, 2]}),
  q('bio-ap-11', `${AP}-3`, PP, 2, '¿Cuáles son características de las venas?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: llevan la sangre al corazón, tienen válvulas y las pulmonares llevan sangre oxigenada.',
    'Las paredes más gruesas son de las arterias.',
    'Las venas tienen paredes más delgadas que las arterias.',
    'Sus paredes no son más gruesas y faltan las válvulas.',
  ], {formato: 'seleccion', elementos: ['Llevan la sangre hacia el corazón', 'Tienen válvulas', 'Tienen paredes más gruesas que las arterias', 'Las venas pulmonares llevan sangre oxigenada'], solucion: [0, 1, 3]}),
  q('bio-ap-12', `${AP}-3`, PP, 2, 'La circulación menor o pulmonar lleva la sangre ____.', ['del ventrículo derecho a los pulmones y de vuelta a la aurícula izquierda', 'del ventrículo izquierdo a todo el cuerpo', 'de la aurícula derecha al ventrículo izquierdo', 'del hígado al intestino'], 0, [
    'Correcto: ahí la sangre se oxigena.',
    'Eso es la circulación mayor.',
    'La aurícula derecha comunica con el ventrículo derecho.',
    'Ese no es el recorrido de la circulación pulmonar.',
  ], {formato: 'completamiento'}),

  // ── Aparato respiratorio
  q('bio-ap-13', `${AP}-4`, PP, 2, 'En los alvéolos, el oxígeno pasa a la sangre por ____.', ['difusión', 'transporte activo', 'filtración', 'ósmosis'], 0, [
    'Correcto: va de donde hay más oxígeno, el alvéolo, a donde hay menos, la sangre.',
    'No gasta energía: no es transporte activo.',
    'La filtración ocurre en el glomérulo del riñón.',
    'La ósmosis es el paso del agua.',
  ], {formato: 'completamiento'}),
  q('bio-ap-14', `${AP}-4`, PP, 1, 'Durante la inspiración, el diafragma ____.', ['se contrae y baja', 'se relaja y sube', 'no se mueve', 'empuja el aire hacia afuera'], 0, [
    'Correcto: aumenta el volumen del tórax y entra el aire.',
    'Eso ocurre en la espiración.',
    'El diafragma es el principal músculo de la respiración.',
    'En la inspiración el aire entra.',
  ], {formato: 'completamiento'}),
  q('bio-ap-15', `${AP}-4`, PP, 2, 'Ordena el camino del aire.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: fosas nasales, tráquea, bronquios y alvéolos.',
    'El aire entra por las fosas nasales.',
    'La tráquea va antes que los bronquios.',
    'Los alvéolos son el final del camino.',
  ], {formato: 'ordenamiento', elementos: ['Bronquios', 'Fosas nasales', 'Alvéolos', 'Tráquea'], solucion: [1, 3, 0, 2]}),

  // ── Sistema óseo
  q('bio-os-01', `${OS}-1`, D, 1, '¿Qué parte del hueso produce las células de la sangre?', ['La médula ósea roja', 'El periostio', 'El cartílago', 'La médula ósea amarilla'], 0, [
    'Correcto: se encuentra sobre todo en los huesos planos y en los extremos de los largos.',
    'El periostio es la membrana que cubre el hueso.',
    'El cartílago cubre las superficies de las articulaciones.',
    'La médula amarilla es sobre todo grasa.',
  ]),
  q('bio-os-02', `${OS}-1`, D, 2, 'Relaciona cada tipo de hueso con su ejemplo.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: largo-fémur, corto-carpo, plano-esternón, irregular-vértebra.',
    'El fémur es largo; los del carpo, cortos.',
    'El esternón es plano; la vértebra, irregular.',
    'Los huesos del carpo son cortos, no planos.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Largo', 'Corto', 'Plano', 'Irregular'], derecha: ['Huesos del carpo', 'Vértebra', 'Fémur', 'Esternón']}, solucion: [2, 0, 3, 1]}),
  q('bio-os-03', `${OS}-1`, PP, 2, '¿Cuáles pertenecen al esqueleto axial?', ['1, 3 y 4', '1, 2 y 3', '2, 4 y 5', '1, 4 y 5'], 0, [
    'Correcto: cráneo, costillas y columna vertebral.',
    'El fémur es de una extremidad: apendicular.',
    'Fémur y húmero son del esqueleto apendicular.',
    'El húmero es apendicular.',
  ], {formato: 'seleccion', elementos: ['Cráneo', 'Fémur', 'Costillas', 'Columna vertebral', 'Húmero'], solucion: [0, 2, 3]}),
  q('bio-os-04', `${OS}-1`, PP, 1, 'Las suturas entre los huesos del cráneo adulto son articulaciones ____.', ['inmóviles', 'móviles', 'semimóviles', 'sinoviales'], 0, [
    'Correcto: protegen el encéfalo sin permitir movimiento.',
    'Las móviles son como la rodilla o el hombro.',
    'Las semimóviles son como las de las vértebras.',
    'Las sinoviales son articulaciones móviles.',
  ], {formato: 'completamiento'}),
  q('bio-os-05', `${OS}-1`, PP, 2, 'La osteoporosis consiste en ____.', ['la pérdida de masa ósea, que vuelve frágiles los huesos', 'una infección de los huesos', 'el crecimiento excesivo de los huesos', 'la inflamación de los músculos'], 0, [
    'Correcto: el hueso se destruye más rápido de lo que se forma.',
    'La infección del hueso se llama osteomielitis.',
    'No hay crecimiento excesivo: hay pérdida.',
    'Afecta a los huesos, no a los músculos.',
  ], {formato: 'completamiento'}),
  q('bio-os-06', `${OS}-1`, PP, 1, '¿Cuál de estas es una función del sistema óseo?', ['Guardar calcio y fósforo', 'Producir insulina', 'Digerir proteínas', 'Filtrar la sangre para formar orina'], 0, [
    'Correcto: el hueso es la reserva de esos minerales.',
    'La insulina la produce el páncreas.',
    'Las proteínas se digieren en el aparato digestivo.',
    'La orina se forma en los riñones.',
  ]),

  // ── Sistema muscular
  q('bio-os-07', `${OS}-2`, D, 1, 'Los músculos se unen a los huesos mediante ____.', ['tendones', 'ligamentos', 'cartílagos', 'nervios'], 0, [
    'Correcto: transmiten la fuerza del músculo al hueso.',
    'Los ligamentos unen hueso con hueso.',
    'El cartílago cubre las articulaciones.',
    'Los nervios llevan los impulsos, no unen.',
  ], {formato: 'completamiento'}),
  q('bio-os-08', `${OS}-2`, PP, 2, 'Ordena lo que ocurre cuando un músculo se contrae.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: impulso nervioso, liberación de calcio, deslizamiento de actina y miosina, y acortamiento.',
    'Todo empieza con el impulso de la neurona motora.',
    'El calcio se libera antes de que se deslicen los filamentos.',
    'El acortamiento es el resultado final.',
  ], {formato: 'ordenamiento', elementos: ['La actina y la miosina se deslizan', 'Llega el impulso de la neurona motora', 'La fibra se acorta y tira del hueso', 'Se libera calcio en la fibra'], solucion: [1, 3, 0, 2]}),
  q('bio-os-09', `${OS}-2`, PP, 1, 'Al flexionar el codo, el bíceps se contrae y el tríceps ____.', ['se relaja', 'también se contrae', 'se rompe', 'empuja el hueso'], 0, [
    'Correcto: son músculos antagonistas.',
    'Si los dos se contrajeran a la vez, el brazo no se doblaría.',
    'Es un movimiento normal: no hay lesión.',
    'Los músculos solo tiran, nunca empujan.',
  ], {formato: 'completamiento'}),
  q('bio-os-10', `${OS}-2`, PP, 2, 'Relaciona cada músculo con su función.', ['1b, 2d, 3a, 4c', '1d, 2b, 3a, 4c', '1b, 2d, 3c, 4a', '1b, 2a, 3d, 4c'], 0, [
    'Correcto: deltoides-levanta el brazo, cuádriceps-extiende la rodilla, gemelos-elevan el talón, diafragma-respiración.',
    'El deltoides levanta el brazo; el cuádriceps extiende la rodilla.',
    'Los gemelos elevan el talón; el diafragma permite respirar.',
    'El cuádriceps no eleva el talón.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Deltoides', 'Cuádriceps', 'Gemelos', 'Diafragma'], derecha: ['Elevan el talón', 'Levanta el brazo', 'Principal músculo de la respiración', 'Extiende la rodilla']}, solucion: [1, 3, 0, 2]}),

  // ── Sistema nervioso central
  q('bio-ne-01', `${NE}-1`, D, 1, '¿Qué parte del encéfalo coordina los movimientos y mantiene el equilibrio?', ['El cerebelo', 'El bulbo raquídeo', 'El hipotálamo', 'El lóbulo occipital'], 0, [
    'Correcto: está en la parte posterior del cráneo.',
    'El bulbo controla la respiración y el ritmo cardíaco.',
    'El hipotálamo regula la temperatura, el hambre y la sed.',
    'El lóbulo occipital procesa la visión.',
  ]),
  q('bio-ne-02', `${NE}-1`, D, 2, 'Relaciona cada lóbulo del cerebro con su función.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: frontal-razonamiento, parietal-tacto, temporal-audición, occipital-visión.',
    'El frontal razona y planifica; el parietal recibe el tacto.',
    'El temporal procesa la audición; el occipital, la visión.',
    'El parietal recibe el tacto, no la visión.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Frontal', 'Parietal', 'Temporal', 'Occipital'], derecha: ['Tacto y dolor', 'Visión', 'Razonamiento y movimiento voluntario', 'Audición y memoria']}, solucion: [2, 0, 3, 1]}),
  q('bio-ne-03', `${NE}-1`, PP, 2, 'El bulbo raquídeo controla ____.', ['la respiración y el ritmo del corazón', 'el equilibrio', 'la visión', 'el razonamiento'], 0, [
    'Correcto: por eso una lesión en el bulbo puede ser mortal.',
    'El equilibrio lo mantiene el cerebelo.',
    'La visión se procesa en el lóbulo occipital.',
    'El razonamiento es función del cerebro.',
  ], {formato: 'completamiento'}),
  q('bio-ne-04', `${NE}-1`, PP, 1, '¿Qué estructuras protegen al sistema nervioso central?', ['1, 2 y 3', '1, 2 y 4', '2, 3 y 4', '1 y 4'], 0, [
    'Correcto: el cráneo, las meninges y el líquido cefalorraquídeo.',
    'El páncreas no protege al sistema nervioso.',
    'El páncreas es una glándula digestiva y endocrina.',
    'Faltan las meninges y el líquido cefalorraquídeo.',
  ], {formato: 'seleccion', elementos: ['El cráneo', 'Las meninges', 'El líquido cefalorraquídeo', 'El páncreas'], solucion: [0, 1, 2]}),
  q('bio-ne-05', `${NE}-1`, PP, 1, 'La parte de la neurona que lleva el impulso hacia otra célula es el ____.', ['axón', 'dendrita', 'núcleo', 'cuerpo celular'], 0, [
    'Correcto: suele estar cubierto de mielina, que acelera el impulso.',
    'Las dendritas reciben las señales.',
    'El núcleo guarda el ADN.',
    'El cuerpo celular contiene el núcleo; el impulso sale por el axón.',
  ], {formato: 'completamiento'}),
  q('bio-ne-06', `${NE}-1`, PP, 2, 'En el cerebro, la sustancia gris se encuentra ____.', ['por fuera, en la corteza', 'por dentro, rodeada de sustancia blanca', 'solo en el cerebelo', 'en forma de mariposa'], 0, [
    'Correcto: está formada por los cuerpos de las neuronas.',
    'Así ocurre en la médula espinal, no en el cerebro.',
    'Está en todo el encéfalo, no solo en el cerebelo.',
    'La forma de mariposa es la de la médula espinal.',
  ], {formato: 'completamiento'}),

  // ── Sistema nervioso periférico
  q('bio-ne-07', `${NE}-2`, D, 2, 'Ante un peligro, la parte del sistema nervioso que acelera el corazón y dilata las pupilas es el sistema ____.', ['simpático', 'parasimpático', 'somático', 'central'], 0, [
    'Correcto: prepara al cuerpo para huir o defenderse.',
    'El parasimpático actúa en reposo.',
    'El somático controla los músculos esqueléticos voluntarios.',
    'Es una parte del sistema periférico autónomo.',
  ], {formato: 'completamiento'}),
  q('bio-ne-08', `${NE}-2`, PP, 2, 'Ordena el recorrido de un acto reflejo.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: receptor, neurona sensitiva, neurona motora y músculo.',
    'Todo empieza en el receptor que detecta el estímulo.',
    'La neurona sensitiva va antes que la motora.',
    'El músculo responde al final.',
  ], {formato: 'ordenamiento', elementos: ['Neurona motora', 'Receptor', 'Músculo que se contrae', 'Neurona sensitiva'], solucion: [1, 3, 0, 2]}),
  q('bio-ne-09', `${NE}-2`, PP, 1, '¿Cuántos pares de nervios raquídeos tiene el ser humano?', ['31', '12', '24', '33'], 0, [
    'Correcto: salen de la médula espinal.',
    '12 son los pares de nervios craneales.',
    '24 son las vértebras móviles, no los nervios.',
    '33 son aproximadamente las vértebras, contando las soldadas.',
  ]),
  q('bio-ne-10', `${NE}-2`, PP, 2, 'El sistema nervioso somático ____.', ['controla de forma voluntaria los músculos esqueléticos', 'regula el ritmo del corazón', 'controla la digestión', 'produce hormonas'], 0, [
    'Correcto: por ejemplo, al caminar o escribir.',
    'El ritmo del corazón lo regula el sistema autónomo.',
    'La digestión la controla el sistema autónomo.',
    'Las hormonas las producen las glándulas endocrinas.',
  ], {formato: 'completamiento'}),

  // ── Sistema endocrino
  q('bio-en-01', `${EN}-1`, D, 1, 'La hormona que baja la glucosa en la sangre es la ____.', ['insulina', 'adrenalina', 'tiroxina', 'glucagón'], 0, [
    'Correcto: la produce el páncreas después de comer.',
    'La adrenalina prepara al cuerpo para la alerta.',
    'La tiroxina regula el metabolismo.',
    'El glucagón sube la glucosa.',
  ], {formato: 'completamiento'}),
  q('bio-en-02', `${EN}-1`, D, 2, 'Relaciona cada glándula con su hormona.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: tiroides-tiroxina, páncreas-insulina, suprarrenales-adrenalina, hipófisis-hormona del crecimiento.',
    'La tiroides produce tiroxina; el páncreas, insulina.',
    'Las suprarrenales producen adrenalina; la hipófisis, la hormona del crecimiento.',
    'El páncreas no produce adrenalina.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Tiroides', 'Páncreas', 'Suprarrenales', 'Hipófisis'], derecha: ['Insulina', 'Hormona del crecimiento', 'Tiroxina', 'Adrenalina']}, solucion: [2, 0, 3, 1]}),
  q('bio-en-03', `${EN}-1`, PP, 1, 'Se llama «glándula maestra» a la ____, porque regula a otras glándulas.', ['hipófisis', 'tiroides', 'suprarrenal', 'paratiroides'], 0, [
    'Correcto: a su vez la controla el hipotálamo.',
    'La tiroides regula el metabolismo, no a otras glándulas.',
    'Las suprarrenales producen adrenalina y cortisol.',
    'Las paratiroides regulan el calcio.',
  ], {formato: 'completamiento'}),
  q('bio-en-04', `${EN}-1`, PP, 2, 'El bocio por falta de yodo se previene con ____.', ['sal yodada', 'más azúcar en la dieta', 'vitamina C', 'ejercicio físico'], 0, [
    'Correcto: la tiroides necesita yodo para fabricar sus hormonas.',
    'El azúcar no aporta yodo.',
    'La vitamina C previene el escorbuto.',
    'El ejercicio no aporta yodo.',
  ], {formato: 'completamiento'}),
  q('bio-en-05', `${EN}-1`, PP, 1, '¿Qué hormona prepara al cuerpo para reaccionar ante un peligro?', ['La adrenalina', 'La insulina', 'La progesterona', 'La hormona del crecimiento'], 0, [
    'Correcto: acelera el corazón y sube la glucosa disponible.',
    'La insulina baja la glucosa.',
    'La progesterona prepara el útero para el embarazo.',
    'La hormona del crecimiento regula el crecimiento.',
  ]),
  q('bio-en-06', `${EN}-1`, PP, 2, '¿Cuáles son hormonas sexuales?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: testosterona, estrógenos y progesterona.',
    'La insulina regula la glucosa.',
    'La insulina no es una hormona sexual.',
    'La insulina no es sexual y faltan los estrógenos y la progesterona.',
  ], {formato: 'seleccion', elementos: ['Testosterona', 'Estrógenos', 'Insulina', 'Progesterona'], solucion: [0, 1, 3]}),

  // ── Sistema inmune
  q('bio-en-07', `${EN}-2`, D, 1, 'Los anticuerpos los producen los ____.', ['linfocitos B', 'linfocitos T', 'glóbulos rojos', 'plaquetas'], 0, [
    'Correcto: cada anticuerpo reconoce a un invasor concreto.',
    'Los linfocitos T coordinan o destruyen células infectadas.',
    'Los glóbulos rojos llevan oxígeno.',
    'Las plaquetas participan en la coagulación.',
  ], {formato: 'completamiento'}),
  q('bio-en-08', `${EN}-2`, PP, 2, 'Ordena las líneas de defensa del cuerpo.', ['2, 3, 1', '1, 2, 3', '3, 2, 1', '2, 1, 3'], 0, [
    'Correcto: barreras, defensa innata y defensa específica.',
    'La piel y las mucosas son la primera barrera.',
    'La defensa específica es la última.',
    'La inflamación va antes que la respuesta específica de los linfocitos.',
  ], {formato: 'ordenamiento', elementos: ['Linfocitos y anticuerpos específicos', 'Piel y mucosas', 'Inflamación y fagocitos'], solucion: [1, 2, 0]}),
  q('bio-en-09', `${EN}-2`, PP, 2, 'La vacunación produce inmunidad ____.', ['activa, con células de memoria', 'pasiva y de corta duración', 'innata', 'solo en la piel'], 0, [
    'Correcto: el cuerpo fabrica sus propios anticuerpos.',
    'Eso es lo que da un suero con anticuerpos ya hechos.',
    'La innata no depende de vacunas.',
    'La protección actúa en todo el cuerpo.',
  ], {formato: 'completamiento'}),
  q('bio-en-10', `${EN}-2`, PP, 2, 'Los linfocitos T maduran en el ____.', ['timo', 'bazo', 'hígado', 'páncreas'], 0, [
    'Correcto: de ahí viene la letra T.',
    'El bazo filtra la sangre.',
    'El hígado no madura linfocitos en el adulto.',
    'El páncreas produce enzimas e insulina.',
  ], {formato: 'completamiento'}),
];
