'use server';

import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';
import {cookies, headers} from 'next/headers';
import {cerrarSesion, iniciarSesion, requerirAdmin, requerirUsuario, sesionActual} from '@/lib/auth/cookies';
import {bloqueado, limpiarFallos, registrarFallo} from '@/lib/auth/clave';
import {firmarToken, INICIO_DE, leerToken} from '@/lib/auth/sesion';
import {getDb} from '@/lib/db';
import {completarLeccion, guardarNota} from '@/lib/curso';
import {calificarTarjeta} from '@/lib/tarjetas';
import {saltarTema} from '@/lib/dominio';
import {ErrorAcademia, iniciarIntento, responder, terminarIntento, type Respuesta, type Retro, type TipoIntento} from '@/lib/intentos';
import {porQueMeEquivoque, preguntarTutor, type RespuestaTutor} from '@/lib/tutor';
import {elegirEspecialidad, ingresar, registrar} from '@/lib/usuarios';
import {cambiarPlan, elegirLeccion, type Plan} from '@/lib/acceso';
import {aprobarPago, avisarPago, ErrorPago, guardarArchivo, guardarDatosCobro, rechazarPago} from '@/lib/pagos';
import {crearDocente} from '@/lib/admin';
import {activarReferidor, asignarReferido, ErrorReferido, guardarCobro, marcarPagadas, marcarPanelVisto, referidorDeUsuario} from '@/lib/referidos';
import {aplicarReferidoGuardado, enlaceInvitacion, whatsAppInvitacion} from '@/lib/referido-web';
import {aceptarInvitacion, anularInvitacion, crearInvitacion, guardarDatosVendedor, unirInvitacion, vendedorDeUsuario} from '@/lib/vendedoras';
import {quitarVideo} from '@/lib/videos';
import {CODIGO_MASTERCLASS, COOKIE_MASTERCLASS, ErrorMasterclass, guardarMasterclass, inscribir} from '@/lib/masterclass';
import {COOKIE_REF, DIAS_REF} from '@/lib/referidos';
import {COOKIE_VUELTA, demoDeVendedor, reiniciarDemo} from '@/lib/demo';
import {referidores} from '@/lib/db/schema';
import {eq} from 'drizzle-orm';
import {borrarComentario, puedeComentar, comentariosDeRuta, COOKIE_REVISION, crearComentario, ErrorRevision, marcarResuelto, type Comentario, type NuevoComentario} from '@/lib/revision';

// Las acciones que llaman las pantallas. La lógica vive en lib/ (parte 2, con pruebas).

export type Estado = {error?: string; ok?: string} | undefined;

const REGISTROS_POR_IP = 60;

export async function accionIngresar(_: Estado, form: FormData): Promise<Estado> {
  const correo = String(form.get('correo') ?? '').trim();
  const clave = String(form.get('clave') ?? '');
  if (!correo || !clave) return {error: 'Escribe tu correo y tu contraseña'};
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  const llave = `${correo.toLowerCase()}|${ip}`;
  if (bloqueado(llave)) return {error: 'Demasiados intentos. Espera 15 minutos y vuelve a probar.'};
  const db = await getDb();
  const u = await ingresar(db, correo, clave);
  if (!u) {
    registrarFallo(llave);
    return {error: 'El correo o la contraseña no coinciden'};
  }
  limpiarFallos(llave);
  await iniciarSesion({uid: u.id, rol: u.rol});
  if (u.rol === 'docente') await aplicarReferidoGuardado(db, u.id);
  redirect(INICIO_DE[u.rol]);
}

/** Registro abierto desde la portada: cuenta gratis y directo a elegir la especialidad. */
export async function accionRegistrar(_: Estado, form: FormData): Promise<Estado> {
  const nombre = String(form.get('nombre') ?? '').trim().slice(0, 80);
  const correo = String(form.get('correo') ?? '').trim();
  const clave = String(form.get('clave') ?? '');
  if (!nombre || !correo || !clave) return {error: 'Completa tu nombre, tu correo y una contraseña'};
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  const llave = `registro|${ip}`;
  // En una escuela todos salen a internet por la misma IP (y en datos móviles también se comparte):
  // la vendedora puede inscribir a todo un colegio en una visita. 60 cuentas cada 15 minutos por conexión.
  if (bloqueado(llave, Date.now(), REGISTROS_POR_IP)) return {error: 'Se crearon muchas cuentas desde esta conexión. Espera 15 minutos.'};
  let u;
  const db = await getDb();
  try {
    u = await registrar(db, {nombre, correo, clave});
  } catch (e) {
    return {error: e instanceof Error ? e.message : 'No pudimos crear tu cuenta'};
  }
  registrarFallo(llave);
  await iniciarSesion({uid: u.id, rol: u.rol});
  await aplicarReferidoGuardado(db, u.id);
  redirect('/bienvenida');
}

