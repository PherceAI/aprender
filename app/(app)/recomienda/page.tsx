import type {Metadata} from 'next';
import Link from 'next/link';
import {Gift, Lock} from 'lucide-react';
import {requerirDocente} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {PRECIO_CENTAVOS, precioTexto} from '@/lib/pagos';
import {COMISION_DOCENTE, dolares, referidorDeDocente, resumenReferidor} from '@/lib/referidos';
import {CifrasReferidos, ListaRecomendados, TarjetaEnlace} from '@/components/referidos';
import {btn} from '@/components/ui';
import {FormCobro} from './cobro';

export const metadata: Metadata = {title: 'Recomienda y gana'};

// El docente con acceso completo recomienda Pragma a sus colegas y gana por cada uno que paga.

const colegasParaRecuperar = Math.ceil(PRECIO_CENTAVOS / COMISION_DOCENTE);

const REGLAS = [
  `Ganas ${dolares(COMISION_DOCENTE)} por cada colega que pague el acceso completo con tu enlace o tu código.`,
  'Tu colega paga el precio normal, y se cuenta solo cuando su pago queda confirmado.',
  'Vale la primera recomendación: si tu colega ya llegó con otro enlace, ese no cambia.',
  'Te pagamos cada semana por Deuna o transferencia, a los datos que dejes aquí abajo.',
];

export default async function Recomienda() {
  const u = await requerirDocente();
  const db = await getDb();
  const referidor = await referidorDeDocente(db, u.id);

  const encabezado = (
    <div>
      <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[36px]">Recomienda y gana</h1>
      <p className="mt-1.5 text-[16px] text-ink-2">
        {dolares(COMISION_DOCENTE)} por cada colega que pague. Con {colegasParaRecuperar} colegas recuperas los {precioTexto()} que pagaste.
      </p>
    </div>
  );

  if (!referidor) {
    return (
      <div className="rise mx-auto flex max-w-[720px] flex-col gap-5">
        {encabezado}
        <section className="card flex flex-col items-start gap-4 p-5 sm:flex-row sm:p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Lock size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[17px] font-semibold text-ink">Tu enlace se abre con el acceso completo</h2>
            <p className="mt-1 text-[15px] text-ink-2">Cuando tengas todo Pragma abierto, aquí aparece tu enlace personal para compartir con tus colegas.</p>
            <Link href="/acceso" className={`${btn.primary} mt-4`}>
              Ver el acceso completo · {precioTexto()}
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const {cifras, recomendados} = await resumenReferidor(db, referidor.id);
  return (
    <div className="rise mx-auto flex max-w-[920px] flex-col gap-5">
      {encabezado}
      <TarjetaEnlace referidor={referidor} />
      <CifrasReferidos cifras={cifras} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <ListaRecomendados recomendados={recomendados} vacio="Todavía nadie entró con tu enlace. Compártelo con los colegas de tu institución." />
        <section className="card h-fit p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[17px] font-semibold text-ink">
            <Gift size={18} className="text-accent" /> Cómo funciona
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5">
            {REGLAS.map((r) => (
              <li key={r} className="flex gap-2.5 text-[14.5px] text-ink-2">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-4">
            <h3 className="text-[15px] font-semibold text-ink">¿Dónde te pagamos?</h3>
            <FormCobro cobro={referidor.cobro} />
          </div>
        </section>
      </div>
    </div>
  );
}
