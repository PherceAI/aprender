import type {Cuatro, Formato, Pregunta} from '../tipos';

// Diagnóstico de entrada de Emprendimiento y Gestión (Bachillerato): una pregunta por cada uno de los 15 temas
// disciplinares de la ficha (págs. 6 a 8), en los cinco formatos del Ineval. Se suma a las de Conocimientos generales.
// Contenido escrito a partir de los subtemas de la ficha: lo revisa el docente experto.

type Extra = {formato?: Formato; elementos?: Pregunta['elementos']; solucion?: number[]; dificultad?: 1 | 2 | 3};

/** Pregunta del diagnóstico: sirve también para practicar la lección. */
const d = (
  n: number,
  leccionId: string,
  enunciado: string,
  opciones: Cuatro<string>,
  correcta: 0 | 1 | 2 | 3,
  explicaciones: Cuatro<string>,
  extra: Extra = {}
): Pregunta => ({
  id: `diag-emp-${String(n).padStart(2, '0')}`,
  temaId: leccionId.replace(/-\d+$/, ''),
  leccionId,
  formato: extra.formato ?? 'simple',
  dificultad: extra.dificultad ?? 1,
  usos: ['diagnostico', 'practica'],
  enunciado,
  opciones,
  correcta,
  explicaciones,
  ...(extra.elementos ? {elementos: extra.elementos} : {}),
  ...(extra.solucion ? {solucion: extra.solucion} : {}),
});

