import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getDb} from '@/lib/db';
import {resumenReferidor, vendedoraPorClave} from '@/lib/referidos';
import {PanelVendedora} from '@/components/panel-vendedora';
import {Marca} from '@/components/ui';

export const metadata: Metadata = {title: 'Mis ventas', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// El panel antiguo de la vendedora, por enlace privado y sin cuenta. Sigue sirviendo a las vendedoras creadas
// antes del 30 nov; las nuevas tienen su cuenta (Google o correo) y entran a /ventas.

export default async function Ventas({params}: {params: Promise<{clave: string}>}) {
  const {clave} = await params;
  const db = await getDb();
  const v = await vendedoraPorClave(db, clave);
  if (!v) notFound();
  const {cifras, recomendados} = await resumenReferidor(db, v.id);

  return (
    <div className="min-h-dvh bg-bg px-4 py-8 sm:py-10">
      <div className="rise mx-auto flex max-w-[920px] flex-col gap-5">
        <Marca />
        <PanelVendedora v={v} cifras={cifras} recomendados={recomendados} />
        <p className="px-1 text-[13px] text-ink-3">Guarda este enlace: es tu panel privado. No lo compartas; para los docentes usa el enlace de arriba.</p>
      </div>
    </div>
  );
}
