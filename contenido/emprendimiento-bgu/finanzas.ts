import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Planificación y control financiero» (ficha 4.2.1, pág. 6).
// Cada cálculo se revisó dos veces.

export const LECCIONES_FINANZAS: Record<string, TemaAbierto> = {
  'emp-generalidades': {
    abierto: true,
    minutos: {1: 9, 2: 9, 3: 10, 4: 9, 5: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un emprendimiento no crece solo: forma parte de un ecosistema, una red de personas e instituciones que lo apoyan, lo financian, le compran o lo regulan. Conocer a cada actor ayuda al emprendedor a buscar el apoyo adecuado.'},
        {
          tipo: 'puntos',
          titulo: 'Actores del ecosistema emprendedor',
          puntos: [
            'Emprendedores: personas que crean un negocio o un proyecto para resolver un problema.',
            'Inversionistas: aportan dinero, como los inversionistas ángel y los fondos de capital de riesgo.',
            'Incubadoras y aceleradoras: acompañan y forman a los emprendimientos en sus primeras etapas.',
            'Universidades: generan conocimiento, talento e innovación.',
            'Gobierno: crea leyes, incentivos y programas de apoyo.',
            'Instituciones financieras: bancos y cooperativas que ofrecen crédito.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Incubadora y aceleradora',
          columnas: ['Incubadora', 'Aceleradora'],
          filas: [
            {aspecto: 'Etapa del emprendimiento', a: 'Idea o negocio muy nuevo.', b: 'Negocio que ya funciona y quiere crecer.'},
            {aspecto: 'Duración', a: 'Varios meses o años.', b: 'Un programa intensivo de pocos meses.'},
            {aspecto: 'Apoyo', a: 'Espacio, formación y asesoría.', b: 'Mentoría, contactos e inversión.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una heladería artesanal',
          situacion: 'Ana quiere abrir una heladería con frutas de la Sierra. Consigue un crédito en una cooperativa, recibe asesoría en la incubadora de una universidad y se registra en el SRI. ¿Qué actores del ecosistema intervienen?',
          explicacion: 'Emprendedora: Ana, que crea el negocio. Institución financiera: la cooperativa que le presta. Universidad e incubadora: le dan formación y asesoría. Gobierno: el SRI, que regula su actividad tributaria.',
        },
        {tipo: 'clave', texto: 'Ecosistema emprendedor: emprendedores, inversionistas, incubadoras y aceleradoras, universidades, gobierno e instituciones financieras. La incubadora apoya ideas nuevas; la aceleradora, negocios que quieren crecer.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Para saber si un emprendimiento gana o pierde, hay que manejar algunos conceptos básicos. La regla central es simple: utilidad = ingresos − egresos. Si el resultado es negativo, hay pérdida.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Capital: los recursos, en dinero y bienes, que se invierten para iniciar o mantener el negocio.',
            'Ingresos: el dinero que entra, sobre todo por las ventas.',
            'Egresos: el dinero que sale para pagar costos y gastos.',
            'Utilidad neta: lo que queda después de restar todos los egresos e impuestos; si es negativa, es pérdida.',
            'Proyecciones: estimaciones de los ingresos y egresos futuros.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Utilidad y pérdida',
          columnas: ['Utilidad', 'Pérdida'],
          filas: [
            {aspecto: 'Cuándo ocurre', a: 'Los ingresos superan a los egresos.', b: 'Los egresos superan a los ingresos.'},
            {aspecto: 'Resultado', a: 'Positivo.', b: 'Negativo.'},
            {aspecto: 'Ejemplo', a: '$5 000 − $3 800 = $1 200.', b: '$3 000 − $3 500 = −$500.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El mes de una panadería',
          situacion: 'En un mes, una panadería vende $4 200. Paga $1 800 en harina e insumos, $900 en sueldos, $400 de arriendo y $300 de servicios. ¿Cuál es su utilidad antes de impuestos?',
          explicacion: 'Egresos: 1 800 + 900 + 400 + 300 = $3 400. Utilidad: 4 200 − 3 400 = $800. Lectura: es positiva, así que el mes dejó ganancia; sobre ella se calculan los impuestos para llegar a la utilidad neta.',
        },
        {tipo: 'clave', texto: 'Utilidad = ingresos − egresos; si es negativa, es pérdida. Capital: lo invertido. Utilidad neta: lo que queda tras costos, gastos e impuestos. Proyecciones: estimaciones futuras.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los costos son lo que se gasta para producir el bien o prestar el servicio. Se clasifican de dos formas: según cambian con la producción (fijos o variables) y según se pueden asignar a cada producto (directos o indirectos).'},
        {
          tipo: 'puntos',
          titulo: 'Los cuatro tipos',
          puntos: [
            'Costo fijo: no cambia con la cantidad producida, como el arriendo del local.',
            'Costo variable: sube o baja con la cantidad producida, como la materia prima.',
            'Costo directo: se asigna con claridad a un producto, como la tela de una camisa.',
            'Costo indirecto: se comparte entre varios productos, como la luz del taller.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Costo fijo y costo variable',
          columnas: ['Costo fijo', 'Costo variable'],
          filas: [
            {aspecto: 'Si se produce más', a: 'Se mantiene igual.', b: 'Aumenta.'},
            {aspecto: 'Si no se produce nada', a: 'Igual se paga.', b: 'Es cero.'},
            {aspecto: 'Ejemplo', a: 'El arriendo del local.', b: 'La harina de una panadería.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El costo de 100 camisetas',
          situacion: 'Un taller paga $600 de arriendo al mes y gasta $4 en tela e hilo por camiseta. ¿Cuánto cuesta producir 100 camisetas en un mes?',
          explicacion: 'Costo fijo: $600, se produzca o no. Costo variable: 100 × $4 = $400. Costo total: 600 + 400 = $1 000. Costo por camiseta: 1 000 ÷ 100 = $10.',
        },
        {tipo: 'clave', texto: 'Costo fijo: no cambia con la producción. Variable: cambia con ella. Directo: se asigna a un producto. Indirecto: se reparte entre varios. Costo total = fijo + variable.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Los gastos son los desembolsos para administrar y vender, no para producir. También se clasifican en fijos o variables, y en operacionales o no operacionales según tengan relación con la actividad principal del negocio.'},
        {
          tipo: 'puntos',
          titulo: 'Los tipos de gastos',
          puntos: [
            'Gasto fijo: se paga igual cada mes, como el sueldo de la contadora.',
            'Gasto variable: cambia según las ventas, como las comisiones de los vendedores.',
            'Gasto operacional: es parte del giro del negocio, como la publicidad o el arriendo de la oficina.',
            'Gasto no operacional: ajeno a la actividad principal, como los intereses de un préstamo o una multa.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Costo y gasto',
          columnas: ['Costo', 'Gasto'],
          filas: [
            {aspecto: 'Para qué sirve', a: 'Producir el bien o el servicio.', b: 'Administrar y vender.'},
            {aspecto: 'En una panadería', a: 'La harina y el sueldo del panadero.', b: 'La publicidad y el sueldo de la cajera.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Los gastos de una tienda',
          situacion: 'Una tienda paga un sueldo fijo a su administrador, comisiones del 5 % a sus vendedores y los intereses de un préstamo. ¿Cómo se clasifica cada gasto?',
          explicacion: 'Sueldo del administrador: gasto fijo y operacional. Comisiones: gasto variable y operacional, porque suben con las ventas. Intereses del préstamo: gasto no operacional, porque vienen del financiamiento y no de la actividad de vender.',
        },
        {tipo: 'clave', texto: 'Gastos: para administrar y vender. Fijos o variables según cambien con las ventas; operacionales si son parte del giro del negocio y no operacionales si no lo son, como los intereses o las multas.'},
      ],
      5: [
        {tipo: 'texto', texto: 'Para decidir bien hay dos costos que confunden. El costo hundido es dinero ya gastado que no se puede recuperar: no debe influir en la decisión. El costo de oportunidad es lo que se deja de ganar por no elegir la mejor alternativa.'},
        {
          tipo: 'comparacion',
          titulo: 'Costo hundido y costo de oportunidad',
          columnas: ['Costo hundido', 'Costo de oportunidad'],
          filas: [
            {aspecto: 'Cuándo ocurre', a: 'Ya ocurrió: es pasado.', b: 'Al elegir: mira al futuro.'},
            {aspecto: 'En una decisión', a: 'No debe influir.', b: 'Sí debe considerarse.'},
            {aspecto: 'Ejemplo', a: 'Un estudio de mercado ya pagado.', b: 'El sueldo que se deja de ganar al emprender.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Ideas clave',
          puntos: [
            'Costo hundido: gasto pasado e irrecuperable; no cambia por lo que se decida ahora.',
            'Falacia del costo hundido: seguir con un mal proyecto solo porque ya se invirtió en él.',
            'Costo de oportunidad: el valor de la mejor alternativa a la que se renuncia.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Dejar el empleo para emprender',
          situacion: 'Luis gana $900 al mes como empleado. Deja el trabajo para atender su propio negocio, que le deja $700 al mes. ¿Cuál es su costo de oportunidad y qué conviene?',
          explicacion: 'Costo de oportunidad: los $900 del sueldo al que renuncia. Comparación: el negocio le deja $700, $200 menos de lo que ganaba. Decisión: solo conviene si espera que el negocio crezca y supere pronto ese valor.',
        },
        {tipo: 'clave', texto: 'Costo hundido: ya gastado e irrecuperable; no debe influir en la decisión. Costo de oportunidad: lo que se deja de ganar por no elegir la mejor alternativa; sí debe considerarse.'},
      ],
    },
  },

  'emp-contabilidad': {
    abierto: true,
    minutos: {1: 9, 2: 10, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La contabilidad registra lo que el negocio tiene, lo que debe y lo que pertenece a sus dueños. Todo se resume en la ecuación contable: activo = pasivo + patrimonio.'},
        {
          tipo: 'puntos',
          titulo: 'Los tres componentes',
          puntos: [
            'Activo: los bienes y derechos del negocio, como el dinero, la mercadería o las máquinas.',
            'Pasivo: las deudas con terceros, como un préstamo o lo que se debe a los proveedores.',
            'Patrimonio: lo que pertenece a los dueños: su aporte más las utilidades acumuladas.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Activo y pasivo',
          columnas: ['Activo', 'Pasivo'],
          filas: [
            {aspecto: 'Qué representa', a: 'Lo que el negocio tiene o le deben.', b: 'Lo que el negocio debe a otros.'},
            {aspecto: 'Ejemplos', a: 'Caja, bancos, inventarios y vehículos.', b: 'Préstamos bancarios y cuentas por pagar.'},
            {aspecto: 'Lugar en el balance', a: 'El lado izquierdo.', b: 'El lado derecho, junto al patrimonio.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La ecuación contable',
          situacion: 'Una tienda tiene $3 000 en mercadería, $1 500 en el banco y una refrigeradora de $2 500. Debe $2 000 a un proveedor. ¿Cuál es su patrimonio?',
          explicacion: 'Activo: 3 000 + 1 500 + 2 500 = $7 000. Pasivo: $2 000. Patrimonio: 7 000 − 2 000 = $5 000. Comprobación: 7 000 = 2 000 + 5 000.',
        },
        {tipo: 'clave', texto: 'Activo = pasivo + patrimonio. Activo: lo que se tiene. Pasivo: lo que se debe a terceros. Patrimonio: lo que es de los dueños.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Cada movimiento del negocio se registra en una cuenta. Las cuentas se agrupan según el componente al que pertenecen, activo, pasivo o patrimonio, y con ellas se arma el balance.'},
        {
          tipo: 'puntos',
          titulo: 'Cuentas de activo',
          puntos: [
            'Caja: el dinero en efectivo del negocio.',
            'Bancos: el dinero depositado en cuentas bancarias.',
            'Cuentas por cobrar: lo que los clientes deben al negocio.',
            'Inventarios: la mercadería o los materiales disponibles.',
            'Activos fijos: bienes de uso duradero, como máquinas, vehículos o el local.',
            'Depreciación: la pérdida de valor de los activos fijos por el uso y el tiempo.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Cuentas de pasivo y patrimonio',
          puntos: [
            'Cuentas por pagar: lo que el negocio debe a sus proveedores.',
            'Préstamos bancarios: lo que el negocio debe a un banco o a una cooperativa.',
            'Capital: el aporte de los dueños; forma parte del patrimonio.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Por cobrar y por pagar',
          columnas: ['Cuentas por cobrar', 'Cuentas por pagar'],
          filas: [
            {aspecto: 'Quién debe', a: 'El cliente al negocio.', b: 'El negocio al proveedor.'},
            {aspecto: 'Componente', a: 'Activo.', b: 'Pasivo.'},
            {aspecto: 'Ejemplo', a: 'Una venta a crédito de 30 días.', b: 'Una compra de mercadería a crédito.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La depreciación de una máquina',
          situacion: 'Un taller compra una máquina de $6 000 que durará 5 años y no tendrá valor al final. ¿Cuánto se deprecia cada año con el método de línea recta?',
          explicacion: 'Fórmula: depreciación anual = valor ÷ años de vida útil. Cálculo: 6 000 ÷ 5 = $1 200 por año. Efecto: cada año la máquina vale $1 200 menos en los libros, y ese valor se registra como gasto.',
        },
        {tipo: 'clave', texto: 'Activo: caja, bancos, cuentas por cobrar, inventarios y activos fijos (que se deprecian). Pasivo: cuentas por pagar y préstamos. Patrimonio: capital. Depreciación en línea recta = valor ÷ años de vida útil.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los estados financieros resumen la situación y los resultados del negocio. Sirven al dueño para decidir, al banco para prestar y al SRI para controlar los impuestos.'},
        {
          tipo: 'puntos',
          titulo: 'Los cuatro estados financieros',
          puntos: [
            'Balance general: muestra el activo, el pasivo y el patrimonio en una fecha determinada.',
            'Estado de resultados: muestra los ingresos, costos y gastos de un período y si hubo utilidad o pérdida.',
            'Flujo de efectivo: muestra cuánto dinero entró y salió en un período.',
            'Cambios en el patrimonio: muestra cómo varió lo que pertenece a los dueños.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Balance general y estado de resultados',
          columnas: ['Balance general', 'Estado de resultados'],
          filas: [
            {aspecto: 'Qué muestra', a: 'La situación: lo que se tiene y lo que se debe.', b: 'El desempeño: si se ganó o se perdió.'},
            {aspecto: 'Tiempo', a: 'Una fecha precisa, como el 31 de diciembre.', b: 'Un período, como un mes o un año.'},
            {aspecto: 'Pregunta que responde', a: '¿Cuánto vale el negocio hoy?', b: '¿Cuánto ganó en el período?'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Ganancia sin dinero',
          situacion: 'Un negocio muestra $2 000 de utilidad en su estado de resultados, pero no tiene dinero para pagar los sueldos. ¿Cómo puede pasar?',
          explicacion: 'Causa: vendió mucho a crédito y aún no cobra; la utilidad está registrada, pero el dinero no ha entrado. Estado que lo muestra: el flujo de efectivo, que registra solo el dinero que entra y sale. Lección: hay que mirar los dos estados, no solo la utilidad.',
        },
        {tipo: 'clave', texto: 'Balance general: situación en una fecha (activo, pasivo y patrimonio). Estado de resultados: utilidad o pérdida de un período. Flujo de efectivo: entradas y salidas de dinero. Cambios en el patrimonio: cómo varía lo de los dueños.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const GE = 'emp-generalidades';
const CO = 'emp-contabilidad';

export const PREGUNTAS_FINANZAS: Pregunta[] = [
  // ── Ecosistema emprendedor
  q('emp-ge-01', `${GE}-1`, D, 1, 'Una organización que acompaña a negocios nuevos con espacio, formación y asesoría es ____.', ['una incubadora', 'una aceleradora', 'un banco', 'el SRI'], 0, [
    'Correcto: apoya a los emprendimientos en sus primeras etapas.',
    'La aceleradora trabaja con negocios que ya funcionan y quieren crecer.',
    'El banco ofrece crédito, no formación.',
    'El SRI administra los impuestos.',
  ], {formato: 'completamiento'}),
  q('emp-ge-02', `${GE}-1`, PP, 1, 'Los inversionistas ángel ____.', ['aportan su propio dinero a emprendimientos que empiezan', 'regulan los impuestos', 'prestan solo con garantía hipotecaria', 'compran acciones solo en la bolsa de valores'], 0, [
    'Correcto: a cambio suelen recibir una parte del negocio.',
    'Eso lo hace el Estado.',
    'Eso describe a un banco.',
    'Invierten directamente en emprendimientos nuevos.',
  ], {formato: 'completamiento'}),
  q('emp-ge-03', `${GE}-1`, PP, 1, '¿Cuáles son actores del ecosistema emprendedor?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: las incubadoras, el gobierno y los inversionistas.',
    'Los fenómenos naturales no son actores del ecosistema.',
    'Los fenómenos naturales no son actores del ecosistema.',
    'Los fenómenos naturales no son actores y faltan el gobierno y los inversionistas.',
  ], {formato: 'seleccion', elementos: ['Las incubadoras', 'El gobierno', 'Los fenómenos naturales', 'Los inversionistas'], solucion: [0, 1, 3]}),
  q('emp-ge-04', `${GE}-1`, PP, 2, 'Une cada actor con su función en el ecosistema.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: gobierno-leyes e incentivos, universidad-conocimiento, cooperativa-crédito.',
    'El gobierno no genera el talento: crea leyes e incentivos.',
    'El gobierno no ofrece crédito como una cooperativa.',
    'La universidad no ofrece crédito.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Gobierno', 'Universidad', 'Cooperativa'], derecha: ['Ofrece crédito', 'Crea leyes e incentivos', 'Genera conocimiento y talento']}, solucion: [1, 2, 0]}),

  // ── Conceptos financieros
  q('emp-ge-05', `${GE}-2`, D, 1, 'Si un emprendimiento tiene ingresos de $5 000 y egresos de $5 600, obtiene ____.', ['una pérdida de $600', 'una utilidad de $600', 'una utilidad de $10 600', 'una pérdida de $5 000'], 0, [
    'Correcto: 5 000 − 5 600 = −600.',
    'Los egresos son mayores: es pérdida.',
    'Sería sumar en lugar de restar.',
    'La pérdida es la diferencia, no los ingresos.',
  ], {formato: 'completamiento'}),
  q('emp-ge-06', `${GE}-2`, PP, 1, 'La utilidad neta es lo que queda ____.', ['después de restar todos los costos, gastos e impuestos', 'antes de pagar los costos', 'del capital inicial', 'de las ventas al contado'], 0, [
    'Correcto: es el resultado final del período.',
    'Antes de los costos no se sabe si hay ganancia.',
    'El capital es lo que se invierte.',
    'Las ventas son ingresos, no utilidad.',
  ], {formato: 'completamiento'}),
  q('emp-ge-07', `${GE}-2`, PP, 1, 'Una panadería vende $4 200 en un mes y sus egresos son $3 400. Su utilidad es de ____.', ['$800', '$7 600', '$3 400', '$4 200'], 0, [
    'Correcto: 4 200 − 3 400 = $800.',
    'Sería sumar ingresos y egresos.',
    'Son los egresos.',
    'Son los ingresos.',
  ], {formato: 'completamiento'}),
  q('emp-ge-08', `${GE}-2`, PP, 1, 'El dinero y los bienes que se invierten para iniciar un negocio se llaman ____.', ['capital', 'ingresos', 'utilidad', 'egresos'], 0, [
    'Correcto: es la inversión de los dueños.',
    'Los ingresos son lo que entra por ventas.',
    'La utilidad es la ganancia.',
    'Los egresos son las salidas de dinero.',
  ], {formato: 'completamiento'}),

  // ── Costos
  q('emp-ge-09', `${GE}-3`, D, 1, 'El arriendo del local, que se paga igual aunque no se produzca nada, es un costo ____.', ['fijo', 'variable', 'directo', 'hundido'], 0, [
    'Correcto: no cambia con la producción.',
    'El variable cambia con la cantidad producida.',
    'El directo se asigna a un producto concreto.',
    'El hundido es un gasto pasado irrecuperable.',
  ], {formato: 'completamiento'}),
  q('emp-ge-10', `${GE}-3`, PP, 2, 'Un taller paga $600 de arriendo y $4 de materiales por camiseta. Producir 100 camisetas le cuesta en total ____.', ['$1 000', '$604', '$400', '$2 400'], 0, [
    'Correcto: 600 + 100 × 4 = $1 000.',
    'Faltó multiplicar los $4 por 100 camisetas.',
    'Falta el costo fijo de $600.',
    'Sería multiplicar 600 × 4.',
  ], {formato: 'completamiento'}),
  q('emp-ge-11', `${GE}-3`, PP, 1, 'La luz eléctrica de un taller que hace varios productos es un costo ____.', ['indirecto', 'directo', 'hundido', 'de oportunidad'], 0, [
    'Correcto: se comparte entre varios productos.',
    'No se puede asignar con claridad a un solo producto.',
    'Es un costo actual, no pasado.',
    'No es un beneficio al que se renuncia.',
  ], {formato: 'completamiento'}),
  q('emp-ge-12', `${GE}-3`, PP, 2, '¿Cuáles son costos variables en una panadería?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: harina, levadura y empaques aumentan con cada pan.',
    'El arriendo es un costo fijo.',
    'El arriendo es un costo fijo.',
    'El arriendo es fijo y faltan la levadura y los empaques.',
  ], {formato: 'seleccion', elementos: ['La harina', 'El arriendo del local', 'La levadura', 'Los empaques de cada pan'], solucion: [0, 2, 3]}),

  // ── Gastos
  q('emp-ge-13', `${GE}-4`, PP, 1, 'Las comisiones que gana un vendedor por cada venta son un gasto ____.', ['variable', 'fijo', 'no operacional', 'hundido'], 0, [
    'Correcto: suben con las ventas.',
    'No se pagan igual cada mes.',
    'Son parte de la actividad de vender: son operacionales.',
    'No son un gasto pasado irrecuperable.',
  ], {formato: 'completamiento'}),
  q('emp-ge-14', `${GE}-4`, PP, 2, 'Los intereses que paga un negocio por un préstamo son un gasto ____.', ['no operacional', 'operacional de ventas', 'de producción', 'de inventario'], 0, [
    'Correcto: vienen del financiamiento, no de la actividad principal.',
    'No se relacionan con vender.',
    'No son parte de producir.',
    'No son mercadería.',
  ], {formato: 'completamiento'}),
  q('emp-ge-15', `${GE}-4`, PP, 2, 'La diferencia entre costo y gasto es que el costo ____.', ['se usa para producir y el gasto para administrar y vender', 'es siempre mayor', 'se paga una sola vez', 'no se registra'], 0, [
    'Correcto: por su destino.',
    'No depende del monto.',
    'Puede repetirse cada mes.',
    'Los dos se registran.',
  ], {formato: 'completamiento'}),

  // ── Costo hundido y de oportunidad
  q('emp-ge-16', `${GE}-5`, PP, 1, 'Un estudio de mercado ya pagado, que no se puede recuperar, es un costo ____.', ['hundido', 'de oportunidad', 'variable', 'directo'], 0, [
    'Correcto: ya ocurrió y no debe influir en la decisión.',
    'El de oportunidad es lo que se deja de ganar.',
    'No cambia con la producción.',
    'No se asigna a un producto.',
  ], {formato: 'completamiento'}),
  q('emp-ge-17', `${GE}-5`, PP, 2, 'Luis deja un empleo de $900 al mes para emprender. Su costo de oportunidad es ____.', ['$900 al mes', '$0', 'lo que gane su negocio', 'el capital que invierte'], 0, [
    'Correcto: es el sueldo al que renuncia.',
    'Sí renuncia a algo.',
    'Eso es su nuevo ingreso.',
    'El capital es una inversión, no lo que deja de ganar.',
  ], {formato: 'completamiento'}),
  q('emp-ge-18', `${GE}-5`, PP, 2, 'Seguir invirtiendo en un mal proyecto solo porque ya se gastó mucho en él es ____.', ['la falacia del costo hundido', 'una buena decisión financiera', 'el costo de oportunidad', 'un costo variable'], 0, [
    'Correcto: lo pasado no debe decidir el futuro.',
    'Es un error frecuente.',
    'El costo de oportunidad mira lo que se deja de ganar.',
    'No es un tipo de costo de producción.',
  ], {formato: 'completamiento'}),

  // ── Activo, pasivo y patrimonio
  q('emp-co-01', `${CO}-1`, D, 1, 'La ecuación contable es ____.', ['activo = pasivo + patrimonio', 'pasivo = activo + patrimonio', 'patrimonio = activo + pasivo', 'activo = ingresos − egresos'], 0, [
    'Correcto: lo que se tiene se financia con deudas y con aportes de los dueños.',
    'El pasivo es menor o igual que el activo.',
    'El patrimonio es activo menos pasivo.',
    'Eso se parece a la utilidad, no a la ecuación contable.',
  ], {formato: 'completamiento'}),
  q('emp-co-02', `${CO}-1`, PP, 1, 'Una tienda tiene activos por $7 000 y pasivos por $2 000. Su patrimonio es de ____.', ['$5 000', '$9 000', '$2 000', '$7 000'], 0, [
    'Correcto: 7 000 − 2 000 = $5 000.',
    'Sería sumar activo y pasivo.',
    'Es el pasivo.',
    'Es el activo.',
  ], {formato: 'completamiento'}),
  q('emp-co-03', `${CO}-1`, PP, 1, 'Un préstamo bancario que el negocio debe pagar forma parte del ____.', ['pasivo', 'activo', 'patrimonio', 'ingreso'], 0, [
    'Correcto: es una deuda con terceros.',
    'El activo es lo que se tiene.',
    'El patrimonio es lo de los dueños.',
    'No es un ingreso.',
  ], {formato: 'completamiento'}),
  q('emp-co-04', `${CO}-1`, PP, 2, 'Une cada componente con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: activo-lo que se tiene, pasivo-lo que se debe, patrimonio-lo de los dueños.',
    'El activo no es lo que se debe.',
    'El activo no pertenece solo a los dueños.',
    'El pasivo no es lo de los dueños.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Activo', 'Pasivo', 'Patrimonio'], derecha: ['Lo que pertenece a los dueños', 'Lo que el negocio tiene', 'Lo que el negocio debe a terceros']}, solucion: [1, 2, 0]}),

  // ── Cuentas contables
  q('emp-co-05', `${CO}-2`, D, 1, 'Lo que los clientes le deben al negocio se registra en la cuenta ____.', ['cuentas por cobrar', 'cuentas por pagar', 'capital', 'préstamos bancarios'], 0, [
    'Correcto: es un derecho de cobro, un activo.',
    'Esas son deudas del negocio.',
    'El capital es el aporte de los dueños.',
    'Son deudas con el banco.',
  ], {formato: 'completamiento'}),
  q('emp-co-06', `${CO}-2`, PP, 2, 'Una máquina de $6 000, con 5 años de vida útil y sin valor final, se deprecia en línea recta ____ al año.', ['$1 200', '$6 000', '$30 000', '$600'], 0, [
    'Correcto: 6 000 ÷ 5 = $1 200.',
    'Es su valor total, no lo de un año.',
    'Sería multiplicar en lugar de dividir.',
    'Sería dividir entre 10 años.',
  ], {formato: 'completamiento'}),
  q('emp-co-07', `${CO}-2`, PP, 1, '¿Cuáles son cuentas de activo?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: caja, bancos e inventarios.',
    'Las cuentas por pagar son pasivo.',
    'Las cuentas por pagar son pasivo.',
    'Las cuentas por pagar son pasivo y faltan bancos e inventarios.',
  ], {formato: 'seleccion', elementos: ['Caja', 'Bancos', 'Cuentas por pagar', 'Inventarios'], solucion: [0, 1, 3]}),
  q('emp-co-08', `${CO}-2`, PP, 1, 'La depreciación es ____.', ['la pérdida de valor de un activo fijo por el uso y el tiempo', 'una deuda con el banco', 'el aporte de los dueños', 'el dinero en efectivo'], 0, [
    'Correcto: se registra como gasto cada período.',
    'Eso es un préstamo bancario.',
    'Eso es el capital.',
    'Eso es la caja.',
  ], {formato: 'completamiento'}),

  // ── Estados financieros
  q('emp-co-09', `${CO}-3`, D, 1, 'El estado financiero que muestra si hubo utilidad o pérdida en un período es ____.', ['el estado de resultados', 'el balance general', 'el estado de cambios en el patrimonio', 'el inventario'], 0, [
    'Correcto: compara ingresos con costos y gastos.',
    'El balance muestra la situación en una fecha.',
    'Ese muestra cómo cambió lo de los dueños.',
    'El inventario es una cuenta, no un estado.',
  ], {formato: 'completamiento'}),
  q('emp-co-10', `${CO}-3`, PP, 1, 'El balance general muestra ____.', ['el activo, el pasivo y el patrimonio en una fecha', 'las ventas de un período', 'solo el dinero en efectivo', 'las proyecciones de ventas'], 0, [
    'Correcto: es una foto de la situación del negocio.',
    'Eso es parte del estado de resultados.',
    'Eso es el flujo de efectivo.',
    'Las proyecciones no son un estado financiero.',
  ], {formato: 'completamiento'}),
  q('emp-co-11', `${CO}-3`, PP, 2, 'Un negocio con utilidad pero sin dinero para pagar sueldos debe revisar su ____.', ['flujo de efectivo', 'organigrama', 'plan de marketing', 'lienzo de modelo de negocio'], 0, [
    'Correcto: ahí se ve si el dinero entró o no.',
    'El organigrama muestra la estructura.',
    'El plan de marketing trata de las ventas futuras.',
    'El lienzo describe el modelo de negocio.',
  ], {formato: 'completamiento'}),
  q('emp-co-12', `${CO}-3`, PP, 2, 'Une cada estado financiero con lo que muestra.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: balance-situación en una fecha, resultados-utilidad o pérdida, flujo-entradas y salidas.',
    'El balance no muestra la utilidad del período.',
    'El estado de resultados no muestra las entradas y salidas de dinero.',
    'El balance no muestra entradas y salidas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Balance general', 'Estado de resultados', 'Flujo de efectivo'], derecha: ['Utilidad o pérdida del período', 'Entradas y salidas de dinero', 'Situación en una fecha']}, solucion: [2, 0, 1]}),
];
