'use client';

import {useActionState} from 'react';
import {accionGuardarMasterclass, type Estado} from '@/app/acciones';
import {btn, field} from '@/components/ui';
import {Formulario} from '@/components/formulario';

// La fecha, la duración y los enlaces de la masterclass (lib/masterclass.ts). La página /masterclass los usa al instante.

type Props = {fecha: string; duracion: number; meet: string; grupo: string; grabacion: string};

const CAMPOS: {name: keyof Omit<Props, 'fecha' | 'duracion'>; titulo: string; ayuda: string; ejemplo: string}[] = [
  {name: 'meet', titulo: 'Enlace de Google Meet', ayuda: 'Aparece en la página 15 minutos antes de empezar.', ejemplo: 'https://meet.google.com/abc-defg-hij'},
  {name: 'grupo', titulo: 'Enlace del grupo de WhatsApp', ayuda: 'Se lo mostramos a cada persona apenas se inscribe.', ejemplo: 'https://chat.whatsapp.com/…'},
  {name: 'grabacion', titulo: 'Grabación', ayuda: 'Opcional. Si suben el video (por ejemplo, a YouTube), aparece cuando termina.', ejemplo: 'https://youtu.be/…'},
];

export function DatosMasterclass(p: Props) {
  const [estado, enviar, enviando] = useActionState<Estado, FormData>(accionGuardarMasterclass, undefined);
  return (
    <Formulario accion={enviar} className="flex flex-col gap-4">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[minmax(0,1fr)_120px]">
        <div>
          <label htmlFor="mc-fecha" className="text-[14px] font-semibold text-ink">
            Fecha y hora <span className="font-normal text-ink-3">(hora de Ecuador)</span>
          </label>
          <input id="mc-fecha" name="fecha" type="datetime-local" defaultValue={p.fecha} className={`${field} mt-1.5`} />
          <p className="mt-1 text-[13px] text-ink-3">Vacía: la página dice «Fecha por anunciar» y deja inscribirse igual.</p>
        </div>
        <div>
          <label htmlFor="mc-duracion" className="text-[14px] font-semibold text-ink">
            Minutos
          </label>
          <input id="mc-duracion" name="duracion" type="number" min={15} max={240} step={5} defaultValue={p.duracion} className={`${field} mt-1.5`} />
        </div>
      </div>
      {CAMPOS.map((c) => (
        <div key={c.name}>
          <label htmlFor={`mc-${c.name}`} className="text-[14px] font-semibold text-ink">
            {c.titulo}
          </label>
          <input id={`mc-${c.name}`} name={c.name} type="url" defaultValue={p[c.name]} placeholder={c.ejemplo} className={`${field} mt-1.5`} />
          <p className="mt-1 text-[13px] text-ink-3">{c.ayuda}</p>
        </div>
      ))}
      {estado?.error && <p className="text-[14px] font-medium text-bad">{estado.error}</p>}
      {estado?.ok && <p className="text-[14px] font-medium text-ok">{estado.ok}</p>}
      <button type="submit" disabled={enviando} className={`${btn.primary} self-start rounded-full px-6`}>
        {enviando ? 'Guardando…' : 'Guardar'}
      </button>
    </Formulario>
  );
}
