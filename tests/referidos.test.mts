import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {intentos} from '../lib/db/schema.ts';
import {registrar} from '../lib/usuarios.ts';
import {cambiarPlan} from '../lib/acceso.ts';
import {aprobarPago, avisarPago, pagosParaRevisar, PRECIO_CENTAVOS, PRECIO_CON_CODIGO_CENTAVOS, rechazarPago} from '../lib/pagos.ts';
import {activarReferidor, asignarReferido, codigoDeDocente, COMISION_DOCENTE, COMISION_VENDEDORA, marcarPagadas, normalizarCodigo, referidoDe, referidoresParaAdmin, resumenReferidor} from '../lib/referidos.ts';
import {aceptarInvitacion, crearInvitacion, unirInvitacion, vendedorDeUsuario} from '../lib/vendedoras.ts';
import {registrarComision} from '../lib/referidos.ts';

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
  assert.deepEqual(r.cifras, {registrados: 3, pagaron: 0, porTusDocentes: 0, ganado: 0, pagado: 0, porPagar: 0, ultimoPago: null});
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
  assert.deepEqual(r.cifras, {registrados: 3, pagaron: 1, porTusDocentes: 0, ganado: COMISION_VENDEDORA, pagado: 0, porPagar: COMISION_VENDEDORA, ultimoPago: null});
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
    (await referidoresParaAdmin(db)).filter((x) => x.tipo === 'vendedor').map((x) => [x.codigo, x.porPagar, x.esDocente]),
    [
      ['MARIA', COMISION_VENDEDORA, false],
      [v2.codigo, 0, false],
    ]
  );
  assert.equal(await marcarPagadas(db, v.id), COMISION_VENDEDORA);
  assert.equal(await marcarPagadas(db, v.id), 0);
  const final = (await resumenReferidor(db, v.id)).cifras;
  assert.deepEqual({...final, ultimoPago: null}, {registrados: 3, pagaron: 1, porTusDocentes: 0, ganado: COMISION_VENDEDORA, pagado: COMISION_VENDEDORA, porPagar: 0, ultimoPago: null});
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

