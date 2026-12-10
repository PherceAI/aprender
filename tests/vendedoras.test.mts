import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {ingresar, registrar} from '../lib/usuarios.ts';
import {aprobarPago, avisarPago} from '../lib/pagos.ts';
import {planDe} from '../lib/acceso.ts';
import {asignarReferido, COMISION_VENDEDORA, ErrorReferido, resumenReferidor} from '../lib/referidos.ts';
import {aceptarInvitacion, crearInvitacion, DIAS_INVITACION, guardarDatosVendedor, invitacionValida, invitacionesAbiertas, unirInvitacion, vendedorDeUsuario} from '../lib/vendedoras.ts';
import {ingresarConGoogle} from '../lib/auth/google.ts';
import {INICIO_DE, leerToken, firmarToken} from '../lib/auth/sesion.ts';

const AHORA = new Date('2026-12-01T15:00:00Z');

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  return db;
}

test('sin cuenta en Pragma: crea su cuenta de ventas con la invitación y gana por cada docente que paga', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, AHORA);
  assert.ok(await invitacionValida(db, inv.token, AHORA));
  assert.equal((await invitacionesAbiertas(db, AHORA)).length, 1);

  const u = await aceptarInvitacion(db, inv.token, {nombre: 'Pepita Ruiz', correo: 'pepita@correo.ec'}, AHORA);
  assert.equal(u.rol, 'vendedora');
  assert.equal(INICIO_DE[u.rol], '/ventas');
  const v = (await vendedorDeUsuario(db, u.id))!;
  assert.equal(v.codigo, 'PEPITA');

  // La invitación no sirve dos veces y ya no aparece como abierta.
  assert.equal(await invitacionValida(db, inv.token, AHORA), null);
  await assert.rejects(aceptarInvitacion(db, inv.token, {nombre: 'Otra', correo: 'otra@correo.ec'}, AHORA), ErrorReferido);
  assert.equal((await invitacionesAbiertas(db, AHORA)).length, 0);

  // Vuelve a entrar con Google, con el mismo correo.
  const entra = await ingresarConGoogle(db, {correo: 'pepita@correo.ec', nombre: 'Pepita', verificado: true});
  assert.equal(leerToken(firmarToken({uid: entra.id, rol: entra.rol}))?.rol, 'vendedora');

  // Guarda sus datos y gana cuando su docente paga.
  await guardarDatosVendedor(db, v.id, {contacto: '0991234567', cobro: 'Deuna 0991234567'});
  assert.equal((await vendedorDeUsuario(db, u.id))!.cobro, 'Deuna 0991234567');
  const docente = await registrar(db, {nombre: 'Ana Ruiz', correo: 'ana@correo.ec', clave: 'clave-segura'});
  assert.equal(await asignarReferido(db, docente.id, v.codigo), 'ok');
  const p = await avisarPago(db, docente.id, {metodo: 'deuna', referencia: 'Deuna 123'});
  await aprobarPago(db, p.id);
  assert.equal((await resumenReferidor(db, v.id)).cifras.porPagar, COMISION_VENDEDORA);
});

test('con Google: vuelve a entrar con su cuenta de ventas; la contraseña es al azar', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, AHORA);
  const u = await aceptarInvitacion(db, inv.token, {nombre: 'Lucía Mora', correo: 'lucia@gmail.com'}, AHORA);
  const otraVez = await ingresarConGoogle(db, {correo: 'lucia@gmail.com', nombre: 'Lucía Mora', verificado: true});
  assert.deepEqual([otraVez.id, otraVez.rol], [u.id, 'vendedora']);
  assert.equal(await ingresar(db, 'lucia@gmail.com', ''), null);
});

test('el docente que ya estudia entra al equipo con su misma cuenta: sigue siendo docente y gana por sus colegas', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, AHORA);
  const despues = new Date(AHORA.getTime() + (DIAS_INVITACION + 1) * 86400_000);
  assert.equal(await invitacionValida(db, inv.token, despues), null, 'vencida');

  const rosa = await registrar(db, {nombre: 'Rosa Paz', correo: 'rosa@correo.ec', clave: 'clave-segura'});
  const pago = await avisarPago(db, rosa.id, {metodo: 'deuna', referencia: 'Deuna 1'});
  await aprobarPago(db, pago.id);

  // Con Google y su correo de docente, como cuenta nueva, se le pide entrar con su cuenta; la invitación no se gasta.
  await assert.rejects(aceptarInvitacion(db, inv.token, {nombre: 'Rosa Paz', correo: 'rosa@correo.ec'}, AHORA), /Entra con ella/);
  assert.ok(await invitacionValida(db, inv.token, AHORA));

  // Con su sesión (o con Google, con el mismo correo) la acepta y se le suma «Mis ventas».
  const u = await unirInvitacion(db, inv.token, rosa.id, AHORA);
  assert.equal(u.rol, 'docente');
  assert.equal(await planDe(db, rosa.id), 'completo', 'conserva su acceso');
  const v = (await vendedorDeUsuario(db, rosa.id))!;
  assert.equal(v.codigo, 'ROSA');
  assert.equal(await invitacionValida(db, inv.token, AHORA), null, 'la invitación quedó usada');

  // Si ya vende, otra invitación no se gasta.
  const otra = await crearInvitacion(db, AHORA);
  await unirInvitacion(db, otra.token, rosa.id, AHORA);
  assert.ok(await invitacionValida(db, otra.token, AHORA));

  // No se anota a sí misma; a su colega, sí, y gana cuando paga.
  assert.equal(await asignarReferido(db, rosa.id, v.codigo), 'invalido');
  const colega = await registrar(db, {nombre: 'Juan Gil', correo: 'juan@correo.ec', clave: 'clave-segura'});
  assert.equal(await asignarReferido(db, colega.id, v.codigo), 'ok');
  const p = await avisarPago(db, colega.id, {metodo: 'deuna', referencia: 'Deuna 2'});
  await aprobarPago(db, p.id);
  assert.equal((await resumenReferidor(db, v.id)).cifras.porPagar, COMISION_VENDEDORA);

  // La cuenta solo de ventas no puede unirse como docente.
  const deVentas = await aceptarInvitacion(db, otra.token, {nombre: 'Carmen Vera', correo: 'carmen@correo.ec'}, AHORA);
  const tercera = await crearInvitacion(db, AHORA);
  await assert.rejects(unirInvitacion(db, tercera.token, deVentas.id, AHORA), /docente/);
});