export async function accionCambiarPlan(usuarioId: string, plan: Plan) {
  await requerirAdmin();
  await cambiarPlan(await getDb(), usuarioId, plan);
  revalidatePath('/admin');
}

export async function accionSalir() {
  await cerrarSesion();
  redirect('/');
}

export async function accionElegirEspecialidad(especialidadId: string) {
  const u = await requerirUsuario();
  await elegirEspecialidad(await getDb(), u.id, especialidadId);
  redirect('/diagnostico');
}

/** Empieza (o retoma) un intento y lleva a la pantalla de preguntas. */
export async function accionIniciar(tipo: TipoIntento, referencia: string | null = null): Promise<{error: string} | void> {
  const u = await requerirUsuario();
  let id: string;
  try {
    id = (await iniciarIntento(await getDb(), u.id, tipo, referencia)).id;
  } catch (e) {
    if (e instanceof ErrorAcademia) return {error: e.message};
    throw e;
  }
  redirect(tipo === 'diagnostico' ? `/diagnostico/${id}` : `/practicar/${id}`);
}

export async function accionResponder(intentoId: string, preguntaId: string, r: Respuesta): Promise<Retro | {error: string; codigo: string}> {
  const u = await requerirUsuario();
  try {
    return await responder(await getDb(), u.id, intentoId, preguntaId, r);
  } catch (e) {
    if (e instanceof ErrorAcademia) return {error: e.message, codigo: e.codigo};
    throw e;
  }
}

export async function accionTerminar(intentoId: string, destino: 'diagnostico' | 'practicar') {
  const u = await requerirUsuario();
  await terminarIntento(await getDb(), u.id, intentoId);
  revalidatePath('/', 'layout');
  redirect(destino === 'diagnostico' ? `/diagnostico/${intentoId}/resultado` : `/practicar/${intentoId}/resultado`);
}

/** Al llegar a la última pantalla de la lección: la marca vista sin salir de la pantalla. */
export async function accionMarcarLeccion(leccionId: string): Promise<{ok: true} | {error: string}> {
  const u = await requerirUsuario();
  try {
    await completarLeccion(await getDb(), u.id, leccionId);
  } catch (e) {
    if (e instanceof ErrorAcademia) return {error: e.message};
    throw e;
  }
  revalidatePath('/', 'layout');
  return {ok: true};
}

/** El docente gratis elige esta lección como una de sus lecciones gratis y entra a estudiarla. */
export async function accionElegirLeccion(leccionId: string) {
  const u = await requerirUsuario();
  await elegirLeccion(await getDb(), u.id, leccionId);
  revalidatePath('/', 'layout');
  redirect(`/leccion/${leccionId}`);
}

/** «La sabía» o «Me costó» en una tarjeta de repaso: decide cuándo vuelve. Repetirla da lo mismo (lib/tarjetas.ts). */
export async function accionCalificarTarjeta(tarjetaId: string, sabia: boolean): Promise<{ok: true} | {error: string; codigo: ErrorAcademia['codigo']}> {
  const u = await requerirUsuario();
  if (typeof tarjetaId !== 'string' || typeof sabia !== 'boolean') return {error: 'Respuesta no válida', codigo: 'invalida'};
  try {
    await calificarTarjeta(await getDb(), u.id, tarjetaId, sabia, new Date());
  } catch (e) {
    if (e instanceof ErrorAcademia) return {error: e.message, codigo: e.codigo};
    throw e;
  }
  revalidatePath('/repaso');
  return {ok: true};
}

export async function accionGuardarNota(leccionId: string, texto: string) {
  const u = await requerirUsuario();
  await guardarNota(await getDb(), u.id, leccionId, texto);
}

export async function accionSaltarTema(temaId: string): Promise<{error: string} | void> {
  const u = await requerirUsuario();
  try {
    await saltarTema(await getDb(), u.id, temaId);
  } catch (e) {
    return {error: (e as Error).message};
  }
  revalidatePath('/', 'layout');
  redirect(`/curso/${temaId}`);
}

