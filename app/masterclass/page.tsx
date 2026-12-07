import type {Metadata} from 'next';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  Clock,
  PlayCircle,
  Plus,
  Presentation,
  Target,
  Video,
  type LucideIcon,
} from 'lucide-react';
import {sesionActual} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {LECCIONES_GRATIS_TEXTO} from '@/lib/acceso';
import {ACCESO_HASTA, precioConCodigoTexto, precioTexto} from '@/lib/pagos';
import {
  ABRE_ANTES_MIN,
  CODIGO_MASTERCLASS,
  COOKIE_MASTERCLASS,
  diaLargo,
  enlaceCalendario,
  horaEc,
  masterclass,
  momento,
  type Masterclass,
} from '@/lib/masterclass';
import {TemaToggle} from '@/components/tema-toggle';
import {BotonWhatsApp, enlaceWhatsApp} from '@/components/whatsapp';
import {contorno, Logo, MARINO, PiePortada, principal, tarjeta, tituloColumna, tituloSeccion} from '@/components/portada';
import {CONTENIDO} from '@/contenido';
import {CuentaRegresiva, Inscripcion} from './piezas';

export const metadata: Metadata = {
  title: 'Masterclass gratis',
  description: 'Clase gratis en vivo: qué evalúa el Ineval en la Dimensión 1 y cómo prepararte para la Evaluación del Desempeño Docente 2027 con Pragma.',
};

// La masterclass (decisión del 7 dic, lib/masterclass.ts): una sola página que cambia sola con la hora.
// Antes: cuenta regresiva e inscripción. En vivo: el botón a Google Meet (Meet no se puede ver dentro de la página).
// Después: la grabación, si la suben, y empezar gratis con el código MASTERCLASS. Sin fecha: «Fecha por anunciar».
// La fecha y los enlaces los pone el administrador en Panel → Masterclass. Cifras y cursos calculados, nunca a mano.

const CURSOS = CONTENIDO.especialidades.filter((e) => e.estado === 'activa').map((e) => e.nombre);
const ESPECIALIDADES = CONTENIDO.especialidades.map((e) => e.nombre);
/** Empezar gratis con el código: deja anotado MASTERCLASS y lleva a crear la cuenta. */
const EMPEZAR = `/r/${CODIGO_MASTERCLASS}`;

const VERAS: {icono: LucideIcon; titulo: string; texto: string}[] = [
  {icono: ClipboardCheck, titulo: 'La evaluación por dentro', texto: 'Qué mide el Ineval en la Dimensión 1 y cómo son las preguntas del examen de 2027.'},
  {icono: Target, titulo: 'Tu punto de partida', texto: 'Cómo el diagnóstico te muestra qué temas ya dominas y cuáles te conviene repasar.'},
  {icono: BookOpen, titulo: 'Cómo se estudia en Pragma', texto: 'Lecciones cortas, práctica con la explicación de cada respuesta, repaso diario y simulacros.'},
  {icono: CalendarCheck, titulo: 'Tu plan hasta el examen', texto: 'Cómo organizarte desde el celular aunque tengas poco tiempo al día.'},
];

const PASOS = [
  {titulo: 'Reserva tu lugar', texto: 'Con tu nombre y tu WhatsApp. Es gratis.'},
  {titulo: 'Entra al grupo', texto: 'Por WhatsApp te llega el recordatorio y el enlace.'},
  {titulo: 'Conéctate ese día', texto: 'Desde esta página entras a Google Meet con un toque.'},
];

const BENEFICIO = [
  `Pago único hasta ${ACCESO_HASTA}, sin mensualidades`,
  `Cursos de ${CURSOS.join(', ')}, con los Conocimientos generales incluidos`,
  'Lecciones cortas, práctica, repaso diario y simulacros como el examen',
  `Antes de pagar, entras gratis: diagnóstico y ${LECCIONES_GRATIS_TEXTO} a tu elección`,
];

function preguntas(m: Masterclass) {
  return [
    {p: '¿Cuánto cuesta?', r: 'Nada. La masterclass es gratis y abierta a todos los docentes.'},
    {
      p: '¿Qué necesito para entrar?',
      r: 'Un celular o una computadora con internet. En el celular se abre la app de Google Meet; en la computadora, el navegador. No necesitas cuenta de Pragma.',
    },
    {p: '¿Hay cupos?', r: 'Sí: en la sala de Meet caben 100 personas. Reserva tu lugar y conéctate unos minutos antes.'},
    {p: '¿Cuánto dura?', r: `Unos ${m.duracion} minutos, con tiempo para tus preguntas al final.`},
    {p: '¿Sirve para mi especialidad?', r: `Hoy Pragma tiene cursos de ${CURSOS.join(', ')}. Las demás especialidades llegan muy pronto.`},
    {
      p: `¿Cómo uso el código ${CODIGO_MASTERCLASS}?`,
      r: `Si creas tu cuenta desde esta página, ya queda anotado. Si ya tenías cuenta, escríbelo en la pantalla de pago antes de pagar y el acceso completo te cuesta ${precioConCodigoTexto()} en vez de ${precioTexto()}.`,
    },
  ];
}

