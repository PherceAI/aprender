import {and, asc, count, eq, gte, inArray, lt, lte, sql} from 'drizzle-orm';
import type {Db} from './db';
import {repasoTarjetas, tarjetas, temas} from './db/schema';
import {planDe} from './acceso';
import {ErrorAcademia} from './intentos';
import {INTERVALOS_DIAS, MAX_REPASO_DIA} from './repaso';
import {hoyEc, sumarDias} from './util';

// Tarjetas de repaso (el mazo «Repasa las ideas clave» de cada tema; salen de las lecciones: contenido/tarjetas.ts).
// El docente intenta recordar, voltea y dice si la sabía:
// - «Me costó» la manda al repaso de mañana (caja 0), esté donde esté.
// - «La sabía» pasa a la caja siguiente (3, 7, 14 y 30 días) solo si ese día le tocaba; en la última, se gradúa.
//   Si no estaba en repaso o todavía no le toca, no cambia nada.
// Así, calificar dos veces la misma tarjeta (doble toque, otra pestaña, repetir el mazo) da lo mismo que una sola vez.
// Es la misma escalera de días que las preguntas falladas (lib/repaso.ts). Todo es parte del acceso completo.

export type TarjetaUI = {id: string; contexto: string; frente: string; reverso: {etiqueta?: string; texto: string}[]; tema: string};

const ULTIMA_CAJA = INTERVALOS_DIAS.length - 1;

async function exigirAcceso(db: Db, usuarioId: string) {
  if ((await planDe(db, usuarioId)) !== 'completo') throw new ErrorAcademia('bloqueado', 'Las tarjetas de repaso son parte del acceso completo');
}

/** El mazo de un tema, en su orden. */
export async function mazoDeTema(db: Db, usuarioId: string, temaId: string): Promise<TarjetaUI[]> {
  const [t] = await db.select({nombre: temas.nombre, abierto: temas.abierto}).from(temas).where(eq(temas.id, temaId));
  if (!t) throw new ErrorAcademia('no-encontrado', 'Ese tema no existe');
  if (!t.abierto) throw new ErrorAcademia('tema-cerrado', 'Este tema estará disponible próximamente');
  await exigirAcceso(db, usuarioId);
  const filas = await db.select().from(tarjetas).where(eq(tarjetas.temaId, temaId)).orderBy(asc(tarjetas.orden));
  return filas.map((f) => ({id: f.id, contexto: f.contexto, frente: f.frente, reverso: f.reverso, tema: t.nombre}));
}

/** Cuántas tarjetas tiene el mazo de un tema. */
export async function tamanoMazo(db: Db, temaId: string): Promise<number> {
  const [{n}] = await db.select({n: count()}).from(tarjetas).where(eq(tarjetas.temaId, temaId));
  return n;
}

export async function calificarTarjeta(db: Db, usuarioId: string, tarjetaId: string, sabia: boolean, ahora: Date) {
  const [x] = await db.select({id: tarjetas.id}).from(tarjetas).where(eq(tarjetas.id, tarjetaId));
  if (!x) throw new ErrorAcademia('no-encontrado', 'Esa tarjeta ya no existe');
  await exigirAcceso(db, usuarioId);
  const hoy = hoyEc(ahora);
  const suya = and(eq(repasoTarjetas.usuarioId, usuarioId), eq(repasoTarjetas.tarjetaId, tarjetaId));

  if (!sabia) {
    const proxima = sumarDias(hoy, INTERVALOS_DIAS[0]);
    await db
      .insert(repasoTarjetas)
      .values({usuarioId, tarjetaId, caja: 0, proxima})
      .onConflictDoUpdate({target: [repasoTarjetas.usuarioId, repasoTarjetas.tarjetaId], set: {caja: 0, proxima}});
    return;
  }
  // Cada paso es una sola sentencia con su condición: si dos llegan a la vez, la segunda ya no encuentra nada que mover.
  const graduada = await db
    .delete(repasoTarjetas)
    .where(and(suya, gte(repasoTarjetas.caja, ULTIMA_CAJA), lte(repasoTarjetas.proxima, hoy)))
    .returning({id: repasoTarjetas.tarjetaId});
  if (graduada.length) return;
  await db
    .update(repasoTarjetas)
    .set({
      caja: sql`${repasoTarjetas.caja} + 1`,
      proxima: sql`${hoy}::date + (ARRAY[${sql.raw(INTERVALOS_DIAS.join(','))}])[${repasoTarjetas.caja} + 2]`,
    })
    .where(and(suya, lt(repasoTarjetas.caja, ULTIMA_CAJA), lte(repasoTarjetas.proxima, hoy)));
}

/** Las tarjetas que tocan hoy (o quedaron atrasadas), las más urgentes primero. */
export async function tarjetasPendientes(db: Db, usuarioId: string, ahora: Date, limite = MAX_REPASO_DIA): Promise<TarjetaUI[]> {
  await exigirAcceso(db, usuarioId);
  const ids = await db
    .select({id: repasoTarjetas.tarjetaId})
    .from(repasoTarjetas)
    .where(and(eq(repasoTarjetas.usuarioId, usuarioId), lte(repasoTarjetas.proxima, hoyEc(ahora))))
    .orderBy(asc(repasoTarjetas.proxima), asc(repasoTarjetas.caja), asc(repasoTarjetas.tarjetaId))
    .limit(limite);
  if (!ids.length) return [];
  const filas = await db
    .select({id: tarjetas.id, contexto: tarjetas.contexto, frente: tarjetas.frente, reverso: tarjetas.reverso, tema: temas.nombre})
    .from(tarjetas)
    .innerJoin(temas, eq(temas.id, tarjetas.temaId))
    .where(inArray(tarjetas.id, ids.map((x) => x.id)));
  const porId = new Map(filas.map((f) => [f.id, f]));
  return ids.flatMap((x) => porId.get(x.id) ?? []);
}

export async function contarTarjetasPendientes(db: Db, usuarioId: string, ahora: Date): Promise<number> {
  const [{n}] = await db
    .select({n: count()})
    .from(repasoTarjetas)
    .where(and(eq(repasoTarjetas.usuarioId, usuarioId), lte(repasoTarjetas.proxima, hoyEc(ahora))));
  return Math.min(n, MAX_REPASO_DIA);
}
