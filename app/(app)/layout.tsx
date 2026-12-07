import Link from 'next/link';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {Clock, LogOut} from 'lucide-react';
import {accionSalir} from '@/app/acciones';
import {requerirUsuario} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {planDe} from '@/lib/acceso';
import {precioDe, textoPrecio, ultimoPago} from '@/lib/pagos';
import {contarPendientes} from '@/lib/repaso';
import {contarTarjetasPendientes} from '@/lib/tarjetas';
import {enlaceFicha} from '@/lib/ficha';
import {especialidadInfo} from '@/lib/evaluacion';
import {referidorDeUsuario} from '@/lib/referidos';
import {Marca} from '@/components/ui';
import {NavInferior, type ItemNav} from '@/components/nav';
import {BarraLateral, type ItemBarra} from '@/components/barra-lateral';
import {BotonWhatsApp} from '@/components/whatsapp';
import {FranjaDemo} from '@/components/franja-demo';

// El cascarón de la plataforma: barra lateral plegable en computadora y barra inferior en el teléfono.
// El docente estudia (y tiene «Mis ventas» si es del equipo, o «Recomienda y gana» si ya pagó y tiene su código);
// el administrador ve su panel, los pagos y el equipo;
// la cuenta solo de ventas ve únicamente su panel de ventas.

const DOCENTE: ItemBarra[] = [
  {href: '/inicio', texto: 'Inicio', icono: 'inicio', grupo: 'Aprender'},
  {href: '/repaso', texto: 'Repaso', icono: 'repaso', grupo: 'Aprender'},
  {href: '/simulacro', texto: 'Simulacros', icono: 'simulacro', grupo: 'Aprender'},
  {href: '/perfil', texto: 'Mi progreso', icono: 'progreso', grupo: 'Seguimiento'},
  {href: '/evaluacion', texto: 'Tu evaluación', icono: 'evaluacion', grupo: 'Seguimiento'},
];
const VENTAS: ItemBarra = {href: '/ventas', texto: 'Mis ventas', icono: 'ventas', grupo: 'Seguimiento'};
const RECOMIENDA: ItemBarra = {href: '/ventas', texto: 'Recomienda y gana', icono: 'ventas', grupo: 'Seguimiento'};
const ADMIN: ItemBarra[] = [
  {href: '/admin', texto: 'Docentes', icono: 'admin', grupo: 'Seguimiento'},
  {href: '/admin/pagos', texto: 'Pagos', icono: 'pagos', grupo: 'Seguimiento'},
  {href: '/admin/vendedores', texto: 'Vendedores', icono: 'equipo', grupo: 'Seguimiento'},
  {href: '/admin/masterclass', texto: 'Masterclass', icono: 'masterclass', grupo: 'Seguimiento'},
];
const CORTOS: Record<string, string> = {'/curso': 'Ruta', '/simulacro': 'Simulacro', '/perfil': 'Progreso'};

function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

export default async function LayoutApp({children}: {children: React.ReactNode}) {
  const u = await requerirUsuario();
  if (u.rol === 'docente' && !u.especialidadId) redirect('/bienvenida');
  const esDocente = u.rol === 'docente';
  const db = await getDb();
  const [plan, pendientes, tarjetasHoy, vendedor, precio, pago] = esDocente
    ? await Promise.all([planDe(db, u.id), contarPendientes(db, u.id, new Date()), contarTarjetasPendientes(db, u.id, new Date()), referidorDeUsuario(db, u.id), precioDe(db, u.id), ultimoPago(db, u.id)])
    : (['completo', 0, 0, null, 0, null] as const);
  // Avisó que pagó y el administrador aún no lo revisa: en vez de «Desbloquear», que sepa que ya está en camino.
  const enRevision = plan === 'gratis' && pago?.estado === 'pendiente';
  const items = esDocente ? (vendedor ? [...DOCENTE, vendedor.tipo === 'vendedor' ? VENTAS : RECOMIENDA] : DOCENTE) : u.rol === 'vendedora' ? [{...VENTAS, grupo: 'Aprender' as const}] : ADMIN;
  // Preguntas y tarjetas que vuelven hoy (las tarjetas solo cuentan con el acceso completo).
  const insignias = {'/repaso': pendientes + (plan === 'completo' ? tarjetasHoy : 0)};
  const mini = (await cookies()).get('barra')?.value === 'mini';
  const itemsMovil: ItemNav[] = items
    .filter((i) => !esDocente || (i.href !== '/evaluacion' && i.href !== '/ventas'))
    .map((i) => ({href: i.href, texto: i.texto, corto: CORTOS[i.href], icono: i.icono}));
  const inicio = esDocente ? '/inicio' : u.rol === 'vendedora' ? '/ventas' : '/admin';

  return (
    <div id="cascaron" className="min-h-dvh bg-bg" style={{'--barra': mini ? '84px' : '264px'} as React.CSSProperties}>
      <BarraLateral
        items={items}
        insignias={insignias}
        fichaUrl={esDocente ? enlaceFicha(1, u.especialidadId) : null}
        plan={plan}
        enRevision={enRevision}
        usuario={{
          nombre: u.nombre,
          iniciales: iniciales(u.nombre),
          detalle: esDocente ? (especialidadInfo(u.especialidadId)?.nombre ?? 'Docente') : u.rol === 'vendedora' ? 'Equipo de ventas' : 'Administración',
        }}
        inicialMini={mini}
      />

      <div className="min-w-0 transition-[padding] duration-200 lg:pl-[var(--barra)]">
        {u.demoDe !== null && <FranjaDemo />}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-surface/95 px-4 backdrop-blur-md sm:px-6 lg:hidden">
          <Link href={inicio} aria-label="Ir al inicio">
            <Marca grande />
          </Link>
          {esDocente && enRevision ? (
            <Link href="/acceso" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent-soft px-4 text-[14.5px] font-semibold text-accent-ink">
              <Clock size={16} /> Pago en revisión
            </Link>
          ) : esDocente && plan === 'gratis' ? (
            <Link href="/acceso" className="inline-flex h-10 items-center rounded-full bg-accent px-4 text-[14.5px] font-semibold text-white">
              Desbloquear {textoPrecio(precio)}
            </Link>
          ) : !esDocente ? (
            <form action={accionSalir}>
              <button className="grid h-10 w-10 place-items-center rounded-ctl text-ink-3 hover:bg-surface-2 hover:text-ink" aria-label="Cerrar sesión" title="Cerrar sesión">
                <LogOut size={18} />
              </button>
            </form>
          ) : null}
        </header>
        <main className="mx-auto w-full max-w-[1320px] px-4 pt-5 pb-28 sm:px-6 lg:px-8 lg:pt-7 lg:pb-12">{children}</main>
      </div>
      <NavInferior
        items={itemsMovil}
        insignias={insignias}
        mas={
          esDocente
            ? {
                nombre: u.nombre,
                curso: especialidadInfo(u.especialidadId)?.nombre ?? null,
                gratis: plan === 'gratis',
                enRevision,
                precio: textoPrecio(precio),
                fichaUrl: enlaceFicha(1, u.especialidadId),
                ventas: vendedor ? (vendedor.tipo === 'vendedor' ? VENTAS.texto : RECOMIENDA.texto) : null,
                salir: accionSalir,
              }
            : undefined
        }
      />
      {u.rol !== 'admin' && <BotonWhatsApp sobreBarra usuario={{nombre: u.nombre, correo: u.correo}} />}
    </div>
  );
}
