import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft, Check, GraduationCap, X} from 'lucide-react';
import {accionActivarReferidor, accionAnularInvitacion, accionCobroReferidor, accionMarcarPagadas} from '@/app/acciones';
import {requerirAdmin} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {COMISION_VENDEDORA, dolares, referidoresParaAdmin} from '@/lib/referidos';
import {enlaceInvitacion, enlaceReferido, whatsAppInvitacion} from '@/lib/referido-web';
import {invitacionesAbiertas} from '@/lib/vendedoras';
import {IconoWhatsApp} from '@/components/whatsapp';
import {BotonCopiar} from '@/components/boton-copiar';
import {field} from '@/components/ui';
import {InvitarVendedor} from './invitar';

export const metadata: Metadata = {title: 'Vendedores'};

// El equipo de ventas: cuántos docentes trajo cada uno, cuántos pagaron, cuánto se le debe y marcar lo pagado.

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

const chico = 'inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13.5px] font-semibold text-ink hover:bg-surface-2';

export default async function Vendedores() {
  await requerirAdmin();
  const db = await getDb();
  const [lista, invitaciones] = await Promise.all([referidoresParaAdmin(db), invitacionesAbiertas(db)]);
  const porPagar = lista.reduce((s, r) => s + r.porPagar, 0);
  const ventas = lista.reduce((s, r) => s + r.pagaron, 0);

  return (
    <div className="rise flex flex-col gap-5">
      <Link href="/admin" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-3 hover:text-ink">
        <ArrowLeft size={16} /> Panel
      </Link>
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[34px]">Vendedores</h1>
        <p className="mt-1.5 text-[15.5px] text-ink-2">
          <span className="num">{plural(ventas, 'venta', 'ventas')}</span> con enlace · <span className="num font-semibold text-ink">{dolares(porPagar)}</span> por pagar. {dolares(COMISION_VENDEDORA)} por
          cada pago aprobado.
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section className="flex flex-col gap-3">
          {lista.length === 0 && <p className="card p-6 text-center text-[15px] text-ink-2">Todavía no hay vendedores. Invita al primero aquí al lado.</p>}
          {lista.map((r) => (
            <article key={r.id} className={`card p-4 sm:p-5 ${r.porPagar > 0 ? 'border-accent' : ''}`}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-semibold text-ink">{r.nombre}</span>
                <span className="num text-[13.5px] font-semibold tracking-wide text-ink-3">{r.codigo}</span>
                {r.esDocente && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-0.5 text-[12.5px] font-semibold text-ink-2">
                    <GraduationCap size={13} /> También estudia
                  </span>
                )}
                {!r.activo && <span className="rounded-full bg-bad-soft px-2.5 py-0.5 text-[12.5px] font-semibold text-bad">Pausado</span>}
              </div>
              <p className="mt-2 text-[14.5px] text-ink-2">
                <span className="num">{plural(r.registrados, 'registrado', 'registrados')}</span> · <span className="num">{plural(r.pagaron, 'pagó', 'pagaron')}</span> · ganado <span className="num">{dolares(r.ganado)}</span> · por pagar{' '}
                <span className={`num font-semibold ${r.porPagar ? 'text-accent-ink' : 'text-ink'}`}>{dolares(r.porPagar)}</span>
              </p>
              {(r.correo || r.contacto) && <p className="mt-1 truncate text-[13.5px] text-ink-3">{[r.correo, r.contacto && `WhatsApp: ${r.contacto}`].filter(Boolean).join(' · ')}</p>}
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
                <form action={accionActivarReferidor.bind(null, r.id, !r.activo)}>
                  <button className={chico}>{r.activo ? 'Pausar' : 'Reactivar'}</button>
                </form>
              </div>
              <form action={accionCobroReferidor.bind(null, r.id)} className="mt-3 flex min-w-0 flex-wrap gap-2">
                <input name="cobro" defaultValue={r.cobro} placeholder="Dónde se le paga (Deuna o cuenta)" aria-label={`Dónde se le paga a ${r.nombre}`} className={`${field} h-10 min-w-0 flex-1 text-[14px]`} />
                <button className={chico}>Guardar</button>
              </form>
            </article>
          ))}
        </section>

        <div className="flex h-fit flex-col gap-5">
          <section className="card p-5 sm:p-6">
            <h2 className="text-[17px] font-semibold text-ink">Invitar al equipo</h2>
            <p className="mt-1 text-[14px] text-ink-2">
              Se crea un enlace que sirve una vez y vence en 7 días. Quien no tiene cuenta la crea con Google o con su correo y solo ve su panel de ventas. Si ya estudia en
              Pragma, entra con su misma cuenta y se le suma «Mis ventas».
            </p>
            <InvitarVendedor />
          </section>
          {invitaciones.length > 0 && (
            <section className="card p-5 sm:p-6">
              <h2 className="text-[17px] font-semibold text-ink">Invitaciones sin usar</h2>
              <ul className="mt-2 flex flex-col divide-y divide-line">
                {invitaciones.map((i) => (
                  <li key={i.token} className="flex flex-col gap-2 py-3">
                    <span className="text-[14px] text-ink-2">
                      Vence el {new Intl.DateTimeFormat('es-EC', {day: 'numeric', month: 'short', timeZone: 'America/Guayaquil'}).format(i.vence)}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <a href={whatsAppInvitacion(i.token)} target="_blank" rel="noopener noreferrer" className={chico}>
                        <IconoWhatsApp size={15} /> WhatsApp
                      </a>
                      <BotonCopiar texto={enlaceInvitacion(i.token)} etiqueta="Copiar" className={chico} />
                      <form action={accionAnularInvitacion.bind(null, i.token)}>
                        <button className={chico}>
                          <X size={14} /> Anular
                        </button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
