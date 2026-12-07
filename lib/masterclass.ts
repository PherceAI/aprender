import {and, desc, eq, isNull, like, sql} from 'drizzle-orm';
import type {Db} from './db';
import {ajustes, inscritosMasterclass, pagos, referidores, referidos, usuarios} from './db/schema';
import {URL_PUBLICA} from './revision';

// La masterclass (decisión del 7 dic): una presentación gratis en vivo por Google Meet donde se explica la evaluación
// y cómo prepararse con Pragma. Es una sola página, /masterclass, que cambia sola con la hora: antes (cuenta regresiva
// e inscripción), en vivo (botón a Meet; Meet no se puede incrustar) y después (la grabación, si la suben, y empezar gratis).
// Quien llega por ella paga $45 con el código MASTERCLASS: un código de Pragma, sin persona detrás ni comisión.
// Los recordatorios van por un grupo de WhatsApp. La fecha y los enlaces los pone el administrador en Panel → Masterclass.

export const CODIGO_MASTERCLASS = 'MASTERCLASS';
/** El navegador que se inscribió: si luego crea su cuenta, la inscripción queda unida a ella. */
export const COOKIE_MASTERCLASS = 'pragma_mc';
export const DURACION_MIN = 60;
/** El botón para entrar a Meet aparece este rato antes de empezar. */
export const ABRE_ANTES_MIN = 15;
const ZONA = 'America/Guayaquil';

export type Masterclass = {fecha: Date | null; duracion: number; meet: string; grupo: string; grabacion: string};
export type Momento = 'sin-fecha' | 'antes' | 'en-vivo' | 'despues';

export class ErrorMasterclass extends Error {}

const CLAVES = {
  fecha: 'masterclass.fecha',
  duracion: 'masterclass.duracion',
  meet: 'masterclass.meet',
  grupo: 'masterclass.grupo',
  grabacion: 'masterclass.grabacion',
} as const;

export async function masterclass(db: Db): Promise<Masterclass> {
  const filas = await db.select().from(ajustes).where(like(ajustes.clave, 'masterclass.%'));
  const v = (k: string) => filas.find((f) => f.clave === k)?.valor ?? '';
  return {
    fecha: v(CLAVES.fecha) ? new Date(v(CLAVES.fecha)) : null,
    duracion: Number(v(CLAVES.duracion)) || DURACION_MIN,
    meet: v(CLAVES.meet),
    grupo: v(CLAVES.grupo),
    grabacion: v(CLAVES.grabacion),
  };
}

/** En qué momento está: sin fecha, antes, en vivo (desde un rato antes hasta que termina) o después. */
export function momento(m: Masterclass, ahora: Date = new Date()): Momento {
  if (!m.fecha) return 'sin-fecha';
  const t = ahora.getTime();
  const inicio = m.fecha.getTime();
  if (t < inicio - ABRE_ANTES_MIN * 60_000) return 'antes';
  return t < inicio + m.duracion * 60_000 ? 'en-vivo' : 'despues';
}

const fijar = (db: Db, clave: string, valor: string) =>
  db.insert(ajustes).values({clave, valor}).onConflictDoUpdate({target: ajustes.clave, set: {valor}});

const enlace = (valor: string, nombre: string) => {
  const v = valor.trim();
  if (v && !/^https:\/\/\S+$/.test(v)) throw new ErrorMasterclass(`El enlace ${nombre} debe empezar con https://`);
  return v.slice(0, 500);
};

/** fecha: la del campo «fecha y hora» del panel («2027-01-10T19:00»), en hora de Ecuador. Vacía: fecha por anunciar. */
export async function guardarMasterclass(db: Db, d: {fecha: string; duracion: string; meet: string; grupo: string; grabacion: string}) {
  let fecha = '';
  if (d.fecha.trim()) {
    const f = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(d.fecha.trim()) ? new Date(`${d.fecha.trim()}:00-05:00`) : null;
    if (!f || Number.isNaN(f.getTime())) throw new ErrorMasterclass('Revisa la fecha y la hora');
    fecha = f.toISOString();
  }
  const duracion = Math.round(Number(d.duracion) || DURACION_MIN);
  if (duracion < 15 || duracion > 240) throw new ErrorMasterclass('La duración va de 15 a 240 minutos');
  const valores = {
    [CLAVES.fecha]: fecha,
    [CLAVES.duracion]: String(duracion),
    [CLAVES.meet]: enlace(d.meet, 'de Meet'),
    [CLAVES.grupo]: enlace(d.grupo, 'del grupo'),
    [CLAVES.grabacion]: enlace(d.grabacion, 'de la grabación'),
  };
  for (const [clave, valor] of Object.entries(valores)) await fijar(db, clave, valor);
}

// ── Fechas, en hora de Ecuador ──

/** «sábado 10 de enero». */
export const diaLargo = (d: Date) =>
  d.toLocaleDateString('es-EC', {timeZone: ZONA, weekday: 'long', day: 'numeric', month: 'long'}).replace(',', '');
