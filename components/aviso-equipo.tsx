import Link from 'next/link';
import {ArrowRight, Handshake} from 'lucide-react';
import {COMISION_VENDEDORA, dolares} from '@/lib/referidos';

/**
 * La invitación a formar parte del equipo de ventas, para el docente que ya pagó (le dio valor a Pragma).
 * Sale en Inicio y en la pantalla de acceso, solo si todavía no vende. Lleva a /equipo.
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
