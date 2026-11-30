'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionCrearInvitacion} from '@/app/acciones';
import {BotonCopiar} from '@/components/boton-copiar';
import {IconoWhatsApp} from '@/components/whatsapp';
import {btn, field} from '@/components/ui';

/** Crea la invitación de una vendedora nueva y muestra el enlace para mandárselo por WhatsApp. */
export function InvitarVendedora() {
  const [estado, enviar, enviando] = useActionState(accionCrearInvitacion, undefined);
  const mensaje = estado?.enlace ? `Hola, te invito a ser vendedora de Pragma. Crea tu cuenta aquí (puedes entrar con Google): ${estado.enlace}` : '';
  return (
    <div className="mt-4 flex flex-col gap-3">
      <form action={enviar} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="comision" className="text-[13.5px] font-semibold text-ink">
            Comisión por venta, en $
          </label>
          <input id="comision" name="comision" placeholder="10" inputMode="decimal" autoComplete="off" className={`${field} h-11`} />
        </div>
        {estado?.error && <p className="text-[13.5px] font-medium text-bad">{estado.error}</p>}
        <button className={`${btn.primary} h-11`} disabled={enviando}>
          {enviando && <LoaderCircle size={17} className="animate-spin" />} Crear invitación
        </button>
      </form>
      {estado?.enlace && (
        <div className="rounded-ctl border border-ok/40 bg-ok-soft p-3.5">
          <p className="text-[14px] font-semibold text-ok">{estado.ok}</p>
          <p className="num mt-1.5 truncate text-[13.5px] text-ink-2">{estado.enlace.replace(/^https?:\/\//, '')}</p>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2">
            <a href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer" className={`${btn.primary} h-11 w-full !bg-[#25d366] !text-white`}>
              <IconoWhatsApp size={18} /> Mandar por WhatsApp
            </a>
            <BotonCopiar texto={estado.enlace} etiqueta="Copiar enlace" className={`${btn.secondary} h-11 w-full`} />
          </div>
        </div>
      )}
    </div>
  );
}
