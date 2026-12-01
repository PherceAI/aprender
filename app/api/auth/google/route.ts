import {NextResponse, type NextRequest} from 'next/server';
import {COOKIE_ESTADO, googleListo, nuevoEstado, urlGoogle} from '@/lib/auth/google';
import {URL_PUBLICA} from '@/lib/revision';
import {COOKIE_INVITACION} from '@/lib/vendedoras';

// Lleva a elegir la cuenta de Google. Con ?invitacion=<token>, la cuenta que vuelva acepta la invitación al equipo de ventas.
export async function GET(req: NextRequest) {
  if (!googleListo()) return NextResponse.redirect(new URL('/ingresar', URL_PUBLICA));
  const estado = nuevoEstado();
  const r = NextResponse.redirect(urlGoogle(estado, `${URL_PUBLICA}/api/auth/google/callback`));
  const opciones = {httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/', maxAge: 600};
  r.cookies.set(COOKIE_ESTADO, estado, opciones);
  const invitacion = req.nextUrl.searchParams.get('invitacion');
  if (invitacion && /^[A-Za-z0-9_-]{20,}$/.test(invitacion)) r.cookies.set(COOKIE_INVITACION, invitacion, opciones);
  else r.cookies.delete(COOKIE_INVITACION);
  return r;
}
