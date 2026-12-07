import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {registrar} from '../lib/usuarios.ts';
import {aprobarPago, avisarPago, pagosParaRevisar, PRECIO_CON_CODIGO_CENTAVOS} from '../lib/pagos.ts';
import {asignarReferido, codigoDeDocente, COMISION_VENDEDORA, referidoresParaAdmin, repartoDe} from '../lib/referidos.ts';
import {
  asegurarCodigoMasterclass,
  chatWhatsApp,
  cifrasCodigo,
  CODIGO_MASTERCLASS,
  enlaceCalendario,
  ErrorMasterclass,
  guardarMasterclass,
  inscribir,
  listaInscritos,
  masterclass,
  momento,
  unirInscrito,
  valorCampoFecha,
} from '../lib/masterclass.ts';

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  await asegurarCodigoMasterclass(db);
  await asegurarCodigoMasterclass(db); // dos arranques no lo duplican
  return db;
}

const vacio = {fecha: '', duracion: '60', meet: '', grupo: '', grabacion: ''};

test('masterclass: la fecha va en hora de Ecuador y la página cambia sola con la hora', async () => {
  const db = await preparar();
  assert.equal(momento(await masterclass(db)), 'sin-fecha', 'sin fecha: «fecha por anunciar»');

  await guardarMasterclass(db, {...vacio, fecha: '2027-01-10T19:00', duracion: '90', meet: 'https://meet.google.com/abc-defg-hij', grupo: 'https://chat.whatsapp.com/xyz'});
  const m = await masterclass(db);
  assert.equal(m.fecha?.toISOString(), '2027-01-11T00:00:00.000Z', '19:00 en Ecuador es medianoche en UTC');
  assert.equal(valorCampoFecha(m.fecha!), '2027-01-10T19:00', 'el panel la muestra como se escribió');
  assert.equal(m.duracion, 90);

  const en = (iso: string) => momento(m, new Date(iso));
  assert.equal(en('2027-01-10T23:40:00Z'), 'antes', '20 minutos antes todavía es la cuenta regresiva');
  assert.equal(en('2027-01-10T23:50:00Z'), 'en-vivo', '10 minutos antes ya se puede entrar a Meet');
  assert.equal(en('2027-01-11T01:29:00Z'), 'en-vivo');
  assert.equal(en('2027-01-11T01:31:00Z'), 'despues', 'después de los 90 minutos');

  assert.match(enlaceCalendario(m)!, /dates=20270111T000000Z%2F20270111T013000Z/);

  await assert.rejects(guardarMasterclass(db, {...vacio, meet: 'meet.google.com/abc'}), ErrorMasterclass, 'los enlaces empiezan con https://');
  await assert.rejects(guardarMasterclass(db, {...vacio, fecha: '10/01/2027'}), ErrorMasterclass);
  await assert.rejects(guardarMasterclass(db, {...vacio, duracion: '5'}), ErrorMasterclass);
  assert.equal((await masterclass(db)).fecha?.getTime(), m.fecha?.getTime(), 'un error no borra lo guardado');
});

test('masterclass: inscribirse, volver a inscribirse y unirse a la cuenta que crea después', async () => {
  const db = await preparar();
  await assert.rejects(inscribir(db, {nombre: 'A', whatsapp: '0991234567', especialidad: ''}), ErrorMasterclass);
  await assert.rejects(inscribir(db, {nombre: 'Ana Ruiz', whatsapp: '123', especialidad: ''}), ErrorMasterclass);

  const ana = await inscribir(db, {nombre: '  Ana   Ruiz ', whatsapp: '099 123 4567', especialidad: 'Biología'});
  assert.deepEqual([ana.nombre, ana.whatsapp], ['Ana Ruiz', '0991234567']);
  const otraVez = await inscribir(db, {nombre: 'Ana María Ruiz', whatsapp: '0991234567', especialidad: 'Química'});
  assert.equal(otraVez.id, ana.id, 'el mismo número se inscribe una sola vez');
  assert.equal((await listaInscritos(db)).length, 1);

  const cuenta = await registrar(db, {nombre: 'Ana Ruiz', correo: 'ana@correo.ec', clave: 'clave-segura'});
  await unirInscrito(db, ana.id, cuenta.id);
  assert.equal((await listaInscritos(db))[0]?.estado, 'cuenta', 'creó su cuenta después');

  assert.equal(chatWhatsApp('0991234567'), 'https://wa.me/593991234567');
  assert.equal(chatWhatsApp('593991234567'), 'https://wa.me/593991234567');
});

test('código MASTERCLASS: paga $45, nadie cobra comisión y quien pagó gana los $10 al recomendar', async () => {
  const db = await preparar();
  const u = await registrar(db, {nombre: 'Luis Mora', correo: 'luis@correo.ec', clave: 'clave-segura'});
  assert.equal(await asignarReferido(db, u.id, CODIGO_MASTERCLASS.toLowerCase()), 'ok');
  await inscribir(db, {nombre: 'Luis Mora', whatsapp: '0987654321', especialidad: 'EGB'}, u.id);
  assert.deepEqual(await repartoDe(db, u.id), [], 'sin comisión para nadie');

  const pago = await avisarPago(db, u.id, {metodo: 'deuna', referencia: 'Deuna Luis'});
  assert.equal((await pagosParaRevisar(db)).find((p) => p.id === pago.id)?.monto, PRECIO_CON_CODIGO_CENTAVOS);
  await aprobarPago(db, pago.id);
  assert.deepEqual(await cifrasCodigo(db), {registrados: 1, pagaron: 1});
  assert.equal((await listaInscritos(db))[0]?.estado, 'pago');

  const propio = await codigoDeDocente(db, u.id);
  assert.equal(propio?.nivel.gana, COMISION_VENDEDORA, 'cuenta como si hubiera llegado solo');
  assert.ok(!(await referidoresParaAdmin(db)).some((r) => r.codigo === CODIGO_MASTERCLASS), 'no sale entre los vendedores');

  // Su colega llega con el código de Luis: los $10 son para Luis.
  const colega = await registrar(db, {nombre: 'Rosa Paz', correo: 'rosa@correo.ec', clave: 'clave-segura'});
  assert.equal(await asignarReferido(db, colega.id, propio!.referidor.codigo), 'ok');
  assert.deepEqual(
    (await repartoDe(db, colega.id)).map((x) => [x.referidor.codigo, x.monto]),
    [[propio!.referidor.codigo, COMISION_VENDEDORA]]
  );
});
