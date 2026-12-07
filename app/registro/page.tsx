import type {Metadata} from 'next';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {sesionActual} from '@/lib/auth/cookies';
import {LECCIONES_GRATIS_TEXTO} from '@/lib/acceso';
import {Aviso, Marca} from '@/components/ui';
import {FormRegistro} from './form';
import {BotonGoogle} from '@/components/boton-google';
import {BotonWhatsApp} from '@/components/whatsapp';
import {UserCheck} from 'lucide-react';
import {getDb} from '@/lib/db';
import {referidorDeCookie} from '@/lib/referido-web';
import {precioConCodigoTexto, precioTexto} from '@/lib/pagos';

export const metadata: Metadata = {title: 'Empieza gratis'};

export default async function Registro() {
  if (await sesionActual()) redirect('/inicio');
  const invito = await referidorDeCookie(await getDb());
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <BotonWhatsApp />
      <div className="rise w-full max-w-[420px]">
        <Link href="/" aria-label="Volver a la portada">
          <Marca grande />
        </Link>
        <div className="card mt-7 p-6 sm:p-7">
          {invito && (
            <p className="mb-4 inline-flex max-w-full items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[13.5px] font-semibold text-accent-ink">
              <UserCheck size={15} className="shrink-0" />
              <span className="truncate">{invito.tipo === 'pragma' ? `Viniste por ${invito.nombre}` : `Te invitó ${invito.nombre}`}: el acceso completo te cuesta {precioConCodigoTexto()} en vez de {precioTexto()}</span>
            </p>
          )}
          <h1 className="text-[24px] font-semibold tracking-[-0.035em] text-ink">Empieza gratis</h1>
          <p className="mt-1 text-[15px] text-ink-2">Haz tu diagnóstico y prueba {LECCIONES_GRATIS_TEXTO} del tema que quieras, sin pagar.</p>
          <BotonGoogle />
          <FormRegistro />
          <p className="mt-5 text-center text-[14px] text-ink-2">
            ¿Ya tienes cuenta?{' '}
            <Link href="/ingresar" className="font-semibold text-accent-ink hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
        <div className="mt-6 px-1">
          <Aviso />
        </div>
      </div>
    </div>
  );
}
