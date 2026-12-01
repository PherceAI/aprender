import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Química (Bachillerato) · Unidad «Química orgánica» (ficha 4.2.1, págs. 7 y 8): Compuestos de carbono,
// Compuestos oxigenados, Compuestos nitrogenados e Isómeros. Nombres según la IUPAC, con el común entre paréntesis.

export const LECCIONES_ORGANICA: Record<string, TemaAbierto> = {
  'qui-carbono': {
    abierto: true,
    minutos: {1: 10, 2: 12, 3: 9, 4: 10, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'El carbono tiene 4 electrones de valencia y forma cuatro enlaces. Para hacerlo, mezcla su orbital s con orbitales p y forma orbitales híbridos. El tipo de hibridación depende de si sus enlaces son simples, dobles o triples.'},
        {
          tipo: 'puntos',
          titulo: 'Los tres tipos de hibridación',
          puntos: [
            'sp³: cuatro enlaces simples, geometría tetraédrica a 109,5°, como en el metano (CH₄).',
            'sp²: un enlace doble y dos simples, geometría trigonal plana a 120°, como en el eteno.',
            'sp: un enlace triple y uno simple, geometría lineal a 180°, como en el etino (C₂H₂).',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Enlace sigma y enlace pi',
          columnas: ['Enlace sigma (σ)', 'Enlace pi (π)'],
          filas: [
            {aspecto: 'Cómo se forma', a: 'Por superposición frontal de orbitales.', b: 'Por superposición lateral de orbitales p.'},
            {aspecto: 'Dónde está', a: 'En todo enlace: el simple es un σ.', b: 'En el doble (uno) y en el triple (dos).'},
            {aspecto: 'Fuerza', a: 'Más fuerte.', b: 'Más débil y más reactivo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La hibridación en el propeno',
          situacion: 'En el propeno, CH₂=CH–CH₃, ¿qué hibridación tiene cada carbono?',
          explicacion: 'Carbono 1 (CH₂=): tiene un enlace doble, así que es sp². Carbono 2 (=CH–): también comparte el doble, así que es sp². Carbono 3 (–CH₃): solo tiene enlaces simples, así que es sp³.',
        },
        {tipo: 'clave', texto: 'sp³: solo enlaces simples, 109,5°. sp²: un doble, 120°. sp: un triple, 180°. Simple = 1 σ; doble = 1 σ + 1 π; triple = 1 σ + 2 π.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los hidrocarburos solo tienen carbono e hidrógeno. Los de cadena abierta se nombran con un prefijo que dice cuántos carbonos tiene la cadena principal (met- 1, et- 2, prop- 3, but- 4, pent- 5, hex- 6) y un sufijo que dice el tipo de enlace.'},
        {
          tipo: 'puntos',
          titulo: 'Los pasos para nombrar, en orden',
          puntos: [
            'Elegir la cadena principal: la más larga que contenga el enlace doble o triple.',
            'Numerar: desde el extremo más cercano al enlace múltiple o a la primera ramificación.',
            'Ubicar las ramificaciones: cada una con el número de su carbono y terminada en -il (metil, etil).',
            'Escribir el nombre: ramificaciones en orden alfabético, prefijo de la cadena y sufijo del enlace.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Las tres familias',
          puntos: [
            'Alcanos: solo enlaces simples, fórmula CₙH₂ₙ₊₂ y sufijo -ano, como el propano (C₃H₈).',
            'Alquenos: al menos un enlace doble, fórmula CₙH₂ₙ y sufijo -eno, como el eteno (C₂H₄).',
            'Alquinos: al menos un enlace triple, fórmula CₙH₂ₙ₋₂ y sufijo -ino, como el etino (C₂H₂).',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Nombrar un alqueno',
          situacion: '¿Cómo se llama CH₃–CH=CH–CH₂–CH₃?',
          explicacion: 'Cadena principal: tiene 5 carbonos, así que el prefijo es pent-. Numeración: desde la izquierda el doble enlace queda en el carbono 2 y desde la derecha en el 3, así que se numera desde la izquierda. Nombre: pent-2-eno (o 2-penteno).',
        },
        {tipo: 'clave', texto: 'Alcanos CₙH₂ₙ₊₂ (-ano), alquenos CₙH₂ₙ (-eno), alquinos CₙH₂ₙ₋₂ (-ino). Se numera desde el extremo más cercano al enlace múltiple.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Cuando los dos extremos de una cadena se unen, se forma un anillo. Los hidrocarburos cíclicos se nombran con el prefijo ciclo- delante del nombre del hidrocarburo de cadena abierta que tiene los mismos carbonos.'},
        {
          tipo: 'puntos',
          titulo: 'Las tres familias cíclicas',
          puntos: [
            'Cicloalcanos: solo enlaces simples, fórmula CₙH₂ₙ, como el ciclohexano (C₆H₁₂).',
            'Cicloalquenos: un enlace doble en el anillo, fórmula CₙH₂ₙ₋₂, como el ciclohexeno (C₆H₁₀).',
            'Cicloalquinos: un enlace triple en el anillo; solo son estables en anillos grandes.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Seis carbonos: cadena abierta o anillo',
          columnas: ['Hexano', 'Ciclohexano'],
          filas: [
            {aspecto: 'Fórmula molecular', a: 'C₆H₁₄.', b: 'C₆H₁₂.'},
            {aspecto: 'Forma de la cadena', a: 'Abierta, con dos extremos.', b: 'Cerrada en un anillo.'},
            {aspecto: 'Fórmula general', a: 'CₙH₂ₙ₊₂, la de los alcanos.', b: 'CₙH₂ₙ, la misma de los alquenos.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La misma fórmula, distinta estructura',
          situacion: 'El ciclohexano y el hex-1-eno tienen la misma fórmula, C₆H₁₂. ¿Cómo distinguirlos?',
          explicacion: 'Fórmula general: los dos cumplen CₙH₂ₙ. Estructura: el ciclohexano es un anillo de enlaces simples; el hex-1-eno, una cadena abierta con un enlace doble. Prueba de laboratorio: el hexeno decolora el agua de bromo porque su enlace doble reacciona; el ciclohexano no.',
        },
        {tipo: 'clave', texto: 'Ciclo- + nombre del hidrocarburo. Cicloalcanos CₙH₂ₙ, la misma fórmula general de los alquenos. Cicloalquenos CₙH₂ₙ₋₂. El ciclohexano es el anillo más estable.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Los hidrocarburos aromáticos tienen al menos un anillo de benceno (C₆H₆): seis carbonos sp² cuyos electrones π se reparten por todo el anillo (resonancia). Por eso son muy estables y, en lugar de reacciones de adición, tienen reacciones de sustitución.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo se nombran',
          puntos: [
            'Un solo grupo: el nombre del grupo + benceno, como el metilbenceno (tolueno).',
            'Orto (o-) o 1,2: los dos grupos en carbonos vecinos.',
            'Meta (m-) o 1,3: los dos grupos separados por un carbono.',
            'Para (p-) o 1,4: los dos grupos en carbonos opuestos.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Benceno y ciclohexano',
          columnas: ['Benceno', 'Ciclohexano'],
          filas: [
            {aspecto: 'Fórmula molecular', a: 'C₆H₆.', b: 'C₆H₁₂.'},
            {aspecto: 'Hibridación de sus carbonos', a: 'sp².', b: 'sp³.'},
            {aspecto: 'Forma del anillo', a: 'Plana.', b: 'No plana (en forma de silla).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los xilenos',
          situacion: 'El dimetilbenceno (xileno) tiene dos grupos metilo en el anillo. Si están en los carbonos 1 y 4, ¿cómo se llama?',
          explicacion: 'Posiciones: el 1 y el 4 son carbonos opuestos del anillo. Prefijo: a esa posición le corresponde para-. Nombre: p-dimetilbenceno, 1,4-dimetilbenceno o p-xileno.',
        },
        {tipo: 'clave', texto: 'Benceno C₆H₆: anillo plano de carbonos sp² con resonancia; reacciona por sustitución. Orto 1,2; meta 1,3; para 1,4. Tolueno = metilbenceno.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Las propiedades de cada familia explican sus usos. Los alcanos son poco reactivos y liberan mucha energía al arder: son combustibles. Los alquenos tienen un enlace doble que se abre con facilidad para formar polímeros. El etino arde con una llama muy caliente.'},
        {
          tipo: 'puntos',
          titulo: 'Usos según el compuesto',
          puntos: [
            'Metano: el componente principal del gas natural.',
            'Propano y butano: el gas licuado de petróleo (GLP), el gas de cocina.',
            'Eteno (etileno): se polimeriza en polietileno y hace madurar las frutas.',
            'Etino (acetileno): su llama de unos 3000 °C sirve para soldar y cortar metales.',
            'Benceno y tolueno: disolventes y materia prima de plásticos y medicinas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Por qué se usan así',
          columnas: ['Propiedad', 'Uso'],
          filas: [
            {aspecto: 'Alcanos', a: 'Poco reactivos; liberan mucha energía al arder.', b: 'Combustibles: gas, gasolina y diésel.'},
            {aspecto: 'Alquenos', a: 'Su enlace doble se abre con facilidad.', b: 'Plásticos por polimerización.'},
            {aspecto: 'Alquinos', a: 'Su combustión es muy exotérmica.', b: 'Soldadura y corte de metales.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El octanaje de la gasolina',
          situacion: 'La gasolina es una mezcla de hidrocarburos de 5 a 12 carbonos. ¿Qué significa que una gasolina sea de 92 octanos?',
          explicacion: 'Escala: el octanaje compara la gasolina con una mezcla de isooctano (2,2,4-trimetilpentano), que vale 100, y heptano, que vale 0. Significado: se comporta como una mezcla de 92 % de isooctano y 8 % de heptano. Para qué sirve: a mayor octanaje, más resiste la detonación antes de tiempo en el motor.',
        },
        {tipo: 'clave', texto: 'Alcanos: combustibles (gas natural, GLP, gasolina). Alquenos: plásticos (polietileno) y maduración de frutas. Alquinos: soldadura con acetileno. Aromáticos: disolventes y materia prima.'},
      ],
    },
  },

  'qui-oxigenados': {
    abierto: true,
    minutos: {1: 10, 2: 12, 3: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los compuestos oxigenados tienen carbono, hidrógeno y oxígeno. El oxígeno forma un grupo funcional que decide sus propiedades y su nombre. Los alcoholes tienen el grupo –OH unido a un carbono; los éteres, un oxígeno entre dos cadenas de carbono (R–O–R′).'},
        {
          tipo: 'comparacion',
          titulo: 'Alcoholes y éteres',
          columnas: ['Alcoholes', 'Éteres'],
          filas: [
            {aspecto: 'Grupo funcional', a: 'Hidroxilo, R–OH.', b: 'Un oxígeno entre dos cadenas, R–O–R′.'},
            {aspecto: 'Nombre', a: 'Sufijo -ol, como el etanol.', b: 'Los dos grupos + éter, como el dietil éter.'},
            {aspecto: 'Punto de ebullición', a: 'Alto: forman puentes de hidrógeno.', b: 'Bajo: no los forman entre sí.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Clases de alcoholes',
          puntos: [
            'Primario: el –OH está en un carbono unido a un solo carbono, como en el etanol.',
            'Secundario: el –OH está en un carbono unido a otros dos, como en el propan-2-ol.',
            'Terciario: el –OH está en un carbono unido a otros tres, como en el 2-metilpropan-2-ol.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Nombrar un alcohol',
          situacion: '¿Cómo se llama CH₃–CH(OH)–CH₃ y qué clase de alcohol es?',
          explicacion: 'Cadena: tiene 3 carbonos, así que el prefijo es prop-. Posición: el –OH está en el carbono 2. Nombre: propan-2-ol (alcohol isopropílico). Clase: ese carbono está unido a otros dos, así que es secundario.',
        },
        {tipo: 'clave', texto: 'Alcohol: R–OH, sufijo -ol (etanol). Éter: R–O–R′ (dietil éter). Los alcoholes forman puentes de hidrógeno y hierven a más temperatura que los éteres de igual fórmula.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El grupo carbonilo (C=O) aparece en varias familias. En los aldehídos está en el extremo de la cadena y en las cetonas, en un carbono intermedio. Si al carbonilo se une un –OH, es un ácido carboxílico; si se une un –O–R, es un éster.'},
        {
          tipo: 'puntos',
          titulo: 'Las cuatro familias del carbonilo',
          puntos: [
            'Aldehído: R–CHO, sufijo -al, como el metanal (formol).',
            'Cetona: R–CO–R′, sufijo -ona, como la propanona (acetona).',
            'Ácido carboxílico: R–COOH, ácido …-oico, como el ácido etanoico (del vinagre).',
            'Éster: R–COO–R′, …-ato de …-ilo, como el etanoato de etilo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Aldehídos y cetonas',
          columnas: ['Aldehídos', 'Cetonas'],
          filas: [
            {aspecto: 'Posición del carbonilo', a: 'En el extremo de la cadena.', b: 'En un carbono intermedio.'},
            {aspecto: 'Sufijo', a: '-al.', b: '-ona.'},
            {aspecto: 'Ejemplo común', a: 'Metanal (formol).', b: 'Propanona (acetona).'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cómo se forma un éster',
          situacion: '¿Qué se forma al reaccionar el ácido etanoico con el etanol?',
          explicacion: 'Reacción: es una esterificación, ácido + alcohol → éster + agua. Ecuación: CH₃COOH + CH₃CH₂OH → CH₃COOCH₂CH₃ + H₂O. Nombre: etanoato de etilo (acetato de etilo), con olor a frutas y presente en algunos quitaesmaltes.',
        },
        {tipo: 'clave', texto: 'Aldehído R–CHO (-al), cetona R–CO–R′ (-ona), ácido R–COOH (ácido -oico), éster R–COO–R′ (-ato de -ilo). Ácido + alcohol → éster + agua.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los compuestos oxigenados están en la vida diaria: en bebidas, desinfectantes, perfumes, alimentos y medicinas. Sus usos dependen del grupo funcional: los alcoholes y la acetona disuelven bien, los ésteres huelen a frutas y los ácidos dan el sabor agrio.'},
        {
          tipo: 'puntos',
          titulo: 'Usos más comunes',
          puntos: [
            'Etanol: bebidas alcohólicas, desinfectante al 70 % y combustible en la gasolina Ecopaís.',
            'Metanal (formol): conserva muestras biológicas.',
            'Propanona (acetona): disolvente, como en el quitaesmalte.',
            'Ácido etanoico: el ácido del vinagre, al 4 o 5 %.',
            'Ésteres: aromas y sabores de frutas; las grasas y los aceites también son ésteres.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Etanol y metanol',
          columnas: ['Etanol', 'Metanol'],
          filas: [
            {aspecto: 'Fórmula', a: 'CH₃CH₂OH.', b: 'CH₃OH.'},
            {aspecto: 'Toxicidad', a: 'Menor: el cuerpo lo transforma en ácido acético.', b: 'Alta: poca cantidad causa ceguera o la muerte.'},
            {aspecto: 'Uso', a: 'Bebidas, desinfectante y combustible.', b: 'Disolvente industrial y anticongelante.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El alcohol para desinfectar',
          situacion: '¿Por qué el alcohol antiséptico se vende al 70 % y no al 96 %?',
          explicacion: 'Mecanismo: el etanol mata los microbios porque desnaturaliza sus proteínas, y para eso necesita algo de agua. Problema del 96 %: se evapora muy rápido y endurece la capa externa del microbio, que lo protege. Resultado: al 70 % penetra mejor y actúa más tiempo.',
        },
        {tipo: 'clave', texto: 'Etanol: bebidas, desinfectante al 70 % y combustible. Metanol: tóxico. Formol: conservante. Acetona: disolvente. Ácido acético: vinagre. Ésteres: aromas, grasas y aceites.'},
      ],
    },
  },

  'qui-nitrogenados': {
    abierto: true,
    minutos: {1: 10, 2: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los compuestos nitrogenados orgánicos llevan nitrógeno en su grupo funcional. Las aminas se pueden ver como el amoníaco (NH₃) con cadenas de carbono en lugar de hidrógenos; las amidas y los nitrilos, como derivados de los ácidos carboxílicos.'},
        {
          tipo: 'puntos',
          titulo: 'Las tres familias',
          puntos: [
            'Aminas: R–NH₂; se nombran con el grupo + amina, como la metilamina.',
            'Amidas: R–CO–NH₂; el ácido cambia -oico por -amida, como la etanamida.',
            'Nitrilos: R–C≡N; el hidrocarburo + nitrilo, como el etanonitrilo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Clases de aminas',
          columnas: ['Hidrógenos del NH₃ reemplazados', 'Ejemplo'],
          filas: [
            {aspecto: 'Primaria', a: 'Uno: R–NH₂.', b: 'Metilamina, CH₃–NH₂.'},
            {aspecto: 'Secundaria', a: 'Dos: R–NH–R′.', b: 'Dimetilamina, (CH₃)₂NH.'},
            {aspecto: 'Terciaria', a: 'Tres: R₃N.', b: 'Trimetilamina, con olor a pescado.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La urea',
          situacion: 'La urea, (NH₂)₂CO, es lo que el cuerpo elimina en la orina y se usa como fertilizante. ¿A qué familia pertenece?',
          explicacion: 'Grupo funcional: tiene un carbonilo (C=O) unido a dos grupos –NH₂. Familia: es una amida, la diamida del ácido carbónico. Importancia: fue el primer compuesto orgánico obtenido en un laboratorio, por Wöhler en 1828.',
        },
        {tipo: 'clave', texto: 'Amina R–NH₂ (metilamina); amida R–CO–NH₂ (etanamida); nitrilo R–C≡N (etanonitrilo). Las aminas son primarias, secundarias o terciarias según cuántos H del NH₃ se reemplazan.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los compuestos nitrogenados forman parte de los seres vivos y de muchos productos. Los aminoácidos tienen un grupo amina y un grupo ácido, y en las proteínas se unen por enlaces amida (peptídicos). También están en medicinas, fertilizantes, colorantes y fibras como el nailon.'},
        {
          tipo: 'puntos',
          titulo: 'Usos más comunes',
          puntos: [
            'Urea: fertilizante nitrogenado y producto de desecho que sale en la orina.',
            'Paracetamol: analgésico que lleva un grupo amida.',
            'Nailon: poliamida usada en telas, cuerdas y cerdas de cepillos.',
            'Aminas: base de colorantes, medicinas y neurotransmisores como la dopamina.',
            'Acetonitrilo: disolvente de laboratorio.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Aminas y amidas',
          columnas: ['Aminas', 'Amidas'],
          filas: [
            {aspecto: 'Grupo funcional', a: 'R–NH₂.', b: 'R–CO–NH₂.'},
            {aspecto: 'Carácter', a: 'Básico, como el amoníaco.', b: 'Casi neutro.'},
            {aspecto: 'Dónde aparecen', a: 'Aminoácidos y neurotransmisores.', b: 'Proteínas (enlace peptídico), urea y nailon.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El enlace peptídico',
          situacion: 'Dos aminoácidos se unen y liberan una molécula de agua. ¿Qué enlace se forma?',
          explicacion: 'Reacción: el –COOH de un aminoácido reacciona con el –NH₂ del otro. Producto: se forma el grupo –CO–NH–, un enlace amida llamado peptídico, y sale H₂O. Consecuencia: las proteínas son largas cadenas de aminoácidos unidos por enlaces amida.',
        },
        {tipo: 'clave', texto: 'Aminoácidos: grupo amina + grupo ácido. Enlace peptídico = enlace amida. Usos: urea (fertilizante), paracetamol (amida), nailon (poliamida). Las aminas son básicas.'},
      ],
    },
  },

  'qui-isomeros': {
    abierto: true,
    minutos: {1: 12},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los isómeros son compuestos con la misma fórmula molecular pero distinta estructura, y por eso con propiedades distintas. Hay dos grandes clases: la isomería estructural (los átomos se unen en otro orden) y la estereoisomería (el mismo orden, pero otra orientación en el espacio).'},
        {
          tipo: 'puntos',
          titulo: 'Las clases de isomería',
          puntos: [
            'De cadena: cambia el esqueleto de carbonos, como en el butano y el metilpropano.',
            'De posición: el grupo funcional cambia de lugar, como en el propan-1-ol y el propan-2-ol.',
            'De función: cambia el grupo funcional, como en el etanol y el dimetil éter.',
            'Geométrica (cis-trans): por un doble enlace o un anillo, los grupos quedan del mismo lado o de lados opuestos.',
            'Óptica: un carbono con cuatro grupos distintos da dos moléculas que son imagen especular una de otra.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Estructural y estereoisomería',
          columnas: ['Isomería estructural', 'Estereoisomería'],
          filas: [
            {aspecto: 'Qué cambia', a: 'El orden en que se unen los átomos.', b: 'La orientación en el espacio.'},
            {aspecto: 'Clases', a: 'De cadena, de posición y de función.', b: 'Geométrica y óptica.'},
            {aspecto: 'Ejemplo', a: 'Etanol y dimetil éter.', b: 'cis- y trans-but-2-eno.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Cis y trans',
          situacion: 'El but-2-eno, CH₃–CH=CH–CH₃, existe en dos formas. ¿Por qué?',
          explicacion: 'Causa: el enlace doble no puede girar, así que los grupos quedan fijos. Forma cis: los dos CH₃ están del mismo lado del enlace doble. Forma trans: están en lados opuestos. Consecuencia: tienen la misma fórmula, C₄H₈, pero distinto punto de ebullición.',
        },
        {tipo: 'clave', texto: 'Isómeros: misma fórmula, distinta estructura. Estructural: de cadena, de posición o de función. Estereoisomería: geométrica (cis-trans, por doble enlace o anillo) y óptica (carbono con cuatro grupos distintos).'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CA = 'qui-carbono';
const OX = 'qui-oxigenados';
const NI = 'qui-nitrogenados';
const IS = 'qui-isomeros';

export const PREGUNTAS_ORGANICA: Pregunta[] = [
  // ── Hibridación
  q('qui-ca-01', `${CA}-1`, D, 1, 'En el etino (HC≡CH), cada carbono tiene hibridación ____.', ['sp', 'sp²', 'sp³', 'sp³d'], 0, [
    'Correcto: un enlace triple da hibridación sp y geometría lineal.',
    'La sp² corresponde a un enlace doble.',
    'La sp³ corresponde a solo enlaces simples.',
    'El carbono no usa orbitales d.',
  ], {formato: 'completamiento'}),
  q('qui-ca-02', `${CA}-1`, PP, 1, 'El ángulo de enlace de un carbono con hibridación sp³ es de ____.', ['109,5°', '120°', '180°', '90°'], 0, [
    'Correcto: es la geometría tetraédrica, como en el metano.',
    '120° es el de la hibridación sp².',
    '180° es el de la hibridación sp.',
    'El carbono sp³ no forma ángulos de 90°.',
  ], {formato: 'completamiento'}),
  q('qui-ca-03', `${CA}-1`, PP, 2, 'Un enlace triple está formado por ____.', ['1 enlace σ y 2 enlaces π', '3 enlaces σ', '2 enlaces σ y 1 π', '3 enlaces π'], 0, [
    'Correcto: el primer enlace siempre es σ y los otros dos son π.',
    'Entre dos átomos solo puede haber un enlace σ.',
    'Es al revés: hay un solo σ y dos π.',
    'Todo enlace tiene primero un σ.',
  ], {formato: 'completamiento'}),
  q('qui-ca-04', `${CA}-1`, PP, 2, 'Une cada compuesto con la hibridación de sus carbonos.', ['1b, 2c, 3a', '1a, 2b, 3c', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: metano sp³ (simples), eteno sp² (doble), etino sp (triple).',
    'El metano solo tiene enlaces simples: no es sp.',
    'El metano no tiene enlaces dobles: no es sp².',
    'El eteno tiene un doble enlace: es sp², no sp.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Metano (CH₄)', 'Eteno (C₂H₄)', 'Etino (C₂H₂)'], derecha: ['sp', 'sp³', 'sp²']}, solucion: [1, 2, 0]}),

  // ── Cadena abierta
  q('qui-ca-05', `${CA}-2`, D, 2, 'El nombre de CH₃–CH=CH–CH₂–CH₃ es ____.', ['pent-2-eno', 'pent-3-eno', 'pent-2-ino', 'pentano'], 0, [
    'Correcto: 5 carbonos y el doble enlace en el carbono 2, numerando desde el extremo más cercano.',
    'Se numera desde el extremo más cercano al doble enlace: queda en el 2.',
    'El sufijo -ino es para enlaces triples.',
    'El pentano no tiene enlaces dobles.',
  ], {formato: 'completamiento'}),
  q('qui-ca-06', `${CA}-2`, PP, 1, 'La fórmula general de los alquinos es ____.', ['CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙHₙ'], 0, [
    'Correcto: el triple enlace quita cuatro hidrógenos al alcano.',
    'Es la de los alcanos.',
    'Es la de los alquenos.',
    'No corresponde a ninguna de las tres familias.',
  ], {formato: 'completamiento'}),
  q('qui-ca-07', `${CA}-2`, PP, 1, '¿Cuál es la fórmula del butano?', ['C₄H₁₀', 'C₄H₈', 'C₄H₆', 'C₃H₈'], 0, [
    'Correcto: CₙH₂ₙ₊₂ con n = 4 da C₄H₁₀.',
    'Es la del buteno.',
    'Es la del butino.',
    'Es la del propano.',
  ]),
  q('qui-ca-08', `${CA}-2`, PP, 2, 'Ordena los pasos para nombrar un hidrocarburo ramificado.', ['2, 1, 4, 3', '1, 2, 4, 3', '2, 1, 3, 4', '4, 2, 1, 3'], 0, [
    'Correcto: elegir la cadena, numerarla, ubicar las ramificaciones y escribir el nombre.',
    'Primero hay que elegir la cadena principal; sin ella no se puede numerar.',
    'El nombre completo se escribe al final.',
    'Las ramificaciones se ubican después de numerar.',
  ], {formato: 'ordenamiento', elementos: ['Numerar los carbonos de la cadena principal', 'Elegir la cadena principal', 'Escribir el nombre completo', 'Dar a cada ramificación el número de su carbono'], solucion: [1, 0, 3, 2]}),

  // ── Cadena cerrada
  q('qui-ca-09', `${CA}-3`, D, 1, 'La fórmula del ciclohexano es ____.', ['C₆H₁₂', 'C₆H₁₄', 'C₆H₆', 'C₆H₁₀'], 0, [
    'Correcto: un cicloalcano cumple CₙH₂ₙ.',
    'Es la del hexano, de cadena abierta.',
    'Es la del benceno.',
    'Es la del ciclohexeno.',
  ], {formato: 'completamiento'}),
  q('qui-ca-10', `${CA}-3`, PP, 2, 'Los cicloalcanos tienen la misma fórmula general que los ____.', ['alquenos', 'alcanos', 'alquinos', 'aromáticos'], 0, [
    'Correcto: los dos cumplen CₙH₂ₙ.',
    'Los alcanos son CₙH₂ₙ₊₂: dos hidrógenos más.',
    'Los alquinos son CₙH₂ₙ₋₂.',
    'Los aromáticos tienen muchos menos hidrógenos, como el C₆H₆.',
  ], {formato: 'completamiento'}),
  q('qui-ca-11', `${CA}-3`, PP, 1, 'El ciclopentano tiene ____ átomos de hidrógeno.', ['10', '12', '8', '5'], 0, [
    'Correcto: CₙH₂ₙ con n = 5 da C₅H₁₀.',
    'Serían los del pentano, de cadena abierta.',
    'Serían los del ciclopenteno.',
    'Cada carbono del anillo tiene dos hidrógenos.',
  ], {formato: 'completamiento'}),
  q('qui-ca-12', `${CA}-3`, PP, 3, 'Para distinguir el ciclohexano del hex-1-eno se usa agua de bromo porque ____.', ['el hexeno la decolora al reaccionar su enlace doble', 'el ciclohexano la decolora', 'los dos la decoloran igual', 'tienen distinta fórmula molecular'], 0, [
    'Correcto: el bromo se suma al enlace doble y pierde su color.',
    'El ciclohexano solo tiene enlaces simples: no la decolora.',
    'Solo el compuesto con enlace doble la decolora.',
    'Los dos son C₆H₁₂.',
  ], {formato: 'completamiento'}),

  // ── Aromáticos
  q('qui-ca-13', `${CA}-4`, D, 2, 'En el 1,3-dimetilbenceno, los dos grupos metilo están en posición ____.', ['meta', 'orto', 'para', 'alfa'], 0, [
    'Correcto: 1,3 es meta, separados por un carbono.',
    'Orto es 1,2, en carbonos vecinos.',
    'Para es 1,4, en carbonos opuestos.',
    'Alfa no se usa para las posiciones del benceno.',
  ], {formato: 'completamiento'}),
  q('qui-ca-14', `${CA}-4`, PP, 1, 'La fórmula del benceno es ____.', ['C₆H₆', 'C₆H₁₂', 'C₆H₁₄', 'C₆H₁₀'], 0, [
    'Correcto: seis carbonos en anillo, cada uno con un hidrógeno.',
    'Es la del ciclohexano.',
    'Es la del hexano.',
    'Es la del ciclohexeno.',
  ], {formato: 'completamiento'}),
  q('qui-ca-15', `${CA}-4`, PP, 3, 'El benceno tiene reacciones de sustitución y no de adición porque ____.', ['sus electrones π repartidos por el anillo (resonancia) lo hacen muy estable', 'no tiene electrones π', 'sus carbonos son sp³', 'es un alcano'], 0, [
    'Correcto: una adición rompería la resonancia del anillo.',
    'Sí tiene electrones π, pero repartidos por todo el anillo.',
    'Sus carbonos son sp².',
    'Es un hidrocarburo aromático, no un alcano.',
  ], {formato: 'completamiento'}),
  q('qui-ca-16', `${CA}-4`, PP, 1, 'El metilbenceno se conoce comúnmente como ____.', ['tolueno', 'xileno', 'fenol', 'naftaleno'], 0, [
    'Correcto: un grupo metilo unido al benceno.',
    'El xileno tiene dos grupos metilo.',
    'El fenol tiene un grupo –OH, no un metilo.',
    'El naftaleno tiene dos anillos unidos.',
  ], {formato: 'completamiento'}),

  // ── Aplicaciones
  q('qui-ca-17', `${CA}-5`, D, 1, 'El acetileno (etino) se usa para soldar metales porque ____.', ['su combustión produce una llama muy caliente', 'no es inflamable', 'es un alcano muy estable', 'se polimeriza con facilidad'], 0, [
    'Correcto: con oxígeno llega a unos 3000 °C.',
    'Es muy inflamable.',
    'Es un alquino, no un alcano.',
    'Esa propiedad sirve para hacer plásticos, no para soldar.',
  ], {formato: 'completamiento'}),
  q('qui-ca-18', `${CA}-5`, PP, 1, 'El polietileno de las fundas plásticas se obtiene del ____.', ['eteno', 'metano', 'etino', 'benceno'], 0, [
    'Correcto: su enlace doble se abre y las moléculas se unen en cadena.',
    'El metano no tiene enlace doble: no se polimeriza así.',
    'El polietileno viene del etileno, que es el eteno.',
    'El benceno se usa para otros plásticos, no para el polietileno.',
  ], {formato: 'completamiento'}),
  q('qui-ca-19', `${CA}-5`, PP, 1, 'Une cada hidrocarburo con su uso.', ['1b, 2d, 3c, 4a', '1d, 2b, 3c, 4a', '1b, 2d, 3a, 4c', '1c, 2d, 3b, 4a'], 0, [
    'Correcto: metano-gas natural, propano y butano-GLP, eteno-polietileno, etino-soldadura.',
    'El gas de cocina es propano y butano, no metano.',
    'El eteno da el polietileno y el etino se usa para soldar.',
    'El metano no se polimeriza: es el gas natural.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Metano', 'Propano y butano', 'Eteno', 'Etino'], derecha: ['Soldadura', 'Gas natural', 'Polietileno', 'Gas de cocina (GLP)']}, solucion: [1, 3, 2, 0]}),
  q('qui-ca-20', `${CA}-5`, PP, 2, 'Una gasolina de 92 octanos resiste la detonación como una mezcla de ____.', ['92 % de isooctano y 8 % de heptano', '92 % de heptano y 8 % de isooctano', 'hidrocarburos de 92 carbonos', '92 % de etanol'], 0, [
    'Correcto: el isooctano vale 100 y el heptano, 0.',
    'Es al revés: el heptano es el que detona con facilidad.',
    'El número no es la cantidad de carbonos.',
    'El octanaje no mide el etanol.',
  ], {formato: 'completamiento'}),

  // ── Alcoholes y éteres
  q('qui-ox-01', `${OX}-1`, D, 1, 'El grupo funcional de los alcoholes es ____.', ['el hidroxilo (–OH)', 'el formilo (–CHO)', 'el carboxilo (–COOH)', 'un oxígeno entre dos cadenas (R–O–R′)'], 0, [
    'Correcto: un –OH unido a un carbono.',
    'El –CHO es el grupo de los aldehídos.',
    'El –COOH es el grupo de los ácidos carboxílicos.',
    'Ese es el grupo de los éteres.',
  ], {formato: 'completamiento'}),
  q('qui-ox-02', `${OX}-1`, PP, 2, 'El CH₃–CH(OH)–CH₃ se llama ____.', ['propan-2-ol', 'propan-1-ol', 'propanal', 'propanona'], 0, [
    'Correcto: 3 carbonos con el –OH en el carbono 2.',
    'En el propan-1-ol el –OH está en un extremo.',
    'El propanal es un aldehído (–CHO).',
    'La propanona es una cetona (C=O).',
  ], {formato: 'completamiento'}),
  q('qui-ox-03', `${OX}-1`, PP, 3, 'El etanol hierve a 78 °C y el dimetil éter, con la misma fórmula (C₂H₆O), a −24 °C. La diferencia se debe a que ____.', ['el etanol forma puentes de hidrógeno entre sus moléculas', 'el éter tiene más masa', 'el etanol es un hidrocarburo', 'el éter tiene enlaces iónicos'], 0, [
    'Correcto: su –OH forma puentes de hidrógeno, que cuesta más romper.',
    'Tienen la misma fórmula: la misma masa.',
    'El etanol tiene oxígeno: no es un hidrocarburo.',
    'Los dos tienen enlaces covalentes.',
  ], {formato: 'completamiento'}),
  q('qui-ox-04', `${OX}-1`, PP, 2, 'El 2-metilpropan-2-ol es un alcohol ____.', ['terciario', 'primario', 'secundario', 'cuaternario'], 0, [
    'Correcto: el carbono del –OH está unido a otros tres carbonos.',
    'En uno primario, el carbono del –OH se une a un solo carbono.',
    'En uno secundario, se une a otros dos.',
    'No existen alcoholes cuaternarios: ese carbono ya tiene el –OH.',
  ], {formato: 'completamiento'}),

  // ── Carbonilos
  q('qui-ox-05', `${OX}-2`, D, 1, 'La propanona (acetona), CH₃–CO–CH₃, es ____.', ['una cetona', 'un aldehído', 'un ácido carboxílico', 'un éster'], 0, [
    'Correcto: el carbonilo está en un carbono intermedio.',
    'En un aldehído el carbonilo está en el extremo.',
    'Un ácido tiene el grupo –COOH.',
    'Un éster tiene el grupo –COO–.',
  ], {formato: 'completamiento'}),
  q('qui-ox-06', `${OX}-2`, PP, 1, 'El ácido del vinagre es el ____.', ['ácido etanoico (acético)', 'ácido metanoico (fórmico)', 'ácido cítrico', 'ácido clorhídrico'], 0, [
    'Correcto: el vinagre tiene entre 4 y 5 % de ácido acético.',
    'El ácido fórmico está en la picadura de las hormigas.',
    'El ácido cítrico está en los cítricos.',
    'El ácido clorhídrico es inorgánico y está en el estómago.',
  ], {formato: 'completamiento'}),
  q('qui-ox-07', `${OX}-2`, PP, 2, 'Une cada grupo funcional con su familia.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1c, 2d, 3a, 4b'], 0, [
    'Correcto: R–CHO aldehído, R–CO–R′ cetona, R–COOH ácido, R–COO–R′ éster.',
    'El –CHO en el extremo es de los aldehídos, no de las cetonas.',
    'El –COOH es del ácido y el –COO–R′, del éster.',
    'R–CO–R′ es una cetona, no un ácido.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['R–CHO', 'R–CO–R′', 'R–COOH', 'R–COO–R′'], derecha: ['Cetona', 'Éster', 'Aldehído', 'Ácido carboxílico']}, solucion: [2, 0, 3, 1]}),
  q('qui-ox-08', `${OX}-2`, PP, 2, 'Al reaccionar un ácido carboxílico con un alcohol se forman ____.', ['un éster y agua', 'un éter y agua', 'una cetona e hidrógeno', 'un aldehído y oxígeno'], 0, [
    'Correcto: es la esterificación.',
    'Los éteres no salen de esta reacción.',
    'No se forma una cetona.',
    'No se forma un aldehído.',
  ], {formato: 'completamiento'}),

  // ── Aplicaciones de los oxigenados
  q('qui-ox-09', `${OX}-3`, D, 2, 'El alcohol antiséptico se usa al 70 % porque ____.', ['con algo de agua desnaturaliza mejor las proteínas de los microbios y se evapora más lento', 'el de 96 % no mata ningún microbio', 'es más barato que el puro', 'al 70 % ya no es inflamable'], 0, [
    'Correcto: penetra mejor y actúa más tiempo.',
    'El de 96 % también mata microbios, pero peor.',
    'La razón es su eficacia, no el precio.',
    'Al 70 % sigue siendo inflamable.',
  ], {formato: 'completamiento'}),
  q('qui-ox-10', `${OX}-3`, PP, 1, 'El metanol es peligroso en las bebidas adulteradas porque ____.', ['en poca cantidad causa ceguera o la muerte', 'no se mezcla con agua', 'es un ácido fuerte', 'tiene un olor muy fuerte'], 0, [
    'Correcto: el cuerpo lo transforma en sustancias muy tóxicas.',
    'Sí se mezcla con agua, por eso es difícil notarlo.',
    'Es un alcohol, no un ácido.',
    'Su olor se parece al del etanol: por eso engaña.',
  ], {formato: 'completamiento'}),
  q('qui-ox-11', `${OX}-3`, PP, 1, 'El aroma de muchas frutas se debe a ____.', ['los ésteres', 'los éteres', 'los alcanos', 'las aminas'], 0, [
    'Correcto: como el acetato de isoamilo, con olor a plátano.',
    'Los éteres se usaron como anestésicos, no como aromas.',
    'Los alcanos casi no tienen olor agradable.',
    'Las aminas suelen oler mal, como a pescado.',
  ], {formato: 'completamiento'}),
  q('qui-ox-12', `${OX}-3`, PP, 1, 'La gasolina Ecopaís contiene ____ obtenido de la caña de azúcar.', ['etanol', 'metanol', 'metano', 'ácido acético'], 0, [
    'Correcto: es un biocombustible que se mezcla con la gasolina.',
    'El metanol es tóxico y no se obtiene así.',
    'El metano es un gas.',
    'El ácido acético no se usa como combustible.',
  ], {formato: 'completamiento'}),

  // ── Aminas, amidas y nitrilos
  q('qui-ni-01', `${NI}-1`, D, 1, 'El CH₃–NH₂ es ____.', ['una amina primaria', 'una amida', 'un nitrilo', 'una amina secundaria'], 0, [
    'Correcto: es la metilamina, con un hidrógeno del NH₃ reemplazado.',
    'Una amida tiene el grupo –CO–NH₂.',
    'Un nitrilo tiene el grupo –C≡N.',
    'En una secundaria hay dos cadenas unidas al nitrógeno.',
  ], {formato: 'completamiento'}),
  q('qui-ni-02', `${NI}-1`, D, 1, 'El grupo funcional de los nitrilos es ____.', ['–C≡N', '–NH₂', '–CO–NH₂', '–NO₂'], 0, [
    'Correcto: un carbono con triple enlace al nitrógeno.',
    'Es el grupo de las aminas.',
    'Es el grupo de las amidas.',
    'Es el grupo nitro, no el nitrilo.',
  ], {formato: 'completamiento'}),
  q('qui-ni-03', `${NI}-1`, PP, 2, 'La (CH₃)₂NH es una amina ____.', ['secundaria', 'primaria', 'terciaria', 'cuaternaria'], 0, [
    'Correcto: dos grupos metilo en el nitrógeno.',
    'Una primaria tiene un solo grupo en el nitrógeno.',
    'Una terciaria tiene tres grupos y ningún hidrógeno en el nitrógeno.',
    'Aquí el nitrógeno tiene solo dos grupos.',
  ], {formato: 'completamiento'}),
  q('qui-ni-04', `${NI}-1`, PP, 2, 'La amida que viene del ácido etanoico se llama ____.', ['etanamida', 'etilamina', 'etanonitrilo', 'etanoato de amonio'], 0, [
    'Correcto: el -oico del ácido cambia por -amida.',
    'La etilamina es una amina.',
    'El etanonitrilo es un nitrilo.',
    'Es una sal, no una amida.',
  ], {formato: 'completamiento'}),
  q('qui-ni-05', `${NI}-1`, PP, 2, 'Une cada grupo funcional con su familia.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: R–NH₂ amina, R–CO–NH₂ amida, R–C≡N nitrilo.',
    'El –NH₂ solo es una amina; con el carbonilo es amida.',
    'El –CO–NH₂ es una amida, no un nitrilo.',
    'El –NH₂ solo no es un nitrilo.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['R–NH₂', 'R–CO–NH₂', 'R–C≡N'], derecha: ['Amida', 'Nitrilo', 'Amina']}, solucion: [2, 0, 1]}),
  q('qui-ni-06', `${NI}-1`, PP, 1, 'La urea, (NH₂)₂CO, pertenece a la familia de las ____.', ['amidas', 'aminas', 'nitrilos', 'cetonas'], 0, [
    'Correcto: tiene un carbonilo unido a dos grupos –NH₂.',
    'Las aminas no tienen carbonilo.',
    'No tiene el grupo –C≡N.',
    'En una cetona el carbonilo está unido a dos carbonos.',
  ], {formato: 'completamiento'}),

  // ── Aplicaciones de los nitrogenados
  q('qui-ni-07', `${NI}-2`, D, 1, 'El enlace que une a los aminoácidos en las proteínas es un enlace ____.', ['amida (peptídico)', 'éster', 'éter', 'glucosídico'], 0, [
    'Correcto: se forma entre el –COOH de uno y el –NH₂ del otro.',
    'Los ésteres unen ácidos con alcoholes, como en las grasas.',
    'Los éteres tienen un oxígeno entre dos cadenas.',
    'El glucosídico une azúcares.',
  ], {formato: 'completamiento'}),
  q('qui-ni-08', `${NI}-2`, PP, 1, 'El nailon es una ____.', ['poliamida', 'poliéster', 'polietileno', 'proteína natural'], 0, [
    'Correcto: sus unidades se unen con enlaces amida.',
    'El poliéster se une con enlaces éster.',
    'El polietileno es un hidrocarburo, sin nitrógeno.',
    'Es una fibra sintética, aunque se parece a las proteínas.',
  ], {formato: 'completamiento'}),
  q('qui-ni-09', `${NI}-2`, PP, 1, 'En el campo, la urea se usa como ____.', ['fertilizante nitrogenado', 'insecticida', 'combustible', 'herbicida'], 0, [
    'Correcto: aporta el nitrógeno que necesitan las plantas.',
    'No mata insectos.',
    'No se usa como combustible.',
    'No elimina malezas.',
  ], {formato: 'completamiento'}),
  q('qui-ni-10', `${NI}-2`, PP, 2, 'Las aminas tienen carácter básico porque ____.', ['su nitrógeno tiene un par de electrones libre que acepta H⁺, como el amoníaco', 'tienen grupos OH⁻ en su molécula', 'tienen un grupo –COOH', 'no tienen hidrógeno'], 0, [
    'Correcto: al aceptar H⁺ se comportan como bases.',
    'Las aminas no tienen grupos OH⁻.',
    'El –COOH es un grupo ácido.',
    'Muchas aminas sí tienen hidrógenos.',
  ], {formato: 'completamiento'}),
  q('qui-ni-11', `${NI}-2`, PP, 2, 'El paracetamol contiene un grupo amida, es decir, el grupo ____.', ['–CO–NH–', '–C≡N', '–NO₂', '–COOH'], 0, [
    'Correcto: un carbonilo unido a un nitrógeno.',
    'Es el grupo nitrilo.',
    'Es el grupo nitro.',
    'Es el grupo carboxilo de los ácidos.',
  ], {formato: 'completamiento'}),

  // ── Isómeros
  q('qui-is-01', `${IS}-1`, D, 2, 'El etanol y el dimetil éter (los dos C₂H₆O) son isómeros de ____.', ['función', 'cadena', 'posición', 'geometría'], 0, [
    'Correcto: uno es un alcohol y el otro un éter.',
    'El esqueleto de carbonos no es lo que cambia.',
    'No es el mismo grupo en otro lugar: son grupos distintos.',
    'La isomería geométrica necesita un doble enlace o un anillo.',
  ], {formato: 'completamiento'}),
  q('qui-is-02', `${IS}-1`, D, 1, 'El butano y el metilpropano (los dos C₄H₁₀) son isómeros de ____.', ['cadena', 'función', 'posición', 'geometría'], 0, [
    'Correcto: uno tiene cadena lineal y el otro ramificada.',
    'Los dos son alcanos: no cambia el grupo funcional.',
    'No tienen grupo funcional que cambie de lugar.',
    'No tienen doble enlace.',
  ], {formato: 'completamiento'}),
  q('qui-is-03', `${IS}-1`, D, 2, 'Para que una molécula tenga isomería óptica necesita ____.', ['un carbono unido a cuatro grupos distintos', 'un doble enlace', 'un anillo de benceno', 'un grupo –OH'], 0, [
    'Correcto: ese carbono quiral da dos formas que son imagen especular.',
    'El doble enlace da isomería geométrica.',
    'El benceno no da isomería óptica por sí solo.',
    'El –OH no basta; hace falta el carbono con cuatro grupos distintos.',
  ], {formato: 'completamiento'}),
  q('qui-is-04', `${IS}-1`, PP, 1, 'El propan-1-ol y el propan-2-ol son isómeros de ____.', ['posición', 'función', 'cadena', 'geometría'], 0, [
    'Correcto: el –OH cambia de carbono.',
    'Los dos son alcoholes.',
    'Los dos tienen la misma cadena de 3 carbonos.',
    'No tienen doble enlace.',
  ], {formato: 'completamiento'}),
  q('qui-is-05', `${IS}-1`, PP, 2, 'En el cis-but-2-eno, los dos grupos CH₃ están ____.', ['del mismo lado del enlace doble', 'en lados opuestos del enlace doble', 'en el mismo carbono', 'girando libremente'], 0, [
    'Correcto: cis significa «del mismo lado».',
    'Eso es la forma trans.',
    'Cada CH₃ está en un carbono distinto.',
    'El enlace doble no deja girar.',
  ], {formato: 'completamiento'}),
  q('qui-is-06', `${IS}-1`, PP, 2, '¿Cuáles pares son isómeros entre sí?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: los tres pares tienen la misma fórmula (C₄H₁₀, C₂H₆O y C₃H₆O).',
    'El metano (CH₄) y el etano (C₂H₆) tienen fórmulas distintas.',
    'El metano y el etano no son isómeros.',
    'El metano y el etano no son isómeros, y faltan los pares 2 y 4.',
  ], {formato: 'seleccion', elementos: ['Butano y metilpropano', 'Etanol y dimetil éter', 'Metano y etano', 'Propanal y propanona'], solucion: [0, 1, 3]}),
  q('qui-is-07', `${IS}-1`, PP, 2, 'Une cada par de compuestos con su clase de isomería.', ['1c, 2a, 3d, 4b', '1a, 2c, 3d, 4b', '1c, 2a, 3b, 4d', '1d, 2a, 3c, 4b'], 0, [
    'Correcto: cadena, posición, función y geométrica.',
    'El butano y el metilpropano difieren en la cadena, no en la posición.',
    'Etanol y dimetil éter son de función; cis y trans, geométricos.',
    'El butano y el metilpropano no cambian de grupo funcional.',
  ], {
    formato: 'emparejamiento',
    elementos: {izquierda: ['Butano y metilpropano', 'Propan-1-ol y propan-2-ol', 'Etanol y dimetil éter', 'cis- y trans-but-2-eno'], derecha: ['De posición', 'Geométrica', 'De cadena', 'De función']},
    solucion: [2, 0, 3, 1],
  }),
  q('qui-is-08', `${IS}-1`, PP, 3, '¿Cuántos isómeros estructurales tiene el pentano (C₅H₁₂)?', ['3', '2', '4', '5'], 0, [
    'Correcto: pentano, metilbutano y dimetilpropano.',
    'Falta el dimetilpropano, con dos ramificaciones en el mismo carbono.',
    'Con 5 carbonos solo se forman 3 esqueletos distintos; los demás se repiten con otro dibujo.',
    'Solo hay 3: la cadena lineal, una ramificación y dos ramificaciones.',
  ]),
  q('qui-is-09', `${IS}-1`, PP, 2, 'Dos isómeros ópticos (enantiómeros) se diferencian en que ____.', ['desvían la luz polarizada en sentidos opuestos', 'tienen distinta fórmula molecular', 'uno tiene doble enlace y el otro no', 'tienen distinto grupo funcional'], 0, [
    'Correcto: uno la desvía a la derecha y el otro a la izquierda.',
    'Los isómeros siempre tienen la misma fórmula.',
    'Tienen los mismos enlaces.',
    'Tienen el mismo grupo funcional.',
  ], {formato: 'completamiento'}),
  q('qui-is-10', `${IS}-1`, PP, 1, 'La isomería geométrica (cis-trans) aparece en compuestos con ____.', ['un doble enlace o un anillo que impide el giro', 'solo enlaces simples en cadena abierta', 'un carbono con cuatro grupos distintos', 'un grupo amina'], 0, [
    'Correcto: los grupos quedan fijos a un lado o al otro.',
    'Los enlaces simples giran: los grupos no quedan fijos.',
    'Eso da isomería óptica.',
    'El grupo amina no la produce.',
  ], {formato: 'completamiento'}),
];
