import {NextResponse, type NextRequest} from 'next/server';
import {sesionDeRequest} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {URL_PUBLICA} from '@/lib/revision';

export const dynamic = 'force-dynamic';

// Puerta de entrada de la app instalada (start_url del manifiesto). Responde con un redirect HTTP inmediato a la
// pantalla de cada rol, antes de pintar nada. Antes la app abría /inicio y, para el administrador o la vendedora,
// la página empezaba a dibujarse y redirigía a mitad de camino: en el teléfono se veía el logo de inicio saltar.
export function GET(req: NextRequest) {
  const s = sesionDeRequest(req);
  return NextResponse.redirect(new URL(s ? INICIO_DE[s.rol] : '/ingresar', URL_PUBLICA), 302);
}
