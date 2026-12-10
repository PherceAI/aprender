'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionUnirInvitacion} from '@/app/acciones';
import {btn} from '@/components/ui';
import {Formulario} from '@/components/formulario';

/** El docente con su sesión abierta acepta la invitación con su misma cuenta. */
export function UnirConMiCuenta({token, nombre}: {token: string; nombre: string}) {
  const [estado, enviar, enviando] = useActionState(accionUnirInvitacion.bind(null, token), undefined);
  return (
    <Formulario accion={enviar} className="mt-6 flex flex-col gap-3">
      <p className="text-[14.5px] text-ink-2">
        {nombre}, tu panel de ventas se suma a tu misma cuenta: sigues estudiando como siempre y en tu menú aparece «Mis ventas».
      </p>
      {estado?.error && (
        <p role="alert" className="rounded-ctl bg-bad-soft px-3.5 py-2.5 text-[14px] font-medium text-bad">
          {estado.error}
        </p>
      )}
      <button className={`${btn.primary} w-full`} disabled={enviando}>
        {enviando ? <LoaderCircle size={18} className="animate-spin" /> : null}
        {enviando ? 'Activando…' : 'Activar mis ventas'}
      </button>
    </Formulario>
  );
}
