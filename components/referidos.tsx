import Link from 'next/link';
import {ArrowRight, BadgeDollarSign, ClipboardCheck, Download, Hourglass, MonitorPlay, Presentation, QrCode, RotateCcw, UserPlus} from 'lucide-react';
import {accionAbrirDemo, accionReiniciarDemo} from '@/app/acciones';
import {dolares, type Cifras, type DocenteTraido, type Novedad, type Referidor} from '@/lib/referidos';
import {enlaceReferido, enlaceWhatsAppCompartir} from '@/lib/referido-web';
import {BotonCopiar} from './boton-copiar';
import {QrPantalla} from './qr-pantalla';
import {IconoWhatsApp} from './whatsapp';

// Las piezas del panel del vendedor (/ventas, opción A elegida por el dueño el 30 nov): primero su saldo,
// luego lo que necesita para la visita, lo último que pasó (lo nuevo resaltado) y cada docente con sus fechas.

const ZONA = 'America/Guayaquil';
const dia = (d: Date) => d.toLocaleDateString('en-CA', {timeZone: ZONA});
const fechaCorta = (d: Date) => new Intl.DateTimeFormat('es-EC', {day: 'numeric', month: 'short', timeZone: ZONA}).format(d).replace('.', '');
const hora = (d: Date) => new Intl.DateTimeFormat('es-EC', {hour: '2-digit', minute: '2-digit', hour12: false, timeZone: ZONA}).format(d);

/** «hoy 10:42», «ayer 18:05» o «3 dic». */
export function cuando(d: Date, ahora: Date = new Date()): string {
  const ayer = new Date(ahora.getTime() - 86400_000);
  if (dia(d) === dia(ahora)) return `hoy ${hora(d)}`;
  if (dia(d) === dia(ayer)) return `ayer ${hora(d)}`;
  return fechaCorta(d);
}

const marca = {WebkitMask: 'url(/marca/pragma-simbolo.png) center / contain no-repeat', mask: 'url(/marca/pragma-simbolo.png) center / contain no-repeat'};

