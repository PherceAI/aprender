import {ArrowLeft, Presentation} from 'lucide-react';
import {accionSalirDemo} from '@/app/acciones';

/**
 * Arriba de todo en la cuenta demo del vendedor: recuerda que es una demo y lo regresa a «Mis ventas».
 * Fija en las pantallas de concentración; en el panel va sobre la cabecera, que ya es la que se queda fija.
 */
export function FranjaDemo({fija = false}: {fija?: boolean}) {
  return (
    <div className={`${fija ? 'sticky top-0 z-40' : ''} bg-[#111a2e] text-white`}>
      <div className="mx-auto flex min-h-11 max-w-[1320px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6">
        <p className="flex min-w-0 items-center gap-2 text-[13.5px] font-medium">
          <Presentation size={16} className="shrink-0 text-[#ff8a5c]" />
          <span className="truncate">Estás en la demo<span className="max-sm:hidden"> de Pragma</span></span>
        </p>
        <form action={accionSalirDemo} className="shrink-0">
          <button className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-semibold text-[#111a2e] transition-transform active:translate-y-px">
            <ArrowLeft size={15} /> Volver a mis ventas
          </button>
        </form>
      </div>
    </div>
  );
}