export const DIAGNOSTICO_EMPRENDIMIENTO: Pregunta[] = [
  // ───────────── Planificación y control financiero ─────────────
  d(1, 'emp-generalidades-3', 'El arriendo del local es un costo ____, porque no cambia con la cantidad producida.', ['fijo', 'variable', 'directo', 'hundido'], 0, [
    'Correcto: se paga igual aunque no se produzca.',
    'El variable cambia con la producción.',
    'El directo se asigna a un producto concreto.',
    'El hundido es un gasto pasado irrecuperable.',
  ], {formato: 'completamiento'}),
  d(2, 'emp-contabilidad-1', 'Un negocio tiene activos por $10 000 y pasivos por $4 000. ¿Cuál es su patrimonio?', ['$6 000', '$14 000', '$4 000', '$10 000'], 0, [
    'Correcto: activo − pasivo = 10 000 − 4 000.',
    'Sería sumar activo y pasivo.',
    'Es el pasivo.',
    'Es el activo.',
  ]),

  // ───────────── Responsabilidad legal y social ─────────────
  d(3, 'emp-constitucion-1', 'El registro del SRI que permite a un emprendedor emitir comprobantes de venta es el ____.', ['RUC', 'certificado del IESS', 'permiso de bomberos', 'registro de marca'], 0, [
    'Correcto: Registro Único de Contribuyentes.',
    'El IESS maneja la seguridad social.',
    'Es un permiso de funcionamiento local.',
    'Protege el nombre comercial, no es tributario.',
  ], {formato: 'completamiento'}),
  d(4, 'emp-tributos-1', 'Une cada principio tributario con su significado.', ['1b, 2c, 3a', '1c, 2b, 3a', '1a, 2c, 3b', '1b, 2a, 3c'], 0, [
    'Correcto: generalidad-todos pagan, progresividad-paga más quien tiene más, irretroactividad-rige hacia el futuro.',
    'La generalidad no se refiere a la capacidad económica.',
    'La generalidad no trata del tiempo de las normas.',
    'La progresividad no trata del tiempo de las normas.',
  ], {
    formato: 'emparejamiento',
    dificultad: 2,
    elementos: {izquierda: ['Generalidad', 'Progresividad', 'Irretroactividad'], derecha: ['Las normas rigen hacia el futuro', 'Pagan todos, sin privilegios', 'Paga más quien tiene más capacidad']},
    solucion: [1, 2, 0],
  }),
  d(5, 'emp-responsabilidad-1', '¿Cuál es una acción de responsabilidad social con el ambiente?', ['Reducir y reciclar los residuos', 'Subir los precios', 'Contratar sin afiliar al IESS', 'Ocultar defectos del producto'], 0, [
    'Correcto: cuida los recursos naturales.',
    'No tiene relación con el ambiente.',
    'Es una falta con los trabajadores.',
    'Es una falta con los clientes.',
  ]),

  // ───────────── Investigación de mercado y estadística ─────────────
  d(6, 'emp-investigacion-3', 'En una encuesta, el instrumento que se usa es el ____.', ['cuestionario', 'grupo focal', 'mapa de empatía', 'organigrama'], 0, [
    'Correcto: preguntas iguales para todos.',
    'El grupo focal es otra técnica.',
    'Es una herramienta del design thinking.',
    'Muestra la estructura de una organización.',
  ], {formato: 'completamiento'}),
  d(7, 'emp-estadistica-3', 'La mediana de 2, 4, 5, 9 y 15 es ____.', ['5', '7', '4', '9'], 0, [
    'Correcto: es el valor del centro de los datos ordenados.',
    'Es la media: 35 ÷ 5.',
    'Está antes del centro.',
    'Está después del centro.',
  ], {formato: 'completamiento', dificultad: 2}),

  // ───────────── Economía para la toma de decisiones ─────────────
  d(8, 'emp-administracion-3', 'Ordena los pasos del control administrativo.', ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '2, 4, 3, 1'], 0, [
    'Correcto: fijar el estándar, medir, comparar y corregir.',
    'Primero hay que fijar el estándar.',
    'Antes de comparar hay que medir.',
    'Se corrige al final, después de comparar.',
  ], {formato: 'ordenamiento', dificultad: 2, elementos: ['Comparar lo real con el estándar', 'Fijar el estándar', 'Corregir las diferencias', 'Medir lo que ocurrió'], solucion: [1, 3, 0, 2]}),
  d(9, 'emp-micro-1', 'Según la ley de la demanda, si el precio de un producto baja, la cantidad comprada ____.', ['sube', 'baja', 'no cambia', 'llega a cero'], 0, [
    'Correcto: a menor precio, se compra más.',
    'Eso ocurre cuando el precio sube.',
    'Sí cambia.',
    'Al contrario, aumenta.',
  ], {formato: 'completamiento'}),
  d(10, 'emp-macro-1', '¿Qué indicador mide el aumento general de los precios?', ['La inflación', 'El PIB', 'La balanza de pagos', 'El tipo de cambio'], 0, [
    'Correcto: el dinero compra menos.',
    'El PIB mide la producción.',
    'La balanza registra transacciones con el exterior.',
    'El tipo de cambio es el precio de una moneda en otra.',
  ]),

  // ───────────── Formulación del proyecto ─────────────
  d(11, 'emp-idea-1', '¿Cuáles son etapas del design thinking?', ['1, 2 y 4', '1, 2 y 3', '2, 3 y 4', '1 y 3'], 0, [
    'Correcto: empatizar, prototipar y evaluar.',
    'Facturar no es una etapa del design thinking.',
    'Facturar no es una etapa del design thinking.',
    'Facturar no es una etapa y faltan otras.',
  ], {formato: 'seleccion', elementos: ['Empatizar', 'Prototipar', 'Facturar', 'Evaluar'], solucion: [0, 1, 3]}),
  d(12, 'emp-organizacion-1', 'En el lienzo de modelo de negocio, el bloque que indica a quiénes se dirige el negocio es ____.', ['los segmentos de clientes', 'la estructura de costos', 'las actividades clave', 'los socios clave'], 0, [
    'Correcto: por ahí se empieza el lienzo.',
    'Resume los costos.',
    'Son lo que hay que hacer muy bien.',
    'Son los aliados y proveedores.',
  ], {formato: 'completamiento'}),
  d(13, 'emp-inversion-2', 'Un producto se vende a $5, su costo variable es $3 y los costos fijos son $1 000. El punto de equilibrio es de ____ unidades.', ['500', '200', '333', '1 000'], 0, [
    'Correcto: 1 000 ÷ (5 − 3) = 500.',
    'Sería dividir para el precio sin restar el costo variable.',
    'Sería dividir para el costo variable.',
    'Son los costos fijos.',
  ], {formato: 'completamiento', dificultad: 2}),
  d(14, 'emp-marketing-2', 'En las 4P del marketing, la P que se refiere a los canales para llegar al cliente es ____.', ['la plaza', 'la promoción', 'el precio', 'el producto'], 0, [
    'Correcto: es la distribución.',
    'La promoción es la comunicación.',
    'El precio es lo que se cobra.',
    'El producto es lo que se ofrece.',
  ], {formato: 'completamiento'}),

  // ───────────── Evaluación del proyecto ─────────────
  d(15, 'emp-viabilidad-1', '¿Cuándo conviene un proyecto según el VAN?', ['Cuando el VAN es mayor que cero', 'Cuando el VAN es negativo', 'Cuando el VAN es igual a la inversión', 'Nunca, el VAN no sirve para decidir'], 0, [
    'Correcto: el proyecto genera más valor del que cuesta.',
    'Un VAN negativo indica pérdida de valor.',
    'No es el criterio.',
    'Es uno de los criterios principales.',
  ]),
];
