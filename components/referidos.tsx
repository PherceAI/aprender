import {CircleCheck, Clock} from 'lucide-react';
import {dolares, type Cifras, type Recomendado, type Referidor} from '@/lib/referidos';
import {enlaceReferido, enlaceWhatsAppCompartir, qrSvg} from '@/lib/referido-web';
import {BotonCopiar} from './boton-copiar';
import {IconoWhatsApp} from './whatsapp';
import {btn} from './ui';

// Piezas de los referidos que comparten el docente (/recomienda) y la vendedora (/ventas/…).

function fecha(d: Date) {
  return new Intl.DateTimeFormat('es-EC', {day: 'numeric', month: 'short', timeZone: 'America/Guayaquil'}).format(d);
}

/** El enlace, el código y el QR, con los botones para compartir. */
export async function TarjetaEnlace({referidor}: {referidor: Referidor}) {
  const enlace = enlaceReferido(referidor.codigo);
  const qr = await qrSvg(enlace);
  return (
    <section className="card grid grid-cols-[minmax(0,1fr)] gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-6">
      <div className="flex min-w-0 flex-col gap-4">
        <div>
          <h2 className="text-[17px] font-semibold text-ink">Tu enlace</h2>
          <p className="mt-1 text-[14.5px] text-ink-2">Mándalo por WhatsApp o muestra el QR. Quien entra con él queda anotado como tu recomendado.</p>
        </div>
        <p className="num truncate rounded-ctl border border-line bg-surface-2 px-3.5 py-3 text-[15px] font-medium text-ink">{enlace.replace(/^https?:\/\//, '')}</p>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-2 xl:grid-cols-2">
          <a href={enlaceWhatsAppCompartir(referidor)} target="_blank" rel="noopener noreferrer" className={`${btn.primary} w-full !bg-[#25d366] !text-white`}>
            <IconoWhatsApp size={19} /> Compartir por WhatsApp
          </a>
          <BotonCopiar texto={enlace} etiqueta="Copiar enlace" className={`${btn.secondary} h-12 w-full`} />
        </div>
        <p className="text-[14px] text-ink-2">
          Si alguien ya creó su cuenta sin tu enlace, que escriba tu código en la pantalla de pago:{' '}
          <span className="num rounded-md bg-accent-soft px-2 py-0.5 font-semibold tracking-wide text-accent-ink">{referidor.codigo}</span>
        </p>
      </div>
      <div className="mx-auto w-[184px] shrink-0 rounded-[18px] border border-line bg-white p-3 sm:mx-0">
        <div className="aspect-square w-full [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{__html: qr}} />
        <p className="mt-1.5 text-center text-[12.5px] font-medium text-[#55555f]">Escanea para entrar</p>
      </div>
    </section>
  );
}

/** Las cuatro cifras: registrados, pagaron, ganado y por cobrar. */
export function CifrasReferidos({cifras}: {cifras: Cifras}) {
  const items = [
    {t: 'Se registraron', v: String(cifras.registrados)},
    {t: 'Pagaron', v: String(cifras.pagaron)},
    {t: 'Ganado', v: dolares(cifras.ganado)},
    {t: 'Por cobrar', v: dolares(cifras.porPagar), resalta: cifras.porPagar > 0},
  ];
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((x) => (
        <div key={x.t} className={`card p-4 sm:p-5 ${x.resalta ? 'border-accent' : ''}`}>
          <p className="text-[13.5px] font-medium text-ink-2">{x.t}</p>
          <p className={`num mt-1 text-[28px] leading-none font-semibold tracking-[-0.03em] ${x.resalta ? 'text-accent-ink' : 'text-ink'}`}>{x.v}</p>
        </div>
      ))}
    </section>
  );
}

/** Quiénes entraron con el enlace y si ya pagaron. */
export function ListaRecomendados({recomendados, vacio}: {recomendados: Recomendado[]; vacio: string}) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-semibold text-ink">Tus recomendados</h2>
      {recomendados.length === 0 ? (
        <p className="mt-2 text-[14.5px] text-ink-2">{vacio}</p>
      ) : (
        <ul className="mt-3 flex flex-col divide-y divide-line">
          {recomendados.map((r, i) => (
            <li key={i} className="flex items-center gap-3 py-3">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-ink">{r.nombre}</span>
                <span className="text-[13px] text-ink-3">Se registró el {fecha(r.creado)}</span>
              </span>
              {r.pago ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ok-soft px-2.5 py-1 text-[13px] font-semibold text-ok">
                  <CircleCheck size={14} /> Pagó
                </span>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-[13px] font-medium text-ink-2">
                  <Clock size={14} /> Aún no paga
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