/** «10 ene», para espacios chicos. */
export const diaCorto = (d: Date) => d.toLocaleDateString('es-EC', {timeZone: ZONA, day: 'numeric', month: 'short'}).replace('.', '');
/** «19:00». */
export const horaEc = (d: Date) => d.toLocaleTimeString('es-EC', {timeZone: ZONA, hour: '2-digit', minute: '2-digit', hour12: false});
/** Para el campo «fecha y hora» del panel. */
export const valorCampoFecha = (d: Date) => new Date(d.getTime() - 5 * 3600_000).toISOString().slice(0, 16);

/** «Agregar a mi calendario»: el evento listo en Google Calendar, con el enlace a esta página. */
export function enlaceCalendario(m: Masterclass): string | null {
  if (!m.fecha) return null;
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const fin = new Date(m.fecha.getTime() + m.duracion * 60_000);
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Masterclass gratis de Pragma',
    dates: `${z(m.fecha)}/${z(fin)}`,
    details: `Cómo prepararte para la Evaluación del Desempeño Docente 2027 con Pragma. Entra desde ${URL_PUBLICA}/masterclass`,
    location: `${URL_PUBLICA}/masterclass`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

// ── El código MASTERCLASS ──

/** Lo crea si falta (al arrancar el servidor). Es de Pragma: precio de $45 y sin comisión (lib/referidos.ts). */
export async function asegurarCodigoMasterclass(db: Db) {
  await db.insert(referidores).values({codigo: CODIGO_MASTERCLASS, nombre: 'la masterclass', tipo: 'pragma'}).onConflictDoNothing();
}

/** Cuántos crearon su cuenta con el código y cuántos pagaron con él. */
export async function cifrasCodigo(db: Db) {
  const [f] = await db
    .select({
      registrados: sql<number>`count(*)`.mapWith(Number),
      pagaron: sql<number>`count(*) filter (where exists (select 1 from ${pagos} where ${pagos.usuarioId} = ${referidos.usuarioId} and ${pagos.estado} = 'aprobado'))`.mapWith(
        Number
      ),
    })
    .from(referidos)
    .innerJoin(referidores, eq(referidores.id, referidos.referidorId))
    .where(eq(referidores.codigo, CODIGO_MASTERCLASS));
  return f ?? {registrados: 0, pagaron: 0};
}

// ── Inscritos ──

/** Reserva su lugar. Un número de WhatsApp se inscribe una vez: si vuelve, se actualizan sus datos. */
export async function inscribir(db: Db, d: {nombre: string; whatsapp: string; especialidad: string}, usuarioId: string | null = null, ahora: Date = new Date()) {
  const nombre = d.nombre.trim().replace(/\s+/g, ' ').slice(0, 80);
  if (nombre.length < 2) throw new ErrorMasterclass('Escribe tu nombre');
  const whatsapp = d.whatsapp.replace(/\D/g, '');
  if (whatsapp.length < 9 || whatsapp.length > 15) throw new ErrorMasterclass('Revisa tu número de WhatsApp');
  const especialidad = d.especialidad.trim().slice(0, 80);
  const [i] = await db
    .insert(inscritosMasterclass)
    .values({nombre, whatsapp, especialidad, usuarioId, creado: ahora})
    .onConflictDoUpdate({target: inscritosMasterclass.whatsapp, set: {nombre, especialidad, ...(usuarioId ? {usuarioId} : {})}})
    .returning();
  return i!;
}

/** Se inscribió antes de tener cuenta y la creó después en el mismo navegador. */
export async function unirInscrito(db: Db, inscritoId: number, usuarioId: string) {
  await db
    .update(inscritosMasterclass)
    .set({usuarioId})
    .where(and(eq(inscritosMasterclass.id, inscritoId), isNull(inscritosMasterclass.usuarioId)));
}

export type Inscrito = {id: number; nombre: string; whatsapp: string; especialidad: string; creado: Date; estado: 'inscrito' | 'cuenta' | 'pago'};

/** Para el panel: lo nuevo primero, con lo que hizo después (creó su cuenta o pagó). */
export async function listaInscritos(db: Db): Promise<Inscrito[]> {
  const filas = await db
    .select({
      i: inscritosMasterclass,
      cuenta: usuarios.id,
      pago: sql<boolean>`exists (select 1 from ${pagos} where ${pagos.usuarioId} = ${inscritosMasterclass.usuarioId} and ${pagos.estado} = 'aprobado')`,
    })
    .from(inscritosMasterclass)
    .leftJoin(usuarios, eq(usuarios.id, inscritosMasterclass.usuarioId))
    .orderBy(desc(inscritosMasterclass.creado));
  return filas.map((f) => ({
    id: f.i.id,
    nombre: f.i.nombre,
    whatsapp: f.i.whatsapp,
    especialidad: f.i.especialidad,
    creado: f.i.creado,
    estado: f.pago ? 'pago' : f.cuenta ? 'cuenta' : 'inscrito',
  }));
}

/** El chat de WhatsApp con un inscrito: el 09… de Ecuador pasa a 5939…. */
export function chatWhatsApp(numero: string) {
  const n = numero.startsWith('0') && numero.length === 10 ? `593${numero.slice(1)}` : numero.length === 9 && numero.startsWith('9') ? `593${numero}` : numero;
  return `https://wa.me/${n}`;
}
