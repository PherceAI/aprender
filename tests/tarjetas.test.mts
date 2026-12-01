import {test} from 'node:test';
import assert from 'node:assert/strict';
import {and, eq} from 'drizzle-orm';
import {crearDbPrueba, type Db} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {repasoTarjetas, tarjetas} from '../lib/db/schema.ts';
import {crearUsuario, elegirEspecialidad} from '../lib/usuarios.ts';
import {cambiarPlan} from '../lib/acceso.ts';
import {calificarTarjeta, contarTarjetasPendientes, mazoDeTema, tarjetasPendientes} from '../lib/tarjetas.ts';
import {MAX_TARJETAS, MIN_TARJETAS, tarjetasDeTema} from '../contenido/tarjetas.ts';
import {validarContenido} from '../contenido/validar.ts';
import {CONTENIDO} from '../contenido/index.ts';
import type {Contenido, Tema} from '../contenido/tipos.ts';

const AHORA = new Date('2026-11-15T15:00:00Z'); // 10:00 en Ecuador
const enDias = (d: number) => new Date(AHORA.getTime() + d * 86400_000);
const TEMA = 'carbono-biomoleculas';

async function preparar(plan: 'gratis' | 'completo' = 'completo') {
  const db = await crearDbPrueba();
  await sembrar(db);
  const u = await crearUsuario(db, {nombre: 'Docente', correo: 'docente@correo.com', clave: '12345678'});
  await elegirEspecialidad(db, u.id, 'ccnn-egb-superior');
  if (plan === 'gratis') await cambiarPlan(db, u.id, 'gratis');
  const [primera] = await mazoDeTema(db, u.id, TEMA).catch(() => [null]);
  return {db, uid: u.id, tarjetaId: primera?.id ?? ''};
}

async function filaRepaso(db: Db, uid: string, tarjetaId: string) {
  const [r] = await db.select().from(repasoTarjetas).where(and(eq(repasoTarjetas.usuarioId, uid), eq(repasoTarjetas.tarjetaId, tarjetaId)));
  return r ?? null;
}

const temasAbiertos = () => CONTENIDO.bloques.flatMap((b) => b.unidades.flatMap((u) => u.temas)).filter((t) => t.abierto);

test('cada tema abierto genera su mazo desde las lecciones, sin ids repetidos', () => {
  for (const t of temasAbiertos()) {
    const m = tarjetasDeTema(t);
    assert.ok(m.length >= MIN_TARJETAS && m.length <= MAX_TARJETAS, `${t.id}: ${m.length} tarjetas`);
    assert.equal(new Set(m.map((x) => x.id)).size, m.length, `${t.id}: ids repetidos`);
    for (const x of m) assert.ok(x.frente.trim() && x.reverso.length && x.reverso.every((r) => r.texto.trim()), `${t.id}: tarjeta vacía`);
  }
});

test('el mazo toma tarjetas de todas las lecciones y su id no depende del orden', () => {
  const t = temasAbiertos().find((x) => x.id === TEMA)!;
  const m = tarjetasDeTema(t);
  assert.equal(new Set(m.map((x) => x.leccionId)).size, t.lecciones.length);
  const alReves: Tema = {...t, lecciones: [...t.lecciones].reverse()};
  assert.deepEqual(new Set(tarjetasDeTema(alReves).map((x) => x.id)), new Set(m.map((x) => x.id)));
});

test('un tema abierto cuyas lecciones no dan tarjetas no pasa el validador', () => {
  const c = structuredClone(CONTENIDO) as Contenido;
  const t = c.bloques.flatMap((b) => b.unidades.flatMap((u) => u.temas)).find((x) => x.id === TEMA)!;
  for (const l of t.lecciones) l.contenido = [{tipo: 'texto', texto: 'Solo texto.'}];
  assert.ok(validarContenido(c).some((e) => e.includes(TEMA) && e.includes('tarjetas de repaso')));
});

