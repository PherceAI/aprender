import {and, asc, count, desc, eq, isNull, max, sql} from 'drizzle-orm';
import type {Db} from './db';
import {especialidades, intentos, leccionesElegidas, pagos, preguntas, progresoLecciones, referidores, referidos, respuestas, temas, unidades, usuarios} from './db/schema';
import {preparacion} from './dominio';
import {crearUsuario, elegirEspecialidad} from './usuarios';
import {hashClave} from './auth/clave';

// Panel de administración (boceto aprobado por el dueño el 7 dic): lo de hoy, dónde se quedó cada docente,
// quién lo trajo y su última actividad; qué temas cuestan más; cuentas y contenido.
// Las cuentas demo de los vendedores (usuarios.demoDe, lib/demo.ts) no cuentan en nada de esto.

const real = isNull(usuarios.demoDe);

/** Cuántos docentes hay y qué temas se fallan más. */
export async function resumenAdmin(db: Db) {
  const [[docentes], porTema] = await Promise.all([
    db.select({n: count()}).from(usuarios).where(and(eq(usuarios.rol, 'docente'), real)),
    db
      .select({
        temaId: temas.id,
        tema: temas.nombre,
        unidad: unidades.nombre,
        total: count(),
        errores: sql<number>`count(*) filter (where not ${respuestas.correcta})`.mapWith(Number),
      })
      .from(respuestas)
      .innerJoin(preguntas, eq(preguntas.id, respuestas.preguntaId))
      .innerJoin(temas, eq(temas.id, preguntas.temaId))
      .innerJoin(unidades, eq(unidades.id, temas.unidadId))
      .innerJoin(usuarios, eq(usuarios.id, respuestas.usuarioId))
      .where(real)
      .groupBy(temas.id, temas.nombre, unidades.nombre),
  ]);
  const masFallados = porTema
    .filter((t) => t.total >= 3)
    .map((t) => ({...t, error: Math.round((t.errores / t.total) * 100)}))
    .sort((a, b) => b.error - a.error || b.total - a.total)
    .slice(0, 6);
  return {docentes: docentes!.n, masFallados};
}

/**
 * Dónde se quedó cada docente, por lo más lejos que llegó: pagó (o se le activó a mano), mandó su comprobante,
 * probó una lección, hizo el diagnóstico o solo se registró.
 */
export const ETAPAS = [
  {id: 'registro', texto: 'Solo se registró'},
  {id: 'diagnostico', texto: 'Hizo el diagnóstico'},
  {id: 'leccion', texto: 'Probó una lección'},
  {id: 'comprobante', texto: 'Mandó su pago'},
  {id: 'pago', texto: 'Pagó'},
] as const;
export type Etapa = (typeof ETAPAS)[number]['id'];

export type FilaDocente = {
  id: string;
  nombre: string;
  correo: string;
  plan: 'gratis' | 'completo';
  especialidad: string | null;
  creado: Date;
  /** Lo más reciente entre registrarse, iniciar sesión, empezar un intento, terminar una lección o responder. */
  ultimaActividad: Date;
  etapa: Etapa;
  diagnosticoEn: Date | null;
  preparacion: number | null;
  lecciones: number;
  /** Cuándo mandó el comprobante que está por revisar. */
  pagoPendiente: Date | null;
  /** Cuándo se aprobó su pago; null si no pagó o si se le activó a mano. */
  pagoEn: Date | null;
  /** Quién lo trajo (el código con que se registró). */
  trajo: {nombre: string; tipo: 'vendedor' | 'docente' | 'pragma'} | null;
};

/** El día en Ecuador («2026-12-07»), para saber qué pasó hoy. */
export const diaEc = (d: Date) => d.toLocaleDateString('en-CA', {timeZone: 'America/Guayaquil'});
const fecha = (v: unknown): Date | null => (v === null || v === undefined ? null : new Date(v as string));
const ultima = (...fechas: (Date | null | undefined)[]) => new Date(Math.max(...fechas.map((f) => f?.getTime() ?? 0)));

