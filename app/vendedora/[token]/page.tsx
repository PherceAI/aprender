import type {Metadata} from 'next';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {BadgeDollarSign} from 'lucide-react';
import {sesionActual} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {dolares} from '@/lib/referidos';
import {invitacionValida} from '@/lib/vendedoras';
import {BotonGoogle} from '@/components/boton-google';
import {Marca} from '@/components/ui';
import {FormInvitacion} from './form';

export const metadata: Metadata = {title: 'Invitación de vendedora', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// La invitación que el administrador le manda a una vendedora: crea su cuenta con Google o con correo y entra a su panel.

export default async function Invitacion({params, searchParams}: {params: Promise<{token: string}>; searchParams: Promise<{error?: string}>}) {
  const {token} = await params;
  const {error} = await searchParams;
  const sesion = await sesionActual();
  if (sesion?.rol === 'vendedora') redirect('/ventas');
  const inv = await invitacionValida(await getDb(), token);

  return (
    <div className="grid min-h-dvh place-items-center bg-bg px-4 py-10">
      <div className="rise w-full max-w-[440px]">
        <Marca grande />
        <div className="card mt-7 p-6 sm:p-7">
          {!inv ? (
            <>
              <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">Esta invitación ya no sirve</h1>
              <p className="mt-2 text-[15px] text-ink-2">Ya se usó o venció. Pide una nueva a Pragma. Si ya creaste tu cuenta, entra con ella.</p>
              <Link href="/ingresar" className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-on-accent">
                Ingresar
              </Link>
            </>
          ) : (
            <>
              <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[13.5px] font-semibold text-accent-ink">
                <BadgeDollarSign size={15} /> {dolares(inv.comision)} por cada docente que pague
              </p>
              <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">{inv.para ? `${inv.para.split(/\s+/)[0]}, crea tu cuenta` : 'Crea tu cuenta de vendedora'}</h1>
              <p className="mt-1 text-[15px] text-ink-2">Con tu cuenta ves tu enlace y tu QR para compartir, cuántos docentes se registraron y cuánto has ganado.</p>
              {sesion && <p className="mt-3 rounded-ctl bg-surface-2 px-3.5 py-2.5 text-[13.5px] text-ink-2">Tienes otra sesión abierta en este teléfono; al crear tu cuenta se cambia por la tuya.</p>}
              <BotonGoogle href={`/api/auth/google?invitacion=${token}`} error={error} />
              <FormInvitacion token={token} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
