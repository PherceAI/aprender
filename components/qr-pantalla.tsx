'use client';

import {useRef} from 'react';
import {QrCode, X} from 'lucide-react';

/**
 * «Mostrar mi QR»: el QR del vendedor a pantalla completa, grande y en blanco, para que lo escaneen en la sala de profesores.
 * Es un diálogo nativo: se cierra con el botón, con Escape o tocando fuera.
 */
export function QrPantalla({qr, codigo, enlace, className, children}: {qr: string; codigo: string; enlace: string; className: string; children: React.ReactNode}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={className} onClick={() => dialogo.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={dialogo}
        aria-label="Tu QR para registrarse"
        onClick={(e) => e.target === dialogo.current && dialogo.current?.close()}
        className="m-auto w-[min(92vw,460px)] max-w-none rounded-[28px] border-0 bg-white p-0 text-[#111a2e] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] backdrop:bg-[#0b111f]/85"
      >
        <div className="flex flex-col items-center gap-5 p-6 sm:p-8">
          <div className="flex w-full items-center justify-between">
            <p className="inline-flex items-center gap-2 text-[15px] font-semibold">
              <QrCode size={18} className="text-[#f0360a]" /> Escanea para empezar gratis
            </p>
            <button type="button" onClick={() => dialogo.current?.close()} className="grid h-10 w-10 place-items-center rounded-full text-[#525252] hover:bg-[#f2f2f2]" aria-label="Cerrar">
              <X size={20} />
            </button>
          </div>
          <div className="aspect-square w-full [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{__html: qr}} />
          <div className="text-center">
            <p className="num text-[13px] break-all text-[#525252]">{enlace.replace(/^https?:\/\//, '')}</p>
            <p className="mt-2 text-[14px] text-[#525252]">
              Código <b className="num rounded-md bg-[#fff3ee] px-2 py-0.5 font-bold tracking-[0.06em] text-[#c92e06]">{codigo}</b>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