test('dos niveles: el docente que pagó recomienda; $5 y $5 si llegó con alguien, $10 si llegó solo; el tercer nivel no gana', async () => {
  const {db, docente, vendedor, pagar} = await preparar();
  const v = await vendedor('María Pérez');
  const porPagar = async (id: number) => (await resumenReferidor(db, id)).cifras.porPagar;

  // Sin pagar no hay código para recomendar.
  const ana = await docente('Ana Ruiz');
  assert.equal(await codigoDeDocente(db, ana.id), null, 'con la cuenta gratis no tiene código');

  // Ana llega con la vendedora y paga: la vendedora gana $10 y Ana recibe su código (gana $5).
  assert.equal(await asignarReferido(db, ana.id, v.codigo), 'ok');
  await pagar(ana.id);
  assert.equal(await porPagar(v.id), COMISION_VENDEDORA);
  const codAna = (await codigoDeDocente(db, ana.id))!;
  assert.deepEqual([codAna.referidor.tipo, codAna.referidor.codigo, codAna.nivel.gana, codAna.nivel.arriba?.id], ['docente', 'ANA', COMISION_DOCENTE, v.id]);
  assert.equal(await vendedorDeUsuario(db, ana.id), null, 'su código de docente no la hace del equipo');

  // Beto llega con el código de Ana y paga $45: $5 para Ana y $5 para la vendedora.
  const beto = await docente('Beto Sánchez');
  assert.equal(await asignarReferido(db, beto.id, 'ana'), 'ok');
  assert.equal((await referidoDe(db, beto.id))?.tipo, 'docente');
  const pagoBeto = await avisarPago(db, beto.id, {metodo: 'deuna', referencia: 'Deuna Beto'});
  const enRevision = (await pagosParaRevisar(db)).find((p) => p.usuarioId === beto.id)!;
  assert.equal(enRevision.monto, PRECIO_CON_CODIGO_CENTAVOS, 'con el código de un docente también paga $45');
  assert.deepEqual(
    enRevision.reparto.map((x) => x.monto),
    [COMISION_DOCENTE, COMISION_VENDEDORA - COMISION_DOCENTE],
    'el administrador ve el reparto antes de aprobar'
  );
  await aprobarPago(db, pagoBeto.id);
  assert.deepEqual(await registrarComision(db, pagoBeto.id), [], 'aprobar dos veces no duplica comisiones');
  assert.equal(await porPagar(codAna.referidor.id), COMISION_DOCENTE);
  const rv = await resumenReferidor(db, v.id);
  assert.deepEqual([rv.cifras.pagaron, rv.cifras.porTusDocentes, rv.cifras.porPagar], [1, 1, COMISION_VENDEDORA + COMISION_DOCENTE]);
  const betoEnV = rv.docentes.find((d) => d.nombre === 'Beto Sánchez')!;
  assert.deepEqual([betoEnV.via, betoEnV.ganado, betoEnV.estado], ['Ana Ruiz', COMISION_DOCENTE, 'pago'], 'la vendedora ve a Beto con el código de Ana');
  assert.equal(rv.novedades[0]?.via, 'Ana Ruiz');

  // Beto es del tercer nivel: no tiene código (para ganar, entra al equipo).
  assert.equal(await codigoDeDocente(db, beto.id), null);

  // Pedro llega solo y paga: cuenta como del equipo y gana los $10 completos.
  const pedro = await docente('Pedro Vera');
  await pagar(pedro.id);
  const codPedro = (await codigoDeDocente(db, pedro.id))!;
  assert.deepEqual([codPedro.nivel.gana, codPedro.nivel.arriba], [COMISION_VENDEDORA, null]);
  const quique = await docente('Quique Mena');
  assert.equal(await asignarReferido(db, quique.id, codPedro.referidor.codigo), 'ok');
  await pagar(quique.id);
  assert.equal(await porPagar(codPedro.referidor.id), COMISION_VENDEDORA);
  // Quique llegó con Pedro (que gana $10): Quique gana $5 y Pedro los otros $5.
  const codQuique = (await codigoDeDocente(db, quique.id))!;
  assert.deepEqual([codQuique.nivel.gana, codQuique.nivel.arriba?.id], [COMISION_DOCENTE, codPedro.referidor.id]);
  const raul = await docente('Raúl Ortiz');
  await asignarReferido(db, raul.id, codQuique.referidor.codigo);
  await pagar(raul.id);
  assert.equal(await porPagar(codQuique.referidor.id), COMISION_DOCENTE);
  assert.equal(await porPagar(codPedro.referidor.id), COMISION_VENDEDORA + COMISION_DOCENTE);
  assert.equal(await codigoDeDocente(db, raul.id), null, 'Raúl es del tercer nivel');

  // Ana entra al equipo: su mismo código pasa a ser de vendedor y desde ahí gana los $10.
  const inv = await crearInvitacion(db);
  await unirInvitacion(db, inv.token, ana.id);
  const anaVende = (await vendedorDeUsuario(db, ana.id))!;
  assert.deepEqual([anaVende.id, anaVende.codigo, anaVende.tipo], [codAna.referidor.id, 'ANA', 'vendedor']);
  const sofi = await docente('Sofía Lara');
  await asignarReferido(db, sofi.id, 'ANA');
  await pagar(sofi.id);
  assert.equal(await porPagar(anaVende.id), COMISION_DOCENTE + COMISION_VENDEDORA);
  assert.equal(await porPagar(v.id), COMISION_VENDEDORA + COMISION_DOCENTE, 'la vendedora ya no gana por las ventas de Ana');
  const admin = await referidoresParaAdmin(db);
  assert.deepEqual(
    admin.filter((x) => x.tipo === 'docente' && x.registrados > 0).map((x) => [x.nombre, x.gana, x.arriba]).sort(),
    [
      ['Pedro Vera', COMISION_VENDEDORA, null],
      ['Quique Mena', COMISION_DOCENTE, 'Pedro Vera'],
    ]
  );
});
