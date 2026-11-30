import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getDb} from '@/lib/db';
import {dolares, resumenReferidor, vendedoraPorClave} from '@/lib/referidos';
import {CifrasReferidos, ListaRecomendados, TarjetaEnlace} from '@/components/referidos';
import {Marca} from '@/components/ui';

export const metadata: Metadata = {title: 'Mis ventas', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// El panel privado de la vendedora: su enlace, su QR y cuánto lleva ganado. Se entra con el enlace
// que le manda el administrador (no necesita cuenta ni contraseña).

export default async function Ventas({params}: {params: Promise<{clave: string}>}) {
  const {clave} = await params;
  const db = await getDb();
  const v = await vendedoraPorClave(db, clave);
  if (!v) notFound();
  const {cifras, recomendados} = await resumenReferidor(db, v.id);
  const nombre = v.nombre.split(/\s+/)[0];

  return (
    <div className="min-h-dvh bg-bg px-4 py-8 sm:py-10">
      <div className="rise mx-auto flex max-w-[920px] flex-col gap-5">
        <Marca />
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[36px]">Hola, {nombre}</h1>
          <p className="mt-1.5 text-[16px] text-ink-2">
            Ganas {dolares(v.comision)} por cada docente que pague el acceso completo con tu enlace o tu código. Te pagamos cada semana.
          </p>
        </div>
        {!v.activo && <p className="rounded-ctl bg-bad-soft px-4 py-3 text-[14.5px] font-medium text-bad">Tu enlace está pausado: ya no anota recomendados nuevos. Lo que ganaste se te paga igual.</p>}
        <TarjetaEnlace referidor={v} />
        <CifrasReferidos cifras={cifras} />
        <ListaRecomendados recomendados={recomendados} vacio="Todavía nadie entró con tu enlace. Cuando un docente se registre, aparece aquí y ves si ya pagó." />
        <p className="px-1 text-[13px] text-ink-3">Guarda este enlace: es tu panel privado. No lo compartas; para los docentes usa el enlace de arriba.</p>
      </div>
    </div>
  );
}
