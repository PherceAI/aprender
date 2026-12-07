import {randomBytes, randomInt} from 'node:crypto';
import {and, desc, eq, inArray, ne, sql} from 'drizzle-orm';
import type {Db} from './db';
import {comisiones, intentos, pagos, referidores, referidos, usuarios} from './db/schema';

// Quién gana por recomendar (decisión del dueño del 7 dic; reemplaza la del 30 nov, que dejaba solo a los vendedores):
// - Por cada docente que paga con un código, Pragma reparte $10 en total, una sola vez.
// - Vendedor del equipo (entra por invitación, lib/vendedoras.ts): $10 por cada docente que paga con su código.
// - El docente que ya pagó recibe su propio código (tipo docente):
//   · si llegó solo, por la página, cuenta como del equipo: gana los $10;
//   · si llegó con alguien que gana los $10 (un vendedor o un docente que llegó solo): $5 para él y $5 para quien lo trajo;
//   · si llegó con un docente que gana $5 (tercer nivel), no tiene código: para ganar, entra al equipo (/equipo).
// - Vale el primer código del docente y queda fijo. Con cualquier código paga $45 en vez de $50 (lib/pagos.ts).
// - Los códigos de Pragma (tipo pragma, como MASTERCLASS: lib/masterclass.ts) dan el precio de $45 sin comisión:
//   para repartir, quien llegó con uno cuenta como si hubiera llegado solo.

/** Lo que Pragma reparte por cada docente que paga con un código. */
export const COMISION_VENDEDORA = 1000;
/** La mitad de cada uno cuando recomienda un docente que llegó con alguien. */
export const COMISION_DOCENTE = 500;
export const COOKIE_REF = 'pragma_ref';
export const DIAS_REF = 30;

export type Referidor = typeof referidores.$inferSelect;
export type ResultadoAsignar = 'ok' | 'invalido' | 'ya-tiene' | 'ya-pago';

export class ErrorReferido extends Error {}

export const dolares = (centavos: number) => `$${(centavos / 100).toFixed(centavos % 100 ? 2 : 0)}`;

/** Mayúsculas y números, sin tildes ni espacios: «maría 1» → «MARIA1». */
export function normalizarCodigo(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 16);
}

export async function referidorPorCodigo(db: Db, codigo: string): Promise<Referidor | null> {
  const c = normalizarCodigo(codigo);
  if (c.length < 3) return null;
  const [r] = await db.select().from(referidores).where(eq(referidores.codigo, c));
  return r ?? null;
}

/** El código sale del primer nombre («Pepita Ruiz» → PEPITA); si ya lo usa otro, se le agrega un número. */
async function codigoLibre(db: Db, nombre: string): Promise<string> {
  const raiz = normalizarCodigo(nombre.split(/\s+/)[0] ?? '').replace(/\d/g, '').slice(0, 8) || 'PRAGMA';
  if (raiz.length >= 3 && !(await referidorPorCodigo(db, raiz))) return raiz;
  for (let i = 0; i < 25; i++) {
    const c = `${raiz}${randomInt(10, 1000)}`;
    if (!(await referidorPorCodigo(db, c))) return c;
  }
  return `${raiz}${randomBytes(3).toString('hex').toUpperCase()}`;
}

/** Crea el código unido a su cuenta: el del vendedor al aceptar la invitación (lib/vendedoras.ts) o el del docente al pagar. */
export async function crearVendedor(db: Db, d: {nombre: string; usuarioId: string; tipo?: Referidor['tipo']}): Promise<Referidor> {
  const nombre = d.nombre.trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!nombre) throw new ErrorReferido('Falta el nombre');
  for (let i = 0; i < 3; i++) {
    // Si el código salió repetido al mismo tiempo que otro, se prueba con otro.
    const [r] = await db
      .insert(referidores)
      .values({codigo: await codigoLibre(db, nombre), nombre, usuarioId: d.usuarioId, tipo: d.tipo ?? 'vendedor'})
      .onConflictDoNothing()
      .returning();
    if (r) return r;
    const [ya] = await db.select().from(referidores).where(eq(referidores.usuarioId, d.usuarioId));
    if (ya) return ya;
  }
  throw new ErrorReferido('No pudimos crear tu código. Inténtalo otra vez.');
}

