import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {intentos} from '../lib/db/schema.ts';
import {registrar} from '../lib/usuarios.ts';
import {cambiarPlan} from '../lib/acceso.ts';
import {aprobarPago, avisarPago, pagosParaRevisar, PRECIO_CENTAVOS, PRECIO_CON_CODIGO_CENTAVOS, rechazarPago} from '../lib/pagos.ts';
import {activarReferidor, asignarReferido, COMISION_VENDEDORA, marcarPagadas, normalizarCodigo, referidoDe, referidoresParaAdmin, resumenReferidor} from '../lib/referidos.ts';
import {aceptarInvitacion, crearInvitacion, vendedorDeUsuario} from '../lib/vendedoras.ts';

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  let n = 0;
  const docente = (nombre: string) => registrar(db, {nombre, correo: `d${++n}@correo.ec`, clave: 'clave-segura'});
  const vendedor = async (nombre: string) => {
    const inv = await crearInvitacion(db);
    const u = await aceptarInvitacion(db, inv.token, {nombre, correo: `v${++n}@correo.ec`, clave: 'clave-segura'});
    return (await vendedorDeUsuario(db, u.id))!;
  };
  const pagar = async (usuarioId: string) => {
    const p = await avisarPago(db, usuarioId, {metodo: 'deuna', referencia: `Deuna ${usuarioId}`});
    await aprobarPago(db, p.id);
    return p;
  };
  return {db, docente, vendedor, pagar};
}

test('códigos: mayúsculas, sin tildes ni espacios', () => {
  assert.equal(normalizarCodigo(' maría-1 '), 'MARIA1');
});

test('el vendedor gana $10 solo cuando su docente paga, una sola vez, y ve cómo va cada uno', async () => {
  const {db, docente, vendedor, pagar} = await preparar();
  const v = await vendedor('María Pérez');
  assert.equal(v.codigo, 'MARIA');
  const v2 = await vendedor('María López');
  assert.match(v2.codigo, /^MARIA\d+$/, 'si el código ya existe, se le agrega un número');

  const ana = await docente('Ana Ruiz');
  const luis = await docente('Luis Mora');
  const rosa = await docente('Rosa Paz');
  for (const d of [ana, luis, rosa]) assert.equal(await asignarReferido(db, d.id, 'maria'), 'ok');
  assert.equal(await asignarReferido(db, ana.id, v2.codigo), 'ya-tiene', 'el primer vendedor no se cambia');
  assert.equal((await referidoDe(db, ana.id))?.nombre, 'María Pérez');

  // Registrarse no da comisión: solo pagar.
  let r = await resumenReferidor(db, v.id);
  assert.deepEqual(r.cifras, {registrados: 3, pagaron: 0, ganado: 0, pagado: 0, porPagar: 0, ultimoPago: null});
  assert.ok(r.docentes.every((d) => d.estado === 'sin-pagar' && d.diagnosticoEn === null && d.ganado === 0));
  assert.deepEqual(r.novedades.map((n) => n.tipo), ['registro', 'registro', 'registro']);

  // Un pago rechazado tampoco. Mientras está en revisión, el vendedor lo ve así.
  const rechazado = await avisarPago(db, ana.id, {metodo: 'deuna', referencia: 'mal'});
  assert.equal((await resumenReferidor(db, v.id)).docentes.find((d) => d.nombre === 'Ana Ruiz')?.estado, 'en-revision');
  await rechazarPago(db, rechazado.id, 'No llegó');
  assert.equal((await resumenReferidor(db, v.id)).cifras.pagaron, 0);

  // Ana hace el diagnóstico y paga; a Rosa la activa Pragma a mano (sin comisión).
  await db.insert(intentos).values({id: 'diag-ana', usuarioId: ana.id, tipo: 'diagnostico', preguntaIds: [], terminado: new Date()});
  await pagar(ana.id);
  await cambiarPlan(db, rosa.id, 'completo');
  r = await resumenReferidor(db, v.id);
  assert.deepEqual(r.cifras, {registrados: 3, pagaron: 1, ganado: COMISION_VENDEDORA, pagado: 0, porPagar: COMISION_VENDEDORA, ultimoPago: null});
  assert.deepEqual(
    r.docentes.map((d) => [d.nombre, d.estado, d.diagnosticoEn !== null]).sort(),
    [
      ['Ana Ruiz', 'pago', true],
      ['Luis Mora', 'sin-pagar', false],
      ['Rosa Paz', 'activado', false],
    ]
  );
  const pagosAna = (await pagosParaRevisar(db)).filter((p) => p.usuarioId === ana.id);
  assert.ok(pagosAna.every((p) => p.monto === PRECIO_CON_CODIGO_CENTAVOS), 'con vendedor paga $45');
  const ana2 = r.docentes.find((d) => d.nombre === 'Ana Ruiz')!;
  assert.deepEqual([ana2.ganado, ana2.pagoEn !== null], [COMISION_VENDEDORA, true], 'cuánto ganó por ella y cuándo pagó');
  assert.equal(r.novedades[0]?.tipo, 'pago');
  assert.equal((await pagosParaRevisar(db)).find((p) => p.usuarioId === ana.id)?.recomendo, 'María Pérez');

  // Ya pagó: no se le puede anotar otro vendedor. Sin vendedor pagó el precio de la página.
  const pedro = await docente('Pedro Vera');
  await pagar(pedro.id);
  assert.equal((await pagosParaRevisar(db)).find((p) => p.usuarioId === pedro.id)?.monto, PRECIO_CENTAVOS);
  assert.equal(await asignarReferido(db, pedro.id, 'MARIA'), 'ya-pago');

  // En el panel, primero a quien se le debe. El administrador le paga y queda en cero.
  assert.deepEqual(
    (await referidoresParaAdmin(db)).map((x) => [x.codigo, x.porPagar, x.esDocente]),
    [
      ['MARIA', COMISION_VENDEDORA, false],
      [v2.codigo, 0, false],
    ]
  );
  assert.equal(await marcarPagadas(db, v.id), COMISION_VENDEDORA);
  assert.equal(await marcarPagadas(db, v.id), 0);
  const final = (await resumenReferidor(db, v.id)).cifras;
  assert.deepEqual({...final, ultimoPago: null}, {registrados: 3, pagaron: 1, ganado: COMISION_VENDEDORA, pagado: COMISION_VENDEDORA, porPagar: 0, ultimoPago: null});
  assert.ok(final.ultimoPago instanceof Date, 'se ve cuándo se le pagó');
});

test('un enlace pausado ya no anota docentes, y un código que no existe tampoco', async () => {
  const {db, docente, vendedor} = await preparar();
  const v = await vendedor('Lucía Andrade');
  await activarReferidor(db, v.id, false);
  const ana = await docente('Ana Ruiz');
  assert.equal(await asignarReferido(db, ana.id, v.codigo), 'invalido');
  assert.equal(await asignarReferido(db, ana.id, 'NOEXISTE'), 'invalido');
  assert.equal(await asignarReferido(db, ana.id, 'AB'), 'invalido', 'muy corto');
});
