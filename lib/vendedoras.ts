import {randomBytes} from 'node:crypto';
import {and, desc, eq, gt, isNull} from 'drizzle-orm';
import type {Db} from './db';
import {invitacionesVendedora, referidores} from './db/schema';
import {COMISION_MAXIMA, COMISION_VENDEDORA, crearVendedora, dolares, ErrorReferido, type Referidor} from './referidos';
import {crearUsuario, usuarioPorCorreo, type UsuarioPublico} from './usuarios';

// Cuentas de las vendedoras (decisión del 30 nov): el administrador le manda una invitación por WhatsApp,
// ella crea su cuenta con Google o con correo y entra a la app como cualquier usuario; en vez de los cursos ve su panel.

export const DIAS_INVITACION = 7;
export const COOKIE_INVITACION = 'rd_invita';

export type Invitacion = typeof invitacionesVendedora.$inferSelect;

/** Crea la invitación: para una vendedora nueva (con su comisión) o para unir la cuenta de una que ya existe. */
export async function crearInvitacion(db: Db, d: {comision?: number; referidorId?: number}, ahora: Date = new Date()): Promise<Invitacion> {
  const comision = d.comision ?? COMISION_VENDEDORA;
  if (!Number.isInteger(comision) || comision < 0 || comision > COMISION_MAXIMA) {
    throw new ErrorReferido(`La comisión debe estar entre $0 y ${dolares(COMISION_MAXIMA)}`);
  }
  if (d.referidorId !== undefined) {
    const [r] = await db.select().from(referidores).where(eq(referidores.id, d.referidorId));
    if (!r || r.tipo !== 'vendedora') throw new ErrorReferido('Esa vendedora no existe');
    if (r.usuarioId) throw new ErrorReferido('Esa vendedora ya tiene su cuenta');
  }
  const [inv] = await db
    .insert(invitacionesVendedora)
    .values({
      token: randomBytes(18).toString('base64url'),
      referidorId: d.referidorId ?? null,
      comision,
      creada: ahora,
      vence: new Date(ahora.getTime() + DIAS_INVITACION * 86400_000),
    })
    .returning();
  return inv!;
}

/** La invitación si todavía sirve: no se usó, no venció y, si era para una vendedora existente, ella aún no tiene cuenta. */
export async function invitacionValida(db: Db, token: string, ahora: Date = new Date()): Promise<(Invitacion & {para: string | null}) | null> {
  if (!/^[A-Za-z0-9_-]{20,}$/.test(token)) return null;
  const [inv] = await db.select().from(invitacionesVendedora).where(eq(invitacionesVendedora.token, token));
  if (!inv || inv.usada || inv.vence <= ahora) return null;
  if (inv.referidorId === null) return {...inv, para: null};
  const [r] = await db.select().from(referidores).where(eq(referidores.id, inv.referidorId));
  if (!r || r.usuarioId) return null;
  return {...inv, para: r.nombre};
}

/**
 * La vendedora acepta la invitación: se crea su cuenta (rol vendedora) y su enlace queda unido a ella.
 * Sin clave (entra con Google), la contraseña es al azar. Un correo que ya es de un docente no sirve: debe usar otro.
 */
export async function aceptarInvitacion(
  db: Db,
  token: string,
  d: {nombre: string; correo: string; clave?: string},
  ahora: Date = new Date()
): Promise<UsuarioPublico> {
  const inv = await invitacionValida(db, token, ahora);
  if (!inv) throw new ErrorReferido('Esta invitación ya se usó o venció. Pide una nueva.');
  if (d.clave !== undefined && d.clave.length < 8) throw new ErrorReferido('La contraseña debe tener al menos 8 caracteres');
  const existente = await usuarioPorCorreo(db, d.correo);
  if (existente) {
    throw new ErrorReferido(
      existente.rol === 'vendedora' ? 'Ese correo ya tiene su cuenta de vendedora: entra con él.' : 'Ese correo ya tiene una cuenta de docente. Usa otro correo.'
    );
  }
  // Se marca usada primero: si dos pestañas la aceptan a la vez, solo una sigue.
  const tomada = await db
    .update(invitacionesVendedora)
    .set({usada: ahora})
    .where(and(eq(invitacionesVendedora.token, token), isNull(invitacionesVendedora.usada)))
    .returning();
  if (!tomada.length) throw new ErrorReferido('Esta invitación ya se usó.');
  let u: UsuarioPublico;
  try {
    u = await crearUsuario(db, {nombre: d.nombre, correo: d.correo, clave: d.clave ?? randomBytes(24).toString('base64url'), rol: 'vendedora', plan: 'gratis'});
  } catch (e) {
    await db.update(invitacionesVendedora).set({usada: null}).where(eq(invitacionesVendedora.token, token));
    throw new ErrorReferido((e as Error).message);
  }
  const referidorId = inv.referidorId ?? (await crearVendedora(db, {nombre: u.nombre, comision: inv.comision})).id;
  await db.update(referidores).set({usuarioId: u.id}).where(and(eq(referidores.id, referidorId), isNull(referidores.usuarioId)));
  await db.update(invitacionesVendedora).set({usuarioId: u.id}).where(eq(invitacionesVendedora.token, token));
  return u;
}

/** El enlace de la vendedora con sesión. */
export async function vendedoraDeUsuario(db: Db, usuarioId: string): Promise<Referidor | null> {
  const [r] = await db
    .select()
    .from(referidores)
    .where(and(eq(referidores.usuarioId, usuarioId), eq(referidores.tipo, 'vendedora')));
  return r ?? null;
}

/** Sus datos: WhatsApp y dónde se le paga. */
export async function guardarDatosVendedora(db: Db, referidorId: number, d: {contacto: string; cobro: string}) {
  await db
    .update(referidores)
    .set({contacto: d.contacto.trim().slice(0, 120), cobro: d.cobro.trim().slice(0, 200)})
    .where(eq(referidores.id, referidorId));
}

/** Para el panel del administrador: las invitaciones que siguen abiertas. */
export async function invitacionesAbiertas(db: Db, ahora: Date = new Date()) {
  return db
    .select({token: invitacionesVendedora.token, comision: invitacionesVendedora.comision, vence: invitacionesVendedora.vence, para: referidores.nombre})
    .from(invitacionesVendedora)
    .leftJoin(referidores, eq(referidores.id, invitacionesVendedora.referidorId))
    .where(and(isNull(invitacionesVendedora.usada), gt(invitacionesVendedora.vence, ahora)))
    .orderBy(desc(invitacionesVendedora.creada));
}

export async function anularInvitacion(db: Db, token: string) {
  await db.delete(invitacionesVendedora).where(and(eq(invitacionesVendedora.token, token), isNull(invitacionesVendedora.usada)));
}
