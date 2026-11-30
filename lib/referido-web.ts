import {cookies} from 'next/headers';
import QRCode from 'qrcode';
import type {Db} from './db';
import {URL_PUBLICA} from './revision';
import {asignarReferido, COOKIE_REF, referidorPorCodigo, type Referidor} from './referidos';

// La parte web de los referidos: la cookie que deja el enlace /r/CODIGO, el enlace para compartir y su QR.

export const enlaceReferido = (codigo: string) => `${URL_PUBLICA}/r/${codigo}`;

export function textoCompartir(r: Pick<Referidor, 'codigo' | 'tipo'>) {
  const enlace = enlaceReferido(r.codigo);
  return r.tipo === 'docente'
    ? `Estoy preparando la Evaluación Docente del Ineval con Pragma: diagnóstico, lecciones cortas y simulacros como el examen. Entra gratis con mi enlace: ${enlace}`
    : `Prepara la Evaluación Docente del Ineval con Pragma: diagnóstico, lecciones cortas y simulacros como el examen. Entra gratis con este enlace: ${enlace}`;
}

/** La invitación para que una vendedora cree su cuenta, y el mensaje listo para mandarle por WhatsApp. */
export const enlaceInvitacion = (token: string) => `${URL_PUBLICA}/vendedora/${token}`;
export const whatsAppInvitacion = (token: string) =>
  `https://wa.me/?text=${encodeURIComponent(`Hola, te invito a ser vendedora de Pragma. Crea tu cuenta aquí (puedes entrar con Google): ${enlaceInvitacion(token)}`)}`;

export const enlaceWhatsAppCompartir = (r: Pick<Referidor, 'codigo' | 'tipo'>) => `https://wa.me/?text=${encodeURIComponent(textoCompartir(r))}`;

/** El QR del enlace, en SVG, para que lo escaneen en el colegio. */
export function qrSvg(texto: string): Promise<string> {
  return QRCode.toString(texto, {type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: {dark: '#16161a', light: '#ffffff'}});
}

/** Quien dejó la cookie del enlace, si sigue activo (para mostrar «Te invitó…» en el registro). */
export async function referidorDeCookie(db: Db): Promise<Referidor | null> {
  const codigo = (await cookies()).get(COOKIE_REF)?.value;
  if (!codigo) return null;
  const r = await referidorPorCodigo(db, codigo);
  return r?.activo ? r : null;
}

/** Tras registrarse o entrar: si llegó por un enlace, se anota quién lo recomendó y se borra la cookie. */
export async function aplicarReferidoGuardado(db: Db, usuarioId: string) {
  const jar = await cookies();
  const codigo = jar.get(COOKIE_REF)?.value;
  if (!codigo) return;
  try {
    await asignarReferido(db, usuarioId, codigo);
  } catch (e) {
    console.error('[referidos]', e);
  }
  jar.delete(COOKIE_REF);
}
