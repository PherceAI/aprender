'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {ArrowLeft, ChevronLeft, ChevronRight, Download, Expand, LoaderCircle} from 'lucide-react';

/**
 * Muestra las láminas de una en una, al mayor tamaño que entra en la pantalla. Se pasan con las flechas del teclado,
 * con los botones o deslizando el dedo. «Descargar PDF» abre la impresión del navegador con todas las láminas,
 * una por hoja (globals.css, @media print): ahí se elige «Guardar como PDF». Con ?pdf=1 la abre sola.
 */
export function VisorPresentacion({laminas, abrirPdf}: {laminas: React.ReactNode[]; abrirPdf: boolean}) {
  const total = laminas.length;
  const [i, setI] = useState(0);
  const [preparando, setPreparando] = useState(false);
  const lienzo = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);

  const ir = useCallback((n: number) => setI(Math.max(0, Math.min(total - 1, n))), [total]);

  const descargar = useCallback(async () => {
    setPreparando(true);
    try {
      // Que las fotos y la letra estén cargadas antes de abrir la impresión, o el PDF sale con huecos.
      await document.fonts?.ready;
      const imgs = Array.from(lienzo.current?.querySelectorAll('img') ?? []);
      await Promise.all(imgs.map((img) => (img.complete ? null : new Promise((r) => img.addEventListener('load', r, {once: true})))));
    } finally {
      setPreparando(false);
    }
    window.print();
  }, []);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        setI((x) => Math.min(total - 1, x + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setI((x) => Math.max(0, x - 1));
      } else if (e.key === 'Home') setI(0);
      else if (e.key === 'End') setI(total - 1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [total]);

  useEffect(() => {
    if (!abrirPdf) return;
    const t = setTimeout(descargar, 400);
    return () => clearTimeout(t);
  }, [abrirPdf, descargar]);

  const pantallaCompleta = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  };

  const control = 'inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[14.5px] font-semibold transition-[background-color,transform] active:translate-y-px disabled:opacity-35';

  return (
    <div className="flex min-h-dvh flex-col bg-[#0b111f] text-white print:block print:min-h-0 print:bg-white">
      <header className="no-imprimir flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/ventas" className={`${control} -ml-2 text-white/85 hover:bg-white/10`}>
          <ArrowLeft size={18} /> <span className="max-sm:hidden">Mis ventas</span>
        </Link>
        <p className="num text-[14px] font-medium text-white/70" aria-live="polite">
          Lámina {i + 1} de {total}
        </p>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={pantallaCompleta} className={`${control} text-white/85 hover:bg-white/10 max-sm:hidden`}>
            <Expand size={17} /> Pantalla completa
          </button>
          <button type="button" onClick={descargar} disabled={preparando} className={`${control} bg-white text-[#111a2e] hover:bg-white/90`}>
            {preparando ? <LoaderCircle size={17} className="animate-spin" /> : <Download size={17} />} PDF
          </button>
        </div>
      </header>

      <div
        ref={lienzo}
        className="visor-lienzo grid flex-1 place-items-center px-3 pb-3 sm:px-6"
        onTouchStart={(e) => (toque.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          const x0 = toque.current;
          const x1 = e.changedTouches[0]?.clientX;
          toque.current = null;
          if (x0 === null || x1 === undefined || Math.abs(x1 - x0) < 40) return;
          ir(x1 < x0 ? i + 1 : i - 1);
        }}
      >
        {laminas.map((l, n) => (
          <div
            key={n}
            data-activa={n === i}
            className="visor-lamina w-full overflow-hidden rounded-[14px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] print:rounded-none print:shadow-none"
            style={{maxWidth: 'min(1280px, calc((100dvh - 9.5rem) * 16 / 9))'}}
          >
            {l}
          </div>
        ))}
      </div>

      <nav className="no-imprimir flex items-center justify-center gap-3 px-4 pb-5" aria-label="Pasar láminas">
        <button type="button" onClick={() => ir(i - 1)} disabled={i === 0} className={`${control} h-12 w-12 !px-0 bg-white/10 hover:bg-white/15`} aria-label="Lámina anterior">
          <ChevronLeft size={22} />
        </button>
        <div className="flex items-center gap-1.5" aria-hidden>
          {laminas.map((_, n) => (
            <button key={n} type="button" tabIndex={-1} onClick={() => ir(n)} className={`h-2 rounded-full transition-[width,background-color] duration-200 ${n === i ? 'w-6 bg-[#f0360a]' : 'w-2 bg-white/30 hover:bg-white/50'}`} />
          ))}
        </div>
        <button type="button" onClick={() => ir(i + 1)} disabled={i === total - 1} className={`${control} h-12 w-12 !px-0 bg-white/10 hover:bg-white/15`} aria-label="Lámina siguiente">
          <ChevronRight size={22} />
        </button>
      </nav>
    </div>
  );
}
