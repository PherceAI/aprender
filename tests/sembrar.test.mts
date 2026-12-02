import {test} from 'node:test';
import assert from 'node:assert/strict';
import {count, eq} from 'drizzle-orm';
import {crearDbPrueba} from '../lib/db/index.ts';
import {lecciones, preguntas, temas} from '../lib/db/schema.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {CONTENIDO} from '../contenido/index.ts';

// Todos los temas y lecciones del contenido: CCNN (31 y 70) y EGB 2.º a 7.º (34 y 63) comparten los 10 temas generales.
const TEMAS = CONTENIDO.bloques.flatMap((b) => b.unidades.flatMap((u) => u.temas));
const LECCIONES = TEMAS.flatMap((t) => t.lecciones);

test('siembra el temario completo y el banco inicial', async () => {
  const db = await crearDbPrueba();
  const r = await sembrar(db);
  assert.deepEqual(r, {temas: TEMAS.length, lecciones: LECCIONES.length, preguntas: CONTENIDO.preguntas.length});
  // Ciencias Naturales (con generales), EGB y Biología (22 temas y 54 lecciones, aún «próximamente»).
  assert.deepEqual([TEMAS.length, LECCIONES.length], [31 + 34 + 22 + 14 + 18 + 15 + 17, 70 + 63 + 54 + 41 + 55 + 50 + 59]);
  const [ac] = await db.select().from(temas).where(eq(temas.id, 'anatomia-celular'));
  assert.equal(ac.abierto, true);
  const [l] = await db.select().from(lecciones).where(eq(lecciones.id, 'anatomia-celular-2'));
  assert.ok(Array.isArray(l.contenido) && l.contenido.length > 0);
});

test('sembrar dos veces no duplica y respeta el video subido', async () => {
  const db = await crearDbPrueba();
  await sembrar(db);
  await db.update(temas).set({videoUrl: '/videos/anatomia.mp4', videoTitulo: 'La célula'}).where(eq(temas.id, 'anatomia-celular'));
  const r = await sembrar(db);
  assert.equal(r.temas, TEMAS.length);
  const [{n}] = await db.select({n: count()}).from(preguntas);
  assert.equal(n, CONTENIDO.preguntas.length);
  const [ac] = await db.select().from(temas).where(eq(temas.id, 'anatomia-celular'));
  assert.equal(ac.videoUrl, '/videos/anatomia.mp4');
});

test('un contenido inválido no siembra nada', async () => {
  const db = await crearDbPrueba();
  const roto = structuredClone(CONTENIDO);
  roto.preguntas[0].opciones[1] = roto.preguntas[0].opciones[0];
  await assert.rejects(sembrar(db, roto), /opciones/);
  const [{n}] = await db.select({n: count()}).from(temas);
  assert.equal(n, 0);
});

test('la correcta queda repartida entre A, B, C y D, y las respuestas viejas siguen en la opción elegida', async () => {
  // Reparto: ninguna posición se lleva más del 35 % de las preguntas de opción múltiple.
  const simples = CONTENIDO.preguntas.filter((p) => !p.dibujo);
  const porPosicion = [0, 1, 2, 3].map((k) => simples.filter((p) => p.correcta === k).length / simples.length);
  for (const f of porPosicion) assert.ok(f > 0.15 && f < 0.35, `reparto ${porPosicion.map((x) => x.toFixed(2)).join(' ')}`);

  // Un docente respondió con el orden viejo; al sembrar el nuevo, su respuesta apunta al mismo texto.
  const db = await crearDbPrueba();
  const p = CONTENIDO.preguntas.find((x) => !x.dibujo && x.correcta !== 0)!;
  const viejo = {...p, opciones: [p.opciones[p.correcta], ...p.opciones.filter((_, i) => i !== p.correcta)] as typeof p.opciones, correcta: 0 as const};
  await sembrar(db, {...CONTENIDO, preguntas: CONTENIDO.preguntas.map((x) => (x.id === p.id ? viejo : x))});
  const {usuarios, intentos, respuestas} = await import('../lib/db/schema.ts');
  await db.insert(usuarios).values({id: 'u_1', nombre: 'Ana', correo: 'ana@x.ec', claveHash: 'x', rol: 'docente', plan: 'gratis'});
  await db.insert(intentos).values({id: 'i_1', usuarioId: 'u_1', tipo: 'practica', referencia: null, preguntaIds: [p.id]});
  await db.insert(respuestas).values({intentoId: 'i_1', usuarioId: 'u_1', preguntaId: p.id, elegida: 0, correcta: true});
  await sembrar(db);
  const [r] = await db.select().from(respuestas).where(eq(respuestas.preguntaId, p.id));
  assert.equal(r.elegida, p.correcta, 'eligió la correcta y sigue apuntando a ella');
});
