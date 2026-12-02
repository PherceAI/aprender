import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CONTENIDO} from '../contenido/index.ts';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {diagnosticoHecho} from '../lib/ruta.ts';
import {iniciarIntento, responder, terminarIntento} from '../lib/intentos.ts';
import {mapaCurso, mapaDelTema} from '../lib/curso.ts';
import {preparacion} from '../lib/dominio.ts';
import {mazoDeTema} from '../lib/tarjetas.ts';
import {crearUsuario, elegirEspecialidad} from '../lib/usuarios.ts';

// Estudios Sociales (EGB Superior): ficha técnica Ineval 2026, sección 4.2.1 (fuentes/Ficha Ciencias Sociales EGB Superior.pdf, págs. 6 a 8).

const soc = CONTENIDO.especialidades.find((e) => e.id === 'estudios-sociales-egb-superior')!;
const disciplinar = CONTENIDO.bloques.find((b) => b.id === 'soc-disciplinares')!;
const temas = disciplinar.unidades.flatMap((u) => u.temas);

test('Estudios Sociales está activa, rinde los generales compartidos y su prueba de 60 preguntas en 120 minutos', () => {
  assert.equal(soc.estado, 'activa');
  assert.deepEqual(soc.bloques, ['generales', 'soc-disciplinares']);
  assert.deepEqual([disciplinar.preguntasExamen, disciplinar.minutosExamen], [60, 120]);
});

test('el bloque disciplinar es la ficha: 3 unidades, 17 temas y 59 lecciones, todo abierto', () => {
  assert.deepEqual(
    disciplinar.unidades.map((u) => [u.nombre, u.temas.length]),
    [
      ['Historia e identidad', 9],
      ['Los seres humanos en el espacio', 5],
      ['Convivencia', 3],
    ]
  );
  assert.equal(temas.reduce((n, t) => n + t.lecciones.length, 0), 59);
  assert.ok(temas.every((t) => t.abierto && t.lecciones.every((l) => (l.contenido?.length ?? 0) >= 4)), 'cada lección tiene 4 pantallas o más');
});

test('cada tema tiene 3 de «¿Ya lo sabes?», 10 o más de prueba y cada lección 3 o más para practicar', () => {
  for (const t of temas) {
    const propias = CONTENIDO.preguntas.filter((p) => p.temaId === t.id);
    assert.ok(propias.filter((p) => p.usos.includes('diagnostico-tema')).length >= 3, `${t.id}: «¿Ya lo sabes?»`);
    assert.ok(propias.filter((p) => p.usos.includes('prueba')).length >= 10, `${t.id}: prueba`);
    for (const l of t.lecciones) assert.ok(propias.filter((p) => p.leccionId === l.id && p.usos.includes('practica')).length >= 3, `${l.id}: práctica`);
  }
  const formatos = new Set(CONTENIDO.preguntas.filter((p) => p.temaId.startsWith('soc-')).map((p) => p.formato));
  assert.deepEqual([...formatos].sort(), ['completamiento', 'emparejamiento', 'ordenamiento', 'seleccion', 'simple']);
});

test('recorrido de un docente de Estudios Sociales: diagnóstico, práctica de cada lección, prueba de cada tema, tarjetas, mapa y simulacro', async () => {
  const db = await crearDbPrueba();
  await sembrar(db);
  const u = await crearUsuario(db, {nombre: 'Docente de Estudios Sociales', correo: 'sociales@prueba.ec', clave: 'clave-segura-1', plan: 'completo'});
  await elegirEspecialidad(db, u.id, 'estudios-sociales-egb-superior');
  const AHORA = new Date('2026-12-01T15:00:00Z');
  const correctas = new Map(CONTENIDO.preguntas.map((p) => [p.id, p.correcta]));
  const responderTodo = async (id: string, ids: string[]) => {
    for (const pid of ids) await responder(db, u.id, id, pid, {elegida: correctas.get(pid)!, seguridad: 'lo-se'}, AHORA);
    return terminarIntento(db, u.id, id, AHORA);
  };

  // Diagnóstico: las 13 de generales más una por cada uno de los 17 temas de Estudios Sociales.
  const diag = await iniciarIntento(db, u.id, 'diagnostico', null, AHORA);
  assert.equal(diag.preguntas.length, 13 + 17);
  const delDiag = CONTENIDO.preguntas.filter((p) => diag.preguntas.some((x) => x.id === p.id));
  assert.equal(new Set(delDiag.filter((p) => p.temaId.startsWith('soc-')).map((p) => p.temaId)).size, 17);
  assert.equal((await responderTodo(diag.id, diag.preguntas.map((p) => p.id))).aciertos, 30);
  assert.equal(await diagnosticoHecho(db, u.id), true);

  const mapa = await mapaCurso(db, u.id);
  assert.deepEqual(mapa.bloques.map((b) => b.nombre), ['Conocimientos generales', 'Conocimientos de Estudios Sociales']);
  assert.ok((await preparacion(db, u.id, 'estudios-sociales-egb-superior')) > 0);

  for (const t of temas) {
    for (const l of t.lecciones) assert.equal((await iniciarIntento(db, u.id, 'practica', l.id, AHORA)).preguntas.length, 3, `${l.id}: práctica de 3`);
    const prueba = await iniciarIntento(db, u.id, 'prueba-tema', t.id, AHORA);
    assert.equal(prueba.preguntas.length, 10, `${t.id}: prueba de 10`);
    assert.equal((await responderTodo(prueba.id, prueba.preguntas.map((p) => p.id))).dominado, true, `${t.id}: queda dominado`);
    assert.ok((await mazoDeTema(db, u.id, t.id)).length >= 4, `${t.id}: tiene su mazo de tarjetas`);
    assert.equal((await mapaDelTema(db, t.id)).ramas.length, t.lecciones.length, `${t.id}: su mapa tiene una rama por lección`);
  }

  const temasDelCurso = new Set(mapa.bloques.flatMap((b) => b.unidades.flatMap((x) => x.temas.map((t) => t.id))));
  const sim = await iniciarIntento(db, u.id, 'simulacro', null, AHORA);
  const delSim = CONTENIDO.preguntas.filter((p) => sim.preguntas.some((x) => x.id === p.id));
  assert.ok(delSim.length > 0 && delSim.every((p) => temasDelCurso.has(p.temaId)), 'el simulacro solo trae preguntas de su curso');
});
