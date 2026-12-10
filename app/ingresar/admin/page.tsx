import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {sesionActual} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {Marca} from '@/components/ui';
import {FormIngreso} from './form';

// Solo el administrador entra con correo y contraseña. Docentes y vendedores entran con Google (/ingresar).
export const metadata: Metadata = {title: 'Administración', robots: {index: false, follow: false}};

export default async function IngresarAdmin() {
  const s = await sesionActual();
  if (s) redirect(INICIO_DE[s.rol]);
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="rise w-full max-w-[400px]">
        <Marca grande />
        <div className="card mt-7 p-6 sm:p-7">
          <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">Administración</h1>
          <p className="mt-1 text-[15px] text-ink-2">Entra con tu correo y tu contraseña.</p>
          <FormIngreso />
        </div>
      </div>
    </div>
  );
}
