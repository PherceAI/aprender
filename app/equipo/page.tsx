import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, BookOpen, CircleCheck, Handshake, Plus, QrCode, Users, Wallet, type LucideIcon} from 'lucide-react';
import {sesionActual} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {LECCIONES_GRATIS_TEXTO} from '@/lib/acceso';
import {ACCESO_HASTA, precioConCodigoTexto, precioTexto} from '@/lib/pagos';
import {COMISION_DOCENTE, COMISION_VENDEDORA, dolares} from '@/lib/referidos';
import {vendedorDeUsuario} from '@/lib/vendedoras';
import {usuarioPorId} from '@/lib/usuarios';
import {TemaToggle} from '@/components/tema-toggle';
import {BotonWhatsApp, IconoWhatsApp, enlaceWhatsApp, enlaceWhatsAppEquipo} from '@/components/whatsapp';
import {contorno, Logo, MARINO, PiePortada, principal, tarjeta, tituloColumna, tituloSeccion} from '@/components/portada';
import {CONTENIDO} from '@/contenido';

export const metadata: Metadata = {
  title: 'Trabaja con nosotros',
  description: `Forma parte del equipo de ventas de Pragma y gana ${dolares(COMISION_VENDEDORA)} por cada docente que se prepare con nosotros.`,
};

// «Trabaja con nosotros» (decisión del 30 nov): explica cómo se entra al equipo de ventas y lleva a pedirlo por WhatsApp.
// Desde el 7 dic también responde qué gana el docente que ya pagó con su propio código (lib/referidos.ts).
// El administrador manda la invitación desde Panel → Vendedores. Mismo estilo que la portada; cifras calculadas, nunca a mano.

const comision = dolares(COMISION_VENDEDORA);
const CURSOS = CONTENIDO.especialidades.filter((e) => e.estado === 'activa').map((e) => e.nombre);
// El ejemplo del cuñado del dueño: va a una escuela, se registran 10 y pagan 5.
const EJEMPLO = {registrados: 10, pagan: 5};

const PASOS: {titulo: string; texto: string}[] = [
  {titulo: 'Escríbenos', texto: 'Cuéntanos quién eres y dónde trabajas. Te mandamos tu invitación.'},
  {titulo: 'Activa tu panel', texto: 'Con tu cuenta de Google. Si ya estudias en Pragma, con tu misma cuenta.'},
  {titulo: 'Comparte tu enlace', texto: 'Por WhatsApp o con tu QR en la escuela. Quien se registra con él queda a tu nombre.'},
  {titulo: 'Cobra cada semana', texto: `${comision} por cada docente que paga, por Deuna o transferencia.`},
];

const PANEL: {icono: LucideIcon; titulo: string; texto: string}[] = [
  {icono: QrCode, titulo: 'Tu enlace, tu código y tu QR', texto: 'Listos para mandar por WhatsApp o mostrar en la escuela.'},
  {icono: Users, titulo: 'Quién se registró y quién pagó', texto: 'Cada docente que trajiste, con su avance y su pago.'},
  {icono: Wallet, titulo: 'Tu saldo', texto: 'Lo que ganaste, lo que falta cobrar y lo que ya cobraste.'},
  {icono: BookOpen, titulo: 'La guía para presentar Pragma', texto: 'Qué incluye, cuánto cuesta y cómo paga el docente.'},
];

const OFRECES = [
  `Entrar gratis: diagnóstico y ${LECCIONES_GRATIS_TEXTO} a su elección`,
  `Acceso completo por ${precioConCodigoTexto()} con tu código (en la página cuesta ${precioTexto()}), pago único hasta ${ACCESO_HASTA}`,
  `Cursos de ${CURSOS.join(' y ')}, con los Conocimientos generales incluidos`,
  'Lecciones cortas, práctica, repaso y simulacros como el examen',
];

