import {D, PP, q, type TemaAbierto} from '../preguntas-helpers';
import type {Pregunta} from '../tipos';

// Emprendimiento y Gestión (Bachillerato) · Unidad «Economía para la toma de decisiones» (ficha 4.2.1, pág. 7).
// Cada cálculo se revisó dos veces.

export const LECCIONES_ECONOMIA: Record<string, TemaAbierto> = {
  'emp-administracion': {
    abierto: true,
    minutos: {1: 8, 2: 9, 3: 10, 4: 9},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'Administrar es lograr los objetivos de un emprendimiento usando bien sus recursos: personas, dinero, materiales, tecnología y tiempo. Para hacerlo, se apoya en algunos elementos básicos.'},
        {
          tipo: 'puntos',
          titulo: 'Elementos de la administración',
          puntos: [
            'Objetivo: la meta que se quiere alcanzar.',
            'Grupo social: las personas que trabajan juntas en la organización.',
            'Coordinación de recursos: combinar personas, dinero, materiales y tecnología.',
            'Eficacia: lograr los objetivos.',
            'Eficiencia: lograrlos con el menor uso de recursos.',
            'Productividad: la relación entre lo que se produce y lo que se usa.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Recursos humanos y materiales',
          columnas: ['Recursos humanos', 'Recursos materiales'],
          filas: [
            {aspecto: 'Qué son', a: 'Las personas y su trabajo.', b: 'Los bienes físicos.'},
            {aspecto: 'En una panadería', a: 'El panadero y la cajera.', b: 'El horno y la harina.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una feria escolar',
          situacion: 'Un curso organiza una feria para recaudar $300 con la venta de comida. ¿Qué elementos de la administración intervienen?',
          explicacion: 'Objetivo: recaudar $300. Grupo social: los estudiantes y el docente. Coordinación de recursos: dinero para insumos, ollas, mesas y turnos de trabajo. Eficacia y eficiencia: lograr la meta sin desperdiciar comida ni dinero.',
        },
        {tipo: 'clave', texto: 'Administración: lograr objetivos usando bien los recursos. Elementos: objetivo, grupo social, coordinación de recursos, eficacia, eficiencia y productividad.'},
      ],
      2: [
        {tipo: 'texto', texto: 'El proceso administrativo es la secuencia de funciones que sigue un emprendimiento para alcanzar sus objetivos. Se resume en cuatro etapas que se repiten como un ciclo.'},
        {
          tipo: 'puntos',
          titulo: 'Las etapas del proceso administrativo, en orden',
          puntos: [
            'Planificación: definir los objetivos y cómo lograrlos.',
            'Organización: repartir tareas, recursos y responsabilidades.',
            'Dirección: guiar, motivar y comunicarse con el equipo.',
            'Control: comparar lo logrado con lo planeado y corregir.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Planificación y control',
          columnas: ['Planificación', 'Control'],
          filas: [
            {aspecto: 'Momento', a: 'Al inicio.', b: 'Durante y al final.'},
            {aspecto: 'Pregunta', a: '¿Qué queremos lograr y cómo?', b: '¿Logramos lo planeado?'},
            {aspecto: 'Herramienta', a: 'El plan de trabajo y el presupuesto.', b: 'Los indicadores y los reportes.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una pastelería en diciembre',
          situacion: 'Una pastelería quiere vender 500 pasteles en diciembre. Define la meta, asigna turnos, motiva a su equipo y revisa cada semana cuántos vendió. ¿Qué etapa es cada acción?',
          explicacion: 'Definir la meta: planificación. Asignar turnos: organización. Motivar al equipo: dirección. Revisar las ventas cada semana: control; si van atrasados, se corrige el plan.',
        },
        {tipo: 'clave', texto: 'Proceso administrativo: planificación, organización, dirección y control. El control compara lo logrado con lo planeado y permite corregir; luego el ciclo vuelve a empezar.'},
      ],
      3: [
        {tipo: 'texto', texto: 'El control verifica que lo que se hace coincida con lo planeado y permite corregir a tiempo. Un buen control es oportuno, sencillo, económico y se centra en lo importante; sin él, los errores se descubren cuando ya es tarde.'},
        {
          tipo: 'puntos',
          titulo: 'Elementos del control',
          puntos: [
            'Estándar: la meta o medida que se espera, como vender 100 unidades al mes.',
            'Medición: registrar lo que realmente ocurrió.',
            'Comparación: contrastar lo real con el estándar.',
            'Corrección: tomar medidas si hay diferencias.',
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Tipos de control según el momento',
          puntos: [
            'Preventivo: antes de actuar, para evitar errores.',
            'Concurrente: mientras se trabaja, para corregir en el momento.',
            'Posterior: al final, para evaluar los resultados.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Control preventivo y posterior',
          columnas: ['Preventivo', 'Posterior'],
          filas: [
            {aspecto: 'Momento', a: 'Antes de la actividad.', b: 'Después de la actividad.'},
            {aspecto: 'Ejemplo', a: 'Revisar la harina antes de hornear.', b: 'Revisar las ventas del mes.'},
            {aspecto: 'Ventaja', a: 'Evita el error.', b: 'Muestra el resultado final.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Controlar las ventas',
          situacion: 'Un emprendimiento esperaba vender $2 000 en marzo y vendió $1 600. ¿Qué hace en la etapa de control?',
          explicacion: 'Estándar: $2 000. Medición: $1 600. Comparación: faltaron $400, es decir, el 20 % de la meta. Corrección: averiguar la causa, como poca publicidad, y ajustar el plan de abril.',
        },
        {tipo: 'clave', texto: 'Control: estándar, medición, comparación y corrección. Puede ser preventivo, concurrente o posterior. Un buen control es oportuno, sencillo, económico y se centra en lo importante.'},
      ],
      4: [
        {tipo: 'texto', texto: 'Para medir la productividad de un emprendimiento se usan dos criterios. La eficacia pregunta si se logró el objetivo; la eficiencia, si se logró usando bien los recursos. Lo ideal es cumplir los dos: ser efectivo.'},
        {
          tipo: 'comparacion',
          titulo: 'Eficacia y eficiencia',
          columnas: ['Eficacia', 'Eficiencia'],
          filas: [
            {aspecto: 'Pregunta', a: '¿Se logró la meta?', b: '¿Se usaron bien los recursos?'},
            {aspecto: 'Se mide con', a: 'Resultado logrado ÷ resultado esperado.', b: 'Resultado ÷ recursos usados.'},
            {aspecto: 'Ejemplo', a: 'Vender las 100 unidades previstas.', b: 'Venderlas gastando menos en publicidad.'},
          ],
        },
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Productividad: lo que se produce dividido para los recursos usados.',
            'Efectividad: ser eficaz y eficiente a la vez.',
            'Desperdicio: los recursos que se usan sin aportar valor.',
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Dos vendedores',
          situacion: 'La meta es vender 100 unidades. Ana vende 100 gastando $200 en publicidad; Beto vende 100 gastando $400. ¿Quién es más eficiente?',
          explicacion: 'Eficacia: los dos lograron la meta de 100 unidades. Eficiencia de Ana: 100 ÷ 200 = 0,5 unidades por dólar. Eficiencia de Beto: 100 ÷ 400 = 0,25. Conclusión: los dos son eficaces, pero Ana es el doble de eficiente.',
        },
        {tipo: 'clave', texto: 'Eficacia: lograr el objetivo. Eficiencia: lograrlo con el menor uso de recursos. Productividad = producción ÷ recursos. Efectividad: eficacia y eficiencia juntas.'},
      ],
    },
  },

  'emp-micro': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La microeconomía estudia las decisiones de los consumidores y de las empresas en un mercado. Todo parte de la escasez: los recursos son limitados y las necesidades, muchas; por eso hay que elegir.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos básicos',
          puntos: [
            'Escasez: los recursos son limitados frente a necesidades ilimitadas.',
            'Mercado: el lugar, físico o virtual, donde se encuentran compradores y vendedores.',
            'Demanda: la cantidad que los compradores quieren y pueden comprar a cada precio.',
            'Oferta: la cantidad que los vendedores quieren vender a cada precio.',
            'Bienes: los productos que satisfacen necesidades, como los alimentos o la ropa.',
            'Excedente: lo que sobra cuando, a cierto precio, la oferta supera a la demanda.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ley de la demanda y ley de la oferta',
          columnas: ['Demanda', 'Oferta'],
          filas: [
            {aspecto: 'Si el precio sube', a: 'Se compra menos.', b: 'Se ofrece más.'},
            {aspecto: 'Si el precio baja', a: 'Se compra más.', b: 'Se ofrece menos.'},
            {aspecto: 'Quién decide', a: 'Los compradores.', b: 'Los vendedores.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'El precio de la naranjilla',
          situacion: 'Una helada daña los cultivos de naranjilla y llega menos fruta al mercado. ¿Qué pasa con el precio y con la cantidad que se compra?',
          explicacion: 'Oferta: baja, porque hay menos fruta. Precio: sube, porque muchos compradores buscan poca fruta. Cantidad comprada: baja, porque a un precio más alto se compra menos. Equilibrio: el mercado llega a un nuevo precio donde oferta y demanda se igualan.',
        },
        {tipo: 'clave', texto: 'Escasez: recursos limitados. Demanda: a mayor precio, menos se compra. Oferta: a mayor precio, más se ofrece. Equilibrio: el precio en que se igualan. Excedente: cuando la oferta supera a la demanda.'},
      ],
      2: [
        {tipo: 'texto', texto: 'En la economía participan agentes que toman decisiones y se influyen entre sí. Un emprendimiento depende de todos ellos: le compran, le venden, le prestan o lo regulan.'},
        {
          tipo: 'puntos',
          titulo: 'Los agentes microeconómicos',
          puntos: [
            'Familias: compran bienes y servicios y ofrecen su trabajo.',
            'Empresas: producen bienes y servicios y contratan trabajo.',
            'Estado: regula, cobra impuestos y presta servicios públicos.',
            'Sector financiero: capta los ahorros y presta dinero.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Familias y empresas',
          columnas: ['Familias', 'Empresas'],
          filas: [
            {aspecto: 'En el mercado de bienes', a: 'Compran.', b: 'Venden.'},
            {aspecto: 'En el mercado de trabajo', a: 'Ofrecen su trabajo.', b: 'Contratan trabajadores.'},
            {aspecto: 'Buscan', a: 'Satisfacer sus necesidades.', b: 'Obtener utilidades.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una ferretería de barrio',
          situacion: 'Las familias del barrio arreglan más sus casas, el municipio sube el valor de la patente y una cooperativa ofrece crédito barato. ¿Cómo afecta cada agente a la ferretería?',
          explicacion: 'Familias: más demanda, así que puede vender más. Estado: la patente más alta sube sus costos. Sector financiero: el crédito barato le permite comprar más inventario. Conclusión: el negocio debe mirar a todos los agentes, no solo a sus clientes.',
        },
        {tipo: 'clave', texto: 'Agentes microeconómicos: familias (consumen y trabajan), empresas (producen y contratan), Estado (regula y cobra impuestos) y sector financiero (ahorro y crédito). Todos influyen en el emprendimiento.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Las mejores decisiones se toman «en el margen»: comparando lo que aporta y lo que cuesta una unidad más. Si producir una unidad adicional trae más ingreso que costo, conviene producirla.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos clave',
          puntos: [
            'Ingreso marginal: lo que aumenta el ingreso al vender una unidad más.',
            'Costo marginal: lo que aumenta el costo al producir una unidad más.',
            'Regla de decisión: producir mientras el ingreso marginal sea mayor o igual que el costo marginal.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Ingreso marginal y costo marginal',
          columnas: ['Ingreso marginal', 'Costo marginal'],
          filas: [
            {aspecto: 'Qué mide', a: 'El ingreso extra de una unidad más.', b: 'El costo extra de una unidad más.'},
            {aspecto: 'Cálculo', a: 'Cambio en el ingreso ÷ cambio en la cantidad.', b: 'Cambio en el costo ÷ cambio en la cantidad.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Una pizza más',
          situacion: 'Una pizzería vende cada pizza a $10. Hacer la pizza número 51 sube su costo total de $300 a $307. ¿Conviene hacerla?',
          explicacion: 'Ingreso marginal: $10, lo que trae la pizza extra. Costo marginal: 307 − 300 = $7. Comparación: 10 es mayor que 7. Decisión: sí conviene, porque esa pizza aporta $3 de ganancia.',
        },
        {tipo: 'clave', texto: 'Ingreso marginal: ingreso extra por una unidad más. Costo marginal: costo extra por una unidad más. Conviene producir mientras el ingreso marginal sea mayor o igual que el costo marginal.'},
      ],
    },
  },

  'emp-macro': {
    abierto: true,
    minutos: {1: 10, 2: 9, 3: 10},
    contenido: {
      1: [
        {tipo: 'texto', texto: 'La macroeconomía estudia la economía de todo el país: la producción total, los precios, el empleo y la relación con el exterior. Ecuador usa el dólar desde el año 2000, lo que influye en varios de estos indicadores.'},
        {
          tipo: 'puntos',
          titulo: 'Conceptos básicos',
          puntos: [
            'PIB: el valor de los bienes y servicios finales producidos en el país en un año.',
            'Inflación: el aumento general y sostenido de los precios.',
            'Tasa de interés: el precio del dinero prestado, en porcentaje.',
            'Tipo de cambio: el precio de una moneda en términos de otra.',
            'Balanza de pagos: el registro de las transacciones del país con el resto del mundo.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Inflación y deflación',
          columnas: ['Inflación', 'Deflación'],
          filas: [
            {aspecto: 'Qué pasa con los precios', a: 'Suben en general.', b: 'Bajan en general.'},
            {aspecto: 'Efecto en el dinero', a: 'Compra menos.', b: 'Compra más.'},
            {aspecto: 'Riesgo para los negocios', a: 'Suben sus costos.', b: 'Se frenan las ventas y la inversión.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'La inflación y el sueldo',
          situacion: 'Si la inflación anual es del 3 %, ¿qué pasa con un sueldo que no sube en todo el año?',
          explicacion: 'Precios: lo que costaba $100 pasa a costar $103. Poder de compra: el mismo sueldo alcanza para menos cosas. Para el emprendedor: debe revisar sus precios y costos para no perder margen.',
        },
        {tipo: 'clave', texto: 'PIB: producción total del país en un año. Inflación: alza general de los precios. Tasa de interés: precio del dinero. Tipo de cambio: precio de una moneda en otra. Balanza de pagos: transacciones con el exterior.'},
      ],
      2: [
        {tipo: 'texto', texto: 'Los emprendedores son un motor del desarrollo económico: crean empleo, innovan, aumentan la producción y pagan impuestos que financian los servicios públicos. Joseph Schumpeter llamó «destrucción creativa» a la innovación que reemplaza lo viejo por lo nuevo.'},
        {
          tipo: 'puntos',
          titulo: 'Aportes de los emprendedores',
          puntos: [
            'Empleo: crean puestos de trabajo para otras personas.',
            'Innovación: traen nuevos productos, procesos y formas de vender.',
            'Producción: aumentan el PIB del país.',
            'Recaudación: sus impuestos financian salud, educación y obras.',
            'Desarrollo local: dinamizan la economía de barrios y comunidades.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Emprender por necesidad o por oportunidad',
          columnas: ['Por necesidad', 'Por oportunidad'],
          filas: [
            {aspecto: 'Motivo', a: 'No hay otra fuente de ingresos.', b: 'Se detecta una oportunidad de mercado.'},
            {aspecto: 'Crecimiento', a: 'Suele ser limitado.', b: 'Busca crecer e innovar.'},
            {aspecto: 'Ejemplo', a: 'Vender comida tras perder el empleo.', b: 'Una aplicación que resuelve un problema nuevo.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Chocolate fino de Esmeraldas',
          situacion: 'Una emprendedora de Esmeraldas compra cacao a 40 familias y exporta chocolate fino. ¿Cómo aporta al desarrollo?',
          explicacion: 'Empleo: contrata trabajadores en su planta. Desarrollo local: compra a 40 familias productoras. Producción y divisas: sus exportaciones suman al PIB y traen dólares al país. Recaudación: paga impuestos que financian servicios públicos.',
        },
        {tipo: 'clave', texto: 'Los emprendedores impulsan el desarrollo: empleo, innovación (la «destrucción creativa» de Schumpeter), producción, recaudación y desarrollo local. Se emprende por necesidad o por oportunidad.'},
      ],
      3: [
        {tipo: 'texto', texto: 'Los indicadores macroeconómicos no se quedan en las noticias: cambian los costos, las ventas y el financiamiento de cada emprendimiento. Leerlos ayuda a anticiparse.'},
        {
          tipo: 'puntos',
          titulo: 'Cómo afecta cada indicador',
          puntos: [
            'Inflación alta: suben los costos de los insumos y de los salarios.',
            'Tasa de interés alta: el crédito es más caro y se invierte menos.',
            'Crecimiento del PIB: hay más ingresos en las familias y más ventas.',
            'Desempleo alto: baja el consumo, aunque más personas emprenden por necesidad.',
            'Tipo de cambio: si el dólar se fortalece, lo que exporta Ecuador se encarece afuera.',
          ],
        },
        {
          tipo: 'comparacion',
          titulo: 'Tasa de interés alta y baja',
          columnas: ['Tasa alta', 'Tasa baja'],
          filas: [
            {aspecto: 'Costo del crédito', a: 'Mayor.', b: 'Menor.'},
            {aspecto: 'Inversión de los negocios', a: 'Disminuye.', b: 'Aumenta.'},
            {aspecto: 'Ahorro', a: 'Se estimula.', b: 'Se desestimula.'},
          ],
        },
        {
          tipo: 'ejemplo',
          titulo: 'Pedir un crédito',
          situacion: 'Un emprendedor necesita $10 000 para una máquina. Un banco le ofrece una tasa del 15 % anual y una cooperativa, del 11 %. ¿Cuánto paga de interés en un año en cada caso?',
          explicacion: 'Banco: 10 000 × 0,15 = $1 500. Cooperativa: 10 000 × 0,11 = $1 100. Diferencia: $400 al año. Lección: la tasa de interés cambia el costo de invertir, así que hay que comparar antes de endeudarse.',
        },
        {tipo: 'clave', texto: 'Inflación alta: suben los costos. Tasa de interés alta: crédito caro y menos inversión. PIB en crecimiento: más ventas. Desempleo alto: menos consumo. Leer los indicadores ayuda a anticiparse.'},
      ],
    },
  },
};

// ───────────── Preguntas ─────────────

const AD = 'emp-administracion';
const MI = 'emp-micro';
const MA = 'emp-macro';

export const PREGUNTAS_ECONOMIA: Pregunta[] = [
  // ── Elementos de la administración
  q('emp-ad-01', `${AD}-1`, D, 1, 'Lograr los objetivos con el menor uso de recursos es ____.', ['eficiencia', 'eficacia', 'planificación', 'control'], 0, [
    'Correcto: cuida los recursos.',
    'La eficacia es lograr el objetivo, sin mirar los recursos.',
    'La planificación define qué hacer.',
    'El control compara lo logrado con lo planeado.',
  ], {formato: 'completamiento'}),
  q('emp-ad-02', `${AD}-1`, PP, 1, 'La meta que quiere alcanzar una organización es su ____.', ['objetivo', 'grupo social', 'recurso', 'desperdicio'], 0, [
    'Correcto: todo se organiza para lograrlo.',
    'El grupo social son las personas.',
    'Los recursos son los medios.',
    'El desperdicio es lo que se usa sin aportar valor.',
  ], {formato: 'completamiento'}),
  q('emp-ad-03', `${AD}-1`, PP, 1, '¿Cuáles son elementos de la administración?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: el objetivo, la coordinación de recursos y el grupo social.',
    'El azar no es un elemento de la administración.',
    'El azar no es un elemento de la administración.',
    'El azar no es un elemento y faltan otros.',
  ], {formato: 'seleccion', elementos: ['El objetivo', 'La coordinación de recursos', 'El azar', 'El grupo social'], solucion: [0, 1, 3]}),
  q('emp-ad-04', `${AD}-1`, PP, 1, 'El horno y la harina de una panadería son recursos ____.', ['materiales', 'humanos', 'financieros', 'intangibles'], 0, [
    'Correcto: son bienes físicos.',
    'Los humanos son las personas.',
    'Los financieros son el dinero.',
    'Se pueden tocar: son materiales.',
  ], {formato: 'completamiento'}),

  // ── Proceso administrativo
  q('emp-ad-05', `${AD}-2`, D, 1, 'La etapa del proceso administrativo que compara lo logrado con lo planeado es ____.', ['el control', 'la planificación', 'la organización', 'la dirección'], 0, [
    'Correcto: permite corregir a tiempo.',
    'La planificación define los objetivos.',
    'La organización reparte tareas y recursos.',
    'La dirección guía y motiva al equipo.',
  ], {formato: 'completamiento'}),
  q('emp-ad-06', `${AD}-2`, PP, 1, 'Ordena las etapas del proceso administrativo.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: planificación, organización, dirección y control.',
    'Primero se planifica.',
    'Antes de dirigir hay que organizar.',
    'El control va al final.',
  ], {formato: 'ordenamiento', elementos: ['Dirección', 'Planificación', 'Control', 'Organización'], solucion: [1, 3, 0, 2]}),
  q('emp-ad-07', `${AD}-2`, PP, 1, 'Motivar y guiar al equipo de trabajo corresponde a la etapa de ____.', ['dirección', 'planificación', 'control', 'organización'], 0, [
    'Correcto: es liderar a las personas.',
    'La planificación define qué hacer.',
    'El control mide resultados.',
    'La organización reparte tareas.',
  ], {formato: 'completamiento'}),
  q('emp-ad-08', `${AD}-2`, PP, 1, 'Repartir tareas, recursos y responsabilidades corresponde a la etapa de ____.', ['organización', 'dirección', 'control', 'planificación'], 0, [
    'Correcto: define quién hace qué.',
    'La dirección guía y motiva.',
    'El control compara resultados.',
    'La planificación fija objetivos.',
  ], {formato: 'completamiento'}),

  // ── Control
  q('emp-ad-09', `${AD}-3`, D, 1, 'El control que se hace antes de una actividad para evitar errores es el ____.', ['preventivo', 'posterior', 'concurrente', 'financiero'], 0, [
    'Correcto: se adelanta al problema.',
    'El posterior se hace al final.',
    'El concurrente se hace mientras se trabaja.',
    'No es un tipo según el momento.',
  ], {formato: 'completamiento'}),
  q('emp-ad-10', `${AD}-3`, PP, 2, 'Un negocio esperaba vender $2 000 y vendió $1 600. Frente al estándar le faltó ____.', ['$400, el 20 %', '$400, el 25 %', '$1 600', '$3 600'], 0, [
    'Correcto: 400 ÷ 2 000 = 0,20.',
    'El porcentaje se calcula sobre la meta de $2 000, no sobre $1 600.',
    'Es lo que vendió.',
    'Sería sumar en lugar de restar.',
  ], {formato: 'completamiento'}),
  q('emp-ad-11', `${AD}-3`, PP, 2, 'Une cada elemento del control con su significado.', ['1c, 2a, 3b', '1a, 2c, 3b', '1c, 2b, 3a', '1b, 2a, 3c'], 0, [
    'Correcto: estándar-meta esperada, medición-lo que ocurrió, corrección-tomar medidas.',
    'El estándar no es lo que ocurrió.',
    'La medición no es tomar medidas.',
    'El estándar no es tomar medidas.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Estándar', 'Medición', 'Corrección'], derecha: ['Registrar lo que realmente ocurrió', 'Tomar medidas si hay diferencias', 'Meta o medida esperada']}, solucion: [2, 0, 1]}),
  q('emp-ad-12', `${AD}-3`, PP, 1, 'Un buen control debe ser ____.', ['oportuno, sencillo y económico', 'lento y detallado en todo', 'secreto para el equipo', 'igual en todos los negocios'], 0, [
    'Correcto: y centrado en lo importante.',
    'Un control lento llega tarde.',
    'El equipo necesita conocerlo.',
    'Se adapta a cada negocio.',
  ], {formato: 'completamiento'}),

  // ── Eficacia y eficiencia
  q('emp-ad-13', `${AD}-4`, PP, 2, 'La meta es vender 100 unidades. Ana las vende gastando $200 en publicidad y Beto, gastando $400. Se puede afirmar que ____.', ['los dos son eficaces, pero Ana es más eficiente', 'solo Beto es eficaz', 'Beto es más eficiente', 'ninguno es eficaz'], 0, [
    'Correcto: los dos llegan a la meta, y Ana con la mitad del gasto.',
    'Los dos cumplieron la meta.',
    'Beto gastó el doble.',
    'Los dos lograron las 100 unidades.',
  ], {formato: 'completamiento'}),
  q('emp-ad-14', `${AD}-4`, PP, 1, 'Ser eficaz y eficiente a la vez se llama ____.', ['efectividad', 'desperdicio', 'control', 'escasez'], 0, [
    'Correcto: lograr la meta usando bien los recursos.',
    'El desperdicio es lo contrario.',
    'El control es una etapa del proceso.',
    'La escasez es un concepto económico.',
  ], {formato: 'completamiento'}),
  q('emp-ad-15', `${AD}-4`, PP, 2, 'La productividad se calcula como ____.', ['lo producido dividido para los recursos usados', 'los recursos menos lo producido', 'las ventas por el precio', 'el costo fijo más el variable'], 0, [
    'Correcto: mide cuánto se obtiene por cada recurso.',
    'No es una resta.',
    'Eso daría otra cifra.',
    'Eso es el costo total.',
  ], {formato: 'completamiento'}),

  // ── Oferta y demanda
  q('emp-mi-01', `${MI}-1`, D, 1, 'Según la ley de la demanda, si el precio de un bien sube, la cantidad demandada ____.', ['baja', 'sube', 'no cambia', 'se duplica'], 0, [
    'Correcto: a mayor precio, se compra menos.',
    'Eso pasa con la oferta.',
    'Sí cambia.',
    'No hay una regla así.',
  ], {formato: 'completamiento'}),
  q('emp-mi-02', `${MI}-1`, PP, 1, 'La escasez significa que ____.', ['los recursos son limitados frente a necesidades ilimitadas', 'no existen recursos', 'los precios siempre bajan', 'hay más oferta que demanda'], 0, [
    'Correcto: por eso hay que elegir.',
    'Existen, pero son limitados.',
    'No tiene relación directa con los precios.',
    'Eso es un excedente.',
  ], {formato: 'completamiento'}),
  q('emp-mi-03', `${MI}-1`, PP, 1, 'Cuando, a cierto precio, la oferta supera a la demanda, se produce un ____.', ['excedente', 'faltante', 'equilibrio', 'monopolio'], 0, [
    'Correcto: sobra producto.',
    'El faltante ocurre cuando la demanda supera a la oferta.',
    'En el equilibrio se igualan.',
    'El monopolio es un solo vendedor.',
  ], {formato: 'completamiento'}),
  q('emp-mi-04', `${MI}-1`, PP, 2, 'Una helada reduce la cosecha de naranjilla. Lo más probable es que su precio ____.', ['suba', 'baje', 'no cambie', 'llegue a cero'], 0, [
    'Correcto: hay menos oferta para la misma demanda.',
    'Con menos fruta, el precio no baja.',
    'La oferta cambió.',
    'Hay menos fruta, no fruta gratis.',
  ], {formato: 'completamiento'}),

  // ── Agentes
  q('emp-mi-05', `${MI}-2`, D, 1, 'El agente que regula, cobra impuestos y presta servicios públicos es ____.', ['el Estado', 'la familia', 'la empresa', 'el sector financiero'], 0, [
    'Correcto: también puede ser productor.',
    'Las familias consumen y trabajan.',
    'Las empresas producen.',
    'El sector financiero presta dinero.',
  ], {formato: 'completamiento'}),
  q('emp-mi-06', `${MI}-2`, PP, 1, 'En el mercado de trabajo, las familias ____.', ['ofrecen su trabajo', 'contratan trabajadores', 'prestan dinero', 'cobran impuestos'], 0, [
    'Correcto: a cambio reciben un salario.',
    'Eso hacen las empresas.',
    'Eso hace el sector financiero.',
    'Eso hace el Estado.',
  ], {formato: 'completamiento'}),
  q('emp-mi-07', `${MI}-2`, PP, 2, 'Une cada agente con su función.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: familias-consumen y trabajan, empresas-producen, sector financiero-ahorro y crédito.',
    'Las familias no producen como empresas.',
    'Las familias no prestan dinero.',
    'Las empresas no captan ahorros.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Familias', 'Empresas', 'Sector financiero'], derecha: ['Capta ahorros y presta dinero', 'Consumen y ofrecen su trabajo', 'Producen y contratan']}, solucion: [1, 2, 0]}),
  q('emp-mi-08', `${MI}-2`, PP, 1, 'Si una cooperativa ofrece crédito más barato, una ferretería puede ____.', ['comprar más inventario', 'dejar de pagar impuestos', 'vender más sin hacer nada', 'cerrar'], 0, [
    'Correcto: financiarse le cuesta menos.',
    'El crédito no cambia sus impuestos.',
    'Necesita actuar para vender más.',
    'No es la consecuencia esperada.',
  ], {formato: 'completamiento'}),

  // ── Análisis marginal
  q('emp-mi-09', `${MI}-3`, D, 2, 'El costo marginal es ____.', ['lo que aumenta el costo al producir una unidad más', 'el costo total dividido para las unidades', 'el costo fijo', 'el precio de venta'], 0, [
    'Correcto: mira la unidad adicional.',
    'Eso es el costo promedio.',
    'El costo fijo no cambia con la producción.',
    'El precio es un ingreso.',
  ], {formato: 'completamiento'}),
  q('emp-mi-10', `${MI}-3`, PP, 2, 'Una pizza se vende a $10 y hacer una más sube el costo total de $300 a $307. El costo marginal es ____.', ['$7', '$10', '$3', '$307'], 0, [
    'Correcto: 307 − 300 = $7.',
    'Es el ingreso marginal.',
    'Es la ganancia de esa pizza.',
    'Es el costo total.',
  ], {formato: 'completamiento'}),
  q('emp-mi-11', `${MI}-3`, PP, 2, 'En el caso anterior, producir esa pizza ____.', ['conviene, porque el ingreso marginal ($10) supera al costo marginal ($7)', 'no conviene, porque cuesta $307', 'no conviene, porque solo gana $3', 'da lo mismo'], 0, [
    'Correcto: deja $3 de ganancia.',
    'El costo extra es $7, no $307.',
    'Ganar $3 es mejor que no ganar.',
    'No da lo mismo: aporta ganancia.',
  ], {formato: 'completamiento'}),
  q('emp-mi-12', `${MI}-3`, PP, 1, 'La regla marginal dice que conviene producir mientras ____.', ['el ingreso marginal sea mayor o igual que el costo marginal', 'el costo marginal sea mayor que el ingreso marginal', 'el costo fijo sea cero', 'el precio baje'], 0, [
    'Correcto: cada unidad aporta o al menos no resta.',
    'Así cada unidad daría pérdida.',
    'El costo fijo no decide la unidad extra.',
    'No es la regla.',
  ], {formato: 'completamiento'}),

  // ── Conceptos de macroeconomía
  q('emp-ma-01', `${MA}-1`, D, 1, 'El valor de los bienes y servicios finales producidos en un país en un año es ____.', ['el PIB', 'la inflación', 'la balanza de pagos', 'la tasa de interés'], 0, [
    'Correcto: Producto Interno Bruto.',
    'La inflación es el alza de los precios.',
    'La balanza registra las transacciones con el exterior.',
    'La tasa de interés es el precio del dinero.',
  ], {formato: 'completamiento'}),
  q('emp-ma-02', `${MA}-1`, PP, 1, 'La inflación es ____.', ['el aumento general y sostenido de los precios', 'la baja de los sueldos', 'el aumento del PIB', 'el precio del dólar'], 0, [
    'Correcto: el dinero compra menos.',
    'No es eso.',
    'Ese es el crecimiento económico.',
    'Ese es el tipo de cambio.',
  ], {formato: 'completamiento'}),
  q('emp-ma-03', `${MA}-1`, PP, 1, 'Con una inflación del 3 %, un producto que costaba $100 pasa a costar ____.', ['$103', '$97', '$130', '$100'], 0, [
    'Correcto: 100 × 1,03 = $103.',
    'Sería una baja de precios.',
    'Sería una inflación del 30 %.',
    'Con inflación, el precio cambia.',
  ], {formato: 'completamiento'}),
  q('emp-ma-04', `${MA}-1`, PP, 2, 'Une cada indicador con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: tasa de interés-precio del dinero, tipo de cambio-precio de una moneda en otra, balanza de pagos-transacciones con el exterior.',
    'La tasa de interés no es el precio de una moneda en otra.',
    'La tasa de interés no registra transacciones.',
    'El tipo de cambio no registra transacciones.',
  ], {formato: 'emparejamiento', elementos: {izquierda: ['Tasa de interés', 'Tipo de cambio', 'Balanza de pagos'], derecha: ['Registro de transacciones con el exterior', 'Precio del dinero prestado', 'Precio de una moneda en otra']}, solucion: [1, 2, 0]}),

  // ── Emprendedores y desarrollo
  q('emp-ma-05', `${MA}-2`, D, 2, 'Schumpeter llamó «destrucción creativa» a ____.', ['la innovación que reemplaza lo viejo por lo nuevo', 'la quiebra de los negocios pequeños', 'la inflación', 'el desempleo'], 0, [
    'Correcto: el emprendedor innovador renueva la economía.',
    'No se refiere a la quiebra en sí.',
    'No se refiere a los precios.',
    'No se refiere al empleo.',
  ], {formato: 'completamiento'}),
  q('emp-ma-06', `${MA}-2`, PP, 1, 'Un emprendimiento por necesidad nace porque ____.', ['la persona no tiene otra fuente de ingresos', 'se detectó una oportunidad de mercado', 'se quiere exportar', 'se tiene mucho capital'], 0, [
    'Correcto: emprende para sobrevivir.',
    'Eso es emprender por oportunidad.',
    'No es el motivo que lo define.',
    'No es el motivo que lo define.',
  ], {formato: 'completamiento'}),
  q('emp-ma-07', `${MA}-2`, PP, 1, '¿Cuáles son aportes de los emprendedores al desarrollo?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: empleo, innovación e impuestos.',
    'Subir la inflación no es un aporte.',
    'Subir la inflación no es un aporte.',
    'Subir la inflación no es un aporte y faltan otros.',
  ], {formato: 'seleccion', elementos: ['Crean empleo', 'Innovan', 'Suben la inflación a propósito', 'Pagan impuestos'], solucion: [0, 1, 3]}),
  q('emp-ma-08', `${MA}-2`, PP, 1, 'Una emprendedora que exporta chocolate fino aporta al país ____.', ['divisas, empleo y producción', 'solo deudas', 'solo importaciones', 'inflación'], 0, [
    'Correcto: sus exportaciones traen dólares.',
    'Genera ingresos, no solo deudas.',
    'Exportar es vender afuera.',
    'No es su efecto.',
  ], {formato: 'completamiento'}),

  // ── Indicadores y emprendimiento
  q('emp-ma-09', `${MA}-3`, D, 1, 'Si la tasa de interés sube, lo más probable es que los negocios ____.', ['inviertan menos, porque el crédito es más caro', 'inviertan más', 'dejen de pagar impuestos', 'bajen sus precios a cero'], 0, [
    'Correcto: endeudarse cuesta más.',
    'El crédito caro desanima la inversión.',
    'No tiene relación con los impuestos.',
    'No es una consecuencia razonable.',
  ], {formato: 'completamiento'}),
  q('emp-ma-10', `${MA}-3`, PP, 2, 'Un crédito de $10 000 al 15 % anual genera en un año intereses de ____.', ['$1 500', '$150', '$15 000', '$1 100'], 0, [
    'Correcto: 10 000 × 0,15 = $1 500.',
    'Sería el 1,5 %.',
    'Sería el 150 %.',
    'Sería la tasa del 11 %.',
  ], {formato: 'completamiento'}),
  q('emp-ma-11', `${MA}-3`, PP, 1, 'Si el PIB crece, en general las ventas de los negocios ____.', ['aumentan, porque las familias tienen más ingresos', 'bajan', 'no cambian', 'desaparecen'], 0, [
    'Correcto: hay más dinero en la economía.',
    'El crecimiento suele impulsar las ventas.',
    'Suelen cambiar.',
    'No es el efecto esperado.',
  ], {formato: 'completamiento'}),
  q('emp-ma-12', `${MA}-3`, PP, 1, 'Una inflación alta afecta a un emprendimiento porque ____.', ['suben los costos de los insumos y de los salarios', 'bajan todos sus costos', 'el crédito se vuelve gratis', 'desaparecen sus impuestos'], 0, [
    'Correcto: debe revisar sus precios.',
    'Con inflación los costos suben.',
    'No es así.',
    'No es así.',
  ], {formato: 'completamiento'}),
];
