import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {BookOpen} from 'lucide-react';
import {requerirUsuario} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {getDb} from '@/lib/db';
import {LECCIONES_GRATIS} from '@/lib/acceso';
import {ACCESO_HASTA, datosCobro, precioTexto} from '@/lib/pagos';
import {configPayphone} from '@/lib/payphone';
import {COMISION_VENDEDORA, dolares, resumenReferidor} from '@/lib/referidos';
import {vendedorDeUsuario} from '@/lib/vendedoras';
import {CifrasReferidos, ListaDocentes, TarjetaEnlace, type FiltroDocentes} from '@/components/referidos';
import {CONTENIDO} from '@/contenido';
import {DatosVendedor} from './datos';

export const metadata: Metadata = {title: 'Mis ventas', robots: {index: false, follow: false}};
export const dynamic = 'force-dynamic';

// El panel del vendedor: su saldo, su enlace con QR, cada docente que trajo (si se registró, si hizo el diagnóstico
// y si pagó) y la guía para presentar Pragma. Lo ve con su cuenta de ventas o con su misma cuenta de docente.

const CURSOS = CONTENIDO.especialidades.filter((e) => e.estado === 'activa').map((e) => e.nombre);

export default async function MisVentas({searchParams}: {searchParams: Promise<{ver?: string}>}) {
  const u = await requerirUsuario();
  const db = await getDb();
  const v = await vendedorDeUsuario(db, u.id);
  if (!v) {
    if (u.rol !== 'vendedora') redirect(INICIO_DE[u.rol]);
    return <p className="card mx-auto max-w-[640px] p-6 text-[15px] text-ink-2">Tu panel de ventas todavía no está listo. Escríbenos por WhatsApp y lo revisamos.</p>;
  }
  const {ver} = await searchParams;
  const filtro: FiltroDocentes = ver === 'pagaron' || ver === 'sin-pagar' ? ver : 'todos';
  const [{cifras, docentes}, cobro] = await Promise.all([resumenReferidor(db, v.id), datosCobro(db)]);
  const medios = [cobro.deunaQr || cobro.deunaLink ? 'Deuna' : null, cobro.cuentas ? 'transferencia' : null, configPayphone() ? 'tarjeta' : null].filter(Boolean) as string[];

  const guia = [
    `Pragma prepara a los docentes para la Evaluación del Desempeño Docente 2027 del Ineval (Dimensión 1), con diagnóstico, lecciones cortas, práctica, repaso y simulacros.`,
    `Cursos disponibles: ${CURSOS.join(' y ')}. Cada uno ya trae los Conocimientos generales (pedagógicos y digitales).`,
    `Entra gratis: diagnóstico, ${LECCIONES_GRATIS} lecciones a su elección y un simulacro.`,
    `El acceso completo cuesta ${precioTexto()}, pago único hasta ${ACCESO_HASTA}${medios.length ? `. Se paga con ${medios.join(', ').replace(/, ([^,]*)$/, ' o $1')}` : ''}.`,
    `Para que la venta sea tuya, que se registre con tu enlace o tu QR. Si ya tenía cuenta, que escriba tu código ${v.codigo} en la pantalla de pago antes de pagar.`,
    `Ganas ${dolares(COMISION_VENDEDORA)} cuando su pago queda confirmado. Registrarse gratis todavía no cuenta.`,
  ];

  return (
    <div className="rise mx-auto flex max-w-[920px] flex-col gap-5">
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.04em] text-ink sm:text-[36px]">Mis ventas</h1>
        <p className="mt-1.5 text-[16px] text-ink-2">
          Ganas {dolares(COMISION_VENDEDORA)} por cada docente que pague el acceso completo con tu enlace o tu código. Te pagamos cada semana.
        </p>
      </div>
      {!v.activo && <p className="rounded-ctl bg-bad-soft px-4 py-3 text-[14.5px] font-medium text-bad">Tu enlace está pausado: ya no anota docentes nuevos. Lo que ganaste se te paga igual.</p>}
      <CifrasReferidos cifras={cifras} />
      <TarjetaEnlace referidor={v} />
      <ListaDocentes docentes={docentes} filtro={filtro} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section className="card h-fit p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[17px] font-semibold text-ink">
            <BookOpen size={18} className="text-accent" /> Guía para presentar Pragma
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5">
            {guia.map((g) => (
              <li key={g} className="flex gap-2.5 text-[14.5px] text-ink-2">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {g}
              </li>
            ))}
          </ul>
        </section>
        <DatosVendedor contacto={v.contacto} cobro={v.cobro} />
      </div>
    </div>
  );
}