const FAQ: {p: string; r: string}[] = [
  {p: '¿Tengo que pagar algo para entrar al equipo?', r: 'No. Entrar al equipo y usar tu panel de ventas no cuesta nada.'},
  {p: '¿Necesito ser docente?', r: 'No. Sirve cualquier persona que llegue a docentes: compañeros, directivos, asesores o quien visite instituciones educativas.'},
  {p: '¿Cuándo gano?', r: `Cuando el docente paga su acceso y el pago queda confirmado. Si solo crea su cuenta gratis, todavía no cuenta.`},
  {p: '¿Qué gana el docente por entrar con mi enlace?', r: `Paga ${precioConCodigoTexto()} en vez de los ${precioTexto()} de la página. Por eso le conviene entrar con tu enlace o escribir tu código antes de pagar.`},
  {p: '¿Y si el docente ya tenía cuenta?', r: 'Escribe tu código en la pantalla de pago antes de pagar, y la venta queda a tu nombre.'},
  {p: 'Ya estudio en Pragma, ¿necesito otra cuenta?', r: 'No. Aceptas la invitación con tu misma cuenta: sigues estudiando y en tu menú aparece «Mis ventas».'},
  {
    p: 'Ya pagué Pragma, ¿puedo ganar sin entrar al equipo?',
    r: `Sí. Al pagar recibes tu código en «Recomienda y gana». Si llegaste por tu cuenta, ganas ${comision} por cada colega que pague con él; si llegaste con alguien de Pragma, ganas ${dolares(COMISION_DOCENTE)} y la otra mitad es para quien te trajo. En el equipo ganas siempre ${comision} y tienes la demo y la presentación para tus visitas.`,
  },
];

