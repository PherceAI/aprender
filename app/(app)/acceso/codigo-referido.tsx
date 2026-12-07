'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionCodigoReferido} from '@/app/acciones';
import {btn, field} from '@/components/ui';
import {Formulario} from '@/components/formulario';

/** Si un vendedor o un colega le dio su código y no entró con su enlace, lo escribe aquí. */
export function CodigoReferido() {
  const [estado, enviar, enviando] = useActionState(accionCodigoReferido, undefined);
  return (
    <Formulario accion={enviar} className="mt-3 flex flex-col gap-2">
      <div className="flex min-w-0 flex-wrap gap-2">
        <input
          name="codigo"
          aria-label="Código de quien te recomendó"
          placeholder="Ej.: MARIA"
          autoCapitalize="characters"
          autoComplete="off"
          maxLength={16}
          className={`${field} h-11 min-w-0 flex-1 uppercase`}
        />
        <button className={`${btn.secondary} h-11`} disabled={enviando}>
          {enviando && <LoaderCircle size={17} className="animate-spin" />} Guardar
        </button>
      </div>
      {estado?.error && <p className="text-[13.5px] font-medium text-bad">{estado.error}</p>}
      {estado?.ok && <p className="text-[13.5px] font-medium text-ok">{estado.ok}</p>}
    </Formulario>
  );
}
