'use client';

import {useEffect, useMemo, useState} from 'react';
import {Check, RotateCcw} from 'lucide-react';
import {mezclaFija, type Actividad} from '@/contenido/actividades';

// Las actividades de la lección (se generan del contenido: contenido/actividades.ts). Sin nota: si se equivoca,
// ve qué falló y vuelve a intentar hasta lograrlo; recién ahí se habilita «Continuar».
// En el teléfono se toca la ficha y luego su lugar (arrastrar con el dedo falla en teléfonos de gama media);
// en computadora también se puede arrastrar. La mezcla es fija (mezclaFija): la misma al recargar.

export function PantallaActividad({a, etiqueta, onListo}: {a: Actividad; etiqueta: React.ReactNode; onListo: () => void}) {
  const consigna =
    a.tipo === 'ordenar'
      ? 'Toca los elementos en orden, del primero al último.'
      : a.tipo === 'clasificar'
        ? `Toca una ficha y luego el grupo al que pertenece: ${a.grupos[0]} o ${a.grupos[1]}.`
        : 'Toca un término y luego la explicación que le corresponde.';
  return (
    <div className="mx-auto max-w-[760px]">
      {etiqueta}
      <h1 className="mt-4 text-[28px] leading-tight font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[34px]">{a.titulo}</h1>
      <p className="mt-2 max-w-[60ch] text-[16px] text-ink-2">{consigna}</p>
      <div className="mt-6">
        {a.tipo === 'ordenar' && <Ordenar elementos={a.elementos} onListo={onListo} />}
        {a.tipo === 'clasificar' && <Clasificar grupos={a.grupos} fichas={a.fichas} onListo={onListo} />}
        {a.tipo === 'unir' && <Unir izquierda={a.izquierda} derecha={a.derecha} onListo={onListo} />}
      </div>
    </div>
  );
}

// ───────────── Ordenar ─────────────

function Ordenar({elementos, onListo}: {elementos: string[]; onListo: () => void}) {
  const n = elementos.length;
  const banco = useMemo(() => mezclaFija(elementos.map((_, i) => i)), [elementos]);
  const [puestos, setPuestos] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [revisado, setRevisado] = useState(false);
  const llenos = puestos.every((x) => x !== null);
  const malos = revisado ? puestos.filter((x, k) => x !== k).length : 0;
  const listo = revisado && malos === 0;
  useEffect(() => {
    if (listo) onListo();
  }, [listo, onListo]);

  function poner(i: number) {
    if (revisado || puestos.includes(i)) return;
    const libre = puestos.indexOf(null);
    if (libre < 0) return;
    const nuevos = [...puestos];
    nuevos[libre] = i;
    setPuestos(nuevos);
    if (nuevos.every((x) => x !== null)) setRevisado(true);
  }
  function quitar(k: number) {
    if (revisado) return;
    setPuestos((p) => p.map((x, j) => (j === k ? null : x)));
  }
  function otraVez() {
    setPuestos((p) => p.map((x, k) => (x === k ? x : null)));
    setRevisado(false);
  }

  return (
    <div className="flex flex-col gap-5">
      <ol className="flex flex-col gap-2">
        {puestos.map((x, k) => {
          const bien = revisado && x === k;
          const mal = revisado && x !== k;
          return (
            <li key={k}>
              <button
                type="button"
                onClick={() => quitar(k)}
                disabled={x === null || revisado}
                aria-label={x === null ? `Lugar ${k + 1}, vacío` : `Lugar ${k + 1}: ${elementos[x]}. Toca para quitarlo`}
                className={`flex min-h-[54px] w-full items-center gap-3 rounded-[14px] border px-4 py-2.5 text-left text-[16px] transition-colors ${
                  bien ? 'border-ok bg-ok-soft' : mal ? 'border-bad bg-bad-soft' : x !== null ? 'border-line bg-surface' : 'border-dashed border-ink-3/45 bg-surface-2'
                }`}
              >
                <span className={`num grid h-8 w-8 shrink-0 place-items-center rounded-full text-[14px] font-semibold ${bien ? 'bg-ok text-white' : mal ? 'bg-bad text-white' : 'bg-surface-2 text-ink-2 ring-1 ring-line'}`}>
                  {bien ? <Check size={16} strokeWidth={3} /> : k + 1}
                </span>
                {x !== null ? <span className="font-medium text-ink">{elementos[x]}</span> : <span className="text-ink-3">Toca un elemento de abajo</span>}
              </button>
            </li>
          );
        })}
      </ol>
      {!llenos && (
        <div className="flex flex-wrap gap-2">
          {banco
            .filter((i) => !puestos.includes(i))
            .map((i) => (
              <Ficha key={i} onClick={() => poner(i)}>
                {elementos[i]}
              </Ficha>
            ))}
        </div>
      )}
      <Retro bien={listo} mal={revisado && malos > 0}>
        {listo ? '¡Exacto! Ese es el orden.' : `${malos === 1 ? 'Hay 1 elemento fuera de lugar' : `Hay ${malos} elementos fuera de lugar`}. Los que están bien se quedan.`}
      </Retro>
      {revisado && malos > 0 && <BotonOtraVez onClick={otraVez} />}
    </div>
  );
}