/** El código de esta cuenta (de vendedor o de docente), o null si no tiene. */
export async function referidorDeUsuario(db: Db, usuarioId: string): Promise<Referidor | null> {
  const [r] = await db.select().from(referidores).where(eq(referidores.usuarioId, usuarioId));
  return r ?? null;
}

/** Quien trajo a este docente (el código con que se registró), o null si llegó solo. */
/** Quién gana por traerlo; null si llegó solo o con un código de Pragma. */
async function quienLoTrajo(db: Db, usuarioId: string): Promise<Referidor | null> {
  const [f] = await db.select({r: referidores}).from(referidos).innerJoin(referidores, eq(referidores.id, referidos.referidorId)).where(eq(referidos.usuarioId, usuarioId));
  return f && f.r.tipo !== 'pragma' ? f.r : null;
}

/** Cuánto gana un docente por cada uno que paga con su código y quién se lleva la otra parte; null si es del tercer nivel. */
export type Nivel = {gana: number; arriba: Referidor | null};

export async function nivelDocente(db: Db, usuarioId: string): Promise<Nivel | null> {
  const arriba = await quienLoTrajo(db, usuarioId);
  if (!arriba) return {gana: COMISION_VENDEDORA, arriba: null};
  // Quien lo trajo gana los $10 si es vendedor o si es un docente que llegó solo.
  const ganaCompleto = arriba.tipo === 'vendedor' || !arriba.usuarioId || !(await quienLoTrajo(db, arriba.usuarioId));
  return ganaCompleto ? {gana: COMISION_DOCENTE, arriba} : null;
}

const nivelDe = (db: Db, r: Referidor): Promise<Nivel | null> =>
  r.tipo === 'vendedor' || !r.usuarioId ? Promise.resolve({gana: COMISION_VENDEDORA, arriba: null}) : nivelDocente(db, r.usuarioId);

/**
 * El código del docente para recomendar Pragma: el que ya tiene (de vendedor o de docente) o uno nuevo si puede tenerlo
 * (ya tiene el acceso completo, no es una demo y no es del tercer nivel). Devuelve también cuánto gana por cada uno.
 */
export async function codigoDeDocente(db: Db, usuarioId: string): Promise<{referidor: Referidor; nivel: Nivel} | null> {
  const ya = await referidorDeUsuario(db, usuarioId);
  if (ya) {
    const nivel = await nivelDe(db, ya);
    return nivel && {referidor: ya, nivel};
  }
  const [u] = await db.select({nombre: usuarios.nombre, rol: usuarios.rol, plan: usuarios.plan, demoDe: usuarios.demoDe}).from(usuarios).where(eq(usuarios.id, usuarioId));
  if (!u || u.rol !== 'docente' || u.plan !== 'completo' || u.demoDe !== null) return null;
  const nivel = await nivelDocente(db, usuarioId);
  if (!nivel) return null;
  return {referidor: await crearVendedor(db, {nombre: u.nombre, usuarioId, tipo: 'docente'}), nivel};
}

// ── Anotar quién trajo al docente ──

/**
 * Anota que este docente llegó con el código del vendedor.
 * Vale solo si todavía no pagó y si nadie lo trajo antes (el primero no se cambia).
 */
export async function asignarReferido(db: Db, usuarioId: string, codigo: string, ahora: Date = new Date()): Promise<ResultadoAsignar> {
  const r = await referidorPorCodigo(db, codigo);
  if (!r || !r.activo || r.usuarioId === usuarioId) return 'invalido';
  const [u] = await db.select({rol: usuarios.rol, plan: usuarios.plan, demoDe: usuarios.demoDe}).from(usuarios).where(eq(usuarios.id, usuarioId));
  if (!u || u.rol !== 'docente' || u.demoDe !== null) return 'invalido';
  const [previo] = await db.select({referidorId: referidos.referidorId}).from(referidos).where(eq(referidos.usuarioId, usuarioId));
  if (previo) return previo.referidorId === r.id ? 'ok' : 'ya-tiene';
  if (u.plan === 'completo') return 'ya-pago';
  await db.insert(referidos).values({usuarioId, referidorId: r.id, creado: ahora}).onConflictDoNothing();
  const [quedo] = await db.select({referidorId: referidos.referidorId}).from(referidos).where(eq(referidos.usuarioId, usuarioId));
  return quedo?.referidorId === r.id ? 'ok' : 'ya-tiene';
}