export default async function PaginaMasterclass() {
  const [sesion, db, jar] = await Promise.all([sesionActual(), getDb(), cookies()]);
  const m = await masterclass(db);
  const ahora = new Date();
  const cuando = momento(m, ahora);
  const inscrito = jar.has(COOKIE_MASTERCLASS);
  const calendario = enlaceCalendario(m);
  const yaEmpezo = m.fecha !== null && ahora >= m.fecha;

  const inscripcion = (boton: string) => <Inscripcion especialidades={ESPECIALIDADES} grupo={m.grupo} calendario={calendario} inscrito={inscrito} boton={boton} />;

  const panel =
    cuando === 'en-vivo' ? (
      <>
        <span className="inline-flex items-center gap-2 self-start rounded-full bg-accent-soft px-3 py-1 text-[13px] font-bold text-accent-ink">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> {yaEmpezo ? 'En vivo ahora' : `Empieza a las ${horaEc(m.fecha!)}`}
        </span>
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink">{yaEmpezo ? 'La masterclass ya empezó' : 'Ya puedes entrar a la sala'}</h2>
        {m.meet ? (
          <a href={m.meet} target="_blank" rel="noopener noreferrer" className={`${principal} w-full`}>
            <Video size={19} /> Entrar a la masterclass
          </a>
        ) : (
          <p className="text-[14.5px] text-ink-2">El enlace de Meet aparece aquí en unos minutos. Vuelve a abrir esta página.</p>
        )}
        <p className="text-[13.5px] leading-relaxed text-ink-3">Se abre Google Meet: en el celular, con su app; en la computadora, en el navegador.</p>
        <Codigo />
      </>
    ) : cuando === 'despues' ? (
      <>
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink">Gracias por acompañarnos</h2>
        <p className="text-[14.5px] leading-relaxed text-ink-2">Empieza gratis con tu diagnóstico. Cuando quieras el acceso completo, tienes el precio de la masterclass.</p>
        {m.grabacion && (
          <a href={m.grabacion} target="_blank" rel="noopener noreferrer" className={`${contorno} w-full`}>
            <PlayCircle size={19} /> Mira la grabación
          </a>
        )}
        <Link href={EMPEZAR} className={`${principal} w-full`}>
          Empezar mi diagnóstico gratis <ArrowRight size={18} />
        </Link>
        <Codigo />
        <div className="mt-2 border-t border-line pt-4">
          <p className="mb-3 text-[15px] font-semibold text-ink">¿Te avisamos de la próxima?</p>
          {inscripcion('Avísenme de la próxima')}
        </div>
      </>
    ) : (
      <>
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink">Reserva tu lugar</h2>
        {cuando === 'antes' ? (
          <CuentaRegresiva inicio={m.fecha!.toISOString()} abre={new Date(m.fecha!.getTime() - ABRE_ANTES_MIN * 60_000).toISOString()} />
        ) : (
          <p className="text-[14.5px] leading-relaxed text-ink-2">La fecha se anuncia pronto. Inscríbete y te avisamos por WhatsApp.</p>
        )}
        {inscripcion('Reservar mi lugar')}
      </>
    );

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-[66px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6">
          <Link href="/" aria-label="Pragma, ir a la portada">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <TemaToggle compacto />
            <Link href={sesion ? '/entrar' : '/ingresar'} className={`${contorno} h-11 px-[18px] text-[14.5px]`}>
              {sesion ? 'Ir a Pragma' : 'Ingresar'}
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Portada de la masterclass */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fff6f2_0%,#ffffff_100%)] dark:bg-none">
          <div aria-hidden className="pointer-events-none absolute -top-[200px] -right-[180px] h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,#ffe3d6,transparent)] dark:opacity-10" />
          <div className="relative mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#ffd9c9] bg-surface px-3.5 py-1.5 text-[13.5px] font-semibold text-accent-ink dark:border-line">
                <Presentation size={15} /> Masterclass gratis y en vivo
              </p>
              <h1 className="mt-5 text-[34px] leading-[1.08] font-bold tracking-[-0.04em] text-ink sm:text-[48px]">Cómo prepararte para la Evaluación Docente 2027 con Pragma</h1>
              <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-ink-2">
                Una clase en vivo para docentes de Ecuador: qué evalúa el Ineval en la Dimensión 1 y cómo usar Pragma paso a paso para llegar preparado al examen.
              </p>
              <ul className="mt-6 flex flex-col gap-2.5 text-[15.5px] text-ink sm:flex-row sm:flex-wrap sm:gap-x-6">
                <li className="flex items-center gap-2">
                  <CalendarDays size={18} className="shrink-0 text-accent" />
                  {m.fecha ? <span className="first-letter:uppercase">{diaLargo(m.fecha)}</span> : 'Fecha por anunciar'}
                </li>
                {m.fecha && (
                  <li className="flex items-center gap-2">
                    <Clock size={18} className="shrink-0 text-accent" /> {horaEc(m.fecha)} (hora de Ecuador) · {m.duracion} min
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <Video size={18} className="shrink-0 text-accent" /> Por Google Meet
                </li>
              </ul>
              <a href="#reservar" className={`${principal} mt-7 lg:hidden`}>
                {cuando === 'en-vivo' ? 'Entrar ahora' : cuando === 'despues' ? 'Empezar gratis' : 'Reservar mi lugar'} <ArrowRight size={18} />
              </a>
            </div>

            <div id="reservar" className={`${tarjeta} flex scroll-mt-24 flex-col gap-4 p-5 shadow-[0_24px_48px_-32px_rgba(17,26,46,0.35)] sm:p-7`}>
              {panel}
            </div>
          </div>
        </section>

        {/* Lo que vas a ver */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <h2 className={`${tituloSeccion} mx-auto mb-9 max-w-[640px] text-center`}>Lo que vas a ver en la masterclass</h2>
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))]">
              {VERAS.map((x) => (
                <li key={x.titulo} className={`${tarjeta} p-5`}>
                  <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-accent-soft text-accent">
                    <x.icono size={21} />
                  </span>
                  <h3 className="mt-3.5 text-[16px] font-semibold text-ink">{x.titulo}</h3>
                  <p className="mt-1 text-[14px] leading-normal text-ink-2">{x.texto}</p>
                </li>
              ))}
            </ul>

            <h2 className={`${tituloColumna} mt-14 mb-6`}>Cómo participar</h2>
            <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[repeat(3,minmax(0,1fr))]">
              {PASOS.map((p, i) => (
                <li key={p.titulo} className={`${tarjeta} grid grid-cols-[50px_minmax(0,1fr)] items-center gap-3 rounded-[14px] p-3.5`}>
                  <span className={`grid h-[50px] w-[50px] place-items-center rounded-[12px] text-[22px] font-bold text-white ${i % 2 ? 'bg-[#d42d06]' : MARINO}`}>{i + 1}</span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">{p.titulo}</h3>
                    <p className="mt-0.5 text-[13.5px] leading-normal text-ink-2">{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Beneficio | Preguntas */}
        <section className="bg-bg py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-[22px] px-4 sm:px-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
            <article className={`${MARINO} flex flex-col rounded-[16px] p-[26px] text-white`}>
              <h2 className="text-[20px] font-semibold">Beneficio para quienes vienen a la masterclass</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#c4cadb]">
                El acceso completo a Pragma por <b className="text-white">{precioConCodigoTexto()}</b> en vez de {precioTexto()}, con el código{' '}
                <b className="font-mono tracking-[0.06em] text-[#ff8a5c]">{CODIGO_MASTERCLASS}</b>.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5 border-t border-white/14 pt-[18px]">
                {BENEFICIO.map((x) => (
                  <li key={x} className="flex gap-2.5 text-[14.5px] leading-snug">
                    <CircleCheck size={18} className="mt-px shrink-0 text-[#ff8a5c]" /> {x}
                  </li>
                ))}
              </ul>
            </article>
            <div className={`${tarjeta} px-6 py-[22px]`}>
              <h2 className="mb-1 text-[17px] font-semibold text-ink">Preguntas frecuentes</h2>
              {preguntas(m).map((f, i) => (
                <details key={f.p} open={i === 0} className="group border-b border-line last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 text-[14.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.p}
                    <Plus size={18} className="shrink-0 text-accent transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-3.5 text-[13.5px] leading-relaxed text-ink-2">{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Llamado final */}
        <section className="pt-14 sm:pt-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 rounded-[20px] border border-[#ffd9c9] bg-accent-soft px-5 py-7 sm:px-9 md:grid-cols-[minmax(0,1fr)_auto] dark:border-line">
              <div>
                <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[24px]">
                  {cuando === 'despues' ? 'Empieza hoy tu preparación' : 'Te esperamos en la masterclass'}
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                  {cuando === 'despues'
                    ? `Haz tu diagnóstico gratis y, cuando quieras todo, usa el código ${CODIGO_MASTERCLASS}.`
                    : 'Es gratis, en vivo y desde tu celular. Trae tus preguntas.'}
                </p>
              </div>
              <div className="max-md:[&>*]:w-full">
                {cuando === 'despues' ? (
                  <Link href={EMPEZAR} className={principal}>
                    Empezar gratis <ArrowRight size={18} />
                  </Link>
                ) : (
                  <a href="#reservar" className={principal}>
                    {cuando === 'en-vivo' ? 'Entrar ahora' : 'Reservar mi lugar'} <ArrowRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <PiePortada whatsapp={enlaceWhatsApp()} />
      <BotonWhatsApp />
    </div>
  );
}

function Codigo() {
  return (
    <div className="rounded-[14px] border border-[#ffd9c9] bg-accent-soft p-4 dark:border-line">
      <p className="text-[14px] font-semibold text-ink">Precio de la masterclass</p>
      <p className="mt-1 text-[14px] leading-relaxed text-ink-2">
        Acceso completo por {precioConCodigoTexto()} en vez de {precioTexto()} con el código <b className="font-mono tracking-[0.06em] text-accent-ink">{CODIGO_MASTERCLASS}</b>.
      </p>
    </div>
  );
}