test('la siembra guarda los mazos, es repetible y borra las tarjetas que ya no salen', async () => {
  const db = await crearDbPrueba();
  await sembrar(db);
  const total = temasAbiertos().reduce((n, t) => n + tarjetasDeTema(t).length, 0);
  assert.equal((await db.select().from(tarjetas)).length, total);
  await sembrar(db);
  assert.equal((await db.select().from(tarjetas)).length, total);

  const c = structuredClone(CONTENIDO) as Contenido;
  const t = c.bloques.flatMap((b) => b.unidades.flatMap((u) => u.temas)).find((x) => x.id === TEMA)!;
  const antes = tarjetasDeTema(t);
  const lista = t.lecciones[0].contenido!.find((s) => s.tipo === 'puntos')!;
  if (lista.tipo === 'puntos') lista.puntos[0] = 'Valencia del carbono: forma 4 enlaces covalentes.';
  await sembrar(db, c);
  const despues = (await db.select({id: tarjetas.id}).from(tarjetas).where(eq(tarjetas.temaId, TEMA))).map((x) => x.id);
  assert.equal(despues.length, tarjetasDeTema(t).length);
  assert.ok(antes.some((x) => !despues.includes(x.id)), 'la tarjeta vieja se borra');
});

test('«Me costó» la manda al repaso de mañana, y repetirlo da lo mismo', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  const r = await filaRepaso(db, uid, tarjetaId);
  assert.equal(r?.caja, 0);
  assert.equal(r?.proxima, '2026-11-16');
  assert.equal(await contarTarjetasPendientes(db, uid, AHORA), 0);
  assert.equal(await contarTarjetasPendientes(db, uid, enDias(1)), 1);
  assert.deepEqual((await tarjetasPendientes(db, uid, enDias(1))).map((x) => x.id), [tarjetaId]);
});

test('«La sabía» en una tarjeta que no estaba en repaso no cambia nada', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, true, AHORA);
  assert.equal(await filaRepaso(db, uid, tarjetaId), null);
});

test('«La sabía» sube de caja solo el día que le toca: el doble toque no la adelanta', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  await calificarTarjeta(db, uid, tarjetaId, true, AHORA); // el mismo día: todavía no le toca
  assert.equal((await filaRepaso(db, uid, tarjetaId))?.caja, 0);

  await calificarTarjeta(db, uid, tarjetaId, true, enDias(1));
  await calificarTarjeta(db, uid, tarjetaId, true, enDias(1)); // doble toque
  const r = await filaRepaso(db, uid, tarjetaId);
  assert.equal(r?.caja, 1);
  assert.equal(r?.proxima, '2026-11-19'); // 3 días después
});

test('dos pestañas calificando a la vez mueven la tarjeta una sola vez', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  await Promise.all([calificarTarjeta(db, uid, tarjetaId, true, enDias(1)), calificarTarjeta(db, uid, tarjetaId, true, enDias(1))]);
  assert.equal((await filaRepaso(db, uid, tarjetaId))?.caja, 1);
});

test('tras acertar en las cinco fechas, la tarjeta se gradúa', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  let dia = 0;
  for (const espera of [1, 3, 7, 14, 30]) {
    dia += espera;
    await calificarTarjeta(db, uid, tarjetaId, true, enDias(dia));
  }
  assert.equal(await filaRepaso(db, uid, tarjetaId), null);
});

test('«Me costó» en cualquier caja la devuelve a mañana', async () => {
  const {db, uid, tarjetaId} = await preparar();
  await calificarTarjeta(db, uid, tarjetaId, false, AHORA);
  await calificarTarjeta(db, uid, tarjetaId, true, enDias(1));
  await calificarTarjeta(db, uid, tarjetaId, false, enDias(2));
  const r = await filaRepaso(db, uid, tarjetaId);
  assert.equal(r?.caja, 0);
  assert.equal(r?.proxima, '2026-11-18');
});

test('las tarjetas son del acceso completo y una tarjeta inexistente se rechaza', async () => {
  const {db, uid} = await preparar('gratis');
  await assert.rejects(mazoDeTema(db, uid, TEMA), (e: {codigo?: string}) => e.codigo === 'bloqueado');
  const [x] = await db.select({id: tarjetas.id}).from(tarjetas).limit(1);
  await assert.rejects(calificarTarjeta(db, uid, x.id, false, AHORA), (e: {codigo?: string}) => e.codigo === 'bloqueado');
  await assert.rejects(tarjetasPendientes(db, uid, AHORA), (e: {codigo?: string}) => e.codigo === 'bloqueado');

  await cambiarPlan(db, uid, 'completo');
  await assert.rejects(calificarTarjeta(db, uid, 'no-existe', false, AHORA), (e: {codigo?: string}) => e.codigo === 'no-encontrado');
  await assert.rejects(mazoDeTema(db, uid, 'no-existe'), (e: {codigo?: string}) => e.codigo === 'no-encontrado');
});
