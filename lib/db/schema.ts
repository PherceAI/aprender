import {sql} from 'drizzle-orm';
import {
  type AnyPgColumn,
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  smallint,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

// Las columnas se escriben en camelCase aquí y quedan en snake_case en Postgres (casing: 'snake_case').

// ───────────── Contenido: lo que se enseña (igual para todos los docentes) ─────────────

export const especialidades = pgTable('especialidades', {
  id: text().primaryKey(),
  nombre: text().notNull(),
  nivel: text().notNull(),
  estado: text({enum: ['activa', 'proximamente']}).notNull(),
  orden: integer().notNull().default(0),
});

/** Un bloque es una prueba del Ineval (p. ej. Conocimientos generales: 39 preguntas, 45 min). */
export const bloques = pgTable('bloques', {
  id: text().primaryKey(),
  nombre: text().notNull(),
  descripcion: text().notNull().default(''),
  /** Compartido = lo rinden todas las especialidades (Conocimientos generales). */
  compartido: boolean().notNull(),
  preguntasExamen: integer().notNull(),
  minutosExamen: integer().notNull(),
});

export const especialidadBloques = pgTable(
  'especialidad_bloques',
  {
    especialidadId: text()
      .notNull()
      .references(() => especialidades.id, {onDelete: 'cascade'}),
    bloqueId: text()
      .notNull()
      .references(() => bloques.id, {onDelete: 'cascade'}),
    orden: integer().notNull(),
  },
  (t) => [primaryKey({columns: [t.especialidadId, t.bloqueId]})]
);

export const unidades = pgTable('unidades', {
  id: text().primaryKey(),
  bloqueId: text()
    .notNull()
    .references(() => bloques.id, {onDelete: 'cascade'}),
  nombre: text().notNull(),
  orden: integer().notNull(),
  /** La asignatura que agrupa la unidad cuando un bloque mezcla varias (EGB 2.º a 7.º: Matemática, Lengua…). */
  asignatura: text(),
});

export const temas = pgTable('temas', {
  id: text().primaryKey(),
  unidadId: text()
    .notNull()
    .references(() => unidades.id, {onDelete: 'cascade'}),
  nombre: text().notNull(),
  orden: integer().notNull(),
  /** Abierto = su contenido ya está listo para estudiar. */
  abierto: boolean().notNull().default(false),
  videoUrl: text(),
  videoTitulo: text(),
});

/** Una lección por subtema de la ficha. */
export const lecciones = pgTable('lecciones', {
  id: text().primaryKey(),
  temaId: text()
    .notNull()
    .references(() => temas.id, {onDelete: 'cascade'}),
  titulo: text().notNull(),
  objetivo: text().notNull(),
  minutos: integer().notNull().default(6),
  orden: integer().notNull(),
  contenido: jsonb(),
});

export const FORMATOS = ['simple', 'completamiento', 'seleccion', 'ordenamiento', 'emparejamiento'] as const;
export const USOS = ['diagnostico', 'diagnostico-tema', 'practica', 'prueba', 'simulacro'] as const;

export const preguntas = pgTable(
  'preguntas',
  {
    id: text().primaryKey(),
    temaId: text()
      .notNull()
      .references(() => temas.id, {onDelete: 'cascade'}),
    leccionId: text().references(() => lecciones.id, {onDelete: 'set null'}),
    formato: text({enum: FORMATOS}).notNull(),
    enunciado: text().notNull(),
    /** Lista numerada (selección, ordenamiento) o columnas {izquierda, derecha} (emparejamiento). */
    elementos: jsonb(),
    /** La respuesta en forma interactiva: índices a seleccionar, el orden, o la pareja de cada fila. */
    solucion: jsonb(),
    opciones: jsonb().$type<string[]>().notNull(),
    correcta: smallint().notNull(),
    explicaciones: jsonb().$type<string[]>().notNull(),
    usos: text().array().notNull(),
    dificultad: smallint().notNull(),
    /** Pregunta sobre un dibujo: cada opción corresponde a una zona del laboratorio. */
    dibujo: jsonb(),
    estado: text({enum: ['aprobada', 'borrador']}).notNull().default('aprobada'),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('preguntas_tema').on(t.temaId)]
);

/** Las tarjetas de repaso de cada tema (el mazo «Repasa las ideas clave»). Se generan de las lecciones: contenido/tarjetas.ts. */
export const tarjetas = pgTable(
  'tarjetas',
  {
    id: text().primaryKey(),
    temaId: text()
      .notNull()
      .references(() => temas.id, {onDelete: 'cascade'}),
    leccionId: text()
      .notNull()
      .references(() => lecciones.id, {onDelete: 'cascade'}),
    contexto: text().notNull(),
    frente: text().notNull(),
    /** Una línea, o dos con etiqueta (las columnas de una comparación). */
    reverso: jsonb().$type<{etiqueta?: string; texto: string}[]>().notNull(),
    orden: integer().notNull(),
  },
  (t) => [index('tarjetas_tema').on(t.temaId)]
);

// ───────────── Docentes y su avance ─────────────

export const usuarios = pgTable(
  'usuarios',
  {
    id: text().primaryKey(),
    nombre: text().notNull(),
    correo: text().notNull(),
    claveHash: text().notNull(),
    /** vendedora: entra solo a su panel de ventas (/ventas). */
    rol: text({enum: ['docente', 'admin', 'vendedora']}).notNull().default('docente'),
    /** «gratis»: se registró solo; hace el diagnóstico y elige LECCIONES_GRATIS lección de cualquier tema. «completo»: pagó o la cuenta la creó el administrador. */
    plan: text({enum: ['gratis', 'completo']}).notNull().default('completo'),
    especialidadId: text().references(() => especialidades.id),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
    ultimoIngreso: timestamp({withTimezone: true}),
    /** Cuenta demo de un vendedor (lib/demo.ts): la usa para mostrar Pragma en las escuelas. No cuenta en las cifras. */
    demoDe: integer().references((): AnyPgColumn => referidores.id, {onDelete: 'cascade'}),
  },
  (t) => [uniqueIndex('usuarios_correo_unico').on(sql`lower(${t.correo})`), uniqueIndex('usuarios_demo_unico').on(t.demoDe)]
);

export const TIPOS_INTENTO = ['diagnostico', 'diagnostico-tema', 'practica', 'prueba-tema', 'repaso', 'simulacro'] as const;

export const intentos = pgTable(
  'intentos',
  {
    id: text().primaryKey(),
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    tipo: text({enum: TIPOS_INTENTO}).notNull(),
    /** Tema, unidad o bloque al que pertenece el intento (si aplica). */
    referencia: text(),
    /** Preguntas en el orden en que se presentan, congeladas al iniciar. */
    preguntaIds: jsonb().$type<string[]>().notNull(),
    iniciado: timestamp({withTimezone: true}).notNull().defaultNow(),
    terminado: timestamp({withTimezone: true}),
    limiteSeg: integer(),
    puntaje: smallint(),
    /** Preparación antes y después de terminarlo (para mostrar cuánto subió, igual en cada recarga). */
    prepAntes: smallint(),
    prepDespues: smallint(),
    /** Nivel antes y después de cada tema que tocó: [{id, nombre, antes, despues}]. */
    cambios: jsonb().$type<{id: string; nombre: string; antes: number; despues: number}[]>(),
  },
  (t) => [index('intentos_usuario').on(t.usuarioId, t.tipo)]
);

/** La preparación del docente al final de cada día que estudió: su evolución en «Mi progreso». */
export const preparacionDias = pgTable(
  'preparacion_dias',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    /** Día de Ecuador, AAAA-MM-DD. */
    dia: text().notNull(),
    preparacion: smallint().notNull(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.dia]})]
);

