import Link from 'next/link';
import {ArrowRight, Presentation} from 'lucide-react';
import {diaLargo, horaEc, type Masterclass, type Momento} from '@/lib/masterclass';

/** En Inicio, para todos los docentes: la masterclass que viene o que está en vivo (lib/masterclass.ts). Lleva a /masterclass. */
export function AvisoMasterclass({m, cuando}: {m: Masterclass; cuando: Momento}) {
  if (!m.fecha || (cuando !== 'antes' && cuando !== 'en-vivo')) return null;
  const vivo = cuando === 'en-vivo';
  return (
    <Link
      href="/masterclass"
      className="group flex items-center gap-4 rounded-[18px] border border-[#ffd9c9] bg-accent-soft p-4 transition-[filter] hover:brightness-[0.98] sm:p-5 dark:border-line"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
        <Presentation size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold text-ink">{vivo ? 'Masterclass en vivo ahora' : 'Masterclass gratis: cómo prepararte con Pragma'}</span>
        <span className="text-[14px] text-ink-2 first-letter:uppercase">
          {vivo ? 'Entra a la sala de Google Meet desde la página.' : `${diaLargo(m.fecha)}, ${horaEc(m.fecha)}. Reserva tu lugar.`}
        </span>
      </span>
      <ArrowRight size={18} className="shrink-0 text-accent-ink transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
