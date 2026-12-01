import {randomBytes, randomInt} from 'node:crypto';
import {and, desc, eq, inArray, sql} from 'drizzle-orm';
import type {Db} from './db';
import {comisiones, intentos, pagos, referidores, referidos, usuarios} from './db/schema';

// Vendedores (decisión del 30 nov, con el cuñado del dueño):
// - Solo el equipo de ventas gana comisión: $10 por cada docente que paga con su enlace o su código.
// - Se entra al equipo por la invitación del administrador (lib/vendedoras.ts). Un docente que ya estudia
//   en Pragma puede entrar con su misma cuenta. Los docentes no tienen enlace propio para recomendar.
// - Una sola comisión por docente, para el vendedor que lo trajo. Vale el primero y queda fijo.
// - El docente paga el mismo precio, entre o no con un código.

export const COMISION_VENDEDORA = 1000;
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

/** Crea el vendedor unido a su cuenta. Lo usa la invitación al aceptarse (lib/vendedoras.ts). */
export async function crearVendedor(db: Db, d: {nombre: string; usuarioId: string}): Promise<Referidor> {
  const nombre = d.nombre.trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!nombre) throw new ErrorReferido('Falta el nombre');
  for (let i = 0; i < 3; i++) {
    // Si el código salió repetido al mismo tiempo que otro, se prueba con otro.
    const [r] = await db
      .insert(referidores)
      .values({codigo: await codigoLibre(db, nombre), nombre, usuarioId: d.usuarioId})
      .onConflictDoNothing()
      .returning();
    if (r) return r;
    const [ya] = await db.select().from(referidores).where(eq(referidores.usuarioId, d.usuarioId));
    if (ya) return ya;
  }
  throw new ErrorReferido('No pudimos crear tu código. Inténtalo otra vez.');
}

// ── Anotar qué vendedor trajo al docente ──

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

/** El vendedor que trajo a este docente (para mostrárselo en la pantalla de pago). */
export async function referidoDe(db: Db, usuarioId: string): Promise<{nombre: string} | null> {
  const [f] = await db
    .select({nombre: referidores.nombre})
    .from(referidos)
    .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
    .where(eq(referidos.usuarioId, usuarioId));
  return f ?? null;
}

// ── Comisiones ──

/** Al aprobarse un pago: si el docente llegó con un vendedor, se le anota su comisión (una sola vez). */
export async function registrarComision(db: Db, pagoId: number, ahora: Date = new Date()) {
  const [p] = await db
    .select({usuarioId: pagos.usuarioId})
    .from(pagos)
    .where(and(eq(pagos.id, pagoId), eq(pagos.estado, 'aprobado')));
  if (!p) return null;
  const [ref] = await db.select({referidorId: referidos.referidorId}).from(referidos).where(eq(referidos.usuarioId, p.usuarioId));
  if (!ref) return null;
  const [c] = await db
    .insert(comisiones)
    .values({referidorId: ref.referidorId, usuarioId: p.usuarioId, pagoId, monto: COMISION_VENDEDORA, creada: ahora})
    .onConflictDoNothing()
    .returning();
  return c ?? null;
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

export type Cifras = {registrados: number; pagaron: number; ganado: number; pagado: number; porPagar: number; ultimoPago: Date | null};

/**
 * Cómo va cada docente que trajo el vendedor:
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
  /** Lo que el vendedor ganó por él, en centavos. */
  ganado: number;
  /** Cuándo mandó el comprobante que está en revisión. */
  revisionDesde: Date | null;
};
/** Lo que pasó con sus docentes, lo más reciente primero. «nuevo» si pasó después de su última visita al panel. */
export type Novedad = {tipo: 'registro' | 'diagnostico' | 'comprobante' | 'pago'; nombre: string; cuando: Date; monto: number; nuevo: boolean};

const SIN_CIFRAS: Cifras = {registrados: 0, pagaron: 0, ganado: 0, pagado: 0, porPagar: 0, ultimoPago: null};
const comoFecha = (v: unknown): Date | null => (v === null || v === undefined ? null : new Date(v as string));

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
  for (const c of coms) Object.assign(mapa.get(c.id)!, {pagaron: c.n, ganado: c.ganado, pagado: c.pagado, porPagar: c.ganado - c.pagado, ultimoPago: c.ultimoPago});
  return mapa;
}

/**
 * Lo que ve el vendedor en su panel: sus cifras, cada docente que trajo (nombre, fechas, avance y pago)
 * y las novedades. Lo ocurrido después de vistoAntes (su visita anterior al panel) se marca como nuevo.
 */