export const respuestas = pgTable(
  'respuestas',
  {
    id: serial().primaryKey(),
    intentoId: text()
      .notNull()
      .references(() => intentos.id, {onDelete: 'cascade'}),
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    preguntaId: text()
      .notNull()
      .references(() => preguntas.id, {onDelete: 'cascade'}),
    /** Índice de la opción elegida (0–3). Null = se acabó el tiempo sin responder. */
    elegida: smallint(),
    correcta: boolean().notNull(),
    seguridad: text({enum: ['lo-se', 'creo', 'adivine']}),
    segundos: integer(),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  // Por docente: racha, actividad, «Mi progreso» y las falladas se buscan por usuario y fecha.
  (t) => [uniqueIndex('respuestas_una_por_intento').on(t.intentoId, t.preguntaId), index('respuestas_usuario').on(t.usuarioId, t.creado)]
);

export const ESTADOS_DOMINIO = ['sin-empezar', 'aprendiendo', 'dominado', 'repasar'] as const;

export const dominio = pgTable(
  'dominio',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    temaId: text()
      .notNull()
      .references(() => temas.id, {onDelete: 'cascade'}),
    nivel: smallint().notNull().default(0),
    estado: text({enum: ESTADOS_DOMINIO}).notNull().default('sin-empezar'),
    actualizado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.temaId]})]
);

