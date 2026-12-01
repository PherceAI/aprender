import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Responsabilidad legal y social» (ficha 4.2.1, pág. 6).
// Normas de Ecuador: RUC y comprobantes del SRI, Código Tributario (art. 1 y 5) y Constitución (art. 300).

export const LECCIONES_LEGAL: Record<string, TemaAbierto> = {
  'emp-constitucion': {
    abierto: true,
    minutos: {1: 10, 2: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Para vender de forma legal, el emprendedor debe inscribirse en el Registro Único de Contribuyentes (RUC) del Servicio de Rentas Internas (SRI). El RUC identifica a quien realiza una actividad económica y le permite emitir comprobantes de venta y declarar impuestos.'},
        {
          tipo: 'comparacion',
          titulo: 'Persona natural y persona jurídica',
          columnas: ['Persona natural', 'Persona jurídica'],
          filas: [
            {aspecto: 'Quién es', a: 'Un individuo que emprende a su nombre.', b: 'Una sociedad o compañía con existencia propia.'},
            {aspecto: 'Responde por las deudas', a: 'Con sus bienes personales.', b: 'Con el capital de la sociedad.'},
            {aspecto: 'Para sacar el RUC', a: 'Cédula y un documento que pruebe la dirección.', b: 'Documentos de constitución y del representante legal.'},
            {aspecto: 'Número de RUC', a: 'La cédula seguida de 001.', b: 'Un número propio de 13 dígitos.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'SRI: la entidad que administra los impuestos en Ecuador.',
            'RUC: el número que identifica a quien realiza una actividad económica.',
            'RIMPE: el régimen simplificado para emprendedores y negocios populares.',
            'SAS: sociedad por acciones simplificada, que se puede constituir en línea.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Dos formas de emprender',
          situacion: 'Carla abre sola una tienda de artesanías. Pedro y dos socios crean una empresa de software y quieren limitar su riesgo. ¿Cómo debe registrarse cada uno?',
          explicacion: 'Carla: como persona natural; obtiene su RUC con su cédula y responde con sus bienes. Pedro y sus socios: como persona jurídica, por ejemplo una SAS; primero constituyen la sociedad y luego sacan su RUC. Ventaja: en la sociedad, cada socio arriesga solo lo que aportó.',
        },
        {tipo: 'clave', texto: 'RUC: registro del SRI que identifica a quien realiza una actividad económica. Persona natural: emprende a su nombre y responde con sus bienes. Persona jurídica: una sociedad, como la SAS, que responde con su capital.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Cada vez que se vende un bien o se presta un servicio hay que entregar un comprobante de venta autorizado por el SRI. Prueba la transacción y permite al comprador sustentar sus gastos; hoy la mayoría se emite de forma electrónica.'},
        {
          tipo: 'puntos',
          titulo: 'Los comprobantes de venta',
          puntos: [
            'Factura: identifica al comprador y detalla el IVA; sirve para sustentar costos y gastos.',
            'Nota de venta: la emiten los negocios populares del régimen simplificado; no desglosa el IVA.',
            'Liquidación de compra: la emite quien compra a alguien que no puede dar comprobantes.',
            'Tiquete de máquina registradora: para ventas a consumidores finales.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Documentos complementarios',
          puntos: [
            'Nota de crédito: reduce el valor de una factura por devoluciones o descuentos.',
            'Nota de débito: aumenta el valor por intereses o gastos adicionales.',
            'Guía de remisión: acompaña el traslado de mercadería.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Nota de crédito y nota de débito',
          columnas: ['Nota de crédito', 'Nota de débito'],
          filas: [
            {aspecto: 'Efecto en la factura', a: 'Disminuye su valor.', b: 'Aumenta su valor.'},
            {aspecto: 'Cuándo se emite', a: 'Por una devolución o un descuento.', b: 'Por intereses de mora o gastos extra.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una devolución',
          situacion: 'Una tienda vendió con factura 10 sillas, pero el cliente devuelve 2 porque llegaron dañadas. ¿Qué documento emite la tienda?',
          explicacion: 'Documento: una nota de crédito. Razón: reduce el valor de la factura original por la devolución. Resultado: la venta queda registrada por 8 sillas y el IVA se ajusta.',
        },
        {tipo: 'clave', texto: 'Comprobantes de venta: factura, nota de venta, liquidación de compra y tiquete de máquina registradora. Complementarios: nota de crédito (reduce), nota de débito (aumenta) y guía de remisión (traslado).'},
      ],
    },
  },

  'emp-tributos': {
    abierto: true,
    minutos: {1: 11},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Los tributos financian los servicios públicos. Según el Código Tributario, son de tres clases: impuestos, tasas y contribuciones especiales. La Constitución, en su artículo 300, fija los principios del régimen tributario y prioriza los impuestos directos y progresivos.'},
        {
          tipo: 'puntos',
          titulo: 'Principios del régimen tributario',
          puntos: [
            'Generalidad: pagan todos los que están en la situación que prevé la ley, sin privilegios.',
            'Progresividad: quien tiene más capacidad económica paga una proporción mayor.',
            'Equidad: la carga debe ser justa según la capacidad de cada uno.',
            'Irretroactividad: las normas tributarias rigen hacia el futuro, no hacia el pasado.',
            'Legalidad: no hay tributo sin una ley que lo cree (Código Tributario).',
            'Eficiencia y simplicidad administrativa: recaudar al menor costo y con trámites sencillos.',
            'Transparencia y suficiencia recaudatoria: información clara y recaudar lo necesario.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Impuestos directos e indirectos',
          columnas: ['Impuestos directos', 'Impuestos indirectos'],
          filas: [
            {aspecto: 'Qué gravan', a: 'La renta o el patrimonio de la persona.', b: 'El consumo de bienes y servicios.'},
            {aspecto: 'Ejemplo', a: 'El impuesto a la renta.', b: 'El IVA.'},
            {aspecto: 'Quién lo paga', a: 'El mismo contribuyente que gana.', b: 'El consumidor final, aunque lo cobre el vendedor.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una ley de hoy para el año pasado',
          situacion: 'Supón que una ley de 2026 quisiera cobrar un impuesto nuevo sobre las ventas de 2025. ¿Qué principio lo impide?',
          explicacion: 'Principio: la irretroactividad. Sentido: las normas tributarias solo se aplican a hechos posteriores a su vigencia. Para el emprendedor: da seguridad, porque puede planificar sabiendo qué impuestos aplicarán.',
        },
        {tipo: 'clave', texto: 'Tributos: impuestos, tasas y contribuciones especiales. Principios (art. 300 de la Constitución): generalidad, progresividad, eficiencia, simplicidad administrativa, irretroactividad, equidad, transparencia y suficiencia recaudatoria. Directo: renta; indirecto: IVA.'},
      ],
    },
  },

  'emp-responsabilidad': {
    abierto: true,
    minutos: {1: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Un emprendimiento responsable no solo busca ganar dinero: también cuida a sus trabajadores, a la comunidad y al ambiente. Además, la ley ofrece beneficios tributarios, como exoneraciones o deducciones, para estimular la inversión, la innovación y el empleo.'},
        {
          tipo: 'puntos',
          titulo: 'Acciones de responsabilidad social',
          puntos: [
            'Con los trabajadores: pagar lo justo, afiliarlos al IESS y cuidar su seguridad.',
            'Con los clientes: productos seguros, precios claros y buena atención.',
            'Con la comunidad: comprar a productores locales y apoyar proyectos del barrio.',
            'Con el ambiente: reducir residuos, reciclar y ahorrar energía y agua.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'El triple resultado',
          puntos: [
            'Económico: que el negocio sea rentable.',
            'Social: que mejore la vida de las personas.',
            'Ambiental: que cuide los recursos naturales.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Filantropía y responsabilidad social',
          columnas: ['Filantropía', 'Responsabilidad social'],
          filas: [
            {aspecto: 'Qué es', a: 'Una donación ocasional.', b: 'Una forma permanente de gestionar el negocio.'},
            {aspecto: 'Relación con el negocio', a: 'Está fuera de la operación diaria.', b: 'Es parte de cómo se produce y se vende.'},
            {aspecto: 'Un caso', a: 'Regalar juguetes en Navidad.', b: 'Usar siempre empaques reciclables.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una cafetería responsable',
          situacion: 'Una cafetería compra café a pequeños productores de Loja, usa vasos compostables y afilia a sus trabajadores al IESS. ¿Qué tipo de acciones son?',
          explicacion: 'Comunidad: compra a productores locales a un precio justo. Ambiente: usa vasos compostables. Trabajadores: los afilia al IESS, que además es una obligación legal. Conclusión: es responsabilidad social, porque forma parte de su forma habitual de trabajar.',
        },
        {tipo: 'clave', texto: 'Responsabilidad social: gestionar el negocio cuidando a trabajadores, clientes, comunidad y ambiente (triple resultado: económico, social y ambiental). Beneficios tributarios: incentivos legales para invertir, innovar o generar empleo.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const CN = 'emp-constitucion';
const TR = 'emp-tributos';
const RS = 'emp-responsabilidad';

export const PREGUNTAS_LEGAL: Pregunta[] = [
  // ── RUC
  q('emp-cn-01', `${CN}-1`, D, 1, 'El RUC lo otorga ____.', ['el Servicio de Rentas Internas (SRI)', 'el IESS', 'la Superintendencia de Bancos', 'el municipio'], 0, [
    'Correcto: el SRI administra el registro de contribuyentes.',
    'El IESS maneja la seguridad social.',
    'La Superintendencia de Bancos controla a las entidades financieras.',
    'El municipio otorga permisos locales, como la patente.',
  ], {formato: 'completamiento'}),
  q('emp-cn-02', `${CN}-1`, D, 2, 'Una persona natural que emprende a su nombre responde por las deudas del negocio con ____.', ['sus bienes personales', 'solo el capital de una sociedad', 'los bienes del Estado', 'nada, porque no responde'], 0, [
    'Correcto: no hay separación entre sus bienes y los del negocio.',
    'Eso ocurre en una persona jurídica.',
    'El Estado no responde por deudas privadas.',
    'Sí responde por sus deudas.',
  ], {formato: 'completamiento'}),
  q('emp-cn-03', `${CN}-1`, PP, 1, 'Para una persona natural, el número de RUC es ____.', ['su cédula seguida de 001', 'un número al azar', 'el número de su cuenta bancaria', 'su número de teléfono'], 0, [
    'Correcto: tiene 13 dígitos.',
    'No es al azar.',
    'No tiene relación con el banco.',
    'No tiene relación con el teléfono.',
  ], {formato: 'completamiento'}),
  q('emp-cn-04', `${CN}-1`, PP, 2, 'La SAS es ____.', ['una sociedad por acciones simplificada que se puede constituir en línea', 'un impuesto al consumo', 'un comprobante de venta', 'un tipo de crédito bancario'], 0, [
    'Correcto: facilita formalizar un emprendimiento con socios.',
    'El impuesto al consumo es el IVA.',
    'No es un comprobante.',
    'No es un crédito.',
  ], {formato: 'completamiento'}),
  q('emp-cn-05', `${CN}-1`, PP, 2, 'Une cada sigla con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: SRI-entidad de impuestos, RUC-número del contribuyente, RIMPE-régimen simplificado.',
    'El SRI es la entidad, no el número.',
    'El SRI no es un régimen.',
    'El RUC no es un régimen.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['SRI', 'RUC', 'RIMPE'], derecha: ['Régimen simplificado para emprendedores y negocios populares', 'Entidad que administra los impuestos', 'Número que identifica a quien realiza una actividad económica']}, solucion: [1, 2, 0]}),

  // ── Comprobantes de venta
  q('emp-cn-06', `${CN}-2`, D, 1, 'El comprobante que identifica al comprador y detalla el IVA es ____.', ['la factura', 'la nota de venta', 'la guía de remisión', 'la nota de débito'], 0, [
    'Correcto: permite al comprador sustentar costos y gastos.',
    'La nota de venta no desglosa el IVA.',
    'La guía acompaña el traslado de mercadería.',
    'La nota de débito aumenta el valor de una factura.',
  ], {formato: 'completamiento'}),
  q('emp-cn-07', `${CN}-2`, PP, 1, 'Si un cliente devuelve parte de lo que compró con factura, el vendedor emite ____.', ['una nota de crédito', 'una nota de débito', 'una guía de remisión', 'una liquidación de compra'], 0, [
    'Correcto: reduce el valor de la factura.',
    'La nota de débito aumenta el valor.',
    'La guía es para trasladar mercadería.',
    'La liquidación es para comprar a quien no emite comprobantes.',
  ], {formato: 'completamiento'}),
  q('emp-cn-08', `${CN}-2`, PP, 1, 'La guía de remisión sirve para ____.', ['acompañar el traslado de mercadería', 'cobrar intereses', 'sustentar una compra a un agricultor', 'declarar el impuesto a la renta'], 0, [
    'Correcto: justifica que la mercadería se mueve legalmente.',
    'Eso lo hace la nota de débito.',
    'Eso lo hace la liquidación de compra.',
    'Eso se hace con una declaración.',
  ], {formato: 'completamiento'}),
  q('emp-cn-09', `${CN}-2`, PP, 2, 'Cuando un negocio compra productos a un pequeño agricultor que no puede emitir comprobantes, emite ____.', ['una liquidación de compra', 'una nota de venta', 'una factura a nombre del agricultor', 'un tiquete de máquina registradora'], 0, [
    'Correcto: la emite el comprador.',
    'La nota de venta la emite el vendedor del régimen simplificado.',
    'El agricultor no puede emitirla.',
    'El tiquete es para ventas a consumidores finales.',
  ], {formato: 'completamiento'}),
  q('emp-cn-10', `${CN}-2`, PP, 2, '¿Cuáles son comprobantes de venta?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: factura, nota de venta y liquidación de compra.',
    'La guía de remisión es un documento complementario.',
    'La guía de remisión es un documento complementario.',
    'La guía es complementaria y faltan la nota de venta y la liquidación.',
  ], {formato: 'seleccion', elementos: ['La factura', 'La nota de venta', 'La guía de remisión', 'La liquidación de compra'], solucion: [0, 1, 3]}),

  // ── Principios tributarios
  q('emp-tr-01', `${TR}-1`, D, 1, 'Según el Código Tributario, los tributos son ____.', ['impuestos, tasas y contribuciones especiales', 'solo impuestos', 'multas y sanciones', 'donaciones al Estado'], 0, [
    'Correcto: son las tres clases de tributos.',
    'Las tasas y contribuciones también son tributos.',
    'Las multas son sanciones, no tributos.',
    'Los tributos son obligatorios, no voluntarios.',
  ], {formato: 'completamiento'}),
  q('emp-tr-02', `${TR}-1`, D, 2, 'El principio por el que paga una proporción mayor quien tiene más capacidad económica es la ____.', ['progresividad', 'generalidad', 'irretroactividad', 'simplicidad administrativa'], 0, [
    'Correcto: la tarifa crece con la renta.',
    'La generalidad dice que todos pagan sin privilegios.',
    'La irretroactividad trata del tiempo de las normas.',
    'La simplicidad trata de los trámites.',
  ], {formato: 'completamiento'}),
  q('emp-tr-03', `${TR}-1`, D, 1, 'El IVA es un impuesto ____.', ['indirecto, porque grava el consumo', 'directo, porque grava la renta', 'progresivo, porque grava más a quien más gana', 'municipal'], 0, [
    'Correcto: lo paga el consumidor final.',
    'El que grava la renta es el impuesto a la renta.',
    'El IVA tiene la misma tarifa para todos los consumidores.',
    'Es un impuesto nacional, administrado por el SRI.',
  ], {formato: 'completamiento'}),
  q('emp-tr-04', `${TR}-1`, PP, 1, 'Que una ley tributaria no pueda aplicarse a hechos anteriores a su vigencia es el principio de ____.', ['irretroactividad', 'generalidad', 'eficiencia', 'transparencia'], 0, [
    'Correcto: las normas rigen hacia el futuro.',
    'La generalidad trata de quiénes pagan.',
    'La eficiencia trata del costo de recaudar.',
    'La transparencia trata de la información.',
  ], {formato: 'completamiento'}),
  q('emp-tr-05', `${TR}-1`, PP, 2, 'El principio de generalidad significa que ____.', ['pagan todos los que están en la situación que prevé la ley, sin privilegios', 'solo pagan las empresas grandes', 'los impuestos son iguales para todos los montos', 'las normas rigen hacia el pasado'], 0, [
    'Correcto: nadie queda fuera por privilegio.',
    'Pagan todos los que cumplen el hecho previsto.',
    'Eso no es generalidad.',
    'Eso contradice la irretroactividad.',
  ], {formato: 'completamiento'}),
  q('emp-tr-06', `${TR}-1`, PP, 1, 'Según la Constitución, el régimen tributario prioriza los impuestos ____.', ['directos y progresivos', 'indirectos y regresivos', 'municipales', 'al consumo'], 0, [
    'Correcto: así lo dice el artículo 300.',
    'Es lo contrario.',
    'No los menciona como prioridad.',
    'Los impuestos al consumo son indirectos.',
  ], {formato: 'completamiento'}),
  q('emp-tr-07', `${TR}-1`, PP, 1, 'El principio de legalidad establece que ____.', ['no hay tributo sin una ley que lo cree', 'el presidente fija los impuestos por decreto', 'cada contribuyente elige cuánto pagar', 'los tributos se cobran sin norma'], 0, [
    'Correcto: solo la ley crea tributos.',
    'Un decreto no puede crear tributos.',
    'La ley fija cuánto se paga.',
    'Es justamente lo contrario.',
  ], {formato: 'completamiento'}),
  q('emp-tr-08', `${TR}-1`, PP, 2, 'Une cada principio con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: eficiencia-menor costo, transparencia-información clara, suficiencia-recaudar lo necesario.',
    'La eficiencia no trata de la información.',
    'La eficiencia no es recaudar lo necesario.',
    'La transparencia no es recaudar lo necesario.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Eficiencia', 'Transparencia', 'Suficiencia recaudatoria'], derecha: ['Recaudar lo necesario para el gasto público', 'Recaudar al menor costo', 'Información tributaria clara y pública']}, solucion: [1, 2, 0]}),
  q('emp-tr-09', `${TR}-1`, PP, 2, '¿Cuáles son principios del régimen tributario según el artículo 300 de la Constitución?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: equidad, irretroactividad y generalidad.',
    'La rentabilidad no es un principio tributario.',
    'La rentabilidad no es un principio tributario.',
    'La rentabilidad no es un principio y faltan otros.',
  ], {formato: 'seleccion', elementos: ['Equidad', 'Irretroactividad', 'Rentabilidad', 'Generalidad'], solucion: [0, 1, 3]}),
  q('emp-tr-10', `${TR}-1`, PP, 1, 'El impuesto a la renta es un impuesto ____.', ['directo', 'indirecto', 'al consumo', 'aduanero'], 0, [
    'Correcto: grava la renta de la persona.',
    'Los indirectos gravan el consumo.',
    'El impuesto al consumo es el IVA.',
    'Los aduaneros gravan las importaciones.',
  ], {formato: 'completamiento'}),

  // ── Responsabilidad social
  q('emp-rs-01', `${RS}-1`, D, 1, 'La responsabilidad social de un emprendimiento consiste en ____.', ['gestionar el negocio cuidando a trabajadores, clientes, comunidad y ambiente', 'donar dinero una vez al año', 'pagar solo los impuestos', 'vender lo más barato posible'], 0, [
    'Correcto: es una forma permanente de trabajar.',
    'Eso es filantropía ocasional.',
    'Pagar impuestos es una obligación, no toda la responsabilidad social.',
    'El precio bajo no la define.',
  ], {formato: 'completamiento'}),
  q('emp-rs-02', `${RS}-1`, D, 1, 'El triple resultado de un emprendimiento responsable es ____.', ['económico, social y ambiental', 'ventas, costos y gastos', 'activo, pasivo y patrimonio', 'producto, precio y plaza'], 0, [
    'Correcto: no solo importa ganar dinero.',
    'Son conceptos financieros.',
    'Son componentes contables.',
    'Son elementos del marketing mix.',
  ], {formato: 'completamiento'}),
  q('emp-rs-03', `${RS}-1`, D, 2, 'Los beneficios tributarios son ____.', ['incentivos legales, como exoneraciones o deducciones, para invertir, innovar o generar empleo', 'multas por no declarar', 'impuestos nuevos', 'créditos bancarios'], 0, [
    'Correcto: los establece la ley.',
    'Las multas son sanciones.',
    'Son lo contrario de un impuesto nuevo.',
    'No son préstamos.',
  ], {formato: 'completamiento'}),
  q('emp-rs-04', `${RS}-1`, PP, 1, 'Afiliar a los trabajadores al IESS es ____.', ['una obligación legal y una acción responsable con los trabajadores', 'un beneficio tributario', 'una acción con el ambiente', 'opcional para todo negocio'], 0, [
    'Correcto: protege su salud y su jubilación.',
    'No es un incentivo tributario.',
    'Es una acción con los trabajadores.',
    'Es obligatorio.',
  ], {formato: 'completamiento'}),
  q('emp-rs-05', `${RS}-1`, PP, 1, 'Usar empaques reciclables en todos los productos es responsabilidad social con ____.', ['el ambiente', 'los inversionistas', 'el SRI', 'la competencia'], 0, [
    'Correcto: reduce los residuos.',
    'No es una acción hacia los inversionistas.',
    'No es una obligación tributaria.',
    'No se dirige a la competencia.',
  ], {formato: 'completamiento'}),
  q('emp-rs-06', `${RS}-1`, PP, 2, 'La diferencia entre filantropía y responsabilidad social es que la responsabilidad social ____.', ['es parte permanente de cómo funciona el negocio', 'es una donación ocasional', 'no tiene relación con el negocio', 'solo la practican las grandes empresas'], 0, [
    'Correcto: está en la forma de producir y vender.',
    'Eso es filantropía.',
    'Es justamente parte del negocio.',
    'La puede practicar cualquier emprendimiento.',
  ], {formato: 'completamiento'}),
  q('emp-rs-07', `${RS}-1`, PP, 1, 'Comprar insumos a productores locales a un precio justo es responsabilidad social con ____.', ['la comunidad', 'el ambiente', 'el Estado', 'los accionistas'], 0, [
    'Correcto: fortalece la economía local.',
    'Puede ayudar, pero su efecto principal es en la comunidad.',
    'No se dirige al Estado.',
    'No se dirige a los accionistas.',
  ], {formato: 'completamiento'}),
  q('emp-rs-08', `${RS}-1`, PP, 2, 'Une cada grupo con una acción responsable hacia él.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: trabajadores-pago justo y seguridad, clientes-productos seguros, ambiente-menos residuos.',
    'A los trabajadores no se les ofrecen precios claros: eso es para los clientes.',
    'Reducir residuos es una acción ambiental.',
    'Reducir residuos no se dirige a los clientes.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Trabajadores', 'Clientes', 'Ambiente'], derecha: ['Reducir residuos y ahorrar energía', 'Pagar lo justo y cuidar su seguridad', 'Productos seguros y precios claros']}, solucion: [1, 2, 0]}),
  q('emp-rs-09', `${RS}-1`, PP, 1, '¿Cuáles son acciones de responsabilidad social?', ['1, 3 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 2'], 0, [
    'Correcto: reciclar, capacitar y apoyar al barrio.',
    'Engañar sobre la calidad es lo contrario.',
    'Engañar sobre la calidad es lo contrario.',
    'Engañar sobre la calidad es lo contrario.',
  ], {formato: 'seleccion', elementos: ['Reciclar los residuos del taller', 'Engañar sobre la calidad del producto', 'Capacitar a los trabajadores', 'Apoyar un proyecto del barrio'], solucion: [0, 2, 3]}),
  q('emp-rs-10', `${RS}-1`, PP, 2, 'Una empresa que regala juguetes en Navidad pero contamina un río todo el año ____.', ['hace filantropía, pero no es socialmente responsable', 'es socialmente responsable', 'cumple el triple resultado', 'recibe por eso un beneficio tributario automático'], 0, [
    'Correcto: la responsabilidad social es permanente.',
    'Contaminar contradice la responsabilidad social.',
    'Falla en el resultado ambiental.',
    'No hay beneficios automáticos por eso.',
  ], {formato: 'completamiento'}),
];
