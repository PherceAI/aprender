import {randomBytes, randomInt} from 'node:crypto';
import {and, desc, eq, inArray, or, sql} from 'drizzle-orm';
import type {Db} from './db';
import {comisiones, pagos, referidores, referidos, usuarios} from './db/schema';

// Referidos (decisión del 29 nov):
// - La vendedora entra con la invitación del administrador (lib/vendedoras.ts) y gana $10 por cada docente que paga con su enlace.
// - Cada docente que ya tiene el acceso completo recibe su enlace y gana $5 por cada colega que paga.
// - Un solo nivel: cada pago genera una sola comisión, para el dueño del enlace que se usó.
// - Vale la primera recomendación y queda fija. Se gana solo cuando el recomendado paga.
// - El colega paga el mismo precio (sin descuento).

export const COMISION_VENDEDORA = 1000;
export const COMISION_DOCENTE = 500;
/** Ninguna comisión puede acercarse al precio: así crear cuentas falsas nunca da ganancia. */
export const COMISION_MAXIMA = 2000;
export const COOKIE_REF = 'pragma_ref';
export const DIAS_REF = 30;

export type Referidor = typeof referidores.$inferSelect;
export type TipoReferidor = Referidor['tipo'];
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

/** «Ana María Ruiz» → «Ana M.», para mostrar a quien recomendó sin dar el nombre completo. */
export function nombreCorto(nombre: string): string {
  const p = nombre.trim().split(/\s+/).filter(Boolean);
  if (p.length < 2) return p[0] ?? '';
  return `${p[0]} ${p[1]![0]!.toUpperCase()}.`;
}

export async function referidorPorCodigo(db: Db, codigo: string): Promise<Referidor | null> {
  const c = normalizarCodigo(codigo);
  if (c.length < 3) return null;
  const [r] = await db.select().from(referidores).where(eq(referidores.codigo, c));
  return r ?? null;
}

async function codigoLibre(db: Db, nombre: string, conNumero: boolean): Promise<string> {
  const raiz = normalizarCodigo(nombre.split(/\s+/)[0] ?? '').replace(/\d/g, '').slice(0, 8) || 'PRAGMA';
  if (!conNumero && raiz.length >= 3 && !(await referidorPorCodigo(db, raiz))) return raiz;
  for (let i = 0; i < 25; i++) {
    const c = `${raiz}${randomInt(10, 1000)}`;
    if (!(await referidorPorCodigo(db, c))) return c;
  }
  return `${raiz}${randomBytes(3).toString('hex').toUpperCase()}`;
}

function esDuplicado(e: unknown) {
  const err = e as {code?: string; cause?: {code?: string}};
  return err?.code === '23505' || err?.cause?.code === '23505';
}

// ── Crear quien recomienda ──

export async function crearVendedora(db: Db, d: {nombre: string; contacto?: string; codigo?: string; comision?: number}): Promise<Referidor> {
  const nombre = d.nombre.trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!nombre) throw new ErrorReferido('Escribe el nombre de la vendedora');
  const comision = d.comision ?? COMISION_VENDEDORA;
  if (!Number.isInteger(comision) || comision < 0 || comision > COMISION_MAXIMA) {
    throw new ErrorReferido(`La comisión debe estar entre $0 y ${dolares(COMISION_MAXIMA)}`);
  }
  let codigo = '';
  if (d.codigo?.trim()) {
    codigo = normalizarCodigo(d.codigo);
    if (codigo.length < 3) throw new ErrorReferido('El código necesita al menos 3 letras o números');
    if (await referidorPorCodigo(db, codigo)) throw new ErrorReferido('Ese código ya lo usa otra persona');
  } else {
    codigo = await codigoLibre(db, nombre, false);
  }
  try {
    const [r] = await db
      .insert(referidores)
      .values({
        codigo,
        tipo: 'vendedora',
        nombre,
        comision,
        contacto: (d.contacto ?? '').trim().slice(0, 120),
        clavePanel: randomBytes(18).toString('base64url'),
      })
      .returning();
    return r!;
  } catch (e) {
    if (esDuplicado(e)) throw new ErrorReferido('Ese código ya lo usa otra persona');
    throw e;
  }
}

