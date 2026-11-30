import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {registrar} from '../lib/usuarios.ts';
import {cambiarPlan} from '../lib/acceso.ts';
import {aprobarPago, avisarPago, pagosParaRevisar, rechazarPago} from '../lib/pagos.ts';
import {
  activarReferidor,
  asignarReferido,
  COMISION_DOCENTE,
  COMISION_VENDEDORA,
  crearVendedora,
  ErrorReferido,
  marcarPagadas,
  nombreCorto,
  normalizarCodigo,
  referidoDe,
  referidorDeDocente,
  referidoresParaAdmin,
  resumenReferidor,
  vendedoraPorClave,
} from '../lib/referidos.ts';

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  let n = 0;
  const docente = (nombre: string) => registrar(db, {nombre, correo: `d${++n}@correo.ec`, clave: 'clave-segura'});
  const pagar = async (usuarioId: string) => {
    const p = await avisarPago(db, usuarioId, {metodo: 'deuna', referencia: `Deuna ${usuarioId}`});
    await aprobarPago(db, p.id);
    return p;
  };
  return {db, docente, pagar};
}

test('códigos y nombres: sin tildes ni espacios, y el nombre corto no muestra el apellido', () => {
  assert.equal(normalizarCodigo(' maría-1 '), 'MARIA1');
  assert.equal(nombreCorto('Ana María Ruiz'), 'Ana M.');
  assert.equal(nombreCorto('Luis'), 'Luis');
});

test('la vendedora gana $10 solo cuando su recomendado paga, y una sola vez', async () => {
  const {db, docente, pagar} = await preparar();
  const v = await crearVendedora(db, {nombre: 'María Pérez', contacto: '0991234567'});
  assert.equal(v.codigo, 'MARIA');
  assert.equal(v.comision, COMISION_VENDEDORA);
  assert.ok(await vendedoraPorClave(db, v.clavePanel!));
  await assert.rejects(crearVendedora(db, {nombre: 'Otra', codigo: 'maría'}), ErrorReferido);
  const v2 = await crearVendedora(db, {nombre: 'María López'});
  assert.match(v2.codigo, /^MARIA\d+$/);

  const ana = await docente('Ana Ruiz');
  const luis = await docente('Luis Mora');
  assert.equal(await asignarReferido(db, ana.id, 'maria'), 'ok');
  assert.equal(await asignarReferido(db, luis.id, 'MARIA'), 'ok');
  assert.equal(await asignarReferido(db, ana.id, v2.codigo), 'ya-tiene', 'la primera recomendación no se cambia');
  assert.equal((await referidoDe(db, ana.id))?.nombre, 'María Pérez');

  // Registrarse no da comisión: solo pagar.
  let r = await resumenReferidor(db, v.id);
  assert.deepEqual(r.cifras, {registrados: 2, pagaron: 0, ganado: 0, pagado: 0, porPagar: 0});

  // Un pago rechazado tampoco.
  const rechazado = await avisarPago(db, ana.id, {metodo: 'deuna', referencia: 'mal'});
  await rechazarPago(db, rechazado.id, 'No llegó');
  assert.equal((await resumenReferidor(db, v.id)).cifras.pagaron, 0);

  await pagar(ana.id);
  r = await resumenReferidor(db, v.id);
  assert.deepEqual(r.cifras, {registrados: 2, pagaron: 1, ganado: 1000, pagado: 0, porPagar: 1000});
  assert.deepEqual(
    r.recomendados.map((x) => [x.nombre, x.pago]).sort(),
    [
      ['Ana R.', true],
      ['Luis M.', false],
    ]
  );
  assert.equal((await pagosParaRevisar(db)).find((p) => p.usuarioId === ana.id)?.recomendo, 'María Pérez');

  // Ya pagó: no se le puede asignar otra recomendación.
  const pedro = await docente('Pedro Vera');
  await pagar(pedro.id);
  assert.equal(await asignarReferido(db, pedro.id, 'MARIA'), 'ya-pago');
  assert.equal((await resumenReferidor(db, v.id)).cifras.pagaron, 1);

  // El administrador le paga: queda en cero por pagar.
  assert.equal(await marcarPagadas(db, v.id), 1000);
  assert.equal(await marcarPagadas(db, v.id), 0);
  assert.deepEqual((await resumenReferidor(db, v.id)).cifras, {registrados: 2, pagaron: 1, ganado: 1000, pagado: 1000, porPagar: 0});
});

test('el docente que pagó tiene su enlace de $5; el que no pagó, todavía no', async () => {
  const {db, docente, pagar} = await preparar();
  const ana = await docente('Ana Ruiz');
  assert.equal(await referidorDeDocente(db, ana.id), null);
  await pagar(ana.id);
  const enlace = await referidorDeDocente(db, ana.id);
  assert.ok(enlace);
  assert.match(enlace.codigo, /^ANA\d+$/);
  assert.equal(enlace.comision, COMISION_DOCENTE);
  assert.equal((await referidorDeDocente(db, ana.id))?.id, enlace.id, 'siempre el mismo enlace');

  const colega = await docente('Rosa Paz');
  assert.equal(await asignarReferido(db, ana.id, enlace.codigo), 'invalido', 'no se recomienda a sí misma');
  assert.equal(await asignarReferido(db, colega.id, enlace.codigo), 'ok');
  await pagar(colega.id);
  assert.equal((await resumenReferidor(db, enlace.id)).cifras.ganado, COMISION_DOCENTE);

  // Un solo nivel: si la colega recomienda a otro, gana ella, no Ana.
  const deRosa = (await referidorDeDocente(db, colega.id))!;
  const otro = await docente('Juan Gil');
  assert.equal(await asignarReferido(db, otro.id, deRosa.codigo), 'ok');
  await pagar(otro.id);
  assert.equal((await resumenReferidor(db, deRosa.id)).cifras.ganado, COMISION_DOCENTE);
  assert.equal((await resumenReferidor(db, enlace.id)).cifras.ganado, COMISION_DOCENTE);

  // En el panel aparecen los docentes que ya recomendaron, primero a quien se le debe.
  const lista = await referidoresParaAdmin(db);
  assert.deepEqual(lista.map((x) => x.porPagar), [500, 500]);
});

test('una cuenta creada por el administrador tiene su enlace; un código apagado ya no asigna', async () => {
  const {db, docente} = await preparar();
  const cunado = await docente('Carlos Andrade');
  await cambiarPlan(db, cunado.id, 'completo');
  assert.ok(await referidorDeDocente(db, cunado.id));

  const v = await crearVendedora(db, {nombre: 'Lucía', comision: 800});
  assert.equal(v.comision, 800);
  await assert.rejects(crearVendedora(db, {nombre: 'Mucha', comision: 4000}), ErrorReferido);
  await activarReferidor(db, v.id, false);
  const ana = await docente('Ana Ruiz');
  assert.equal(await asignarReferido(db, ana.id, v.codigo), 'invalido');
  assert.equal(await asignarReferido(db, ana.id, 'NOEXISTE'), 'invalido');
});
