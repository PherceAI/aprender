import {test} from 'node:test';
import assert from 'node:assert/strict';
import {crearDbPrueba} from '../lib/db/index.ts';
import {sembrar} from '../lib/db/sembrar.ts';
import {registrar} from '../lib/usuarios.ts';
import {aprobarPago, avisarPago} from '../lib/pagos.ts';
import {panelDocentes, resumenAdmin} from '../lib/admin.ts';
import {asignarReferido, marcarPanelVisto, resumenReferidor} from '../lib/referidos.ts';
import {aceptarInvitacion, crearInvitacion, vendedorDeUsuario} from '../lib/vendedoras.ts';
import {demoDeVendedor, reiniciarDemo} from '../lib/demo.ts';

async function preparar() {
  const db = await crearDbPrueba();
  await sembrar(db);
  const inv = await crearInvitacion(db);
  const u = await aceptarInvitacion(db, inv.token, {nombre: 'Pepita Ruiz', correo: 'pepita@correo.ec', clave: 'clave-segura'});
  return {db, v: (await vendedorDeUsuario(db, u.id))!};
}

test('la demo del vendedor: una sola cuenta con todo abierto, fuera de las cifras y sin vendedor', async () => {
  const {db, v} = await preparar();
  const demo = await demoDeVendedor(db, v);
  assert.deepEqual([demo.rol, demo.plan, demo.demoDe, demo.especialidadId], ['docente', 'completo', v.id, null]);
  assert.equal((await demoDeVendedor(db, v)).id, demo.id, 'siempre la misma');

  // No cuenta en el panel del administrador ni puede quedar anotada a un vendedor.
  const real = await registrar(db, {nombre: 'Ana Ruiz', correo: 'ana@correo.ec', clave: 'clave-segura'});
  assert.equal((await resumenAdmin(db)).docentes, 1);
  assert.deepEqual((await panelDocentes(db)).docentes.map((d) => d.id), [real.id]);
  assert.equal(await asignarReferido(db, demo.id, v.codigo), 'invalido');

  // Empezar de cero borra la cuenta; la próxima vez se crea otra.
  await reiniciarDemo(db, v.id);
  assert.notEqual((await demoDeVendedor(db, v)).id, demo.id);
});

test('lo nuevo del panel: lo que pasó después de su visita anterior', async () => {
  const {db, v} = await preparar();
  const antes = new Date('2026-12-01T10:00:00Z');
  const ana = await registrar(db, {nombre: 'Ana Ruiz', correo: 'ana@correo.ec', clave: 'clave-segura'});
  await asignarReferido(db, ana.id, v.codigo, new Date('2026-12-01T09:00:00Z'));
  const luis = await registrar(db, {nombre: 'Luis Mora', correo: 'luis@correo.ec', clave: 'clave-segura'});
  await asignarReferido(db, luis.id, v.codigo, new Date('2026-12-01T11:00:00Z'));
  await aprobarPago(db, (await avisarPago(db, luis.id, {metodo: 'deuna', referencia: 'Deuna 9'})).id, new Date('2026-12-01T12:00:00Z'));

  const r = await resumenReferidor(db, v.id, antes);
  assert.deepEqual(
    r.novedades.map((n) => [n.tipo, n.nombre, n.nuevo]),
    [
      ['pago', 'Luis Mora', true],
      ['registro', 'Luis Mora', true],
      ['registro', 'Ana Ruiz', false],
    ]
  );
  await marcarPanelVisto(db, v.id, new Date('2026-12-02T08:00:00Z'));
  const visto = (await vendedorDeUsuario(db, v.usuarioId!))!.vistoPanel!;
  assert.ok((await resumenReferidor(db, v.id, visto)).novedades.every((n) => !n.nuevo));
});