/** Quién trajo a este docente (para mostrárselo en la pantalla de pago). */
export async function referidoDe(db: Db, usuarioId: string): Promise<{nombre: string; codigo: string; tipo: Referidor['tipo']} | null> {
  const [f] = await db
    .select({nombre: referidores.nombre, codigo: referidores.codigo, tipo: referidores.tipo})
    .from(referidos)
    .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
    .where(eq(referidos.usuarioId, usuarioId));
  return f ?? null;
}

// ── Comisiones ──

/**
 * Al aprobarse un pago: si el docente llegó con un código, se anotan las comisiones (una sola vez por persona):
 * $10 para quien lo trajo, o $5 y $5 si lo trajo un docente que llegó con alguien. Devuelve las que se anotaron.
 */
export async function registrarComision(db: Db, pagoId: number, ahora: Date = new Date()) {
  const [p] = await db
    .select({usuarioId: pagos.usuarioId})
    .from(pagos)
    .where(and(eq(pagos.id, pagoId), eq(pagos.estado, 'aprobado')));
  if (!p) return [];
  const partes = await repartoDe(db, p.usuarioId);
  if (!partes.length) return [];
  return db
    .insert(comisiones)
    .values(partes.map((x) => ({referidorId: x.referidor.id, monto: x.monto, usuarioId: p.usuarioId, pagoId, creada: ahora})))
    .onConflictDoNothing()
    .returning();
}

/** A quién van los $10 cuando este docente pague: todo a quien lo trajo o, si lo trajo un docente que llegó con alguien, $5 y $5. */
export async function repartoDe(db: Db, usuarioId: string): Promise<{referidor: Referidor; monto: number}[]> {
  const r = await quienLoTrajo(db, usuarioId);
  const nivel = r && (await nivelDe(db, r));
  if (!r || !nivel) return [];
  return [{referidor: r, monto: nivel.gana}, ...(nivel.arriba ? [{referidor: nivel.arriba, monto: COMISION_VENDEDORA - nivel.gana}] : [])];
}

/** El administrador le pagó: todo lo que estaba por pagar queda pagado. Devuelve cuánto era. */
export async function marcarPagadas(db: Db, referidorId: number, ahora: Date = new Date()): Promise<number> {
  const filas = await db
    .update(comisiones)
    .set({estado: 'pagada', pagada: ahora})
    .where(and(eq(comisiones.referidorId, referidorId), eq(comisiones.estado, 'por-pagar')))
    .returning({monto: comisiones.monto});
  return filas.reduce((s, f) => s + f.monto, 0);
}

// ── Cifras ──

/** registrados y pagaron: los que se registraron con su código. porTusDocentes: los que pagaron con el código de un docente que trajo él. */
export type Cifras = {registrados: number; pagaron: number; porTusDocentes: number; ganado: number; pagado: number; porPagar: number; ultimoPago: Date | null};

/**
 * Cómo va cada docente que trajo:
 * pago = pagó y le dio su comisión; en-revision = mandó su comprobante y falta aprobarlo;
 * activado = Pragma le abrió el acceso a mano (sin comisión); sin-pagar = solo tiene la cuenta gratis.
 */
export type EstadoDocente = 'pago' | 'en-revision' | 'activado' | 'sin-pagar';
export type DocenteTraido = {
  nombre: string;
  /** Cuándo se registró con el enlace o el código. */
  creado: Date;
  /** Lo más reciente entre registrarse, iniciar sesión y empezar una práctica, un diagnóstico o un simulacro. */
  ultimaActividad: Date;
  diagnosticoEn: Date | null;
  estado: EstadoDocente;
  /** Cuándo se aprobó su pago (y se anotó la comisión). */
  pagoEn: Date | null;
  /** Lo que ganó por él, en centavos. */
  ganado: number;
  /** Cuándo mandó el comprobante que está en revisión. */
  revisionDesde: Date | null;
  /** Si lo recomendó uno de sus docentes (y a él le tocó la mitad), el nombre de ese docente. */
  via: string | null;
};
/** Lo que pasó con sus docentes, lo más reciente primero. «nuevo» si pasó después de su última visita al panel. */
export type Novedad = {tipo: 'registro' | 'diagnostico' | 'comprobante' | 'pago'; nombre: string; cuando: Date; monto: number; nuevo: boolean; via: string | null};

