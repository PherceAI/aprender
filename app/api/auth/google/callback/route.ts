import {NextResponse, type NextRequest} from 'next/server';
import {iniciarSesion} from '@/lib/auth/cookies';
import {COOKIE_ESTADO, ingresarConGoogle, perfilDeCodigo} from '@/lib/auth/google';
import {getDb} from '@/lib/db';
import {URL_PUBLICA} from '@/lib/revision';
import {aplicarReferidoGuardado} from '@/lib/referido-web';
import {INICIO_DE} from '@/lib/auth/sesion';
import {ErrorReferido} from '@/lib/referidos';
import {aceptarInvitacion, COOKIE_INVITACION, unirInvitacion} from '@/lib/vendedoras';
import {usuarioPorCorreo, usuarioPorId} from '@/lib/usuarios';

// Google vuelve aquí con ?code&state. Se revisa el estado, se crea o encuentra la cuenta y se abre la sesión.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const error = (motivo: string) => NextResponse.redirect(new URL(`/ingresar?google=${motivo}`, URL_PUBLICA));
  const estado = req.cookies.get(COOKIE_ESTADO)?.value;
  if (!q.get('code') || !estado || q.get('state') !== estado) return error('cancelado');
  let u;
  const db = await getDb();
  const invitacion = req.cookies.get(COOKIE_INVITACION)?.value;
  try {
    const perfil = await perfilDeCodigo(q.get('code')!, `${URL_PUBLICA}/api/auth/google/callback`);
    if (invitacion) {
      // Acepta la invitación al equipo de ventas con Google: si ya vendía, solo entra; si ya estudia en Pragma,
      // las ventas se suman a su cuenta de docente; si no tiene cuenta, se crea la de ventas.
      if (!perfil.verificado) throw new ErrorReferido('Tu correo de Google no está verificado');
      const ya = await usuarioPorCorreo(db, perfil.correo);
      u =
        ya?.rol === 'vendedora'
          ? await usuarioPorId(db, ya.id)
          : ya?.rol === 'docente'
            ? await unirInvitacion(db, invitacion, ya.id)
            : await aceptarInvitacion(db, invitacion, {nombre: perfil.nombre, correo: perfil.correo});
      if (!u) throw new ErrorReferido('No encontramos tu cuenta');
    } else {
      u = await ingresarConGoogle(db, perfil);
    }
  } catch (e) {
    console.error('[google]', e);
    if (invitacion && e instanceof ErrorReferido) {
      const r = NextResponse.redirect(new URL(`/vendedora/${invitacion}?error=${encodeURIComponent(e.message)}`, URL_PUBLICA));
      r.cookies.delete(COOKIE_INVITACION);
      return r;
    }
    return error('error');
  }
  await iniciarSesion({uid: u.id, rol: u.rol});
  if (u.rol === 'docente') await aplicarReferidoGuardado(db, u.id);
  const destino = invitacion ? '/ventas' : u.rol === 'docente' && !u.especialidadId ? '/bienvenida' : INICIO_DE[u.rol];
  const r = NextResponse.redirect(new URL(destino, URL_PUBLICA));
  r.cookies.delete(COOKIE_ESTADO);
  r.cookies.delete(COOKIE_INVITACION);
  return r;
}
