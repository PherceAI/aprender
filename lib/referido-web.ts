import {cookies} from 'next/headers';
import QRCode from 'qrcode';
import type {Db} from './db';
import {URL_PUBLICA} from './revision';
import {asignarReferido, COOKIE_REF, referidorPorCodigo, type Referidor} from './referidos';
import {COOKIE_MASTERCLASS, unirInscrito} from './masterclass';

// La parte web de los vendedores: la cookie que deja el enlace /r/CODIGO, el enlace para compartir y su QR.

export const enlaceReferido = (codigo: string) => `${URL_PUBLICA}/r/${codigo}`;

const textoCompartir = (codigo: string) =>
  `Prepara la Evaluación Docente del Ineval con Pragma: diagnóstico, lecciones cortas y simulacros como el examen. Entra gratis con este enlace: ${enlaceReferido(codigo)}`;

export const enlaceWhatsAppCompartir = (codigo: string) => `https://wa.me/?text=${encodeURIComponent(textoCompartir(codigo))}`;

/** La invitación para entrar al equipo de ventas, y el mensaje listo para mandarla por WhatsApp. */
export const enlaceInvitacion = (token: string) => `${URL_PUBLICA}/vendedora/${token}`;
export const mensajeInvitacion = (token: string) =>
  `Hola, te invito al equipo de ventas de Pragma. Abre este enlace para activar tu panel (puedes entrar con Google; si ya estudias en Pragma, entra con tu misma cuenta): ${enlaceInvitacion(token)}`;
export const whatsAppInvitacion = (token: string) => `https://wa.me/?text=${encodeURIComponent(mensajeInvitacion(token))}`;

/** El QR del enlace, en SVG, para que lo escaneen en el colegio. */
export function qrSvg(texto: string): Promise<string> {
  return QRCode.toString(texto, {type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: {dark: '#16161a', light: '#ffffff'}});
}

/** El vendedor que dejó la cookie del enlace, si sigue activo (para mostrar «Te invitó…» en el registro). */
export async function referidorDeCookie(db: Db): Promise<Referidor | null> {
  const codigo = (await cookies()).get(COOKIE_REF)?.value;
  if (!codigo) return null;
  const r = await referidorPorCodigo(db, codigo);
  return r?.activo ? r : null;
}

/**
 * Tras registrarse o entrar: si llegó por un enlace, se anota quién lo trajo; si se inscribió a la masterclass
 * en este navegador, su inscripción se une a la cuenta. Luego se borran las cookies.
 */
export async function aplicarReferidoGuardado(db: Db, usuarioId: string) {
  const jar = await cookies();
  const codigo = jar.get(COOKIE_REF)?.value;
  const inscrito = Number(jar.get(COOKIE_MASTERCLASS)?.value);
  try {
    if (codigo) await asignarReferido(db, usuarioId, codigo);
    if (inscrito > 0) await unirInscrito(db, inscrito, usuarioId);
  } catch (e) {
    console.error('[referidos]', e);
  }
  if (codigo) jar.delete(COOKIE_REF);
  if (jar.has(COOKIE_MASTERCLASS)) jar.delete(COOKIE_MASTERCLASS);
}
