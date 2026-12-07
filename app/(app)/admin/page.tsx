import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, MessageSquareText, Search} from 'lucide-react';
import {accionCambiarPlan} from '@/app/acciones';
import {requerirAdmin} from '@/lib/auth/cookies';
import {getDb} from '@/lib/db';
import {diaEc, ETAPAS, panelDocentes, resumenAdmin, temasYVideos, type Etapa, type FilaDocente} from '@/lib/admin';
import {claveRevision, todosLosComentarios} from '@/lib/revision';
import {pagosParaRevisar} from '@/lib/pagos';
import {cuando} from '@/components/referidos';
import {field} from '@/components/ui';
import {CrearDocente} from './crear-docente';
import {Videos} from './videos';
import {VIDEOS_ACTIVOS} from '@/lib/videos';

export const metadata: Metadata = {title: 'Docentes'};

// El panel del administrador (boceto aprobado por el dueño el 7 dic): arriba lo de hoy; luego dónde está cada docente
// (toca una etapa para filtrar) y la lista con filtros y buscador. En cada docente: si es nuevo, quién lo trajo,
// su última actividad, su recorrido (registro, diagnóstico, lección, pago) y dónde se quedó.

const VER = [
  {id: 'todos', texto: 'Todos'},
  {id: 'hoy', texto: 'Nuevos hoy'},
  {id: 'semana', texto: 'Esta semana'},
  {id: 'sin-pagar', texto: 'Sin pagar'},
  {id: 'pagaron', texto: 'Pagaron'},
] as const;
type Ver = (typeof VER)[number]['id'];

function enlace(p: {ver?: Ver; etapa?: Etapa | null; q?: string}) {
  const u = new URLSearchParams();
  if (p.ver && p.ver !== 'todos') u.set('ver', p.ver);
  if (p.etapa) u.set('etapa', p.etapa);
  if (p.q) u.set('q', p.q);
  const s = u.toString();
  return `/admin${s ? `?${s}` : ''}#docentes`;
}

