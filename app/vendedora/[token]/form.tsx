'use client';

import {useActionState} from 'react';
import {LoaderCircle} from 'lucide-react';
import {accionAceptarInvitacion, accionUnirInvitacion} from '@/app/acciones';
import {btn, field} from '@/components/ui';
import {Formulario} from '@/components/formulario';

/** Quien no tiene cuenta en Pragma crea la suya con correo y contraseña. */
export function FormInvitacion({token}: {token: string}) {
  const [estado, enviar, enviando] = useActionState(accionAceptarInvitacion.bind(null, token), undefined);
  return (
    <Formulario accion={enviar} className="mt-6 flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="text-[14px] font-semibold text-ink">
          Tu nombre
        </label>
        <input id="nombre" name="nombre" autoComplete="name" required maxLength={80} className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="correo" className="text-[14px] font-semibold text-ink">
          Correo
        </label>
        <input id="correo" name="correo" type="email" autoComplete="email" inputMode="email" required className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="clave" className="text-[14px] font-semibold text-ink">
          Contraseña
        </label>
        <input id="clave" name="clave" type="password" autoComplete="new-password" required minLength={8} className={field} />
        <p className="text-[13px] text-ink-3">Al menos 8 caracteres.</p>
      </div>
      {estado?.error && (
        <p role="alert" className="rounded-ctl bg-bad-soft px-3.5 py-2.5 text-[14px] font-medium text-bad">
          {estado.error}
        </p>
      )}
      <button className={`${btn.primary} mt-1 w-full`} disabled={enviando}>
        {enviando ? <LoaderCircle size={18} className="animate-spin" /> : null}
        {enviando ? 'Creando tu cuenta…' : 'Crear mi cuenta'}
      </button>
    </Formulario>
  );
}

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
