'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionMiCobro} from '@/app/acciones';
import {btn, field} from '@/components/ui';

/** Dónde le pagamos al docente lo que gana por recomendar. */
export function FormCobro({cobro}: {cobro: string}) {
  const [estado, enviar, enviando] = useActionState(accionMiCobro, undefined);
  return (
    <form action={enviar} className="mt-4 flex flex-col gap-2">
      <label htmlFor="cobro" className="text-[14px] font-semibold text-ink">
        Tu número de Deuna o tu cuenta bancaria
      </label>
      <textarea
        id="cobro"
        name="cobro"
        defaultValue={cobro}
        maxLength={200}
        rows={2}
        placeholder="Ej.: Deuna 099… o Banco, tipo de cuenta, número y nombre del titular"
        className={`${field} h-auto py-3`}
      />
      {estado?.error && <p className="text-[13.5px] font-medium text-bad">{estado.error}</p>}
      {estado?.ok && <p className="text-[13.5px] font-medium text-ok">{estado.ok}</p>}
      <button className={`${btn.secondary} self-start`} disabled={enviando}>
        {enviando && <LoaderCircle size={17} className="animate-spin" />} Guardar
      </button>
    </form>
  );
}