export async function resumenReferidor(
  db: Db,
  referidorId: number,
  vistoAntes: Date | null = null
): Promise<{cifras: Cifras; docentes: DocenteTraido[]; novedades: Novedad[]}> {
  const [mapa, filas] = await Promise.all([
    cifrasDe(db, [referidorId]),
    db
      .select({
        nombre: usuarios.nombre,
        creado: referidos.creado,
        plan: usuarios.plan,
        pagoEn: comisiones.creada,
        monto: comisiones.monto,
        revisionDesde: sql`(select max(${pagos.creado}) from ${pagos} where ${pagos.usuarioId} = ${referidos.usuarioId} and ${pagos.estado} = 'pendiente')`.mapWith(comoFecha),
        diagnosticoEn: sql`(select min(${intentos.terminado}) from ${intentos} where ${intentos.usuarioId} = ${referidos.usuarioId} and ${intentos.tipo} = 'diagnostico')`.mapWith(comoFecha),
        ultimaActividad: sql`greatest(${referidos.creado}, ${usuarios.ultimoIngreso}, (select max(${intentos.iniciado}) from ${intentos} where ${intentos.usuarioId} = ${referidos.usuarioId}))`.mapWith(comoFecha),
      })
      .from(referidos)
      .innerJoin(usuarios, eq(usuarios.id, referidos.usuarioId))
      .leftJoin(comisiones, eq(comisiones.usuarioId, referidos.usuarioId))
      .where(eq(referidos.referidorId, referidorId))
      .orderBy(desc(referidos.creado))
      .limit(500),
  ]);
  const docentes: DocenteTraido[] = filas.map((f) => ({
    nombre: f.nombre,
    creado: f.creado,
    ultimaActividad: f.ultimaActividad ?? f.creado,
    diagnosticoEn: f.diagnosticoEn,
    estado: f.pagoEn !== null ? 'pago' : f.plan === 'completo' ? 'activado' : f.revisionDesde ? 'en-revision' : 'sin-pagar',
    pagoEn: f.pagoEn,
    ganado: f.monto ?? 0,
    revisionDesde: f.pagoEn === null && f.plan !== 'completo' ? f.revisionDesde : null,
  }));
  const eventos: Omit<Novedad, 'nuevo'>[] = docentes.flatMap((d) => [
    {tipo: 'registro' as const, nombre: d.nombre, cuando: d.creado, monto: 0},
    ...(d.diagnosticoEn ? [{tipo: 'diagnostico' as const, nombre: d.nombre, cuando: d.diagnosticoEn, monto: 0}] : []),
    ...(d.revisionDesde ? [{tipo: 'comprobante' as const, nombre: d.nombre, cuando: d.revisionDesde, monto: 0}] : []),
    ...(d.pagoEn ? [{tipo: 'pago' as const, nombre: d.nombre, cuando: d.pagoEn, monto: d.ganado}] : []),
  ]);
  const novedades = eventos
    .sort((a, b) => b.cuando.getTime() - a.cuando.getTime())
    .slice(0, 8)
    .map((e) => ({...e, nuevo: !vistoAntes || e.cuando > vistoAntes}));
  return {cifras: mapa.get(referidorId) ?? {...SIN_CIFRAS}, docentes, novedades};
}

/** El vendedor abrió su panel: lo que pase desde ahora será lo nuevo de su próxima visita. */
export async function marcarPanelVisto(db: Db, referidorId: number, ahora: Date = new Date()) {
  await db.update(referidores).set({vistoPanel: ahora}).where(eq(referidores.id, referidorId));
}

export type ReferidorConCifras = Referidor & Cifras & {correo: string | null; esDocente: boolean};

/** Para el panel del administrador: todo el equipo de ventas. Primero a quien se le debe. */
export async function referidoresParaAdmin(db: Db): Promise<ReferidorConCifras[]> {
  const lista = await db
    .select({r: referidores, correo: usuarios.correo, rol: usuarios.rol})
    .from(referidores)
    .leftJoin(usuarios, eq(usuarios.id, referidores.usuarioId))
    .orderBy(desc(referidores.creado));
  const mapa = await cifrasDe(
    db,
    lista.map((f) => f.r.id)
  );
  return lista
    .map((f) => ({...f.r, ...(mapa.get(f.r.id) ?? SIN_CIFRAS), correo: f.correo, esDocente: f.rol === 'docente'}))
    .sort((a, b) => b.porPagar - a.porPagar || b.pagaron - a.pagaron);
}

// ── Datos que edita el administrador ──

export async function guardarCobro(db: Db, referidorId: number, cobro: string) {
  await db.update(referidores).set({cobro: cobro.trim().slice(0, 200)}).where(eq(referidores.id, referidorId));
}

export async function activarReferidor(db: Db, referidorId: number, activo: boolean) {
  await db.update(referidores).set({activo}).where(eq(referidores.id, referidorId));
}
