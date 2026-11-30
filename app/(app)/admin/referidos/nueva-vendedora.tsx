'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionCrearVendedora} from '@/app/acciones';
import {btn, field} from '@/components/ui';

export function NuevaVendedora() {
  const [estado, enviar, enviando] = useActionState(accionCrearVendedora, undefined);
  const campos = [
    ['nombre', 'Nombre', 'María Pérez', true],
    ['contacto', 'WhatsApp', '099…', false],
    ['codigo', 'Código (opcional)', 'Se arma con su nombre', false],
    ['comision', 'Comisión por venta, en $', '10', false],
    ['cobro', 'Dónde se le paga (opcional)', 'Deuna o cuenta', false],
  ] as const;
  return (
    <form action={enviar} className="mt-4 flex flex-col gap-3">
      {campos.map(([n, l, ph, req]) => (
        <div key={n} className="flex flex-col gap-1.5">
          <label htmlFor={`v-${n}`} className="text-[13.5px] font-semibold text-ink">
            {l}
          </label>
          <input
            id={`v-${n}`}
            name={n}
            placeholder={ph}
            required={req}
            inputMode={n === 'comision' ? 'decimal' : n === 'contacto' ? 'tel' : undefined}
            autoComplete="off"
            className={`${field} h-11`}
          />
        </div>
      ))}
      {estado?.error && <p className="text-[13.5px] font-medium text-bad">{estado.error}</p>}
      {estado?.ok && <p className="text-[13.5px] font-medium text-ok">{estado.ok}</p>}
      <button className={`${btn.primary} h-11`} disabled={enviando}>
        {enviando && <LoaderCircle size={17} className="animate-spin" />} Crear vendedora
      </button>
    </form>
  );
}