// ───────────── Clasificar ─────────────

function Clasificar({grupos, fichas, onListo}: {grupos: [string, string]; fichas: {texto: string; grupo: 0 | 1}[]; onListo: () => void}) {
  const orden = useMemo(() => mezclaFija(fichas.map((_, i) => i)), [fichas]);
  const [ubicadas, setUbicadas] = useState<Set<number>>(new Set());
  const [sel, setSel] = useState<number | null>(null);
  /** n cambia en cada error: la ficha se vuelve a montar y la sacudida se repite. */
  const [error, setError] = useState<{ficha: number; grupo: number; n: number} | null>(null);
  const listo = ubicadas.size === fichas.length;
  useEffect(() => {
    if (listo) onListo();
  }, [listo, onListo]);

  function soltar(ficha: number | null, grupo: 0 | 1) {
    // Doble toque, ficha ya ubicada o algo arrastrado desde fuera de la actividad: no hace nada.
    if (ficha === null || !Number.isInteger(ficha) || ficha < 0 || ficha >= fichas.length || ubicadas.has(ficha)) return;
    if (fichas[ficha].grupo === grupo) {
      setUbicadas((u) => new Set(u).add(ficha));
      setError(null);
    } else {
      setError((e) => ({ficha, grupo, n: (e?.n ?? 0) + 1}));
    }
    setSel(null);
  }

  const cuantas = (k: number) => fichas.filter((f, i) => ubicadas.has(i) && f.grupo === k).length;

  // Mientras se clasifica, los dos grupos quedan fijos arriba (bajo la barra de la lección): se elige una ficha
  // de la lista y el grupo siempre está a la vista, sin subir y bajar. Al terminar, cada grupo muestra sus fichas.
  if (listo) {
    return (
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {grupos.map((g, k) => (
            <div key={g} className="flex flex-col gap-2 rounded-[16px] border-[1.5px] border-ok bg-surface p-3.5">
              <span className="text-[15px] font-semibold text-ink">{g}</span>
              {fichas.map((f, i) =>
                f.grupo === k ? (
                  <span key={i} className="rounded-[10px] bg-ok-soft px-3 py-2 text-[14.5px] leading-snug text-ink">
                    {f.texto}
                  </span>
                ) : null
              )}
            </div>
          ))}
        </div>
        <Retro bien mal={false}>
          ¡Listo! Todas las fichas están en su grupo.
        </Retro>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-16 z-10 -mx-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2.5 bg-surface/95 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:px-0">
        {grupos.map((g, k) => (
          <button
            key={g}
            type="button"
            onClick={() => soltar(sel, k as 0 | 1)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => soltar(leerArrastre(e), k as 0 | 1)}
            aria-label={sel !== null ? `Poner la ficha en ${g}` : g}
            className={`flex min-h-[64px] items-center justify-between gap-2 rounded-[16px] border-[1.5px] px-3.5 py-2.5 text-left transition-colors ${
              sel !== null ? 'border-accent bg-accent-soft' : 'border-dashed border-ink-3/45 bg-surface'
            }`}
          >
            <span className="min-w-0 text-[15.5px] leading-tight font-semibold text-ink">{g}</span>
            <span className={`num grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-2 text-[13px] font-semibold ${cuantas(k) ? 'bg-ok text-white' : 'bg-surface-2 text-ink-3 ring-1 ring-line'}`}>
              {cuantas(k)}
            </span>
          </button>
        ))}
      </div>
      <Retro bien={false} mal={!!error}>
        {error ? `No es de ${grupos[error.grupo]}. Vuelve a leerla y prueba otra vez.` : ''}
      </Retro>
      <div className="flex flex-col gap-2">
        {orden
          .filter((i) => !ubicadas.has(i))
          .map((i) => (
            <Ficha key={`${i}-${error?.ficha === i ? error.n : 0}`} activa={sel === i} temblor={error?.ficha === i} arrastre={String(i)} onClick={() => setSel(sel === i ? null : i)} ancha>
              {fichas[i].texto}
            </Ficha>
          ))}
      </div>
    </div>
  );
}

// ───────────── Unir ─────────────

function Unir({izquierda, derecha, onListo}: {izquierda: string[]; derecha: string[]; onListo: () => void}) {
  const n = izquierda.length;
  const terminos = useMemo(() => mezclaFija(izquierda.map((_, i) => i)), [izquierda]);
  const filas = useMemo(() => mezclaFija(derecha.map((_, i) => i), 7), [derecha]);
  /** Para cada explicación (por su índice original), el término que el docente le puso. */
  const [puesto, setPuesto] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [sel, setSel] = useState<number | null>(null);
  const [revisado, setRevisado] = useState(false);
  const malos = revisado ? puesto.filter((t, d) => t !== d).length : 0;
  const listo = revisado && malos === 0;
  useEffect(() => {
    if (listo) onListo();
  }, [listo, onListo]);

  function poner(termino: number | null, d: number) {
    if (termino === null || !Number.isInteger(termino) || termino < 0 || termino >= n || revisado) return;
    const nuevo = puesto.map((t) => (t === termino ? null : t)); // un término va en un solo lugar
    nuevo[d] = termino;
    setPuesto(nuevo);
    setSel(null);
    if (nuevo.every((t) => t !== null)) setRevisado(true);
  }
  function otraVez() {
    setPuesto((p) => p.map((t, d) => (t === d ? t : null)));
    setRevisado(false);
  }

  return (
    <div className="flex flex-col gap-5">
      {!revisado && (
        <div className="sticky top-16 z-10 -mx-4 flex flex-wrap gap-2 bg-surface/95 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:px-0">
          {terminos
            .filter((t) => !puesto.includes(t))
            .map((t) => (
              <Ficha key={t} activa={sel === t} arrastre={String(t)} onClick={() => setSel(sel === t ? null : t)}>
                {izquierda[t]}
              </Ficha>
            ))}
        </div>
      )}
      <div className="flex flex-col gap-2.5">
        {filas.map((d) => {
          const t = puesto[d];
          const bien = revisado && t === d;
          const mal = revisado && t !== d;
          return (
            <button
              key={d}
              type="button"
              disabled={revisado}
              onClick={() => (sel !== null ? poner(sel, d) : t !== null ? setPuesto((p) => p.map((x, j) => (j === d ? null : x))) : undefined)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => poner(leerArrastre(e), d)}
              className={`flex flex-col gap-2 rounded-[16px] border p-4 text-left transition-colors ${
                bien ? 'border-ok bg-ok-soft' : mal ? 'border-bad bg-bad-soft' : sel !== null ? 'border-accent bg-surface hover:bg-accent-soft' : 'border-line bg-surface'
              }`}
            >
              <span
                className={`inline-flex min-h-[32px] max-w-full items-center self-start rounded-[10px] px-3 text-[14.5px] font-semibold ${
                  t === null ? 'border border-dashed border-ink-3/45 text-ink-3' : bien ? 'bg-ok text-white' : mal ? 'bg-bad text-white' : 'bg-accent text-white'
                }`}
              >
                {t === null ? (sel !== null ? 'Toca para ponerlo aquí' : '¿Qué término es?') : izquierda[t]}
              </span>
              <span className="text-[15.5px] leading-snug text-ink">{derecha[d]}</span>
            </button>
          );
        })}
      </div>
      <Retro bien={listo} mal={revisado && malos > 0}>
        {listo ? '¡Bien! Todas las parejas son correctas.' : `${malos === 1 ? 'Una pareja no va' : `${malos} parejas no van`}. Las correctas se quedan.`}
      </Retro>
      {revisado && malos > 0 && <BotonOtraVez onClick={otraVez} />}
    </div>
  );
}

// ───────────── Piezas comunes ─────────────

function Ficha({
  children,
  onClick,
  activa = false,
  temblor = false,
  arrastre,
  ancha = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  activa?: boolean;
  temblor?: boolean;
  arrastre?: string;
  ancha?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activa}
      draggable={arrastre !== undefined}
      onDragStart={arrastre !== undefined ? (e) => e.dataTransfer.setData(TIPO_ARRASTRE, arrastre) : undefined}
      className={`min-h-[44px] rounded-[12px] border px-3.5 py-2 text-left text-[15px] leading-snug font-medium transition-[background-color,border-color,box-shadow] ${ancha ? 'w-full' : 'max-w-full'} ${
        activa ? 'border-accent bg-accent-soft text-accent-ink shadow-[0_0_0_3px_rgb(240_54_10/0.18)]' : 'border-line bg-surface text-ink hover:border-accent'
      } ${temblor ? 'sacudir border-bad' : ''}`}
    >
      {children}
    </button>
  );
}

function Retro({bien, mal, children}: {bien: boolean; mal: boolean; children: React.ReactNode}) {
  if (!bien && !mal) return null;
  return (
    <p aria-live="polite" className={`subir rounded-[14px] px-4 py-3 text-[15px] font-medium ${bien ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad'}`}>
      {children}
    </p>
  );
}

function BotonOtraVez({onClick}: {onClick: () => void}) {
  return (
    <button type="button" onClick={onClick} className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-full border border-line px-5 text-[15px] font-semibold text-ink hover:bg-surface-2">
      <RotateCcw size={17} /> Volver a intentar
    </button>
  );
}

/** Lo que se arrastra lleva su propio tipo: un texto arrastrado desde otra parte no cuenta como ficha. */
const TIPO_ARRASTRE = 'application/x-pragma-ficha';
function leerArrastre(e: React.DragEvent): number | null {
  const v = e.dataTransfer.getData(TIPO_ARRASTRE);
  return v === '' ? null : Number(v);
}
