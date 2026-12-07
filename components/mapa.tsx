'use client';

import {useMemo, useState} from 'react';
import Link from 'next/link';
import {ChevronRight, Lightbulb, Network, X} from 'lucide-react';
import {mezclaFija, type Mapa} from '@/contenido/actividades';
import {BotonIniciar} from '@/components/boton-iniciar';

// El mapa del tema (sale de sus lecciones: contenido/actividades.ts). Va de arriba hacia abajo para que nunca
// se salga del teléfono. «Para ver», arriba de la página del tema; «para completar», antes de la prueba.

/** El tema completo: el centro, una rama por lección y, al abrirla, sus ideas y lo clave. */
export function MapaVer({tema, mapa}: {tema: string; mapa: Mapa}) {
  const [abiertas, setAbiertas] = useState<Set<number>>(new Set());
  const todas = abiertas.size === mapa.ramas.length;
  const alternar = (r: number) =>
    setAbiertas((a) => {
      const b = new Set(a);
      if (b.has(r)) b.delete(r);
      else b.add(r);
      return b;
    });
  return (
    <section className="card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-[18px] font-semibold text-ink">
          <Network size={20} className="text-accent" /> Mira el tema completo
        </h2>
        <button type="button" onClick={() => setAbiertas(todas ? new Set() : new Set(mapa.ramas.map((_, r) => r)))} className="min-h-10 shrink-0 text-[14px] font-semibold text-accent-ink hover:underline">
          {todas ? 'Cerrar todo' : 'Abrir todo'}
        </button>
      </div>
      <div className="mt-4 rounded-[14px] bg-accent px-4 py-3 text-[16px] font-semibold text-white">{tema}</div>
      <ol className="mt-2 flex flex-col gap-2 pl-4">
        {mapa.ramas.map((r, k) => {
          const abierta = abiertas.has(k);
          return (
            <li key={r.leccionId} className="relative">
              <span aria-hidden className="absolute -top-2 -left-4 h-[34px] w-3.5 rounded-bl-[8px] border-b-2 border-l-2 border-line" />
              <div className="overflow-hidden rounded-[14px] border border-line bg-surface">
                <button type="button" onClick={() => alternar(k)} aria-expanded={abierta} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-surface-2">
                  <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-[13px] font-semibold text-accent-ink">{k + 1}</span>
                  <span className="min-w-0 flex-1 text-[15.5px] font-semibold text-ink">{r.titulo}</span>
                  <ChevronRight size={18} className={`shrink-0 text-ink-3 transition-transform duration-200 ${abierta ? 'rotate-90' : ''}`} />
                </button>
                {abierta && (
                  <div className="subir flex flex-col gap-3 border-t border-line px-4 py-3.5">
                    {r.ideas.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {r.ideas.map((idea) => (
                          <span key={idea} className="rounded-full bg-surface-2 px-3 py-1 text-[13.5px] font-medium text-ink ring-1 ring-line">
                            {idea}
                          </span>
                        ))}
                      </div>
                    )}
                    {r.clave && (
                      <p className="flex gap-2 rounded-[12px] bg-accent-soft px-3.5 py-3 text-[14.5px] leading-relaxed text-ink">
                        <Lightbulb size={17} className="mt-0.5 shrink-0 text-accent" /> {r.clave}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** El mismo mapa con huecos: el docente pone cada término en la explicación que le corresponde. */
export function MapaCompletar({temaId, tema, mapa}: {temaId: string; tema: string; mapa: Mapa}) {
  const banco = useMemo(() => mezclaFija(mapa.huecos.map((_, i) => i)), [mapa.huecos]);
  const [llenos, setLlenos] = useState<Set<number>>(new Set());
  const [hueco, setHueco] = useState<number | null>(null);
  const [palabra, setPalabra] = useState<number | null>(null);
  const [error, setError] = useState<{texto: string; n: number; hueco: number} | null>(null);
  const listo = llenos.size === mapa.huecos.length;

  function probar(h: number, p: number) {
    if (llenos.has(h) || llenos.has(p)) return; // doble toque
    if (h === p) {
      setLlenos((x) => new Set(x).add(h));
      setError(null);
    } else {
      setError((e) => ({texto: `«${mapa.huecos[p].respuesta}» no va ahí. Lee otra vez la explicación.`, n: (e?.n ?? 0) + 1, hueco: h}));
    }
    setHueco(null);
    setPalabra(null);
  }
  const tocarHueco = (h: number) => (palabra !== null ? probar(h, palabra) : setHueco(hueco === h ? null : h));
  const tocarPalabra = (p: number) => (hueco !== null ? probar(hueco, p) : setPalabra(palabra === p ? null : p));

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center gap-3 px-3 sm:px-6">
          <Link href={`/curso/${temaId}`} aria-label="Volver al tema" className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-line text-ink-2 hover:bg-surface-2">
            <X size={19} />
          </Link>
          <p className="min-w-0 truncate text-[15px] font-semibold text-ink">{tema}</p>
          <span className="num ml-auto shrink-0 text-[13.5px] font-semibold text-ink-2">
            {llenos.size} de {mapa.huecos.length}
          </span>
        </div>
      </header>

      <main className={`mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center px-4 pt-6 sm:px-6 ${listo ? 'pb-10' : 'pb-44'}`}>
        <span className="inline-flex h-7 items-center gap-1.5 self-start rounded-full bg-accent-soft px-3 text-[13px] font-semibold text-accent-ink">
          <Network size={14} /> Completa el mapa del tema
        </span>
        <h1 className="mt-3 text-[28px] leading-tight font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[34px]">{tema}</h1>
        <p className="mt-2 text-[16px] text-ink-2">Toca un espacio vacío y luego el término que le corresponde.</p>

        <div className="mt-7 rounded-[14px] bg-accent px-4 py-3 text-[16px] font-semibold text-white">{tema}</div>
        <ol className="mt-2 flex flex-col gap-2 pl-4">
          {mapa.ramas.map((r, k) => {
            const suyos = mapa.huecos.map((h, i) => ({...h, i})).filter((h) => h.rama === k);
            return (
              <li key={r.leccionId} className="relative">
                <span aria-hidden className="absolute -top-2 -left-4 h-[34px] w-3.5 rounded-bl-[8px] border-b-2 border-l-2 border-line" />
                <div className="rounded-[14px] border border-line bg-surface">
                  <p className="flex items-center gap-3 px-4 py-3 text-[15.5px] font-semibold text-ink">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-[13px] font-semibold text-accent-ink">{k + 1}</span>
                    {r.titulo}
                  </p>
                  {suyos.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-line px-4 py-3.5">
                      {suyos.map((h) => {
                        const lleno = llenos.has(h.i);
                        const elegido = hueco === h.i;
                        return (
                          <button
                            key={`${h.i}-${error?.hueco === h.i ? error.n : 0}`}
                            type="button"
                            disabled={lleno}
                            onClick={() => tocarHueco(h.i)}
                            className={`flex flex-col items-start gap-1.5 rounded-[12px] px-3.5 py-3 text-left transition-colors ${
                              lleno ? 'bg-ok-soft' : elegido ? 'bg-accent-soft ring-2 ring-accent' : 'bg-surface-2 ring-1 ring-line hover:ring-accent'
                            } ${error?.hueco === h.i ? 'sacudir' : ''}`}
                          >
                            <span
                              className={`inline-flex min-h-[30px] items-center rounded-[8px] px-3 text-[14.5px] font-semibold ${
                                lleno ? 'bg-ok text-white' : 'border-[1.5px] border-dashed border-accent text-accent-ink'
                              }`}
                            >
                              {lleno ? h.respuesta : elegido ? 'Ahora toca el término' : '¿Qué término es?'}
                            </span>
                            <span className="text-[15px] leading-snug text-ink">{h.pista}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {error && !listo && (
          <p aria-live="polite" className="subir mt-4 rounded-[14px] bg-bad-soft px-4 py-3 text-[15px] font-medium text-bad">
            {error.texto}
          </p>
        )}
        {listo && (
          <div className="subir mt-6 rounded-[20px] bg-ok-soft p-5 sm:p-6">
            <p className="text-[18px] font-semibold text-ok">¡Mapa completo!</p>
            <p className="mt-1 text-[15px] text-ink-2">Ya tienes el tema entero a la vista. Lo siguiente es la prueba.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BotonIniciar tipo="prueba-tema" referencia={temaId} texto="Hacer la prueba del tema" className="!rounded-full px-6" />
              <Link href={`/curso/${temaId}`} className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface px-5 text-[15px] font-semibold text-ink">
                Volver al tema
              </Link>
            </div>
          </div>
        )}
      </main>

      {!listo && (
        <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
          <div className="mx-auto flex max-w-[680px] flex-wrap gap-2 px-4 py-3.5 sm:px-6">
            {banco
              .filter((p) => !llenos.has(p))
              .map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => tocarPalabra(p)}
                  aria-pressed={palabra === p}
                  className={`min-h-[44px] rounded-[12px] border px-3.5 text-[15px] font-semibold transition-colors ${
                    palabra === p ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line bg-surface text-ink hover:border-accent'
                  }`}
                >
                  {mapa.huecos[p].respuesta}
                </button>
              ))}
          </div>
        </footer>
      )}
    </div>
  );
}
