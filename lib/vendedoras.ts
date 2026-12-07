import {randomBytes} from 'node:crypto';
import {and, desc, eq, gt, isNull} from 'drizzle-orm';
import type {Db} from './db';
import {invitacionesVendedora, referidores} from './db/schema';
import {crearVendedor, ErrorReferido, referidorDeUsuario, type Referidor} from './referidos';
import {crearUsuario, usuarioPorCorreo, usuarioPorId, type UsuarioPublico} from './usuarios';

// Cómo se entra al equipo de ventas (decisión del 30 nov): la persona pide entrar por WhatsApp desde /equipo,
// el administrador le manda una invitación y ella la acepta de una de dos formas:
// - Sin cuenta en Pragma: crea su cuenta de ventas (rol vendedora) con Google o con correo, y solo ve su panel.
// - Si ya estudia en Pragma: la acepta con su misma cuenta de docente; sigue estudiando y se le suma «Mis ventas».
//   Si ya tenía su código de docente (lib/referidos.ts), el mismo código pasa a ser de vendedor y gana los $10.
// (El rol se llama «vendedora» en la base por historia; en pantalla se dice «vendedor» o «equipo de ventas».)

export const DIAS_INVITACION = 7;
export const COOKIE_INVITACION = 'rd_invita';

export type Invitacion = typeof invitacionesVendedora.$inferSelect;

export async function crearInvitacion(db: Db, ahora: Date = new Date()): Promise<Invitacion> {
  const [inv] = await db
    .insert(invitacionesVendedora)
    .values({token: randomBytes(18).toString('base64url'), creada: ahora, vence: new Date(ahora.getTime() + DIAS_INVITACION * 86400_000)})
    .returning();
  return inv!;
}

/** La invitación si todavía sirve: no se usó y no venció. */
export async function invitacionValida(db: Db, token: string, ahora: Date = new Date()): Promise<Invitacion | null> {
  if (!/^[A-Za-z0-9_-]{20,}$/.test(token)) return null;
  const [inv] = await db.select().from(invitacionesVendedora).where(eq(invitacionesVendedora.token, token));
  return inv && !inv.usada && inv.vence > ahora ? inv : null;
}

/** Se marca usada antes de crear nada: si dos pestañas la aceptan a la vez, solo una sigue. */
async function tomar(db: Db, token: string, ahora: Date) {
  if (!(await invitacionValida(db, token, ahora))) throw new ErrorReferido('Esta invitación ya se usó o venció. Pide una nueva.');
  const tomada = await db
    .update(invitacionesVendedora)
    .set({usada: ahora})
    .where(and(eq(invitacionesVendedora.token, token), isNull(invitacionesVendedora.usada)))
    .returning();
  if (!tomada.length) throw new ErrorReferido('Esta invitación ya se usó.');
}

const soltar = (db: Db, token: string) => db.update(invitacionesVendedora).set({usada: null}).where(eq(invitacionesVendedora.token, token));
const anotarCuenta = (db: Db, token: string, usuarioId: string) => db.update(invitacionesVendedora).set({usuarioId}).where(eq(invitacionesVendedora.token, token));

/**
 * Quien no tiene cuenta en Pragma acepta la invitación: se crea su cuenta de ventas y su código.
 * Sin clave (entra con Google), la contraseña es al azar. Un correo que ya tiene cuenta no sirve aquí:
 * el docente entra con su cuenta y la acepta con unirInvitacion.
 */
export async function aceptarInvitacion(
  db: Db,
  token: string,
  d: {nombre: string; correo: string; clave?: string},
  ahora: Date = new Date()
): Promise<UsuarioPublico> {
  if (!(await invitacionValida(db, token, ahora))) throw new ErrorReferido('Esta invitación ya se usó o venció. Pide una nueva.');
  if (d.clave !== undefined && d.clave.length < 8) throw new ErrorReferido('La contraseña debe tener al menos 8 caracteres');
  const existente = await usuarioPorCorreo(db, d.correo);
  if (existente) {
    throw new ErrorReferido(
      existente.rol === 'vendedora'
        ? 'Ese correo ya es parte del equipo: entra con él.'
        : existente.rol === 'docente'
          ? 'Ese correo ya tiene cuenta en Pragma. Entra con ella y vuelve a abrir esta invitación: las ventas se suman a tu misma cuenta.'
          : 'Ese correo no sirve para el equipo de ventas. Usa otro.'
    );
  }
  await tomar(db, token, ahora);
  let u: UsuarioPublico;
  try {
    u = await crearUsuario(db, {nombre: d.nombre, correo: d.correo, clave: d.clave ?? randomBytes(24).toString('base64url'), rol: 'vendedora', plan: 'gratis'});
  } catch (e) {
    await soltar(db, token);
    throw new ErrorReferido((e as Error).message);
  }
  await crearVendedor(db, {nombre: u.nombre, usuarioId: u.id});
  await anotarCuenta(db, token, u.id);
  return u;
}

/**
 * Un docente con sesión (o que entró con Google) acepta la invitación con su misma cuenta. Si ya vendía, no gasta la invitación.
 * Si ya tenía su código de docente, ese mismo código pasa a ser de vendedor.
 */
export async function unirInvitacion(db: Db, token: string, usuarioId: string, ahora: Date = new Date()): Promise<UsuarioPublico> {
  const u = await usuarioPorId(db, usuarioId);
  if (!u || u.rol !== 'docente') throw new ErrorReferido('Esta invitación es para una cuenta de docente.');
  const ya = await referidorDeUsuario(db, u.id);
  if (ya?.tipo === 'vendedor') return u;
  await tomar(db, token, ahora);
  try {
    if (ya) await db.update(referidores).set({tipo: 'vendedor'}).where(eq(referidores.id, ya.id));
    else await crearVendedor(db, {nombre: u.nombre, usuarioId: u.id});
  } catch (e) {
    await soltar(db, token);
    throw e;
  }
  await anotarCuenta(db, token, u.id);
  return u;
}

/** El vendedor de esta cuenta (de ventas o de docente), o null si no está en el equipo (el código de docente no cuenta). */
export async function vendedorDeUsuario(db: Db, usuarioId: string): Promise<Referidor | null> {
  const r = await referidorDeUsuario(db, usuarioId);
  return r?.tipo === 'vendedor' ? r : null;
}

/** Sus datos: WhatsApp y dónde se le paga. */
export async function guardarDatosVendedor(db: Db, referidorId: number, d: {contacto: string; cobro: string}) {
  await db
    .update(referidores)
    .set({contacto: d.contacto.trim().slice(0, 120), cobro: d.cobro.trim().slice(0, 200)})
    .where(eq(referidores.id, referidorId));
}

/** Para el panel del administrador: las invitaciones que siguen abiertas. */
export async function invitacionesAbiertas(db: Db, ahora: Date = new Date()) {
  return db
    .select({token: invitacionesVendedora.token, vence: invitacionesVendedora.vence})
    .from(invitacionesVendedora)
    .where(and(isNull(invitacionesVendedora.usada), gt(invitacionesVendedora.vence, ahora)))
    .orderBy(desc(invitacionesVendedora.creada));
}

export async function anularInvitacion(db: Db, token: string) {
  await db.delete(invitacionesVendedora).where(and(eq(invitacionesVendedora.token, token), isNull(invitacionesVendedora.usada)));
}