export async function accionTutor(leccionId: string, texto: string): Promise<RespuestaTutor | {error: string}> {
  const u = await requerirUsuario();
  try {
    return await preguntarTutor(await getDb(), u.id, leccionId, texto);
  } catch (e) {
    return {error: (e as Error).message};
  }
}

export async function accionPorQue(preguntaId: string, elegida: number): Promise<RespuestaTutor | {error: string}> {
  const u = await requerirUsuario();
  try {
    return await porQueMeEquivoque(await getDb(), u.id, preguntaId, elegida);
  } catch (e) {
    return {error: (e as Error).message};
  }
}

// ───────────── Administración ─────────────

export async function accionCrearDocente(_: Estado, form: FormData): Promise<Estado> {
  await requerirAdmin();
  try {
    await crearDocente(await getDb(), {
      nombre: String(form.get('nombre') ?? ''),
      correo: String(form.get('correo') ?? ''),
      clave: String(form.get('clave') ?? ''),
    });
  } catch (e) {
    return {error: (e as Error).message};
  }
  revalidatePath('/admin');
  return {ok: 'Cuenta creada. Comparte el correo y la contraseña con el docente.'};
}

export async function accionQuitarVideo(temaId: string) {
  await requerirAdmin();
  await quitarVideo(await getDb(), temaId);
  revalidatePath('/admin');
}

// ── Modo revisión (solo con la cookie del enlace del revisor) ──

async function enRevision() {
  return puedeComentar((await cookies()).get(COOKIE_REVISION)?.value);
}

export async function accionComentar(c: NuevoComentario): Promise<{ok: true; lista: Comentario[]} | {error: string}> {
  if (!(await enRevision())) return {error: 'El modo revisión no está activo'};
  try {
    const db = await getDb();
    await crearComentario(db, c);
    return {ok: true, lista: await comentariosDeRuta(db, c.ruta)};
  } catch (e) {
    if (e instanceof ErrorRevision) return {error: e.message};
    throw e;
  }
}

export async function accionComentariosDeRuta(ruta: string): Promise<Comentario[]> {
  if (!(await enRevision())) return [];
  return comentariosDeRuta(await getDb(), ruta);
}

export async function accionBorrarMiComentario(id: number, autor: string, ruta: string): Promise<Comentario[]> {
  if (!(await enRevision())) return [];
  const db = await getDb();
  await borrarComentario(db, id, autor);
  return comentariosDeRuta(db, ruta);
}

export async function accionResolverComentario(id: number, resuelto: boolean) {
  await requerirAdmin();
  await marcarResuelto(await getDb(), id, resuelto);
  revalidatePath('/admin/revision');
}

// ── Pagos ──

/** El docente avisa que pagó por Deuna o transferencia, con el número y/o la foto del comprobante. */
export async function accionAvisarPago(_: Estado, form: FormData): Promise<Estado> {
  const u = await requerirUsuario();
  try {
    const foto = form.get('comprobante');
    const archivo = foto instanceof File && foto.size > 0 ? await guardarArchivo(foto, 'comprobante') : null;
    await avisarPago(await getDb(), u.id, {metodo: String(form.get('metodo') ?? ''), referencia: String(form.get('referencia') ?? ''), archivo});
  } catch (e) {
    if (e instanceof ErrorPago) return {error: e.message};
    throw e;
  }
  revalidatePath('/', 'layout');
  return {ok: 'Recibimos tu aviso. Revisamos el pago y te abrimos todo apenas lo confirmemos.'};
}

export async function accionAprobarPago(id: number) {
  await requerirAdmin();
  try {
    await aprobarPago(await getDb(), id);
  } catch (e) {
    if (!(e instanceof ErrorPago)) throw e;
  }
  revalidatePath('/admin', 'layout');
}

export async function accionRechazarPago(id: number, form: FormData) {
  await requerirAdmin();
  try {
    await rechazarPago(await getDb(), id, String(form.get('nota') ?? ''));
  } catch (e) {
    if (!(e instanceof ErrorPago)) throw e;
  }
  revalidatePath('/admin', 'layout');
}

