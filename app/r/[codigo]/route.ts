import {NextResponse, type NextRequest} from 'next/server';
import {sesionDeRequest} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {getDb} from '@/lib/db';
import {URL_PUBLICA} from '@/lib/revision';
import {asignarReferido, COOKIE_REF, DIAS_REF, referidorPorCodigo} from '@/lib/referidos';

// El enlace de quien recomienda: /r/MARIA. Recuerda el código 30 días y lleva a crear la cuenta gratis.
// Si ya tiene sesión (y no ha pagado), se anota la recomendación de una vez.
export async function GET(req: NextRequest, {params}: {params: Promise<{codigo: string}>}) {
  const {codigo} = await params;
  const db = await getDb();
  const r = await referidorPorCodigo(db, codigo);
  const sesion = sesionDeRequest(req);
  if (r?.activo && sesion?.rol === 'docente') await asignarReferido(db, sesion.uid, r.codigo);
  const destino = sesion ? INICIO_DE[sesion.rol] : '/registro';
  const resp = NextResponse.redirect(new URL(destino, URL_PUBLICA));
  if (r?.activo && !sesion) {
    resp.cookies.set(COOKIE_REF, r.codigo, {httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: DIAS_REF * 86400});
  }
  return resp;
}