export default async function Admin({searchParams}: {searchParams: Promise<{ver?: string; etapa?: string; q?: string}>}) {
  await requerirAdmin();
  const db = await getDb();
  const ahora = new Date();
  const [r, panel, temas, pendientes, pagos] = await Promise.all([resumenAdmin(db), panelDocentes(db, ahora), temasYVideos(db), todosLosComentarios(db, true), pagosParaRevisar(db)]);
  const porRevisar = pagos.filter((p) => p.estado === 'pendiente').length;
  const verRevision = Boolean(claveRevision()) || pendientes.length > 0;

  const sp = await searchParams;
  const ver: Ver = VER.find((v) => v.id === sp.ver)?.id ?? 'todos';
  const etapa = ETAPAS.find((e) => e.id === sp.etapa)?.id ?? null;
  const q = (sp.q ?? '').trim().slice(0, 80);
  const hoy = diaEc(ahora);
  const hace7 = ahora.getTime() - 7 * 86400_000;
  const filtros: Record<Ver, (d: FilaDocente) => boolean> = {
    todos: () => true,
    hoy: (d) => diaEc(d.creado) === hoy,
    semana: (d) => d.creado.getTime() >= hace7,
    'sin-pagar': (d) => d.etapa !== 'pago',
    pagaron: (d) => d.etapa === 'pago',
  };
  const buscado = q.toLowerCase();
  const lista = panel.docentes.filter((d) => filtros[ver](d) && (!etapa || d.etapa === etapa) && (!buscado || `${d.nombre} ${d.correo}`.toLowerCase().includes(buscado)));

  const deHoy = [
    {v: panel.hoy.nuevos, t: 'Nuevos hoy'},
    {v: panel.hoy.entraron, t: 'Entraron hoy'},
    {v: panel.hoy.pagaron, t: 'Pagaron hoy'},
  ];

  return (
    <div className="rise flex flex-col gap-5">
      <div>
        <h1 className="text-[30px] font-medium tracking-[-0.04em] text-ink sm:text-[36px]">Docentes</h1>
        <p className="mt-1.5 text-[15.5px] text-ink-2">
          <span className="num">{r.docentes}</span> registrados. Quién es nuevo, quién entró hoy y dónde se quedó cada uno.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {deHoy.map((c) => (
          <div key={c.t} className="card p-4 sm:p-5">
            <p className="num text-[30px] leading-none font-semibold tracking-[-0.03em] text-ink">{c.v}</p>
            <p className="mt-1.5 text-[13.5px] text-ink-3">{c.t}</p>
          </div>
        ))}
        <Link href="/admin/pagos" className={`card group p-4 hover:bg-surface-2 sm:p-5 ${porRevisar ? 'border-accent bg-accent-soft' : ''}`}>
          <p className={`num text-[30px] leading-none font-semibold tracking-[-0.03em] ${porRevisar ? 'text-accent-ink' : 'text-ink'}`}>{porRevisar}</p>
          <p className="mt-1.5 flex items-center gap-1 text-[13.5px] text-ink-2">
            Pagos por revisar <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </p>
        </Link>
      </div>

      <section className="card p-4 sm:p-5" aria-labelledby="etapas">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="etapas" className="text-[16px] font-semibold text-ink">
            Dónde está cada uno
          </h2>
          <p className="text-[13px] text-ink-3">Toca una etapa para ver quiénes son</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {ETAPAS.map((e, i) => {
            const activa = etapa === e.id;
            return (
              <Link
                key={e.id}
                href={enlace({ver, etapa: activa ? null : e.id, q})}
                scroll={false}
                aria-current={activa ? 'true' : undefined}
                className={`rounded-ctl border px-3 py-2.5 transition-colors ${i === ETAPAS.length - 1 ? 'col-span-2 sm:col-span-1' : ''} ${activa ? 'border-accent bg-accent-soft' : 'border-line hover:bg-surface-2'}`}
              >
                <span className={`num block text-[22px] leading-none font-semibold ${activa ? 'text-accent-ink' : e.id === 'pago' ? 'text-ok' : 'text-ink'}`}>{panel.etapas[e.id]}</span>
                <span className="mt-1 block text-[13px] leading-tight text-ink-2">{e.texto}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="docentes" className="card scroll-mt-4 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:p-5">
          <nav className="flex flex-wrap gap-1.5" aria-label="Filtrar docentes">
            {VER.map((v) => (
              <Link
                key={v.id}
                href={enlace({ver: v.id, etapa, q})}
                scroll={false}
                aria-current={ver === v.id ? 'page' : undefined}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] font-semibold transition-colors ${ver === v.id ? 'bg-accent text-on-accent' : 'border border-line text-ink-2 hover:bg-surface-2'}`}
              >
                {v.texto} <span className="num opacity-80">{panel.docentes.filter(filtros[v.id]).length}</span>
              </Link>
            ))}
          </nav>
          <form action="/admin" className="flex min-w-0 gap-2">
            {ver !== 'todos' && <input type="hidden" name="ver" value={ver} />}
            {etapa && <input type="hidden" name="etapa" value={etapa} />}
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Buscar por nombre o correo</span>
              <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3" />
              <input name="q" defaultValue={q} placeholder="Buscar por nombre o correo" className={`${field} h-10 pl-10 text-[14.5px]`} />
            </label>
            <button className="inline-flex h-10 shrink-0 items-center rounded-full border border-line px-4 text-[14px] font-semibold text-ink hover:bg-surface-2">Buscar</button>
          </form>
          {(etapa || q) && (
            <p className="text-[13.5px] text-ink-2">
              {lista.length} {lista.length === 1 ? 'docente' : 'docentes'}
              {etapa && ` · ${ETAPAS.find((e) => e.id === etapa)!.texto.toLowerCase()}`}
              {q && ` · «${q}»`} ·{' '}
              <Link href={enlace({ver})} scroll={false} className="font-semibold text-accent-ink hover:underline">
                Quitar filtros
              </Link>
            </p>
          )}
        </div>
        {lista.length === 0 ? (
          <p className="px-5 py-6 text-[14.5px] text-ink-3">{panel.docentes.length === 0 ? 'Aún no hay docentes.' : 'Nadie coincide con este filtro.'}</p>
        ) : (
          <ul className="divide-y divide-line">
            {lista.map((d) => (
              <Fila key={d.id} d={d} hoy={hoy} ahora={ahora} />
            ))}
          </ul>
        )}
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="text-[17px] font-semibold text-ink">Temas que más se fallan</h2>
          {r.masFallados.length === 0 ? (
            <p className="mt-2 text-[14px] text-ink-3">Aparecen cuando los docentes empiecen a responder.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {r.masFallados.map((t) => (
                <li key={t.temaId} className="flex items-center justify-between gap-3 text-[14px]">
                  <span className="min-w-0 truncate text-ink">{t.tema}</span>
                  <span className="num shrink-0 font-semibold text-bad">{t.error} % mal</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <div className="flex flex-col gap-5">
          <section className="card p-5">
            <h2 className="text-[17px] font-semibold text-ink">Crear cuenta de docente</h2>
            <CrearDocente />
          </section>
          {verRevision && (
            <Link href="/admin/revision" className="card flex items-center gap-4 p-4 hover:bg-surface-2 sm:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <MessageSquareText size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-semibold text-ink">Comentarios de revisión</span>
                <span className="text-[13.5px] text-ink-2">
                  <span className="num">{pendientes.length}</span> pendientes · el enlace para el revisor está aquí
                </span>
              </span>
            </Link>
          )}
        </div>
      </div>

      {VIDEOS_ACTIVOS && (
        <section className="card p-5 sm:p-6">
          <h2 className="text-[17px] font-semibold text-ink">Videos de los temas</h2>
          <p className="mt-1 text-[14px] text-ink-3">Sube el video de cada tema (MP4 de NotebookLM, hasta 600 MB). Los docentes lo ven al abrir el tema.</p>
          <Videos temas={temas.map((t) => ({...t, videoUrl: t.videoUrl ?? null, videoTitulo: t.videoTitulo ?? null}))} />
        </section>
      )}
    </div>
  );
}

const SE_QUEDO: Record<Exclude<Etapa, 'pago'>, string> = {
  registro: 'se registró y no hizo el diagnóstico',
  diagnostico: 'terminó el diagnóstico',
  leccion: 'probó su lección gratis',
  comprobante: 'mandó su comprobante: revísalo en Pagos',
};

/** Un docente: quién es, si es nuevo, quién lo trajo, cuándo entró, su recorrido y dónde se quedó. */
function Fila({d, hoy, ahora}: {d: FilaDocente; hoy: string; ahora: Date}) {
  const nuevo = diaEc(d.creado) === hoy;
  const paradas = [
    {t: 'Registro', si: true},
    {t: d.preparacion !== null ? `Diagnóstico ${d.preparacion} %` : 'Diagnóstico', si: d.diagnosticoEn !== null},
    {t: 'Lección', si: d.etapa === 'leccion' || d.lecciones > 0},
    {t: 'Pago', si: d.etapa === 'pago', medio: d.etapa === 'comprobante'},
  ];
  return (
    <li className="flex flex-col gap-2 px-4 py-3.5 sm:px-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="min-w-0 truncate text-[15px] font-semibold text-ink">{d.nombre}</span>
            {nuevo && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[12px] font-semibold text-accent-ink">Nuevo hoy</span>}
            {d.etapa === 'comprobante' && <span className="rounded-full bg-wip-soft px-2 py-0.5 text-[12px] font-semibold text-wip">Pago por revisar</span>}
            {d.etapa === 'pago' && (
              <span className={`rounded-full px-2 py-0.5 text-[12px] font-semibold ${d.pagoEn ? 'bg-ok-soft text-ok' : 'bg-surface-2 text-ink-2'}`}>{d.pagoEn ? 'Pagó' : 'Activado a mano'}</span>
            )}
          </p>
          <p className="truncate text-[13px] text-ink-3">{d.correo}</p>
          <p className="text-[13px] text-ink-2">
            {d.especialidad ?? 'Sin curso elegido'} ·{' '}
            {d.trajo ? (d.trajo.tipo === 'pragma' ? `vino por ${d.trajo.nombre}` : `vino con ${d.trajo.nombre} (${d.trajo.tipo === 'vendedor' ? 'vendedor' : 'docente'})`) : 'llegó por su cuenta'}
          </p>
        </div>
        <div className="num shrink-0 text-right text-[12.5px] leading-snug text-ink-3">
          <p className="font-medium text-ink-2">Activo {cuando(d.ultimaActividad, ahora)}</p>
          <p>Registro {cuando(d.creado, ahora)}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="flex flex-wrap items-center gap-y-1" aria-label={`Recorrido: ${paradas.filter((p) => p.si).map((p) => p.t).join(', ')}`}>
          {paradas.map((p, i) => (
            <span key={p.t} className="flex items-center">
              {i > 0 && <span className={`mx-1 h-[2px] w-3 rounded-full ${p.si ? 'bg-accent' : 'bg-line-2'}`} />}
              <span className={`flex items-center gap-1 text-[12.5px] ${p.si ? 'text-ink-2' : 'text-ink-3'}`}>
                <span className={`h-2.5 w-2.5 rounded-full border-2 ${p.si ? 'border-accent bg-accent' : p.medio ? 'border-wip bg-wip-soft' : 'border-line-2 bg-surface'}`} />
                {p.t}
              </span>
            </span>
          ))}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-[13.5px] text-ink">
          {d.etapa === 'pago' ? (
            <>
              Estudiando: <span className="num">{d.lecciones}</span> {d.lecciones === 1 ? 'lección' : 'lecciones'}
              {d.preparacion !== null && (
                <>
                  {' '}
                  · preparación <span className="num">{d.preparacion} %</span>
                </>
              )}
            </>
          ) : (
            <>Se quedó en: {SE_QUEDO[d.etapa]}</>
          )}
        </p>
        <form action={accionCambiarPlan.bind(null, d.id, d.plan === 'gratis' ? 'completo' : 'gratis')}>
          <button className="text-[12.5px] font-semibold text-ink-3 hover:text-accent-ink hover:underline">{d.plan === 'gratis' ? 'Activar a mano' : 'Pasar a gratis'}</button>
        </form>
      </div>
    </li>
  );
}
