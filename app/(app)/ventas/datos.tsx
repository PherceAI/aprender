'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionDatosVendedor} from '@/app/acciones';
import {btn, field} from '@/components/ui';
import {Formulario} from '@/components/formulario';

/** WhatsApp y dónde se le paga al vendedor. Si faltan, se le pide completarlos. */
export function DatosVendedor({contacto, cobro}: {contacto: string; cobro: string}) {
  const [estado, enviar, enviando] = useActionState(accionDatosVendedor, undefined);
  const falta = !contacto.trim() || !cobro.trim();
  return (
    <section className={`card h-fit p-5 sm:p-6 ${falta ? 'border-accent' : ''}`}>
      <h2 className="text-[17px] font-semibold text-ink">Tus datos</h2>
      <p className="mt-1 text-[14.5px] text-ink-2">{falta ? 'Complétalos para que podamos pagarte tus comisiones.' : 'Con estos datos te pagamos tus comisiones.'}</p>
      <Formulario accion={enviar} className="mt-4 flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contacto" className="text-[14px] font-semibold text-ink">
            Tu WhatsApp
          </label>
          <input id="contacto" name="contacto" defaultValue={contacto} inputMode="tel" autoComplete="tel" placeholder="099…" maxLength={120} className={`${field} h-11`} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cobro" className="text-[14px] font-semibold text-ink">
            Dónde te pagamos
          </label>
          <textarea id="cobro" name="cobro" defaultValue={cobro} rows={2} maxLength={200} placeholder="Deuna 099… o banco, tipo de cuenta, número y nombre del titular" className={`${field} h-auto py-3`} />
        </div>
        {estado?.error && <p className="text-[13.5px] font-medium text-bad">{estado.error}</p>}
        {estado?.ok && <p className="text-[13.5px] font-medium text-ok">{estado.ok}</p>}
        <button className={`${btn.secondary} self-start`} disabled={enviando}>
          {enviando && <LoaderCircle size={17} className="animate-spin" />} Guardar
        </button>
      </Formulario>
    </section>
  );
}