export default async function Equipo() {
  const sesion = await sesionActual();
  const db = await getDb();
  const u = sesion ? await usuarioPorId(db, sesion.uid) : null;
  const yaVende = u ? u.rol === 'vendedora' || Boolean(await vendedorDeUsuario(db, u.id)) : false;
  const quiero = enlaceWhatsAppEquipo(u ? {nombre: u.nombre, correo: u.correo} : undefined);

  const llamado = yaVende ? (
    <Link href="/ventas" className={principal}>
      Ir a mis ventas <ArrowRight size={18} />
    </Link>
  ) : (
    <a href={quiero} target="_blank" rel="noopener noreferrer" className={principal}>
      <IconoWhatsApp size={20} /> Quiero ser parte del equipo
    </a>
  );

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface">
      {/* Cabecera */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-[66px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6">
          <Link href="/" aria-label="Pragma, ir a la portada">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <TemaToggle compacto />
            <Link href={u ? '/entrar' : '/ingresar'} className={`${contorno} h-11 px-[18px] text-[14.5px]`}>
              {u ? 'Ir a Pragma' : 'Ingresar'}
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Portada */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fff6f2_0%,#ffffff_100%)] dark:bg-none">
          <div aria-hidden className="pointer-events-none absolute -top-[200px] -right-[180px] h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,#ffe3d6,transparent)] dark:opacity-10" />
          <div className="relative mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#ffd9c9] bg-surface px-3.5 py-1.5 text-[13.5px] font-semibold text-accent-ink dark:border-line">
                <Handshake size={15} /> Trabaja con nosotros
              </p>
              <h1 className="mt-5 text-[34px] leading-[1.08] font-bold tracking-[-0.04em] text-ink sm:text-[48px]">Forma parte del equipo de Pragma</h1>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
                Lleva Pragma a los docentes de tu institución o de tu zona y gana {comision} por cada uno que pague su acceso. Entrar al equipo es gratis y tienes tu propio
                panel.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {llamado}
                <a href="#como-funciona" className={contorno}>
                  Cómo funciona
                </a>
              </div>
            </div>

            <div className={`${tarjeta} p-6 shadow-[0_24px_48px_-32px_rgba(17,26,46,0.35)] sm:p-7`}>
              <p className="text-[14px] font-semibold text-ink-3">Un ejemplo</p>
              <ol className="mt-4 flex flex-col gap-3.5">
                {[
                  'Visitas una escuela y presentas Pragma',
                  `Se registran ${EJEMPLO.registrados} docentes con tu enlace`,
                  `${EJEMPLO.pagan} de ellos pagan su acceso`,
                ].map((t, i) => (
                  <li key={t} className="flex items-center gap-3 text-[15.5px] text-ink">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[9px] text-[14px] font-bold text-white ${i % 2 ? 'bg-[#d42d06]' : MARINO}`}>{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-5">
                <span className="text-[15px] font-semibold text-ink">Ganas</span>
                <b className="num text-[46px] leading-none tracking-[-0.04em] text-accent-ink">{dolares(EJEMPLO.pagan * COMISION_VENDEDORA)}</b>
              </div>
              <p className="mt-2 text-[13.5px] text-ink-3">Lo ves en tu panel y te pagamos cada semana.</p>
            </div>
          </div>
        </section>

        {/* Cómo funciona | Tu panel */}
        <section id="como-funciona" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-8 px-4 sm:px-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
            <div>
              <h2 className={`${tituloColumna} mb-6`}>Cómo funciona</h2>
              <ol className="flex flex-col gap-3">
                {PASOS.map((p, i) => (
                  <li key={p.titulo} className={`${tarjeta} grid grid-cols-[50px_minmax(0,1fr)] items-center gap-3 rounded-[14px] p-3.5 sm:grid-cols-[58px_minmax(0,1fr)] sm:gap-4`}>
                    <span className={`grid h-[50px] w-[50px] place-items-center rounded-[12px] text-[22px] font-bold text-white sm:h-[58px] sm:w-[58px] ${i % 2 ? 'bg-[#d42d06]' : MARINO}`}>{i + 1}</span>
                    <div>
                      <h3 className="text-[16px] font-semibold text-ink">{p.titulo}</h3>
                      <p className="mt-0.5 text-[13.5px] leading-normal text-ink-2">{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={`${tituloColumna} mb-6`}>Tu panel de ventas</h2>
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))]">
                {PANEL.map((x) => (
                  <li key={x.titulo} className={`${tarjeta} p-5`}>
                    <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-accent-soft text-accent">
                      <x.icono size={21} />
                    </span>
                    <h3 className="mt-3.5 text-[16px] font-semibold text-ink">{x.titulo}</h3>
                    <p className="mt-1 text-[13.5px] leading-normal text-ink-2">{x.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Lo que ofreces | Preguntas */}
        <section className="bg-bg py-14 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <h2 className={`${tituloSeccion} mx-auto mb-9 max-w-[620px] text-center`}>Lo que le ofreces al docente</h2>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-[22px] lg:grid-cols-[repeat(2,minmax(0,1fr))]">
              <article className={`${MARINO} flex flex-col rounded-[16px] p-[26px] text-white`}>
                <h3 className="text-[17px] font-semibold">Pragma, en pocas palabras</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#c4cadb]">La preparación para la Evaluación del Desempeño Docente 2027 del Ineval (Dimensión 1).</p>
                <ul className="mt-5 flex flex-col gap-2.5 border-t border-white/14 pt-[18px]">
                  {OFRECES.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[14.5px] leading-snug">
                      <CircleCheck size={18} className="mt-px shrink-0 text-[#ff8a5c]" /> {x}
                    </li>
                  ))}
                </ul>
              </article>
              <div className={`${tarjeta} px-6 py-[22px]`}>
                <h3 className="mb-1 text-[17px] font-semibold text-ink">Preguntas frecuentes</h3>
                {FAQ.map((f, i) => (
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
          </div>
        </section>

        {/* Llamado final */}
        <section className="pt-14 sm:pt-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 rounded-[20px] border border-[#ffd9c9] bg-accent-soft px-5 py-7 sm:px-9 md:grid-cols-[minmax(0,1fr)_auto] dark:border-line">
              <div>
                <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[24px]">{yaVende ? 'Ya eres parte del equipo' : '¿Te sumas al equipo?'}</h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                  {yaVende ? 'Tu enlace, tus docentes y tu saldo están en tu panel.' : 'Escríbenos por WhatsApp y te mandamos tu invitación para activar tu panel.'}
                </p>
              </div>
              <div className="max-md:[&>*]:w-full">{llamado}</div>
            </div>
          </div>
        </section>
      </main>

      <PiePortada whatsapp={enlaceWhatsApp()} />
      <BotonWhatsApp />
    </div>
  );
}