/** Repaso espaciado (cajas de Leitner): caja 0 = mañana, luego 3, 7, 14 y 30 días. */
export const repaso = pgTable(
  'repaso',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    preguntaId: text()
      .notNull()
      .references(() => preguntas.id, {onDelete: 'cascade'}),
    caja: smallint().notNull().default(0),
    proxima: date().notNull(),
    aciertos: integer().notNull().default(0),
    fallos: integer().notNull().default(0),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.preguntaId]}), index('repaso_proxima').on(t.usuarioId, t.proxima)]
);

/** Las tarjetas que al docente le costaron: vuelven con las mismas cajas que las preguntas (1, 3, 7, 14 y 30 días). */
export const repasoTarjetas = pgTable(
  'repaso_tarjetas',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    tarjetaId: text()
      .notNull()
      .references(() => tarjetas.id, {onDelete: 'cascade'}),
    caja: smallint().notNull().default(0),
    proxima: date().notNull(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.tarjetaId]}), index('repaso_tarjetas_proxima').on(t.usuarioId, t.proxima)]
);

export const progresoLecciones = pgTable(
  'progreso_lecciones',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    leccionId: text()
      .notNull()
      .references(() => lecciones.id, {onDelete: 'cascade'}),
    completada: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.leccionId]})]
);

/** Las lecciones que un docente con cuenta gratis eligió abrir (hasta LECCIONES_GRATIS, de cualquier tema). */
export const leccionesElegidas = pgTable(
  'lecciones_elegidas',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    leccionId: text()
      .notNull()
      .references(() => lecciones.id, {onDelete: 'cascade'}),
    elegida: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.leccionId]})]
);

