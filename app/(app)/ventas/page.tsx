import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {eq} from 'drizzle-orm';
import {requerirUsuario, sesionActual} from '@/lib/auth/cookies';
import {INICIO_DE} from '@/lib/auth/sesion';
import {getDb} from '@/lib/db';
import {usuarios} from '@/lib/db/schema';
import {precioConCodigoTexto, precioTexto} from '@/lib/pagos';
import {datosPresentacion} from '@/lib/presentacion';
import {codigoDeDocente, COMISION_VENDEDORA, referidorDeUsuario, resumenReferidor} from '@/lib/referidos';
import {vendedorDeUsuario} from '@/lib/vendedoras';
import {AccionesVisita, HeroSaldo, ListaDocentes, MaterialApoyo, Novedades, TarjetaEnlace, type FiltroDocentes} from '@/components/referidos';
import {AvisoEquipo} from '@/components/aviso-equipo';
import {laminasPresentacion} from '@/components/presentacion';
import {MarcarVisto} from '@/components/marcar-visto';
import {DatosVendedor} from './datos';

export async function generateMetadata(): Promise<Metadata> {
  const s = await sesionActual();
  const codigo = s?.rol === 'docente' ? await referidorDeUsuario(await getDb(), s.uid) : null;
  return {title: s?.rol === 'docente' && codigo?.tipo !== 'vendedor' ? 'Recomienda y gana' : 'Mis ventas', robots: {index: false, follow: false}};
}
export const dynamic = 'force-dynamic';

// El panel de quien recomienda Pragma. Dos versiones:
// - Vendedor del equipo (opción A, elegida por el dueño el 30 nov; con su cuenta de ventas o con su misma cuenta de docente).
//   Computadora: a la izquierda saldo, docentes y material; a la derecha su enlace, la visita, lo último y sus datos.
//   Teléfono: una columna (saldo, enlace, visita, lo último, docentes, material, datos).
// - Docente que ya pagó, con su código (lib/referidos.ts): «Recomienda y gana», sin demo ni presentación:
//   saldo, su código, lo último, sus colegas y sus datos; si gana $5, la invitación al equipo para ganar $10.

export default async function MisVentas({searchParams}: {searchParams: Promise<{ver?: string}>}) {
  const u = await requerirUsuario();
  const db = await getDb();
  const propio = u.rol === 'docente' ? await codigoDeDocente(db, u.id) : null;
  const v = propio?.referidor ?? (await vendedorDeUsuario(db, u.id));
  if (!v) {
    if (u.rol !== 'vendedora') redirect(INICIO_DE[u.rol]);
    return <p className="card mx-auto max-w-[640px] p-6 text-[15px] text-ink-2">Tu panel de ventas todavía no está listo. Escríbenos por WhatsApp y lo revisamos.</p>;
  }
  const {ver} = await searchParams;
  const filtro: FiltroDocentes = ver === 'pagaron' || ver === 'sin-pagar' ? ver : 'todos';
  const nombre = v.nombre.split(/\s+/)[0] ?? v.nombre;

  if (v.tipo === 'docente') {
    const gana = propio?.nivel.gana ?? COMISION_VENDEDORA;
    const {cifras, docentes, novedades} = await resumenReferidor(db, v.id, v.vistoPanel);
    return (
      <div className="rise mx-auto flex max-w-[1180px] flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        <MarcarVisto />
        <div className="contents lg:flex lg:flex-col lg:gap-5">
          <div className="order-1">
            <HeroSaldo cifras={cifras} nombre={nombre} gana={gana} />
          </div>
          <div className="order-4">
            <ListaDocentes docentes={docentes} filtro={filtro} simple />
          </div>
        </div>
        <div className="contents lg:flex lg:flex-col lg:gap-5">
          <div className="order-2">
            <TarjetaEnlace referidor={v} />
          </div>
          <div className="order-3">
            <Novedades novedades={novedades} />
          </div>
          <div className="order-5">
            <DatosVendedor contacto={v.contacto} cobro={v.cobro} />
          </div>
          {gana < COMISION_VENDEDORA && (
            <div className="order-6">
              <AvisoEquipo />
            </div>
          )}
        </div>
      </div>
    );
  }

  const [{cifras, docentes, novedades}, presentacion, [demo]] = await Promise.all([
    resumenReferidor(db, v.id, v.vistoPanel),
    datosPresentacion(db, v),
    db.select({id: usuarios.id}).from(usuarios).where(eq(usuarios.demoDe, v.id)),
  ]);
  const columna = 'contents lg:flex lg:flex-col lg:gap-5';

  return (
    <div className="rise mx-auto flex max-w-[1180px] flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
      <MarcarVisto />
      {!v.activo && (
        <p className="order-0 rounded-ctl bg-bad-soft px-4 py-3 text-[14.5px] font-medium text-bad lg:col-span-2">Tu enlace está pausado: ya no anota docentes nuevos. Lo que ganaste se te paga igual.</p>
      )}
      <div className={columna}>
        <div className="order-1">
          <HeroSaldo cifras={cifras} nombre={nombre} />
        </div>
        <div className="order-5">
          <ListaDocentes docentes={docentes} filtro={filtro} />
        </div>
        <div className="order-6">
          <MaterialApoyo portada={laminasPresentacion(presentacion)[0]} cursos={presentacion.cursos.map((c) => c.nombre)} precio={{normal: precioTexto(), conCodigo: precioConCodigoTexto()}} />
        </div>
      </div>
      <div className={columna}>
        <div className="order-2">
          <TarjetaEnlace referidor={v} />
        </div>
        <div className="order-3">
          <AccionesVisita qr={presentacion.qr} codigo={v.codigo} hayDemo={Boolean(demo)} />
        </div>
        <div className="order-4">
          <Novedades novedades={novedades} />
        </div>
        <div className="order-7">
          <DatosVendedor contacto={v.contacto} cobro={v.cobro} />
        </div>
      </div>
    </div>
  );
}
