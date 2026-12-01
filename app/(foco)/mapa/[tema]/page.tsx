import type {Metadata} from 'next';
import {notFound, redirect} from 'next/navigation';
import {eq} from 'drizzle-orm';
import {requerirDocente} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {temas} from '@/lib/db/schema';
import {planDe} from '@/lib/acceso';
import {mapaDelTema} from '@/lib/curso';
import {precioDe, textoPrecio} from '@/lib/pagos';
import {AccesoCompleto} from '@/components/acceso-completo';
import {MapaCompletar} from '@/components/mapa';

export const metadata: Metadata = {title: 'Completa el mapa'};

// El mapa del tema con huecos: se completa antes de la prueba del tema (acceso completo).

export default async function CompletarMapa({params}: {params: Promise<{tema: string}>}) {
  const {tema} = await params;
  const u = await requerirDocente();
  const db = await getDb();
  const [t] = await db.select({nombre: temas.nombre, abierto: temas.abierto}).from(temas).where(eq(temas.id, tema));
  if (!t) notFound();
  if (!t.abierto) redirect(`/curso/${tema}`);
  if ((await planDe(db, u.id)) !== 'completo') {
    return (
      <div className="px-4">
        <AccesoCompleto volver={{href: `/curso/${tema}`, texto: 'Volver al tema'}} texto="Completar el mapa es del acceso completo" precio={textoPrecio(await precioDe(db, u.id))} />
      </div>
    );
  }
  const mapa = await mapaDelTema(db, tema);
  if (!mapa.huecos.length) redirect(`/curso/${tema}`);
  return <MapaCompletar temaId={tema} tema={t.nombre} mapa={mapa} />;
}