/** El administrador guarda sus cuentas bancarias, el link y el QR de Deuna. */
export async function accionGuardarCobro(_: Estado, form: FormData): Promise<Estado> {
  await requerirAdmin();
  try {
    const qr = form.get('qr');
    const deunaQr = qr instanceof File && qr.size > 0 ? await guardarArchivo(qr, 'qr') : undefined;
    await guardarDatosCobro(await getDb(), {cuentas: String(form.get('cuentas') ?? ''), deunaLink: String(form.get('deunaLink') ?? ''), deunaQr});
  } catch (e) {
    if (e instanceof ErrorPago) return {error: e.message};
    throw e;
  }
  revalidatePath('/', 'layout');
  return {ok: 'Datos de cobro guardados.'};
}

// ── Vendedores ──

/** El docente escribe el código del vendedor que lo inscribió (si no llegó por su enlace). */
export async function accionCodigoReferido(_: Estado, form: FormData): Promise<Estado> {
  const u = await requerirUsuario();
  const codigo = String(form.get('codigo') ?? '').trim();
  if (!codigo) return {error: 'Escribe el código'};
  const r = await asignarReferido(await getDb(), u.id, codigo);
  if (r === 'invalido') return {error: 'Ese código no existe. Revísalo con quien te lo dio.'};
  if (r === 'ya-tiene') return {error: 'Ya tienes anotado el código de otra persona.'};
  if (r === 'ya-pago') return {error: 'Ya tienes el acceso completo.'};
  revalidatePath('/acceso');
  return {ok: 'Listo, ya tienes el precio con código.'};
}

export async function accionMarcarPagadas(referidorId: number) {
  await requerirAdmin();
  await marcarPagadas(await getDb(), referidorId);
  revalidatePath('/admin/vendedores');
}

export async function accionActivarReferidor(referidorId: number, activo: boolean) {
  await requerirAdmin();
  await activarReferidor(await getDb(), referidorId, activo);
  revalidatePath('/admin/vendedores');
}

export async function accionCobroReferidor(referidorId: number, form: FormData) {
  await requerirAdmin();
  await guardarCobro(await getDb(), referidorId, String(form.get('cobro') ?? ''));
  revalidatePath('/admin/vendedores');
}

/** Quien no tiene cuenta acepta su invitación con correo y contraseña (con Google va por /api/auth/google?invitacion=…). */
export async function accionAceptarInvitacion(token: string, _: Estado, form: FormData): Promise<Estado> {
  let u;
  try {
    u = await aceptarInvitacion(await getDb(), token, {
      nombre: String(form.get('nombre') ?? '').trim().slice(0, 80),
      correo: String(form.get('correo') ?? '').trim(),
      clave: String(form.get('clave') ?? ''),
    });
  } catch (e) {
    if (e instanceof ErrorReferido) return {error: e.message};
    throw e;
  }
  await iniciarSesion({uid: u.id, rol: u.rol});
  redirect('/ventas');
}

/** El docente con sesión acepta la invitación con su misma cuenta: sigue estudiando y se le suma «Mis ventas». */
export async function accionUnirInvitacion(token: string, _: Estado): Promise<Estado> {
  const u = await requerirUsuario();
  try {
    await unirInvitacion(await getDb(), token, u.id);
  } catch (e) {
    if (e instanceof ErrorReferido) return {error: e.message};
    throw e;
  }
  revalidatePath('/', 'layout');
  redirect('/ventas');
}

/** Quien recomienda (vendedor o docente) guarda su WhatsApp y dónde se le paga. */
export async function accionDatosVendedor(_: Estado, form: FormData): Promise<Estado> {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await referidorDeUsuario(db, u.id);
  if (!v) return {error: 'Tu panel de ventas no está listo. Escríbenos por WhatsApp.'};
  await guardarDatosVendedor(db, v.id, {contacto: String(form.get('contacto') ?? ''), cobro: String(form.get('cobro') ?? '')});
  revalidatePath('/ventas');
  return {ok: 'Guardado.'};
}

/** El administrador crea una invitación al equipo de ventas; devuelve el enlace para mandarlo. */
export type EstadoInvitacion = {ok: string; enlace: string; whatsapp: string} | undefined;

export async function accionCrearInvitacion(): Promise<EstadoInvitacion> {
  await requerirAdmin();
  const inv = await crearInvitacion(await getDb());
  revalidatePath('/admin/vendedores');
  return {ok: 'Invitación lista. Mándala por WhatsApp.', enlace: enlaceInvitacion(inv.token), whatsapp: whatsAppInvitacion(inv.token)};
}

