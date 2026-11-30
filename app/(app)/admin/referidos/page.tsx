import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft, Check} from 'lucide-react';
import {accionActivarReferidor, accionCobroReferidor, accionMarcarPagadas} from '@/app/acciones';
import {requerirAdmin} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {URL_PUBLICA} from '@/lib/revision';
import {COMISION_DOCENTE, COMISION_VENDEDORA, dolares, referidoresParaAdmin} from '@/lib/referidos';
import {enlaceReferido} from '@/lib/referido-web';
import {BotonCopiar} from '@/components/boton-copiar';
import {field} from '@/components/ui';
import {NuevaVendedora} from './nueva-vendedora';

export const metadata: Metadata = {title: 'Referidos'};

// Vendedoras y docentes que recomiendan: cuánto trajeron, cuánto se les debe y marcar lo pagado.

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

const chico = 'inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13.5px] font-semibold text-ink hover:bg-surface-2';

export default async function Referidos() {
  await requerirAdmin();
  const lista = await referidoresParaAdmin(await getDb());
  const porPagar = lista.reduce((s, r) => s + r.porPagar, 0);
  const ventas = lista.reduce((s, r) => s + r.pagaron, 0);

  return (
    <div className="rise flex flex-col gap-5">
      <Link href="/admin" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-3 hover:text-ink">
        <ArrowLeft size={16} /> Panel
      </Link>
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[34px]">Referidos</h1>
        <p className="mt-1.5 text-[15.5px] text-ink-2">
          <span className="num">{plural(ventas, 'venta', 'ventas')}</span> con enlace · <span className="num font-semibold text-ink">{dolares(porPagar)}</span> por pagar. Vendedora {dolares(COMISION_VENDEDORA)} y docente{' '}
          {dolares(COMISION_DOCENTE)} por cada pago aprobado, un solo nivel.
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section className="flex flex-col gap-3">
          {lista.length === 0 && <p className="card p-6 text-center text-[15px] text-ink-2">Todavía no hay vendedoras. Crea la primera aquí al lado.</p>}
          {lista.map((r) => (
            <article key={r.id} className={`card p-4 sm:p-5 ${r.porPagar > 0 ? 'border-accent' : ''}`}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${r.tipo === 'vendedora' ? 'bg-accent-soft text-accent-ink' : 'bg-surface-2 text-ink-2'}`}>
                  {r.tipo === 'vendedora' ? 'Vendedora' : 'Docente'}
                </span>
                <span className="font-semibold text-ink">{r.nombre}</span>
                <span className="num text-[13.5px] font-semibold tracking-wide text-ink-3">{r.codigo}</span>
                {!r.activo && <span className="rounded-full bg-bad-soft px-2.5 py-0.5 text-[12.5px] font-semibold text-bad">Pausado</span>}
              </div>
              <p className="mt-2 text-[14.5px] text-ink-2">
                <span className="num">{plural(r.registrados, 'registrado', 'registrados')}</span> · <span className="num">{plural(r.pagaron, 'pagó', 'pagaron')}</span> · ganado <span className="num">{dolares(r.ganado)}</span> · por pagar{' '}
                <span className={`num font-semibold ${r.porPagar ? 'text-accent-ink' : 'text-ink'}`}>{dolares(r.porPagar)}</span>
              </p>
              {r.contacto && <p className="mt-1 text-[13.5px] text-ink-3">WhatsApp: {r.contacto}</p>}
              <p className="mt-1 text-[13.5px] text-ink-3">Se le paga en: {r.cobro || <span className="text-bad">sin datos todavía</span>}</p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {r.porPagar > 0 && (
                  <form action={accionMarcarPagadas.bind(null, r.id)}>
                    <button className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ok px-3.5 text-[13.5px] font-semibold text-white">
                      <Check size={15} /> Ya le pagué {dolares(r.porPagar)}
                    </button>
                  </form>
                )}
                <BotonCopiar texto={enlaceReferido(r.codigo)} etiqueta="Su enlace" className={chico} />
                {r.tipo === 'vendedora' && r.clavePanel && <BotonCopiar texto={`${URL_PUBLICA}/ventas/${r.clavePanel}`} etiqueta="Su panel privado" className={chico} />}
                {r.tipo === 'vendedora' && (
                  <form action={accionActivarReferidor.bind(null, r.id, !r.activo)}>
                    <button className={chico}>{r.activo ? 'Pausar' : 'Reactivar'}</button>
                  </form>
                )}
              </div>
              {r.tipo === 'vendedora' && (
                <form action={accionCobroReferidor.bind(null, r.id)} className="mt-3 flex min-w-0 flex-wrap gap-2">
                  <input name="cobro" defaultValue={r.cobro} placeholder="Dónde se le paga (Deuna o cuenta)" aria-label={`Dónde se le paga a ${r.nombre}`} className={`${field} h-10 min-w-0 flex-1 text-[14px]`} />
                  <button className={chico}>Guardar</button>
                </form>
              )}
            </article>
          ))}
        </section>

        <section className="card h-fit p-5 sm:p-6">
          <h2 className="text-[17px] font-semibold text-ink">Nueva vendedora</h2>
          <p className="mt-1 text-[14px] text-ink-2">
            Recibe un enlace con QR para los docentes y un panel privado donde ve sus ventas. Mándale los dos por WhatsApp con los botones de su tarjeta.
          </p>
          <NuevaVendedora />
        </section>
      </div>
    </div>
  );
}
