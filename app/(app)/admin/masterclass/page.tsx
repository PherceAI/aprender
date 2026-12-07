import type {Metadata} from 'next';
import {ExternalLink} from 'lucide-react';
import {requerirAdmin} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {URL_PUBLICA} from '@/lib/revision';
import {chatWhatsApp, cifrasCodigo, CODIGO_MASTERCLASS, diaLargo, horaEc, listaInscritos, masterclass, momento, valorCampoFecha, type Inscrito} from '@/lib/masterclass';
import {IconoWhatsApp} from '@/components/whatsapp';
import {DatosMasterclass} from './datos-masterclass';

export const metadata: Metadata = {title: 'Masterclass'};

// Panel → Masterclass (lib/masterclass.ts): la fecha y los enlaces que muestra /masterclass, cómo va y quiénes se inscribieron.

const PAGINA = `${URL_PUBLICA}/masterclass`;
const compartir = `https://wa.me/?text=${encodeURIComponent(
  `Masterclass gratis y en vivo: cómo prepararte para la Evaluación del Desempeño Docente 2027 con Pragma. Reserva tu lugar aquí: ${PAGINA}`
)}`;

const ESTADO: Record<Inscrito['estado'], {texto: string; clase: string}> = {
  pago: {texto: 'Pagó', clase: 'bg-ok-soft text-ok'},
  cuenta: {texto: 'Creó su cuenta', clase: 'bg-accent-soft text-accent-ink'},
  inscrito: {texto: 'Solo inscrito', clase: 'bg-surface-2 text-ink-3'},
};

const fechaCorta = (d: Date) =>
  d.toLocaleString('es-EC', {timeZone: 'America/Guayaquil', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false});

export default async function PanelMasterclass() {
  await requerirAdmin();
  const db = await getDb();
  const [m, inscritos, codigo] = await Promise.all([masterclass(db), listaInscritos(db), cifrasCodigo(db)]);
  const cuando = momento(m);
  const estado =
    cuando === 'sin-fecha'
      ? 'Fecha por anunciar'
      : cuando === 'en-vivo'
        ? 'En vivo ahora'
        : `${cuando === 'antes' ? 'Próxima' : 'Fue el'} ${diaLargo(m.fecha!)}, ${horaEc(m.fecha!)}`;
  const cifras = [
    {n: inscritos.length, texto: 'Inscritos'},
    {n: codigo.registrados, texto: 'Crearon cuenta con el código'},
    {n: codigo.pagaron, texto: 'Pagaron con el código'},
  ];

  return (
    <div className="rise flex flex-col gap-5">
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[34px]">Masterclass</h1>
        <p className="mt-1.5 text-[15.5px] text-ink-2">
          {estado}. La página cambia sola: antes, la cuenta regresiva y la inscripción; en vivo, el botón a Meet; después, la grabación y el código {CODIGO_MASTERCLASS} ($45, sin
          comisión).
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="/masterclass" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-[14px] font-semibold text-ink hover:bg-surface-2">
            <ExternalLink size={16} /> Abrir la página
          </a>
          <a href={compartir} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1f9d55] px-4 text-[14px] font-semibold text-white">
            <IconoWhatsApp size={17} /> Compartir por WhatsApp
          </a>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3">
        {cifras.map((c) => (
          <div key={c.texto} className="card p-4">
            <b className="num block text-[26px] leading-none font-semibold text-ink">{c.n}</b>
            <span className="mt-1.5 block text-[13px] leading-snug text-ink-2">{c.texto}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="card h-fit p-5 sm:p-6 xl:order-last">
          <h2 className="text-[17px] font-semibold text-ink">Fecha y enlaces</h2>
          <p className="mt-1 mb-4 text-[14px] text-ink-2">Lo que muestra la página {PAGINA.replace('https://', '')}.</p>
          <DatosMasterclass
            fecha={m.fecha ? valorCampoFecha(m.fecha) : ''}
            duracion={m.duracion}
            meet={m.meet}
            grupo={m.grupo}
            grabacion={m.grabacion}
          />
        </section>

        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 pt-5 pb-3">
            <h2 className="text-[17px] font-semibold text-ink">Inscritos</h2>
            <span className="text-[13px] text-ink-3">Lo nuevo primero</span>
          </div>
          {inscritos.length === 0 ? (
            <p className="px-5 pb-6 text-[14.5px] text-ink-2">Todavía nadie se inscribe. Comparte la página por WhatsApp.</p>
          ) : (
            <>
              <ul>
                {inscritos.map((i) => (
                  <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-t border-line px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-ink">{i.nombre}</p>
                      <p className="truncate text-[13px] text-ink-3">
                        {i.especialidad || 'Sin especialidad'} · se inscribió {fechaCorta(i.creado)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${ESTADO[i.estado].clase}`}>{ESTADO[i.estado].texto}</span>
                      <a href={chatWhatsApp(i.whatsapp)} target="_blank" rel="noopener noreferrer" className="num text-[13px] font-semibold text-accent-ink hover:underline">
                        {i.whatsapp}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
              <details className="border-t border-line px-5 py-3">
                <summary className="cursor-pointer text-[14px] font-semibold text-ink">Todos los números, para agregarlos al grupo</summary>
                <textarea
                  readOnly
                  rows={Math.min(8, inscritos.length + 1)}
                  defaultValue={inscritos.map((i) => i.whatsapp).join('\n')}
                  aria-label="Números de WhatsApp de los inscritos"
                  className="num mt-2 w-full rounded-ctl border border-line bg-surface px-3 py-2 text-[14px] text-ink"
                />
              </details>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