export async function accionAnularInvitacion(token: string) {
  await requerirAdmin();
  await anularInvitacion(await getDb(), token);
  revalidatePath('/admin/vendedores');
}

// ── Demo del vendedor (lib/demo.ts) ──

/** El vendedor pasa a su cuenta demo para mostrar Pragma; una cookie firmada guarda su sesión para volver. */
export async function accionAbrirDemo() {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await vendedorDeUsuario(db, u.id);
  if (!v) redirect(INICIO_DE[u.rol]);
  const demo = await demoDeVendedor(db, v);
  (await cookies()).set(COOKIE_VUELTA, firmarToken({uid: u.id, rol: u.rol}), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 30 * 86400,
  });
  await iniciarSesion({uid: demo.id, rol: 'docente'});
  redirect('/inicio');
}

/** Desde la franja de la demo: vuelve a la cuenta del vendedor dueño de esta demo. */
export async function accionSalirDemo() {
  const u = await requerirUsuario();
  if (u.demoDe === null) redirect(INICIO_DE[u.rol]);
  const db = await getDb();
  const jar = await cookies();
  const vuelta = leerToken(jar.get(COOKIE_VUELTA)?.value);
  const [dueno] = await db.select({usuarioId: referidores.usuarioId}).from(referidores).where(eq(referidores.id, u.demoDe));
  jar.delete(COOKIE_VUELTA);
  if (!vuelta || !dueno || dueno.usuarioId !== vuelta.uid) {
    await cerrarSesion();
    redirect('/ingresar');
  }
  await iniciarSesion(vuelta);
  redirect('/ventas');
}

/** Borra la demo con su avance: la próxima vez empieza de cero. */
export async function accionReiniciarDemo() {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await vendedorDeUsuario(db, u.id);
  if (!v) return;
  await reiniciarDemo(db, v.id);
  revalidatePath('/ventas');
}

/** El panel ya se mostró: lo que pase desde ahora será lo nuevo de la próxima visita. */
export async function accionPanelVisto() {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await referidorDeUsuario(db, u.id);
  if (v) await marcarPanelVisto(db, v.id);
}

// ── Masterclass (lib/masterclass.ts) ──

const INSCRIPCIONES_POR_IP = 60;

/**
 * Reserva su lugar en la masterclass. Si tiene sesión de docente, se une a su cuenta; si no, el navegador lo recuerda
 * para unirla cuando cree su cuenta, y queda guardado el código MASTERCLASS (si no llegó ya con otro).
 */
export async function accionInscribirMasterclass(_: Estado, form: FormData): Promise<Estado> {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  const llave = `masterclass|${ip}`;
  if (bloqueado(llave, Date.now(), INSCRIPCIONES_POR_IP)) return {error: 'Hubo muchas inscripciones desde esta conexión. Espera 15 minutos.'};
  const db = await getDb();
  const jar = await cookies();
  const sesion = await sesionActual();
  let inscrito;
  try {
    inscrito = await inscribir(
      db,
      {nombre: String(form.get('nombre') ?? ''), whatsapp: String(form.get('whatsapp') ?? ''), especialidad: String(form.get('especialidad') ?? '')},
      sesion?.rol === 'docente' ? sesion.uid : null
    );
  } catch (e) {
    if (e instanceof ErrorMasterclass) return {error: e.message};
    throw e;
  }
  registrarFallo(llave);
  const segura = {httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/'};
  if (!sesion) {
    jar.set(COOKIE_MASTERCLASS, String(inscrito.id), {...segura, maxAge: 90 * 86400});
    if (!jar.has(COOKIE_REF)) jar.set(COOKIE_REF, CODIGO_MASTERCLASS, {...segura, maxAge: DIAS_REF * 86400});
  }
  return {ok: inscrito.nombre.split(' ')[0]};
}

export async function accionGuardarMasterclass(_: Estado, form: FormData): Promise<Estado> {
  await requerirAdmin();
  const v = (k: string) => String(form.get(k) ?? '');
  try {
    await guardarMasterclass(await getDb(), {fecha: v('fecha'), duracion: v('duracion'), meet: v('meet'), grupo: v('grupo'), grabacion: v('grabacion')});
  } catch (e) {
    if (e instanceof ErrorMasterclass) return {error: e.message};
    throw e;
  }
  revalidatePath('/', 'layout');
  return {ok: 'Guardado. La página ya muestra estos datos.'};
}
