import type {Metadata} from 'next';
import Link from 'next/link';
import {CheckCircle2} from 'lucide-react';
import {requerirDocente} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {ErrorAcademia} from '@/lib/intentos';
import {tarjetasPendientes} from '@/lib/tarjetas';
import {precioDe, textoPrecio} from '@/lib/pagos';
import {AccesoCompleto} from '@/components/acceso-completo';
import {Mazo} from '@/components/tarjetas/mazo';

export const metadata: Metadata = {title: 'Tarjetas por repasar'};

// Las tarjetas que le costaron y que hoy vuelven (de cualquier tema).

export default async function TarjetasDelRepaso() {
  const u = await requerirDocente();
  const db = await getDb();
  let mazo;
  try {
    mazo = await tarjetasPendientes(db, u.id, new Date());
  } catch (e) {
    if (!(e instanceof ErrorAcademia) || e.codigo !== 'bloqueado') throw e;
    return (
      <div className="px-4">
        <AccesoCompleto volver={{href: '/repaso', texto: 'Volver al repaso'}} texto="Las tarjetas de repaso son del acceso completo" precio={textoPrecio(await precioDe(db, u.id))} />
      </div>
    );
  }
  if (!mazo.length) {
    return (
      <div className="rise mx-auto flex min-h-dvh max-w-[520px] flex-col items-center justify-center gap-4 px-4 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-ok-soft text-ok">
          <CheckCircle2 size={30} />
        </span>
        <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-ink">No tienes tarjetas por repasar hoy</h1>
        <p className="text-[15.5px] text-ink-2">Las que marques «Me costó» en el mazo de un tema vuelven aquí desde el día siguiente.</p>
        <Link href="/repaso" className="mt-2 inline-flex h-12 items-center rounded-full bg-accent px-6 text-[15px] font-semibold text-white">
          Volver al repaso
        </Link>
      </div>
    );
  }
  return <Mazo tarjetas={mazo} titulo="Tarjetas por repasar" clave={null} volver={{href: '/repaso', texto: 'Volver al repaso'}} />;
}
