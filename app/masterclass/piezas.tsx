'use client';

import {useActionState, useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {CalendarPlus, CircleCheck, CircleAlert} from 'lucide-react';
import {accionInscribirMasterclass, type Estado} from '@/app/acciones';
import {field} from '@/components/ui';
import {IconoWhatsApp} from '@/components/whatsapp';
import {contorno, principal} from '@/components/portada';
import {Formulario} from '@/components/formulario';

// Las piezas de /masterclass que corren en el navegador: la cuenta regresiva y la inscripción.

const UNIDADES = [
  {ms: 86400_000, texto: 'días'},
  {ms: 3600_000, texto: 'horas'},
  {ms: 60_000, texto: 'min'},
  {ms: 1000, texto: 'seg'},
];

/** Cuenta hasta el inicio. Al llegar el momento de abrir Meet, recarga la página para mostrar el botón. */
export function CuentaRegresiva({inicio, abre}: {inicio: string; abre: string}) {
  const router = useRouter();
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => {
    const t = setInterval(() => {
      const n = Date.now();
      setAhora(n);
      if (n >= Date.parse(abre)) {
        clearInterval(t);
        router.refresh();
      }
    }, 1000);
    setAhora(Date.now());
    return () => clearInterval(t);
  }, [abre, router]);

  let resto = Math.max(0, Date.parse(inicio) - (ahora ?? Date.parse(inicio)));
  const partes = UNIDADES.map((u) => {
    const v = Math.floor(resto / u.ms);
    resto -= v * u.ms;
    return {v, texto: u.texto};
  });
  return (
    <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-2" aria-label="Falta para la masterclass">
      {partes.map((p) => (
        <div key={p.texto} className="rounded-[12px] border border-line bg-surface py-2.5 text-center">
          <b className="num block text-[24px] leading-none font-bold tracking-[-0.03em] text-ink">{ahora === null ? '–' : String(p.v).padStart(2, '0')}</b>
          <span className="mt-1 block text-[12px] text-ink-3">{p.texto}</span>
        </div>
      ))}
    </div>
  );
}

type Props = {
  especialidades: string[];
  grupo: string;
  calendario: string | null;
  /** Ya se inscribió desde este navegador. */
  inscrito: boolean;
  boton: string;
};

export function Inscripcion({especialidades, grupo, calendario, inscrito, boton}: Props) {
  const [estado, enviar, enviando] = useActionState<Estado, FormData>(accionInscribirMasterclass, undefined);
  if (estado?.ok || inscrito) return <Listo nombre={estado?.ok} grupo={grupo} calendario={calendario} />;
  return (
    <Formulario accion={enviar} className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="mc-nombre">
        Tu nombre
      </label>
      <input id="mc-nombre" name="nombre" required autoComplete="name" placeholder="Tu nombre y apellido" className={field} />
      <label className="sr-only" htmlFor="mc-whatsapp">
        Tu WhatsApp
      </label>
      <input id="mc-whatsapp" name="whatsapp" required type="tel" inputMode="tel" autoComplete="tel" placeholder="Tu WhatsApp (099 123 4567)" className={field} />
      <label className="sr-only" htmlFor="mc-especialidad">
        Tu especialidad
      </label>
      <select id="mc-especialidad" name="especialidad" required defaultValue="" className={field}>
        <option value="" disabled>
          Tu especialidad
        </option>
        {especialidades.map((e) => (
          <option key={e}>{e}</option>
        ))}
        <option>Otra</option>
      </select>
      {estado?.error && (
        <p role="alert" className="flex items-center gap-1.5 text-[14px] text-bad">
          <CircleAlert size={16} className="shrink-0" /> {estado.error}
        </p>
      )}
      <button type="submit" disabled={enviando} className={`${principal} w-full disabled:opacity-60`}>
        {enviando ? 'Guardando…' : boton}
      </button>
      <p className="text-center text-[13px] text-ink-3">Gratis. Solo usamos tu WhatsApp para avisarte de la masterclass.</p>
    </Formulario>
  );
}

function Listo({nombre, grupo, calendario}: {nombre?: string; grupo: string; calendario: string | null}) {
  return (
    <div className="flex flex-col gap-3" role="status">
      <p className="flex items-center gap-2 text-[17px] font-semibold text-ink">
        <CircleCheck size={22} className="shrink-0 text-ok" /> {nombre ? `Listo, ${nombre}: ya tienes tu lugar` : 'Ya tienes tu lugar'}
      </p>
      <p className="text-[14.5px] leading-relaxed text-ink-2">
        {grupo ? 'Entra al grupo de WhatsApp: por ahí te mandamos el recordatorio y el enlace de Meet.' : 'Antes de la masterclass te escribimos por WhatsApp con el recordatorio y el enlace.'}
      </p>
      {grupo && (
        <a href={grupo} target="_blank" rel="noopener noreferrer" className={`${principal} w-full`}>
          <IconoWhatsApp size={20} /> Entrar al grupo de WhatsApp
        </a>
      )}
      {calendario && (
        <a href={calendario} target="_blank" rel="noopener noreferrer" className={`${contorno} w-full`}>
          <CalendarPlus size={18} /> Agregar a mi calendario
        </a>
      )}
    </div>
  );
}
