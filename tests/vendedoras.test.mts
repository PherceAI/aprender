import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {ingresar, registrar} from '../lib/usuarios.ts';
import {aprobarPago, avisarPago} from '../lib/pagos.ts';
import {asignarReferido, crearVendedora, ErrorReferido, resumenReferidor} from '../lib/referidos.ts';
import {aceptarInvitacion, crearInvitacion, DIAS_INVITACION, guardarDatosVendedora, invitacionValida, invitacionesAbiertas, vendedoraDeUsuario} from '../lib/vendedoras.ts';
import {ingresarConGoogle} from '../lib/auth/google.ts';
import {INICIO_DE, leerToken, firmarToken} from '../lib/auth/sesion.ts';

const AHORA = new Date('2026-12-01T15:00:00Z');

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  return db;
}

test('la vendedora crea su cuenta con la invitación, entra a su panel y gana por cada docente que paga', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, {comision: 1200}, AHORA);
  assert.ok(await invitacionValida(db, inv.token, AHORA));
  assert.equal((await invitacionesAbiertas(db, AHORA)).length, 1);

  const u = await aceptarInvitacion(db, inv.token, {nombre: 'María Pérez', correo: 'maria@correo.ec', clave: 'clave-segura'}, AHORA);
  assert.equal(u.rol, 'vendedora');
  assert.equal(INICIO_DE[u.rol], '/ventas');
  const v = (await vendedoraDeUsuario(db, u.id))!;
  assert.deepEqual([v.tipo, v.comision, v.codigo], ['vendedora', 1200, 'MARIA']);

  // La invitación no sirve dos veces y ya no aparece como abierta.
  assert.equal(await invitacionValida(db, inv.token, AHORA), null);
  await assert.rejects(aceptarInvitacion(db, inv.token, {nombre: 'Otra', correo: 'otra@correo.ec', clave: 'clave-segura'}, AHORA), ErrorReferido);
  assert.equal((await invitacionesAbiertas(db, AHORA)).length, 0);

  // Entra con su correo y contraseña, y su sesión es de vendedora.
  const entra = (await ingresar(db, 'maria@correo.ec', 'clave-segura'))!;
  assert.equal(leerToken(firmarToken({uid: entra.id, rol: entra.rol}))?.rol, 'vendedora');

  // Guarda sus datos y gana cuando su recomendado paga.
  await guardarDatosVendedora(db, v.id, {contacto: '0991234567', cobro: 'Deuna 0991234567'});
  assert.equal((await vendedoraDeUsuario(db, u.id))!.cobro, 'Deuna 0991234567');
  const docente = await registrar(db, {nombre: 'Ana Ruiz', correo: 'ana@correo.ec', clave: 'clave-segura'});
  assert.equal(await asignarReferido(db, docente.id, v.codigo), 'ok');
  const p = await avisarPago(db, docente.id, {metodo: 'deuna', referencia: 'Deuna 123'});
  await aprobarPago(db, p.id);
  assert.equal((await resumenReferidor(db, v.id)).cifras.porPagar, 1200);
});

test('con Google: la vendedora vuelve a entrar con su cuenta; el administrador no entra por Google', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, {}, AHORA);
  const u = await aceptarInvitacion(db, inv.token, {nombre: 'Lucía Mora', correo: 'lucia@gmail.com'}, AHORA);
  const otraVez = await ingresarConGoogle(db, {correo: 'lucia@gmail.com', nombre: 'Lucía Mora', verificado: true});
  assert.deepEqual([otraVez.id, otraVez.rol], [u.id, 'vendedora']);
  // Sin clave, la contraseña es al azar: no se puede adivinar.
  assert.equal(await ingresar(db, 'lucia@gmail.com', ''), null);
});

test('la invitación vence, no sirve con el correo de un docente y une la cuenta de una vendedora creada antes', async () => {
  const db = await preparar();
  const inv = await crearInvitacion(db, {}, AHORA);
  const despues = new Date(AHORA.getTime() + (DIAS_INVITACION + 1) * 86400_000);
  assert.equal(await invitacionValida(db, inv.token, despues), null, 'vencida');

  await registrar(db, {nombre: 'Rosa Paz', correo: 'rosa@correo.ec', clave: 'clave-segura'});
  await assert.rejects(aceptarInvitacion(db, inv.token, {nombre: 'Rosa Paz', correo: 'rosa@correo.ec', clave: 'clave-segura'}, AHORA), /docente/);
  assert.ok(await invitacionValida(db, inv.token, AHORA), 'el intento fallido no gasta la invitación');

  // Vendedora creada a mano antes del 30 nov: su invitación le une la cuenta y conserva su código.
  const vieja = await crearVendedora(db, {nombre: 'Carmen Vera', comision: 800});
  const invVieja = await crearInvitacion(db, {referidorId: vieja.id}, AHORA);
  assert.equal((await invitacionValida(db, invVieja.token, AHORA))?.para, 'Carmen Vera');
  const u = await aceptarInvitacion(db, invVieja.token, {nombre: 'Carmen Vera', correo: 'carmen@correo.ec', clave: 'clave-segura'}, AHORA);
  const v = (await vendedoraDeUsuario(db, u.id))!;
  assert.deepEqual([v.id, v.codigo, v.comision], [vieja.id, vieja.codigo, 800]);
  await assert.rejects(crearInvitacion(db, {referidorId: vieja.id}, AHORA), /ya tiene su cuenta/);
  await assert.rejects(crearInvitacion(db, {comision: 5000}, AHORA), ErrorReferido);
});