/** El enlace del docente. Se crea la primera vez que lo pide, y solo si ya tiene el acceso completo. */
export async function referidorDeDocente(db: Db, usuarioId: string): Promise<Referidor | null> {
  const buscar = async () => (await db.select().from(referidores).where(eq(referidores.usuarioId, usuarioId)))[0] ?? null;
  const ya = await buscar();
  if (ya) return ya;
  const [u] = await db.select({nombre: usuarios.nombre, rol: usuarios.rol, plan: usuarios.plan}).from(usuarios).where(eq(usuarios.id, usuarioId));
  if (!u || u.rol !== 'docente' || u.plan !== 'completo') return null;
  for (let i = 0; i < 3; i++) {
    // Si otra pestaña lo creó a la vez, o el código salió repetido, no pasa nada: se vuelve a buscar.
    await db
      .insert(referidores)
      .values({codigo: await codigoLibre(db, u.nombre, true), tipo: 'docente', nombre: u.nombre, usuarioId, comision: COMISION_DOCENTE})
      .onConflictDoNothing();
    const r = await buscar();
    if (r) return r;
  }
  return null;
}

// ── Asignar la recomendación ──

/**
 * Anota que este docente llegó recomendado por el dueño del código.
 * Vale solo si todavía no pagó y si nadie lo recomendó antes (la primera recomendación no se cambia).
 */
export async function asignarReferido(db: Db, usuarioId: string, codigo: string, ahora: Date = new Date()): Promise<ResultadoAsignar> {
  const r = await referidorPorCodigo(db, codigo);
  if (!r || !r.activo || r.usuarioId === usuarioId) return 'invalido';
  const [u] = await db.select({rol: usuarios.rol, plan: usuarios.plan}).from(usuarios).where(eq(usuarios.id, usuarioId));
  if (!u || u.rol !== 'docente') return 'invalido';
  const [previo] = await db.select({referidorId: referidos.referidorId}).from(referidos).where(eq(referidos.usuarioId, usuarioId));
  if (previo) return previo.referidorId === r.id ? 'ok' : 'ya-tiene';
  if (u.plan === 'completo') return 'ya-pago';
  await db.insert(referidos).values({usuarioId, referidorId: r.id, creado: ahora}).onConflictDoNothing();
  const [quedo] = await db.select({referidorId: referidos.referidorId}).from(referidos).where(eq(referidos.usuarioId, usuarioId));
  return quedo?.referidorId === r.id ? 'ok' : 'ya-tiene';
}

/** Quién recomendó a este docente (para mostrárselo en la pantalla de pago). */
export async function referidoDe(db: Db, usuarioId: string): Promise<{nombre: string; tipo: TipoReferidor} | null> {
  const [f] = await db
    .select({nombre: referidores.nombre, tipo: referidores.tipo})
    .from(referidos)
    .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
    .where(eq(referidos.usuarioId, usuarioId));
  return f ?? null;
}

// ── Comisiones ──