/** Su saldo por cobrar en grande, con lo ganado, lo cobrado y cuántos pagaron. */
export function HeroSaldo({cifras, nombre, gana}: {cifras: Cifras; nombre: string; gana?: number}) {
  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(125deg,#d9300a_0%,#ec4416_55%,#f25d2a_100%)] p-6 text-white sm:p-7">
      <span aria-hidden className="pointer-events-none absolute -right-8 -bottom-14 h-52 w-52 bg-white/10" style={marca} />
      <span aria-hidden className="pointer-events-none absolute -top-28 right-28 h-64 w-64 rounded-full bg-white/[0.07]" />
      <div className="relative">
        <p className="text-[15px] font-medium text-white/90">Hola, {nombre}. Tu saldo por cobrar</p>
        <p className="num mt-1.5 text-[56px] leading-none font-semibold tracking-[-0.045em] sm:text-[64px]">{dolares(cifras.porPagar)}</p>
        <p className="mt-2.5 max-w-[46ch] text-[14.5px] text-white/90">
          {cifras.porPagar > 0
            ? 'Te lo pagamos cada semana a los datos que dejaste abajo.'
            : gana
              ? `Ganas ${dolares(gana)} por cada colega que pague con tu código.`
              : 'Cuando un docente pague con tu enlace o tu código, aquí ves lo que te debemos.'}
          {cifras.porTusDocentes > 0 && ` ${cifras.porTusDocentes === 1 ? 'Además, 1 docente pagó' : `Además, ${cifras.porTusDocentes} docentes pagaron`} con el código de quienes trajiste.`}
          {cifras.ultimoPago && ` Último pago: ${fechaCorta(cifras.ultimoPago)}.`}
        </p>
        <dl className="mt-6 grid grid-cols-3 border-t border-white/20 pt-4">
          {[
            ['Ganado', dolares(cifras.ganado)],
            ['Ya cobraste', dolares(cifras.pagado)],
            ['Pagaron', `${cifras.pagaron} de ${cifras.registrados}`],
          ].map(([t, v]) => (
            <div key={t} className="min-w-0">
              <dt className="text-[13px] text-white/80">{t}</dt>
              <dd className="num mt-0.5 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const tile =
  'group flex min-w-0 flex-col items-center gap-2 rounded-[16px] border border-line bg-surface px-2 py-3.5 text-center text-[13px] font-semibold text-ink transition-[background-color,transform] hover:bg-surface-2 active:translate-y-px lg:flex-row lg:gap-3.5 lg:px-3.5 lg:py-3 lg:text-left lg:text-[15px]';
const iconoTile = 'grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-accent-soft text-accent-ink lg:h-11 lg:w-11';

function TextoTile({titulo, detalle}: {titulo: string; detalle: string}) {
  return (
    <span className="min-w-0 lg:flex-1">
      <span className="block leading-tight">{titulo}</span>
      <span className="mt-0.5 hidden text-[13px] font-normal text-ink-2 lg:block">{detalle}</span>
    </span>
  );
}

/** Lo que usa en la escuela: la demo, su QR en grande y la presentación. */
export function AccionesVisita({qr, codigo, hayDemo}: {qr: string; codigo: string; hayDemo: boolean}) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-semibold text-ink">Para tu visita</h2>
      <p className="mt-1 text-[14px] text-ink-2">Muestra cómo funciona y deja que se registren con tu QR.</p>
      <div className="mt-4 grid grid-cols-3 gap-2 lg:grid-cols-[minmax(0,1fr)]">
        <form action={accionAbrirDemo} className="contents">
          <button className={`${tile} border-accent/30`}>
            <span className={`${iconoTile} !bg-accent !text-on-accent`}>
              <MonitorPlay size={20} />
            </span>
            <TextoTile titulo="Abrir la demo" detalle="Una cuenta de docente con todo abierto" />
          </button>
        </form>
        <QrPantalla qr={qr} codigo={codigo} enlace={enlaceReferido(codigo)} className={tile}>
          <span className={iconoTile}>
            <QrCode size={20} />
          </span>
          <TextoTile titulo="Mostrar mi QR" detalle="En grande, para que lo escaneen" />
        </QrPantalla>
        <Link href="/presentacion" className={tile}>
          <span className={iconoTile}>
            <Presentation size={20} />
          </span>
          <TextoTile titulo="Presentación" detalle="8 láminas con tu QR y tu código" />
        </Link>
      </div>
      {hayDemo && (
        <form action={accionReiniciarDemo} className="mt-3">
          <button className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-3 hover:text-ink">
            <RotateCcw size={14} /> Empezar la demo de cero
          </button>
        </form>
      )}
    </section>
  );
}

const NOVEDAD: Record<Novedad['tipo'], {texto: string; icono: typeof UserPlus; clase: string}> = {
  registro: {texto: 'se registró', icono: UserPlus, clase: 'bg-surface-2 text-ink-2'},
  diagnostico: {texto: 'hizo su diagnóstico', icono: ClipboardCheck, clase: 'bg-surface-2 text-ink-2'},
  comprobante: {texto: 'mandó su comprobante de pago', icono: Hourglass, clase: 'bg-wip-soft text-wip'},
  pago: {texto: 'pagó su acceso', icono: BadgeDollarSign, clase: 'bg-ok-soft text-ok'},
};

/** Lo último que pasó con sus docentes. Lo ocurrido desde su visita anterior queda resaltado. */
export function Novedades({novedades}: {novedades: Novedad[]}) {
  const nuevas = novedades.filter((n) => n.nuevo).length;
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold text-ink">Lo último</h2>
        {nuevas > 0 && <span className="num rounded-full bg-accent px-2.5 py-0.5 text-[12.5px] font-semibold text-on-accent">{nuevas === 1 ? '1 nueva' : `${nuevas} nuevas`}</span>}
      </div>
      {novedades.length === 0 ? (
        <p className="mt-2 text-[14.5px] text-ink-2">Aquí vas a ver cuando alguien se registre con tu código, haga su diagnóstico o pague.</p>
      ) : (
        <ol className="mt-3 -mx-2 flex flex-col gap-0.5">
          {novedades.map((n, i) => {
            const t = NOVEDAD[n.tipo];
            return (
              <li key={i} className={`grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 rounded-[12px] px-2 py-2 ${n.nuevo ? 'bg-accent-soft' : ''}`}>
                <span className={`grid h-9 w-9 place-items-center rounded-full ${t.clase}`}>
                  <t.icono size={17} />
                </span>
                <span className="min-w-0 text-[14px] leading-snug text-ink-2">
                  <b className="font-semibold text-ink">{n.nombre}</b> {t.texto}
                  {n.via && ` con el código de ${n.via}`}
                  <span className="block text-[12.5px] text-ink-3">
                    {cuando(n.cuando)}
                    {n.nuevo && <span className="font-semibold text-accent-ink"> · nuevo</span>}
                  </span>
                </span>
                {n.tipo === 'pago' && <span className="num text-[15px] font-semibold text-ok">+{dolares(n.monto)}</span>}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export type FiltroDocentes = 'todos' | 'pagaron' | 'sin-pagar';

const COLUMNAS = '@4xl:grid-cols-[minmax(0,1.5fr)_88px_96px_minmax(0,232px)_140px_60px]';
const COLUMNAS_SIMPLE = '@4xl:grid-cols-[minmax(0,1.5fr)_96px_140px_60px]';

function Paradas({d}: {d: DocenteTraido}) {
  const pago = d.estado === 'pago' || d.estado === 'activado';
  const paradas = [
    {t: 'Registro', si: true},
    {t: 'Diagnóstico', si: d.diagnosticoEn !== null},
    {t: 'Pago', si: pago, medio: d.estado === 'en-revision'},
  ];
  return (
    <span className="flex items-center" aria-label={`Avance: ${paradas.filter((p) => p.si).map((p) => p.t).join(', ')}`}>
      {paradas.map((p, i) => (
        <span key={p.t} className="flex items-center">
          {i > 0 && <span className={`mx-1 h-[2px] w-3 rounded-full sm:w-4 ${p.si ? 'bg-accent' : 'bg-line-2'}`} />}
          <span className={`flex items-center gap-1 text-[12px] ${p.si ? 'text-ink-2' : 'text-ink-3'}`}>
            <span className={`h-2.5 w-2.5 rounded-full border-2 ${p.si ? 'border-accent bg-accent' : p.medio ? 'border-wip bg-wip-soft' : 'border-line-2 bg-surface'}`} />
            {p.t}
          </span>
        </span>
      ))}
    </span>
  );
}

function EstadoPago({d}: {d: DocenteTraido}) {
  if (d.estado === 'pago') return <span className="num rounded-full bg-ok-soft px-2.5 py-1 text-[12.5px] font-semibold whitespace-nowrap text-ok">Pagó · {d.pagoEn ? fechaCorta(d.pagoEn) : ''}</span>;
  if (d.estado === 'en-revision') return <span className="rounded-full bg-wip-soft px-2.5 py-1 text-[12.5px] font-semibold whitespace-nowrap text-wip">En revisión</span>;
  if (d.estado === 'activado') return <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap text-ink-2">Activado por Pragma</span>;
  return <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap text-ink-2">Sin pagar</span>;
}

/**
 * Cada docente que trajo: cuándo se registró, cuándo entró por última vez, su avance, su pago y lo que ganó por él.
 * simple (el docente que recomienda a sus colegas): sin la última vez ni el avance, solo el registro y el pago.
 */
export function ListaDocentes({docentes, filtro, simple = false}: {docentes: DocenteTraido[]; filtro: FiltroDocentes; simple?: boolean}) {
  const pagaron = docentes.filter((d) => d.estado === 'pago');
  const sinPagar = docentes.filter((d) => d.estado === 'sin-pagar' || d.estado === 'en-revision');
  const lista = filtro === 'pagaron' ? pagaron : filtro === 'sin-pagar' ? sinPagar : docentes;
  const pestanas: [FiltroDocentes, string, number][] = [
    ['todos', 'Todos', docentes.length],
    ['pagaron', 'Pagaron', pagaron.length],
    ['sin-pagar', 'Sin pagar', sinPagar.length],
  ];
  return (
    <section className="card @container overflow-hidden" id="docentes">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
        <h2 className="text-[17px] font-semibold text-ink">{simple ? 'Tus colegas' : 'Tus docentes'}</h2>
        {docentes.length > 0 && (
          <nav className="flex flex-wrap gap-1.5" aria-label="Filtrar docentes">
            {pestanas.map(([id, texto, n]) => (
              <Link
                key={id}
                href={id === 'todos' ? '/ventas#docentes' : `/ventas?ver=${id}#docentes`}
                scroll={false}
                aria-current={filtro === id ? 'page' : undefined}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] font-semibold transition-colors ${filtro === id ? 'bg-accent text-on-accent' : 'border border-line text-ink-2 hover:bg-surface-2'}`}
              >
                {texto} <span className="num opacity-80">{n}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
      {docentes.length === 0 ? (
        <p className="px-5 pt-2 pb-6 text-[14.5px] text-ink-2 sm:px-6">
          {simple
            ? 'Todavía nadie se registró con tu código. Compártelo con tus colegas: cada uno aparece aquí cuando se registra y cuando paga.'
            : 'Todavía nadie se registró con tu enlace. En tu próxima visita muestra tu QR: cada docente aparece aquí con su avance y su pago.'}
        </p>
      ) : lista.length === 0 ? (
        <p className="px-5 pt-3 pb-6 text-[14.5px] text-ink-2 sm:px-6">{filtro === 'pagaron' ? 'Todavía ninguno pagó.' : 'Todos los que trajiste ya pagaron.'}</p>
      ) : (
        <div className="mt-4">
          <div className={`hidden gap-4 border-y border-line bg-surface-2 px-6 py-2.5 text-[12.5px] font-semibold text-ink-3 @4xl:grid ${simple ? COLUMNAS_SIMPLE : COLUMNAS}`}>
            <span>Docente</span>
            <span>Se registró</span>
            {!simple && <span>Última vez</span>}
            {!simple && <span>Avance</span>}
            <span>Pago</span>
            <span className="text-right">Ganaste</span>
          </div>
          <ul className="divide-y divide-line border-t border-line @4xl:border-t-0">
            {lista.map((d, i) => (
              <li key={i} className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-5 py-3.5 sm:px-6 @4xl:gap-4 ${simple ? COLUMNAS_SIMPLE : COLUMNAS}`}>
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold text-ink">{d.nombre}</span>
                  {d.via && <span className="block truncate text-[12.5px] text-ink-2">Con el código de {d.via}, que trajiste tú</span>}
                  <span className="num block text-[12.5px] text-ink-3 @4xl:hidden">
                    Se registró el {fechaCorta(d.creado)}
                    {!simple && ` · última vez ${cuando(d.ultimaActividad)}`}
                  </span>
                </span>
                <span className="num hidden text-[13.5px] text-ink-2 @4xl:block">{fechaCorta(d.creado)}</span>
                {!simple && <span className="num hidden text-[13.5px] text-ink-2 @4xl:block">{cuando(d.ultimaActividad)}</span>}
                {!simple && (
                  <span className="col-span-2 row-start-2 @4xl:col-span-1 @4xl:row-start-auto">
                    <Paradas d={d} />
                  </span>
                )}
                <span className="col-start-2 row-start-1 flex items-center gap-2 justify-self-end @4xl:col-start-auto @4xl:row-start-auto @4xl:justify-self-start">
                  <EstadoPago d={d} />
                  {d.ganado > 0 && <span className="num text-[14.5px] font-semibold text-ok @4xl:hidden">+{dolares(d.ganado)}</span>}
                </span>
                <span className={`num hidden text-right text-[15px] font-semibold @4xl:block ${d.ganado ? 'text-ok' : 'text-ink-3'}`}>{d.ganado ? `+${dolares(d.ganado)}` : dolares(0)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** Su enlace y su código, con los botones para compartir. */
export function TarjetaEnlace({referidor}: {referidor: Referidor}) {
  const enlace = enlaceReferido(referidor.codigo);
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-semibold text-ink">Tu enlace</h2>
      <p className="mt-1 text-[14px] text-ink-2">Quien se registra con él queda anotado a tu nombre y paga menos que en la página.</p>
      <p className="num mt-3 truncate rounded-ctl border border-line bg-surface-2 px-3.5 py-2.5 text-[14.5px] font-medium text-ink">{enlace.replace(/^https?:\/\//, '')}</p>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <a
          href={enlaceWhatsAppCompartir(referidor.codigo)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-ctl bg-[#25d366] px-3 text-[14px] font-semibold text-white transition-transform active:translate-y-px"
        >
          <IconoWhatsApp size={18} /> WhatsApp
        </a>
        <BotonCopiar
          texto={enlace}
          etiqueta="Copiar"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-ctl border border-line bg-surface px-3 text-[14px] font-semibold text-ink transition-colors hover:bg-surface-2 active:translate-y-px"
        />
      </div>
      <p className="mt-3 text-[13.5px] text-ink-2">
        Si alguien ya tenía cuenta, que escriba tu código al pagar: <b className="num rounded-md bg-accent-soft px-2 py-0.5 font-bold tracking-[0.06em] text-accent-ink">{referidor.codigo}</b>
      </p>
    </section>
  );
}

/** La presentación para la escuela, con su primera lámina de verdad como vista previa, y lo que debe saber para vender. */
export function MaterialApoyo({portada, cursos, precio}: {portada: React.ReactNode; cursos: string[]; precio: {normal: string; conCodigo: string}}) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-semibold text-ink">Material de apoyo</h2>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center">
        <Link href="/presentacion" className="group block overflow-hidden rounded-[14px] ring-1 ring-line transition-transform hover:-translate-y-0.5" aria-label="Abrir la presentación">
          <div className="pointer-events-none">{portada}</div>
        </Link>
        <div>
          <p className="text-[16px] font-semibold text-ink">Presentación para tu visita</p>
          <p className="mt-1 text-[14px] text-ink-2">8 láminas: la prueba, cómo funciona, los cursos, el precio y, al final, tu QR y tu código. Ábrela en el proyector o en tu teléfono.</p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            <Link href="/presentacion" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-[14px] font-semibold text-on-accent transition-transform active:translate-y-px">
              Abrir <ArrowRight size={16} />
            </Link>
            <Link href="/presentacion?pdf=1" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-surface-2">
              <Download size={16} /> Descargar PDF
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-5 border-t border-line pt-4">
        <p className="text-[14.5px] font-semibold text-ink">Antes de vender</p>
        <ul className="mt-2 flex flex-col gap-2 text-[14px] text-ink-2">
          <li className="flex gap-2.5">
            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Hoy hay {cursos.length} cursos: {cursos.join(' y ')}. Ofrécelo solo a docentes de esas especialidades.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Con tu enlace o tu código, el docente paga {precio.conCodigo} en vez de {precio.normal}. Tú ganas cuando su pago queda confirmado.
          </li>
          <li className="flex gap-2.5">
            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Que se registre con tu QR o tu enlace. Si ya tenía cuenta, que escriba tu código antes de pagar.
          </li>
        </ul>
      </div>
    </section>
  );
}