const SIN_CIFRAS: Cifras = {registrados: 0, pagaron: 0, porTusDocentes: 0, ganado: 0, pagado: 0, porPagar: 0, ultimoPago: null};
const comoFecha = (v: unknown): Date | null => (v === null || v === undefined ? null : new Date(v as string));
/** La comisión es de un docente que se registró con el código de esta misma persona (y no por uno de sus docentes). */
const esDirecta = sql`exists (select 1 from ${referidos} where ${referidos.usuarioId} = ${comisiones.usuarioId} and ${referidos.referidorId} = ${comisiones.referidorId})`;

async function cifrasDe(db: Db, ids: number[]): Promise<Map<number, Cifras>> {
  const mapa = new Map<number, Cifras>();
  if (!ids.length) return mapa;
  const [regs, coms] = await Promise.all([
    db
      .select({id: referidos.referidorId, n: sql<number>`count(*)::int`})
      .from(referidos)
      .where(inArray(referidos.referidorId, ids))
      .groupBy(referidos.referidorId),
    db
      .select({
        id: comisiones.referidorId,
        directas: sql<number>`(count(*) filter (where ${esDirecta}))::int`,
        n: sql<number>`count(*)::int`,
        ganado: sql<number>`coalesce(sum(${comisiones.monto}), 0)::int`,
        pagado: sql<number>`coalesce(sum(${comisiones.monto}) filter (where ${comisiones.estado} = 'pagada'), 0)::int`,
        ultimoPago: sql`max(${comisiones.pagada})`.mapWith(comoFecha),
      })
      .from(comisiones)
      .where(inArray(comisiones.referidorId, ids))
      .groupBy(comisiones.referidorId),
  ]);
  for (const id of ids) mapa.set(id, {...SIN_CIFRAS});
  for (const r of regs) mapa.get(r.id)!.registrados = r.n;
  for (const c of coms)
    Object.assign(mapa.get(c.id)!, {pagaron: c.directas, porTusDocentes: c.n - c.directas, ganado: c.ganado, pagado: c.pagado, porPagar: c.ganado - c.pagado, ultimoPago: c.ultimoPago});
  return mapa;
}

/** Datos de avance del docente que se registró (referidos.usuarioId), para las filas del panel. */
const avance = {
  nombre: usuarios.nombre,
  creado: referidos.creado,
  plan: usuarios.plan,
  pagoEn: comisiones.creada,
  monto: comisiones.monto,
  revisionDesde: sql`(select max(${pagos.creado}) from ${pagos} where ${pagos.usuarioId} = ${referidos.usuarioId} and ${pagos.estado} = 'pendiente')`.mapWith(comoFecha),
  diagnosticoEn: sql`(select min(${intentos.terminado}) from ${intentos} where ${intentos.usuarioId} = ${referidos.usuarioId} and ${intentos.tipo} = 'diagnostico')`.mapWith(comoFecha),
  ultimaActividad: sql`greatest(${referidos.creado}, ${usuarios.ultimoIngreso}, (select max(${intentos.iniciado}) from ${intentos} where ${intentos.usuarioId} = ${referidos.usuarioId}))`.mapWith(comoFecha),
};

/**
 * Lo que ve en su panel quien recomienda: sus cifras, cada docente que trajo (nombre, fechas, avance y pago), los que
 * pagaron con el código de uno de sus docentes y las novedades. Lo ocurrido después de vistoAntes (su visita anterior) se marca como nuevo.
 */
