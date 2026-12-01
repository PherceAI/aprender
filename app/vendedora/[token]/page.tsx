import type {Metadata} from 'next';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {BadgeDollarSign} from 'lucide-react';
import {sesionActual} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {COMISION_VENDEDORA, dolares} from '@/lib/referidos';
import {invitacionValida, vendedorDeUsuario} from '@/lib/vendedoras';
import {usuarioPorId} from '@/lib/usuarios';
import {BotonGoogle} from '@/components/boton-google';
import {Marca} from '@/components/ui';
import {FormInvitacion, UnirConMiCuenta} from './form';

export const metadata: Metadata = {title: 'Invitación al equipo de ventas', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// La invitación que el administrador manda para entrar al equipo de ventas.
// Sin cuenta: la crea con Google o con correo. Con su cuenta de docente abierta: un botón y se le suma «Mis ventas».

export default async function Invitacion({params, searchParams}: {params: Promise<{token: string}>; searchParams: Promise<{error?: string}>}) {
  const {token} = await params;
  const {error} = await searchParams;
  const db = await getDb();
  const sesion = await sesionActual();
  if (sesion?.rol === 'vendedora' || (sesion?.rol === 'docente' && (await vendedorDeUsuario(db, sesion.uid)))) redirect('/ventas');
  const docente = sesion?.rol === 'docente' ? await usuarioPorId(db, sesion.uid) : null;
  const inv = await invitacionValida(db, token);

  return (
    <div className="grid min-h-dvh place-items-center bg-bg px-4 py-10">
      <div className="rise w-full max-w-[440px]">
        <Marca grande />
        <div className="card mt-7 p-6 sm:p-7">
          {!inv ? (
            <>
              <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">Esta invitación ya no sirve</h1>
              <p className="mt-2 text-[15px] text-ink-2">Ya se usó o venció. Pide una nueva a Pragma. Si ya activaste tu panel, entra con tu cuenta.</p>
              <Link href="/ingresar" className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-on-accent">
                Ingresar
              </Link>
            </>
          ) : (
            <>
              <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[13.5px] font-semibold text-accent-ink">
                <BadgeDollarSign size={15} /> {dolares(COMISION_VENDEDORA)} por cada docente que pague
              </p>
              <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">Únete al equipo de ventas</h1>
              <p className="mt-1 text-[15px] text-ink-2">En tu panel ves tu enlace y tu QR para compartir, quién se registró, quién pagó y cuánto has ganado.</p>
              {docente ? (
                <UnirConMiCuenta token={token} nombre={docente.nombre.split(/\s+/)[0] ?? docente.nombre} />
              ) : (
                <>
                  {sesion && <p className="mt-3 rounded-ctl bg-surface-2 px-3.5 py-2.5 text-[13.5px] text-ink-2">Tienes otra sesión abierta en este teléfono; al crear tu cuenta se cambia por la tuya.</p>}
                  <p className="mt-3 text-[14px] text-ink-2">
                    ¿Ya estudias en Pragma?{' '}
                    <Link href="/ingresar" className="font-semibold text-accent-ink hover:underline">
                      Entra con tu cuenta
                    </Link>{' '}
                    y vuelve a abrir este enlace. Con Google, usa tu mismo correo.
                  </p>
                  <BotonGoogle href={`/api/auth/google?invitacion=${token}`} error={error} />
                  <FormInvitacion token={token} />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