/** Al aprobarse un pago: si el docente llegó recomendado, se le anota la comisión a quien lo recomendó (una sola vez). */
export async function registrarComision(db: Db, pagoId: number, ahora: Date = new Date()) {
  const [p] = await db
    .select({usuarioId: pagos.usuarioId})
    .from(pagos)
    .where(and(eq(pagos.id, pagoId), eq(pagos.estado, 'aprobado')));
  if (!p) return null;
  const [ref] = await db
    .select({referidorId: referidores.id, comision: referidores.comision})
    .from(referidos)
    .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
    .where(eq(referidos.usuarioId, p.usuarioId));
  if (!ref) return null;
  const [c] = await db
    .insert(comisiones)
    .values({referidorId: ref.referidorId, usuarioId: p.usuarioId, pagoId, monto: ref.comision, creada: ahora})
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

export type Cifras = {registrados: number; pagaron: number; ganado: number; pagado: number; porPagar: number};
export type Recomendado = {nombre: string; creado: Date; pago: boolean};

const SIN_CIFRAS: Cifras = {registrados: 0, pagaron: 0, ganado: 0, pagado: 0, porPagar: 0};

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
      })
      .from(comisiones)
      .where(inArray(comisiones.referidorId, ids))
      .groupBy(comisiones.referidorId),
  ]);
  for (const id of ids) mapa.set(id, {...SIN_CIFRAS});
  for (const r of regs) mapa.get(r.id)!.registrados = r.n;
  for (const c of coms) Object.assign(mapa.get(c.id)!, {pagaron: c.n, ganado: c.ganado, pagado: c.pagado, porPagar: c.ganado - c.pagado});
  return mapa;
}

/** Lo que ve quien recomienda: sus cifras y sus recomendados (con el nombre corto). */
export async function resumenReferidor(db: Db, referidorId: number): Promise<{cifras: Cifras; recomendados: Recomendado[]}> {
  const [mapa, filas] = await Promise.all([
    cifrasDe(db, [referidorId]),
    db
      .select({nombre: usuarios.nombre, creado: referidos.creado, comision: comisiones.id})
      .from(referidos)
      .innerJoin(usuarios, eq(usuarios.id, referidos.usuarioId))
      .leftJoin(comisiones, eq(comisiones.usuarioId, referidos.usuarioId))
      .where(eq(referidos.referidorId, referidorId))
      .orderBy(desc(referidos.creado))
      .limit(100),
  ]);
  return {
    cifras: mapa.get(referidorId) ?? {...SIN_CIFRAS},
    recomendados: filas.map((f) => ({nombre: nombreCorto(f.nombre), creado: f.creado, pago: f.comision !== null})),
  };
}

export type ReferidorConCifras = Referidor & Cifras;

/** Para el panel: todas las vendedoras y los docentes que ya recomendaron a alguien. Primero a quien se le debe. */
export async function referidoresParaAdmin(db: Db): Promise<ReferidorConCifras[]> {
  const lista = await db
    .select()
    .from(referidores)
    .where(or(eq(referidores.tipo, 'vendedora'), sql`exists (select 1 from ${referidos} where ${referidos.referidorId} = ${referidores.id})`))
    .orderBy(desc(referidores.creado));
  const mapa = await cifrasDe(
    db,
    lista.map((r) => r.id)
  );
  return lista
    .map((r) => ({...r, ...(mapa.get(r.id) ?? SIN_CIFRAS)}))
    .sort((a, b) => b.porPagar - a.porPagar || (a.tipo === b.tipo ? b.pagaron - a.pagaron : a.tipo === 'vendedora' ? -1 : 1));
}

// ── Datos que se editan ──

export async function guardarCobro(db: Db, referidorId: number, cobro: string) {
  await db.update(referidores).set({cobro: cobro.trim().slice(0, 200)}).where(eq(referidores.id, referidorId));
}

export async function activarReferidor(db: Db, referidorId: number, activo: boolean) {
  await db.update(referidores).set({activo}).where(eq(referidores.id, referidorId));
}

/** El panel privado de la vendedora, por su clave (sin contraseña: el administrador le manda el enlace). */
export async function vendedoraPorClave(db: Db, clave: string): Promise<Referidor | null> {
  if (!/^[A-Za-z0-9_-]{20,}$/.test(clave)) return null;
  const [r] = await db
    .select()
    .from(referidores)
    .where(and(eq(referidores.clavePanel, clave), eq(referidores.tipo, 'vendedora')));
  return r ?? null;
}