export async function resumenReferidor(
  db: Db,
  referidorId: number,
  vistoAntes: Date | null = null
): Promise<{cifras: Cifras; docentes: DocenteTraido[]; novedades: Novedad[]}> {
  const [mapa, directos, indirectos] = await Promise.all([
    cifrasDe(db, [referidorId]),
    db
      .select(avance)
      .from(referidos)
      .innerJoin(usuarios, eq(usuarios.id, referidos.usuarioId))
      .leftJoin(comisiones, and(eq(comisiones.usuarioId, referidos.usuarioId), eq(comisiones.referidorId, referidorId)))
      .where(eq(referidos.referidorId, referidorId))
      .orderBy(desc(referidos.creado))
      .limit(500),
    db
      .select({...avance, via: referidores.nombre})
      .from(comisiones)
      .innerJoin(referidos, eq(referidos.usuarioId, comisiones.usuarioId))
      .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
      .innerJoin(usuarios, eq(usuarios.id, comisiones.usuarioId))
      .where(and(eq(comisiones.referidorId, referidorId), ne(referidos.referidorId, referidorId)))
      .orderBy(desc(comisiones.creada))
      .limit(500),
  ]);
  const docentes: DocenteTraido[] = [...directos.map((f) => ({...f, via: null})), ...indirectos]
    .map((f) => ({
      nombre: f.nombre,
      creado: f.creado,
      ultimaActividad: f.ultimaActividad ?? f.creado,
      diagnosticoEn: f.diagnosticoEn,
      estado: (f.pagoEn !== null ? 'pago' : f.plan === 'completo' ? 'activado' : f.revisionDesde ? 'en-revision' : 'sin-pagar') as EstadoDocente,
      pagoEn: f.pagoEn,
      ganado: f.monto ?? 0,
      revisionDesde: f.pagoEn === null && f.plan !== 'completo' ? f.revisionDesde : null,
      via: f.via,
    }))
    .sort((a, b) => b.creado.getTime() - a.creado.getTime());
  const eventos: Omit<Novedad, 'nuevo'>[] = docentes.flatMap((d) => [
    // De los que trajo uno de sus docentes, solo le interesa el pago (la mitad que le toca).
    ...(d.via ? [] : [{tipo: 'registro' as const, nombre: d.nombre, cuando: d.creado, monto: 0, via: null}]),
    ...(d.diagnosticoEn && !d.via ? [{tipo: 'diagnostico' as const, nombre: d.nombre, cuando: d.diagnosticoEn, monto: 0, via: null}] : []),
    ...(d.revisionDesde ? [{tipo: 'comprobante' as const, nombre: d.nombre, cuando: d.revisionDesde, monto: 0, via: null}] : []),
    ...(d.pagoEn ? [{tipo: 'pago' as const, nombre: d.nombre, cuando: d.pagoEn, monto: d.ganado, via: d.via}] : []),
  ]);
  const novedades = eventos
    .sort((a, b) => b.cuando.getTime() - a.cuando.getTime())
    .slice(0, 8)
    .map((e) => ({...e, nuevo: !vistoAntes || e.cuando > vistoAntes}));
  return {cifras: mapa.get(referidorId) ?? {...SIN_CIFRAS}, docentes, novedades};
}

/** Abrió su panel: lo que pase desde ahora será lo nuevo de su próxima visita. */
export async function marcarPanelVisto(db: Db, referidorId: number, ahora: Date = new Date()) {
  await db.update(referidores).set({vistoPanel: ahora}).where(eq(referidores.id, referidorId));
}

export type ReferidorConCifras = Referidor & Cifras & {correo: string | null; esDocente: boolean; gana: number; arriba: string | null};

/** Para el panel del administrador: todos los que tienen código (equipo y docentes). Primero a quien se le debe. */
export async function referidoresParaAdmin(db: Db): Promise<ReferidorConCifras[]> {
  const lista = await db
    .select({r: referidores, correo: usuarios.correo, rol: usuarios.rol})
    .from(referidores)
    .leftJoin(usuarios, eq(usuarios.id, referidores.usuarioId))
    .where(ne(referidores.tipo, 'pragma'))
    .orderBy(desc(referidores.creado));
  const mapa = await cifrasDe(
    db,
    lista.map((f) => f.r.id)
  );
  const niveles = await Promise.all(lista.map((f) => nivelDe(db, f.r)));
  return lista
    .map((f, i) => ({
      ...f.r,
      ...(mapa.get(f.r.id) ?? SIN_CIFRAS),
      correo: f.correo,
      esDocente: f.rol === 'docente',
      gana: niveles[i]?.gana ?? 0,
      arriba: niveles[i]?.arriba?.nombre ?? null,
    }))
    .sort((a, b) => b.porPagar - a.porPagar || b.pagaron - a.pagaron);
}

// ── Datos que edita el administrador ──

export async function guardarCobro(db: Db, referidorId: number, cobro: string) {
  await db.update(referidores).set({cobro: cobro.trim().slice(0, 200)}).where(eq(referidores.id, referidorId));
}

export async function activarReferidor(db: Db, referidorId: number, activo: boolean) {
  await db.update(referidores).set({activo}).where(eq(referidores.id, referidorId));
}
