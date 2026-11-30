import {dolares, type Cifras, type Recomendado, type Referidor} from '@/lib/referidos';
import {CifrasReferidos, ListaRecomendados, TarjetaEnlace} from './referidos';

// Lo que ve la vendedora: su saludo, su enlace con QR, sus cifras y sus recomendados.
// Lo usan su panel con cuenta (/ventas) y el panel antiguo por enlace privado (/ventas/<clave>).

export function PanelVendedora({v, cifras, recomendados, children}: {v: Referidor; cifras: Cifras; recomendados: Recomendado[]; children?: React.ReactNode}) {
  const nombre = v.nombre.split(/\s+/)[0];
  return (
    <>
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[36px]">Hola, {nombre}</h1>
        <p className="mt-1.5 text-[16px] text-ink-2">
          Ganas {dolares(v.comision)} por cada docente que pague el acceso completo con tu enlace o tu código. Te pagamos cada semana.
        </p>
      </div>
      {!v.activo && <p className="rounded-ctl bg-bad-soft px-4 py-3 text-[14.5px] font-medium text-bad">Tu enlace está pausado: ya no anota recomendados nuevos. Lo que ganaste se te paga igual.</p>}
      <TarjetaEnlace referidor={v} />
      <CifrasReferidos cifras={cifras} />
      {children}
      <ListaRecomendados recomendados={recomendados} vacio="Todavía nadie entró con tu enlace. Cuando un docente se registre, aparece aquí y ves si ya pagó." />
    </>
  );
}
