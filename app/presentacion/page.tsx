import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {requerirUsuario} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {getDb} from '@/lib/db';
import {datosPresentacion} from '@/lib/presentacion';
import {vendedorDeUsuario} from '@/lib/vendedoras';
import {laminasPresentacion} from '@/components/presentacion';
import {VisorPresentacion} from '@/components/visor-presentacion';

export const metadata: Metadata = {title: 'Presentación', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// La presentación del vendedor para las escuelas: 8 láminas con su nombre, su código y su QR.
// Se abre desde «Mis ventas» y se descarga en PDF (con ?pdf=1 abre la impresión sola).

export default async function Presentacion({searchParams}: {searchParams: Promise<{pdf?: string}>}) {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await vendedorDeUsuario(db, u.id);
  if (!v) redirect(INICIO_DE[u.rol]);
  const {pdf} = await searchParams;
  return <VisorPresentacion laminas={laminasPresentacion(await datosPresentacion(db, v))} abrirPdf={pdf === '1'} />;
}