/** Todos los docentes reales (sin las demos de los vendedores) con su etapa, lo nuevo primero, y las cifras de hoy. */
export async function panelDocentes(db: Db, ahora: Date = new Date()) {
  const [lista, ints, lecs, elegidas, resps, pags, trajo] = await Promise.all([
    db
      .select({
        id: usuarios.id,
        nombre: usuarios.nombre,
        correo: usuarios.correo,
        plan: usuarios.plan,
        especialidadId: usuarios.especialidadId,
        especialidad: especialidades.nombre,
        creado: usuarios.creado,
        ultimoIngreso: usuarios.ultimoIngreso,
      })
      .from(usuarios)
      .leftJoin(especialidades, eq(especialidades.id, usuarios.especialidadId))
      .where(and(eq(usuarios.rol, 'docente'), real))
      .orderBy(desc(usuarios.creado)),
    db
      .select({
        uid: intentos.usuarioId,
        ultimo: max(intentos.iniciado),
        diagnostico: sql`min(${intentos.terminado}) filter (where ${intentos.tipo} = 'diagnostico')`.mapWith(fecha),
      })
      .from(intentos)
      .groupBy(intentos.usuarioId),
    db.select({uid: progresoLecciones.usuarioId, n: count(), ultima: max(progresoLecciones.completada)}).from(progresoLecciones).groupBy(progresoLecciones.usuarioId),
    db.selectDistinct({uid: leccionesElegidas.usuarioId}).from(leccionesElegidas),
    db.select({uid: respuestas.usuarioId, ultima: max(respuestas.creado)}).from(respuestas).groupBy(respuestas.usuarioId),
    db
      .select({
        uid: pagos.usuarioId,
        pendiente: sql`max(${pagos.creado}) filter (where ${pagos.estado} = 'pendiente')`.mapWith(fecha),
        aprobado: sql`min(${pagos.revisado}) filter (where ${pagos.estado} = 'aprobado')`.mapWith(fecha),
      })
      .from(pagos)
      .groupBy(pagos.usuarioId),
    db.select({uid: referidos.usuarioId, nombre: referidores.nombre, tipo: referidores.tipo}).from(referidos).innerJoin(referidores, eq(referidores.id, referidos.referidorId)),
  ]);
  const porId = <T extends {uid: string}>(filas: T[]) => new Map(filas.map((f) => [f.uid, f]));
  const [mInt, mLec, mResp, mPag, mTrajo] = [porId(ints), porId(lecs), porId(resps), porId(pags), porId(trajo)];
  const eligio = new Set(elegidas.map((e) => e.uid));

  const docentes: FilaDocente[] = await Promise.all(
    lista.map(async (u) => {
      const i = mInt.get(u.id);
      const l = mLec.get(u.id);
      const pg = mPag.get(u.id);
      const t = mTrajo.get(u.id);
      const diagnosticoEn = i?.diagnostico ?? null;
      const lecciones = l?.n ?? 0;
      const pagoPendiente = u.plan === 'completo' ? null : (pg?.pendiente ?? null);
      const etapa: Etapa =
        u.plan === 'completo' ? 'pago' : pagoPendiente ? 'comprobante' : lecciones > 0 || eligio.has(u.id) ? 'leccion' : diagnosticoEn ? 'diagnostico' : 'registro';
      return {
        id: u.id,
        nombre: u.nombre,
        correo: u.correo,
        plan: u.plan,
        especialidad: u.especialidad,
        creado: u.creado,
        ultimaActividad: ultima(u.creado, u.ultimoIngreso, i?.ultimo, l?.ultima, mResp.get(u.id)?.ultima),
        etapa,
        diagnosticoEn,
        preparacion: diagnosticoEn && u.especialidadId ? await preparacion(db, u.id, u.especialidadId) : null,
        lecciones,
        pagoPendiente,
        pagoEn: pg?.aprobado ?? null,
        trajo: t ? {nombre: t.nombre, tipo: t.tipo} : null,
      };
    })
  );
  const hoy = diaEc(ahora);
  const etapas = Object.fromEntries(ETAPAS.map((e) => [e.id, docentes.filter((d) => d.etapa === e.id).length])) as Record<Etapa, number>;
  return {
    docentes,
    etapas,
    hoy: {
      nuevos: docentes.filter((d) => diaEc(d.creado) === hoy).length,
      entraron: docentes.filter((d) => diaEc(d.ultimaActividad) === hoy).length,
      pagaron: docentes.filter((d) => d.pagoEn && diaEc(d.pagoEn) === hoy).length,
    },
  };
}

/** El administrador crea la cuenta del docente (en la demo no hay registro abierto). */
export async function crearDocente(db: Db, d: {nombre: string; correo: string; clave: string; especialidadId?: string}) {
  const u = await crearUsuario(db, {nombre: d.nombre, correo: d.correo, clave: d.clave, rol: 'docente'});
  if (d.especialidadId) await elegirEspecialidad(db, u.id, d.especialidadId);
  return u;
}

export async function cambiarClave(db: Db, usuarioId: string, clave: string) {
  if (clave.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres');
  await db.update(usuarios).set({claveHash: await hashClave(clave)}).where(eq(usuarios.id, usuarioId));
}

/** El banco de preguntas con cómo le va a cada una (veces respondida y % de acierto). */
export async function preguntasConUso(db: Db, temaId?: string) {
  const stats = await db
    .select({
      id: respuestas.preguntaId,
      veces: count(),
      aciertos: sql<number>`count(*) filter (where ${respuestas.correcta})`.mapWith(Number),
    })
    .from(respuestas)
    .groupBy(respuestas.preguntaId);
  const s = new Map(stats.map((x) => [x.id, x]));
  const ps = await db
    .select({pregunta: preguntas, tema: temas.nombre})
    .from(preguntas)
    .innerJoin(temas, eq(temas.id, preguntas.temaId))
    .where(temaId ? eq(preguntas.temaId, temaId) : undefined)
    .orderBy(asc(temas.orden), asc(preguntas.id));
  return ps.map(({pregunta, tema}) => {
    const x = s.get(pregunta.id);
    return {...pregunta, tema, veces: x?.veces ?? 0, acierto: x?.veces ? Math.round((x.aciertos / x.veces) * 100) : null};
  });
}

/** Temas con su video (para la pantalla de videos del panel). */
export async function temasYVideos(db: Db) {
  return db
    .select({id: temas.id, nombre: temas.nombre, unidad: unidades.nombre, abierto: temas.abierto, videoUrl: temas.videoUrl, videoTitulo: temas.videoTitulo})
    .from(temas)
    .innerJoin(unidades, eq(unidades.id, temas.unidadId))
    .orderBy(asc(unidades.bloqueId), asc(unidades.orden), asc(temas.orden));
}