export const notas = pgTable(
  'notas',
  {
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    leccionId: text()
      .notNull()
      .references(() => lecciones.id, {onDelete: 'cascade'}),
    texto: text().notNull(),
    actualizado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [primaryKey({columns: [t.usuarioId, t.leccionId]})]
);

export const tutorMensajes = pgTable(
  'tutor_mensajes',
  {
    id: serial().primaryKey(),
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    /** La lección de la conversación. Null = «¿Por qué me equivoqué?» fuera de una lección. */
    leccionId: text().references(() => lecciones.id, {onDelete: 'cascade'}),
    rol: text({enum: ['docente', 'tutor']}).notNull(),
    texto: text().notNull(),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('tutor_conversacion').on(t.usuarioId, t.leccionId)]
);

// ───────────── Revisión antes del lanzamiento (se apaga quitando REVISION_CLAVE) ─────────────

export const TIPOS_COMENTARIO = ['mejorar', 'quitar', 'agregar', 'error', 'gusta'] as const;

/** Comentarios que deja el revisor (el docente experto) anclados a una parte de una pantalla. */
export const comentariosRevision = pgTable(
  'comentarios_revision',
  {
    id: serial().primaryKey(),
    autor: text().notNull(),
    /** La pantalla: ruta con su búsqueda, p. ej. /curso/anatomia-celular. */
    ruta: text().notNull(),
    /** Selector CSS de la parte comentada; vacío = la pantalla entera. */
    ancla: text().notNull().default(''),
    /** El texto que se veía en esa parte, para reconocerla aunque cambie el diseño. */
    muestra: text().notNull().default(''),
    tipo: text({enum: TIPOS_COMENTARIO}).notNull(),
    texto: text().notNull(),
    /** Ancho de la pantalla al comentar (para saber si fue en teléfono o computadora). */
    ancho: integer().notNull().default(0),
    resuelto: boolean().notNull().default(false),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('comentarios_revision_ruta').on(t.ruta)]
);

// ───────────── Pagos (pago único hasta el examen 2027) ─────────────

export const METODOS_PAGO = ['deuna', 'transferencia', 'tarjeta'] as const;
export const ESTADOS_PAGO = ['pendiente', 'aprobado', 'rechazado'] as const;

/** Cada intento de pago de un docente. Deuna y transferencia los aprueba el administrador; tarjeta, Payphone. */
export const pagos = pgTable(
  'pagos',
  {
    id: serial().primaryKey(),
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    metodo: text({enum: METODOS_PAGO}).notNull(),
    /** En centavos. */
    monto: integer().notNull(),
    estado: text({enum: ESTADOS_PAGO}).notNull().default('pendiente'),
    /** Número de comprobante o referencia que escribe el docente (o el id de Payphone). */
    referencia: text().notNull().default(''),
    /** Nombre del archivo de la foto del comprobante (en el volumen), si la subió. */
    archivo: text(),
    /** Motivo del rechazo, para el docente. */
    nota: text(),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
    revisado: timestamp({withTimezone: true}),
  },
  (t) => [
    index('pagos_estado').on(t.estado),
    index('pagos_usuario').on(t.usuarioId),
    // Un solo pago en revisión por docente, aunque toque «Ya pagué» dos veces a la vez.
    uniqueIndex('pagos_un_pendiente').on(t.usuarioId).where(sql`estado = 'pendiente'`),
    // Un pago de Payphone se registra una sola vez, aunque se confirme desde dos pestañas a la vez.
    uniqueIndex('pagos_tarjeta_unica').on(t.referencia).where(sql`metodo = 'tarjeta'`),
  ]
);

/** Ajustes que el administrador cambia desde el panel (datos de cobro). */
export const ajustes = pgTable('ajustes', {
  clave: text().primaryKey(),
  valor: text().notNull(),
});

// ───────────── Vendedores: el equipo que lleva Pragma a los docentes ─────────────

export const ESTADOS_COMISION = ['por-pagar', 'pagada'] as const;
/**
 * vendedor: del equipo de ventas (entró por invitación). docente: el código que recibe el docente al pagar (lib/referidos.ts).
 * pragma: un código de la propia Pragma, sin persona detrás ni comisión (MASTERCLASS, lib/masterclass.ts).
 */
export const TIPOS_REFERIDOR = ['vendedor', 'docente', 'pragma'] as const;

/**
 * Cada código para recomendar Pragma, con su enlace (/r/CODIGO). Hay dos tipos:
 * - vendedor: entra por la invitación del administrador (lib/vendedoras.ts), con una cuenta solo de ventas (rol vendedora)
 *   o con su misma cuenta de docente.
 * - docente: el docente que ya pagó recibe su código para recomendar (lib/referidos.ts dice cuánto gana).
 * Gana cuando el docente que trajo paga. (La tabla conserva el nombre «referidores»: los que trae son sus «referidos».)
 */
export const referidores = pgTable(
  'referidores',
  {
    id: serial().primaryKey(),
    /** El código del enlace, en mayúsculas: /r/MARIA. */
    codigo: text().notNull(),
    nombre: text().notNull(),
    tipo: text({enum: TIPOS_REFERIDOR}).notNull().default('vendedor'),
    /** Su cuenta: la de ventas o la de docente con la que aceptó la invitación (o con la que pagó, si es tipo docente). */
    usuarioId: text().references(() => usuarios.id, {onDelete: 'cascade'}),
    /** Su WhatsApp, para el administrador. */
    contacto: text().notNull().default(''),
    /** Dónde se le paga (número de Deuna o cuenta). */
    cobro: text().notNull().default(''),
    /** Apagado: su enlace deja de anotar docentes nuevos (lo ya ganado se le paga igual). */
    activo: boolean().notNull().default(true),
    /** Última vez que abrió su panel: lo que pasó después se le marca como nuevo. */
    vistoPanel: timestamp({withTimezone: true}),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [uniqueIndex('referidores_codigo_unico').on(t.codigo), uniqueIndex('referidores_usuario_unico').on(t.usuarioId)]
);

/** Qué vendedor trajo a cada docente. El primero es el que vale y no se cambia. */
export const referidos = pgTable(
  'referidos',
  {
    usuarioId: text()
      .primaryKey()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    referidorId: integer()
      .notNull()
      .references(() => referidores.id, {onDelete: 'cascade'}),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('referidos_referidor').on(t.referidorId)]
);

/** Invitación del administrador para entrar al equipo de ventas. Sirve una sola vez y vence. */
export const invitacionesVendedora = pgTable('invitaciones_vendedora', {
  token: text().primaryKey(),
  creada: timestamp({withTimezone: true}).notNull().defaultNow(),
  vence: timestamp({withTimezone: true}).notNull(),
  usada: timestamp({withTimezone: true}),
  usuarioId: text().references(() => usuarios.id, {onDelete: 'set null'}),
});

/**
 * Lo que se le debe a quien recomendó: por cada docente que pagó, $10 en total, una sola vez.
 * A un vendedor (o a un docente que llegó solo) le tocan los $10; si recomendó un docente que llegó con alguien,
 * se reparten $5 y $5 (dos filas, una por persona).
 */
export const comisiones = pgTable(
  'comisiones',
  {
    id: serial().primaryKey(),
    referidorId: integer()
      .notNull()
      .references(() => referidores.id, {onDelete: 'cascade'}),
    /** El docente que pagó. Con cada persona, una sola comisión por él. */
    usuarioId: text()
      .notNull()
      .references(() => usuarios.id, {onDelete: 'cascade'}),
    pagoId: integer()
      .notNull()
      .references(() => pagos.id, {onDelete: 'cascade'}),
    /** En centavos. */
    monto: integer().notNull(),
    estado: text({enum: ESTADOS_COMISION}).notNull().default('por-pagar'),
    creada: timestamp({withTimezone: true}).notNull().defaultNow(),
    pagada: timestamp({withTimezone: true}),
  },
  (t) => [uniqueIndex('comisiones_usuario_referidor_unico').on(t.usuarioId, t.referidorId), index('comisiones_referidor').on(t.referidorId)]
);

// ───────────── Masterclass: la presentación gratis en vivo (lib/masterclass.ts) ─────────────

/** Quienes reservaron su lugar en la masterclass. La fecha, el enlace de Meet y el del grupo viven en «ajustes». */
export const inscritosMasterclass = pgTable(
  'inscritos_masterclass',
  {
    id: serial().primaryKey(),
    nombre: text().notNull(),
    /** Solo dígitos, como lo escribió (0991234567 o 593991234567). Uno por número: si se inscribe otra vez, se actualiza. */
    whatsapp: text().notNull(),
    especialidad: text().notNull().default(''),
    /** Su cuenta de Pragma, si ya la tenía al inscribirse o la creó después desde este navegador. */
    usuarioId: text().references(() => usuarios.id, {onDelete: 'set null'}),
    creado: timestamp({withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [uniqueIndex('inscritos_masterclass_whatsapp').on(t.whatsapp)]
);
