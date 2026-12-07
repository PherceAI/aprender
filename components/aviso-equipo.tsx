import Link from 'next/link';
import {ArrowRight, Gift, Handshake} from 'lucide-react';
import {COMISION_VENDEDORA, dolares} from '@/lib/referidos';

/**
 * La invitación a formar parte del equipo de ventas, para el docente que ya pagó y no tiene código para recomendar
 * (llegó con un docente: tercer nivel, lib/referidos.ts). Sale en Inicio y en la pantalla de acceso. Lleva a /equipo.
 */
export function AvisoEquipo() {
  return (
    <Link
      href="/equipo"
      className="group flex items-center gap-4 rounded-[18px] border border-[#ffd9c9] bg-accent-soft p-4 transition-[filter] hover:brightness-[0.98] sm:p-5 dark:border-line"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
        <Handshake size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold text-ink">¿Te gusta Pragma? Forma parte del equipo</span>
        <span className="text-[14px] text-ink-2">Gana {dolares(COMISION_VENDEDORA)} por cada docente que se prepare con Pragma gracias a ti.</span>
      </span>
      <ArrowRight size={18} className="shrink-0 text-accent-ink transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Al docente que ya pagó: su código para recomendar Pragma y cuánto gana por cada uno (lib/referidos.ts). Lleva a /ventas. */
export function AvisoRecomendar({gana}: {gana: number}) {
  return (
    <Link
      href="/ventas"
      className="group flex items-center gap-4 rounded-[18px] border border-[#ffd9c9] bg-accent-soft p-4 transition-[filter] hover:brightness-[0.98] sm:p-5 dark:border-line"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
        <Gift size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold text-ink">Recomienda Pragma y gana {dolares(gana)}</span>
        <span className="text-[14px] text-ink-2">Por cada docente que pague con tu código. Tu colega paga menos que en la página.</span>
      </span>
      <ArrowRight size={18} className="shrink-0 text-accent-ink transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
