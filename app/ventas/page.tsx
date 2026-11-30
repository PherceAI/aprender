import type {Metadata} from 'next';
import {LogOut} from 'lucide-react';
import {accionSalir} from '@/app/acciones';
import {requerirVendedora} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {resumenReferidor} from '@/lib/referidos';
import {vendedoraDeUsuario} from '@/lib/vendedoras';
import {PanelVendedora} from '@/components/panel-vendedora';
import {BotonWhatsApp} from '@/components/whatsapp';
import {Marca} from '@/components/ui';
import {DatosVendedora} from './datos';

export const metadata: Metadata = {title: 'Mis ventas', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// El panel de la vendedora con su cuenta: entra con Google o con su correo, como cualquier usuario de la app.

export default async function MisVentas() {
  const u = await requerirVendedora();
  const db = await getDb();
  const v = await vendedoraDeUsuario(db, u.id);
  const resumen = v ? await resumenReferidor(db, v.id) : null;

  return (
    <div className="min-h-dvh bg-bg px-4 py-6 sm:py-10">
      <BotonWhatsApp />
      <div className="rise mx-auto flex max-w-[920px] flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <Marca />
          <form action={accionSalir}>
            <button className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-[14px] font-semibold text-ink-2 hover:text-ink">
              <LogOut size={16} /> Salir
            </button>
          </form>
        </div>
        {v && resumen ? (
          <PanelVendedora v={v} cifras={resumen.cifras} recomendados={resumen.recomendados}>
            <DatosVendedora contacto={v.contacto} cobro={v.cobro} />
          </PanelVendedora>
        ) : (
          <p className="card p-6 text-[15px] text-ink-2">Tu enlace todavía no está listo. Escríbenos por WhatsApp y lo revisamos.</p>
        )}
      </div>
    </div>
  );
}
