import type {Metadata} from 'next';
import {notFound, redirect} from 'next/navigation';
import {requerirDocente} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {ErrorAcademia} from '@/lib/intentos';
import {mazoDeTema} from '@/lib/tarjetas';
import {precioDe, textoPrecio} from '@/lib/pagos';
import {AccesoCompleto} from '@/components/acceso-completo';
import {Mazo} from '@/components/tarjetas/mazo';

export const metadata: Metadata = {title: 'Tarjetas de repaso'};

// El mazo «Repasa las ideas clave» de un tema: se estudia antes de la prueba del tema.

export default async function MazoTema({params}: {params: Promise<{tema: string}>}) {
  const {tema} = await params;
  const u = await requerirDocente();
  const db = await getDb();
  let mazo;
  try {
    mazo = await mazoDeTema(db, u.id, tema);
  } catch (e) {
    if (!(e instanceof ErrorAcademia)) throw e;
    if (e.codigo === 'tema-cerrado') redirect(`/curso/${tema}`);
    if (e.codigo === 'bloqueado') {
      return (
        <div className="px-4">
          <AccesoCompleto volver={{href: `/curso/${tema}`, texto: 'Volver al tema'}} texto="Las tarjetas de repaso son del acceso completo" precio={textoPrecio(await precioDe(db, u.id))} />
        </div>
      );
    }
    notFound();
  }
  if (!mazo.length) redirect(`/curso/${tema}`);
  return <Mazo tarjetas={mazo} titulo={mazo[0].tema} clave={`mazo:${tema}`} volver={{href: `/curso/${tema}`, texto: 'Volver al tema'}} pruebaTema={tema} />;
}
