import Link from 'next/link';
import {CircleCheck, Clock, Hourglass, ShieldCheck} from 'lucide-react';
import {dolares, type Cifras, type DocenteTraido, type EstadoDocente, type Referidor} from '@/lib/referidos';
import {enlaceReferido, enlaceWhatsAppCompartir, qrSvg} from '@/lib/referido-web';
import {BotonCopiar} from './boton-copiar';
import {IconoWhatsApp} from './whatsapp';
import {btn} from './ui';

// Las piezas del panel del vendedor (/ventas): su enlace con QR, sus cifras y la lista de docentes que trajo.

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
          <p className="mt-1 text-[14.5px] text-ink-2">Mándalo por WhatsApp o muestra el QR. Quien se registra con él queda anotado como tuyo.</p>
        </div>
        <p className="num truncate rounded-ctl border border-line bg-surface-2 px-3.5 py-3 text-[15px] font-medium text-ink">{enlace.replace(/^https?:\/\//, '')}</p>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-2 xl:grid-cols-2">
          <a href={enlaceWhatsAppCompartir(referidor.codigo)} target="_blank" rel="noopener noreferrer" className={`${btn.primary} w-full !bg-[#25d366] !text-white`}>
            <IconoWhatsApp size={19} /> Compartir por WhatsApp
          </a>
          <BotonCopiar texto={enlace} etiqueta="Copiar enlace" className={`${btn.secondary} h-12 w-full`} />
        </div>
        <p className="text-[14px] text-ink-2">
          Si alguien ya tenía cuenta, que escriba tu código en la pantalla de pago antes de pagar:{' '}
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

/** Las cuatro cifras: registrados, pagaron, saldo por cobrar y lo ya cobrado. */
export function CifrasReferidos({cifras}: {cifras: Cifras}) {
  const items = [
    {t: 'Se registraron', v: String(cifras.registrados)},
    {t: 'Pagaron', v: String(cifras.pagaron)},
    {t: 'Tu saldo', v: dolares(cifras.porPagar), resalta: cifras.porPagar > 0},
    {t: 'Ya cobraste', v: dolares(cifras.pagado)},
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

const ESTADO: Record<EstadoDocente, {texto: string; clase: string; icono: typeof Clock}> = {
  pago: {texto: 'Pagó', clase: 'bg-ok-soft font-semibold text-ok', icono: CircleCheck},
  'en-revision': {texto: 'Pago en revisión', clase: 'bg-accent-soft font-semibold text-accent-ink', icono: Hourglass},
  activado: {texto: 'Activado por Pragma', clase: 'bg-surface-2 font-medium text-ink-2', icono: ShieldCheck},
  'sin-pagar': {texto: 'Sin pagar', clase: 'bg-surface-2 font-medium text-ink-2', icono: Clock},
};

export type FiltroDocentes = 'todos' | 'pagaron' | 'sin-pagar';

/** Los docentes que trajo, con su nombre, si ya hizo el diagnóstico y si pagó. Se filtra con ?ver=… */
export function ListaDocentes({docentes, filtro}: {docentes: DocenteTraido[]; filtro: FiltroDocentes}) {
  const pagaron = docentes.filter((d) => d.estado === 'pago');
  const sinPagar = docentes.filter((d) => d.estado === 'sin-pagar' || d.estado === 'en-revision');
  const lista = filtro === 'pagaron' ? pagaron : filtro === 'sin-pagar' ? sinPagar : docentes;
  const pestanas: [FiltroDocentes, string, number][] = [
    ['todos', 'Todos', docentes.length],
    ['pagaron', 'Pagaron', pagaron.length],
    ['sin-pagar', 'Sin pagar', sinPagar.length],
  ];
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-semibold text-ink">Tus docentes</h2>
      {docentes.length === 0 ? (
        <p className="mt-2 text-[14.5px] text-ink-2">Todavía nadie se registró con tu enlace. Cuando un docente lo haga, aparece aquí y ves si ya pagó.</p>
      ) : (
        <>
          <nav className="mt-3 flex flex-wrap gap-2" aria-label="Filtrar docentes">
            {pestanas.map(([id, texto, n]) => (
              <Link
                key={id}
                href={id === 'todos' ? '/ventas' : `/ventas?ver=${id}`}
                scroll={false}
                aria-current={filtro === id ? 'page' : undefined}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] font-semibold ${filtro === id ? 'bg-accent text-on-accent' : 'border border-line text-ink-2 hover:bg-surface-2'}`}
              >
                {texto} <span className="num">{n}</span>
              </Link>
            ))}
          </nav>
          {lista.length === 0 ? (
            <p className="mt-4 text-[14.5px] text-ink-2">{filtro === 'pagaron' ? 'Todavía ninguno pagó.' : 'Todos los que trajiste ya pagaron.'}</p>
          ) : (
            <ul className="mt-2 flex flex-col divide-y divide-line">
              {lista.map((d, i) => {
                const e = ESTADO[d.estado];
                return (
                  <li key={i} className="flex items-center gap-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-semibold text-ink">{d.nombre}</span>
                      <span className="text-[13px] text-ink-3">
                        Se registró el {fecha(d.creado)} · {d.diagnostico ? 'hizo el diagnóstico' : 'aún no hace el diagnóstico'}
                      </span>
                    </span>
                    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[13px] ${e.clase}`}>
                      <e.icono size={14} /> {e.texto}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
