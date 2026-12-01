'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {Check, CircleHelp, Layers, RotateCcw, WifiOff, X} from 'lucide-react';
import {accionCalificarTarjeta} from '@/app/acciones';
import {BotonIniciar} from '@/components/boton-iniciar';
import type {TarjetaUI} from '@/lib/tarjetas';

// El mazo de tarjetas: la pregunta al frente; el docente intenta recordar, voltea y dice si la sabía.
// Las que le costaron vuelven en su Repaso desde mañana (lib/tarjetas.ts). Una tarjeta a la vez, como la lección.
// A prueba de lo que pasa en un teléfono real:
// - doble toque: cada tarjeta se califica una sola vez (y el servidor también lo ignora si llega dos veces);
// - sin conexión: la respuesta queda en cola, se reintenta sola al volver la red y se puede reintentar a mano;
// - salir con respuestas sin guardar: el navegador pregunta antes de cerrar;
// - recargar: retoma en la tarjeta donde iba (si el mazo es el mismo).

type Pendiente = {id: string; sabia: boolean};
type Guardado = {firma: string; i: number; costaron: number};

export function Mazo({
  tarjetas,
  titulo,
  clave,
  volver,
  pruebaTema,
}: {
  tarjetas: TarjetaUI[];
  titulo: string;
  /** Para retomar donde quedó al recargar; null si no se retoma (el repaso del día cambia solo). */
  clave: string | null;
  volver: {href: string; texto: string};
  /** En el mazo de un tema: al terminar, la prueba de ese tema es el paso siguiente. */
  pruebaTema?: string;
}) {
  const total = tarjetas.length;
  const firma = tarjetas.map((t) => t.id).join(',');
  const [i, setI] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const [costaron, setCostaron] = useState(0);
  const [cola, setCola] = useState<Pendiente[]>([]);
  const [enviando, setEnviando] = useState(false);
  /** Tras un fallo de red se espera: vuelve a intentar al recuperar la conexión, a los 15 s o a mano. */
  const [pausada, setPausada] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const calificada = useRef(-1);
  const fin = i >= total;
  const t = tarjetas[Math.min(i, total - 1)];
  const variosTemas = new Set(tarjetas.map((x) => x.tema)).size > 1;

  // Retomar donde iba.
  useEffect(() => {
    if (!clave) return;
    try {
      const g = JSON.parse(localStorage.getItem(clave) ?? 'null') as Guardado | null;
      if (g && g.firma === firma && g.i > 0 && g.i < total) {
        setI(g.i);
        setCostaron(g.costaron);
        calificada.current = g.i - 1;
      }
    } catch {}
  }, [clave, firma, total]);
  useEffect(() => {
    if (!clave) return;
    try {
      if (fin) localStorage.removeItem(clave);
      else localStorage.setItem(clave, JSON.stringify({firma, i, costaron} satisfies Guardado));
    } catch {}
  }, [clave, firma, i, costaron, fin]);

  // Enviar la cola de respuestas, de a una y en orden. Lo que falla por la red se queda para reintentar.
  const enviar = useCallback(async (lista: Pendiente[]) => {
    setEnviando(true);
    const quedan: Pendiente[] = [];
    let sinRed = false;
    for (const p of lista) {
      if (sinRed) {
        quedan.push(p);
        continue;
      }
      try {
        const r = await accionCalificarTarjeta(p.id, p.sabia);
        // Una tarjeta que ya no existe (el contenido cambió) no tiene nada que guardar.
        if ('error' in r && r.codigo !== 'no-encontrado') setAviso(r.error);
      } catch {
        sinRed = true;
        quedan.push(p);
      }
    }
    setCola((c) => [...quedan, ...c.filter((x) => !lista.includes(x))]);
    if (sinRed) setPausada(true);
    setEnviando(false);
  }, []);

  useEffect(() => {
    if (!cola.length || enviando || pausada) return;
    if (!navigator.onLine) {
      setPausada(true);
      return;
    }
    void enviar(cola);
  }, [cola, enviando, pausada, enviar]);

  // En pausa: se reintenta al volver la conexión o a los 15 segundos.
  useEffect(() => {
    if (!pausada) return;
    const seguir = () => setPausada(false);
    const reloj = window.setTimeout(seguir, 15_000);
    window.addEventListener('online', seguir);
    return () => {
      window.clearTimeout(reloj);
      window.removeEventListener('online', seguir);
    };
  }, [pausada]);

  // Si quedan respuestas sin guardar, el navegador pregunta antes de salir.
  useEffect(() => {
    if (!cola.length) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [cola.length]);

  function calificar(sabia: boolean) {
    if (fin || calificada.current >= i) return; // doble toque: esta tarjeta ya se calificó
    calificada.current = i;
    setCola((c) => [...c, {id: t.id, sabia}]);
    if (!sabia) setCostaron((n) => n + 1);
    setVolteada(false);
    setI((n) => n + 1);
    window.scrollTo({top: 0});
  }

  function repetir() {
    calificada.current = -1;
    setI(0);
    setCostaron(0);
    setVolteada(false);
  }

  const sinGuardar = cola.length > 0 && pausada;

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center gap-3 px-3 sm:gap-4 sm:px-6">
          <Link href={volver.href} aria-label={volver.texto} className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-line text-ink-2 hover:bg-surface-2">
            <X size={19} />
          </Link>
          <p className="hidden max-w-[260px] truncate text-[15px] font-semibold text-ink md:block">{titulo}</p>
          <div className="flex min-w-0 flex-1 gap-1" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(i, total)} aria-label="Tarjetas repasadas">
            {tarjetas.map((x, n) => (
              <span key={x.id} className={`h-2 flex-1 rounded-full transition-colors ${n < i ? 'bg-accent' : n === i ? 'bg-accent/60' : 'bg-line-2'}`} />
            ))}
          </div>
        </div>
      </header>

      {/* El mazo se centra en el alto que queda entre la barra de arriba y los botones de abajo: sin hueco al final. */}
      <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-4 pt-6 pb-32 sm:px-6">
        {sinGuardar && (
          <div role="status" className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[14px] border border-line bg-surface-2 px-4 py-3 text-[14px] text-ink-2">
            <WifiOff size={17} className="shrink-0 text-ink-3" />
            <span className="min-w-0 flex-1">
              {cola.length === 1 ? 'Una respuesta no se guardó' : `${cola.length} respuestas no se guardaron`} por la conexión. Se reintentan solas.
            </span>
            <button type="button" onClick={() => setPausada(false)} className="font-semibold text-accent-ink hover:underline">
              Reintentar ahora
            </button>
          </div>
        )}
        {aviso && <p className="mb-5 rounded-[14px] bg-bad-soft px-4 py-3 text-[14px] text-bad">{aviso}</p>}

        {!fin ? (
          <div key={t.id} className="rise">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-accent-soft px-3 text-[13px] font-semibold text-accent-ink">
              <Layers size={14} /> Repasa las ideas clave
            </span>
            <h1 className="mt-3 text-[28px] leading-tight font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[34px]">{variosTemas ? t.tema : titulo}</h1>

            {/* Frente blanco (la pregunta) y reverso naranja lleno (la respuesta): se distinguen de un vistazo. */}
            <button
              type="button"
              onClick={() => setVolteada((v) => !v)}
              aria-label={volteada ? 'Ver de nuevo la pregunta' : 'Voltear para ver la respuesta'}
              className="group mt-8 grid w-full rounded-[24px] text-left perspective-distant"
            >
              <span className={`grid transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] transform-3d motion-reduce:transition-none ${volteada ? 'rotate-y-180' : ''}`}>
                <span
                  aria-hidden={volteada}
                  className="flex min-h-[min(52dvh,440px)] flex-col gap-6 rounded-[24px] border border-line bg-surface p-6 shadow-card [overflow-wrap:anywhere] backface-hidden [grid-area:1/1] group-hover:border-accent sm:p-8"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-[13px] font-semibold text-ink-2 ring-1 ring-line">
                      <CircleHelp size={14} /> Pregunta
                    </span>
                    <span className="num shrink-0 text-[13.5px] text-ink-3">
                      {i + 1} de {total}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col justify-center gap-2">
                    <span className="text-[14px] font-semibold text-ink-3">{t.contexto}</span>
                    <span className="text-[24px] leading-snug font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">{t.frente}</span>
                  </span>
                  <span className="flex flex-col gap-3">
                    {t.reverso.some((r) => r.etiqueta) && (
                      <span className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-ink-2">
                        Recuerda:
                        {t.reverso.map((r) => (
                          <span key={r.etiqueta} className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-semibold text-ink">
                            {r.etiqueta}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="flex items-center gap-2 text-[14px] font-semibold text-accent-ink">
                      <RotateCcw size={16} /> Piénsalo y toca para voltear
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden={!volteada}
                  className="flex min-h-[min(52dvh,440px)] rotate-y-180 flex-col gap-6 rounded-[24px] bg-[linear-gradient(135deg,#b52a07_0%,#dc3a0c_100%)] p-6 text-white shadow-card [overflow-wrap:anywhere] backface-hidden [grid-area:1/1] sm:p-8"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-white/20 px-3 text-[13px] font-semibold">
                      <Check size={14} strokeWidth={3} /> Respuesta
                    </span>
                    <span className="num shrink-0 text-[13.5px] text-white/85">
                      {i + 1} de {total}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col justify-center gap-4">
                    <span className="text-[14px] font-semibold text-white/85">{t.frente}</span>
                    {t.reverso.map((r, k) => (
                      <span key={k} className="block">
                        {r.etiqueta && <span className="block text-[13.5px] font-semibold text-white/80">{r.etiqueta}</span>}
                        <span className="mt-0.5 block text-[20px] leading-snug font-semibold tracking-[-0.015em] sm:text-[22px]">{r.texto}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          </div>
        ) : (
          <div className="rise">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-accent-soft px-3 text-[13px] font-semibold text-accent-ink">
              <Layers size={14} /> Mazo terminado
            </span>
            <div className="mt-5 rounded-[22px] bg-accent-soft p-6 sm:p-8">
              <p className="num text-[48px] leading-none font-semibold tracking-[-0.03em] text-ink">
                {total - costaron} de {total}
              </p>
              <p className="mt-3 text-[18px] font-semibold text-ink">Las sabías sin mirar.</p>
              <p className="mt-1 text-[15.5px] leading-relaxed text-ink-2">
                {costaron === 0
                  ? 'Muy bien: ninguna vuelve a tu Repaso.'
                  : costaron === 1
                    ? 'La que te costó vuelve en tu Repaso desde mañana.'
                    : `Las ${costaron} que te costaron vuelven en tu Repaso desde mañana.`}
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
              {pruebaTema ? (
                <BotonIniciar tipo="prueba-tema" referencia={pruebaTema} texto="Hacer la prueba del tema" className="!rounded-full px-6" />
              ) : (
                <Link href={volver.href} className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-[15px] font-semibold text-white">
                  {volver.texto}
                </Link>
              )}
              <button type="button" onClick={repetir} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line px-5 text-[15px] font-semibold text-ink hover:bg-surface-2">
                <RotateCcw size={17} /> Repasar otra vez
              </button>
            </div>
            {pruebaTema && (
              <Link href={volver.href} className="mt-4 inline-flex text-[14px] font-semibold text-ink-3 hover:text-ink">
                {volver.texto}
              </Link>
            )}
          </div>
        )}
      </main>

      {!fin && (
        <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
          <div className="mx-auto max-w-[640px] px-4 py-3.5 sm:px-6">
            {volteada ? (
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => calificar(false)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface text-[15px] font-semibold text-bad hover:bg-bad-soft active:translate-y-px">
                  <RotateCcw size={17} /> Me costó
                </button>
                <button type="button" onClick={() => calificar(true)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[15px] font-semibold text-white active:translate-y-px">
                  <Check size={18} /> La sabía
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setVolteada(true)} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-[15px] font-semibold text-white active:translate-y-px">
                <RotateCcw size={17} /> Voltear la tarjeta
              </button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
