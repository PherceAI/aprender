'use client';

import {useState} from 'react';
import {Check, Copy} from 'lucide-react';

/** Copia un texto (el enlace) y confirma por un momento. */
export function BotonCopiar({texto, etiqueta = 'Copiar', className = ''}: {texto: string; etiqueta?: string; className?: string}) {
  const [hecho, setHecho] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
        } catch {
          window.prompt('Copia el enlace:', texto);
          return;
        }
        setHecho(true);
        setTimeout(() => setHecho(false), 1800);
      }}
      className={className}
    >
      {hecho ? <Check size={17} /> : <Copy size={17} />}
      {hecho ? 'Copiado' : etiqueta}
    </button>
  );
}
