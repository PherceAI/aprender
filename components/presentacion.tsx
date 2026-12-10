import Image, {type StaticImageData} from 'next/image';
import {Check, CircleCheck} from 'lucide-react';
import fotoPortada from '@/public/landing/docente-portada.png';

// Las 8 láminas de la presentación del vendedor (/presentacion). Mismo mundo que la portada: azul marino, naranja y blanco.
// Cada lámina mide 16:9 y escala con su ancho: 1em = 16 px cuando mide 1280 px (globals.css, .lamina). Por eso todo va en em:
// márgenes de 5em a los lados y 4em arriba y abajo, la misma cabecera y el mismo pie en todas.
// Las cifras llegan calculadas del contenido (app/presentacion/page.tsx); nada va escrito a mano.

export type DatosPresentacion = {
  vendedor: string;
  codigo: string;
  enlace: string;
  /** El QR del enlace del vendedor, en SVG. */
  qr: string;
  /** Lo que paga el docente con el código del vendedor. */
  precio: string;
  /** Lo que cuesta en la página, sin código. */
  precioPagina: string;
  accesoHasta: string;
  /** «una lección» o «N lecciones». */
  leccionesGratis: string;
  medios: string[];
  generales: {preguntas: number; minutos: number};
  especialidad: {preguntas: number; minutos: number};
  cursos: {id: string; nombre: string; nivel: string; temas: number; lecciones: number; foto: StaticImageData}[];
  totales: {temas: number; lecciones: number; preguntas: number};
  muestra: {tema: string; enunciado: string; opciones: string[]; correcta: number; explicacion: string};
};

const MARINO = '#111a2e';
const marca = {WebkitMask: 'url(/marca/pragma-simbolo.png) center / contain no-repeat', mask: 'url(/marca/pragma-simbolo.png) center / contain no-repeat'};
const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} o ${xs.at(-1)}`);

function Marca({oscuro}: {oscuro: boolean}) {
  return (
    <span className="flex items-center gap-[0.6em]">
      <span aria-hidden className="block h-[1.9em] w-[1.9em] bg-[#f0360a]" style={marca} />
      <span className={`text-[1.4em] font-bold tracking-[-0.03em] ${oscuro ? 'text-white' : 'text-[#111a2e]'}`}>Pragma</span>
    </span>
  );
}

function Lamina({n, total, oscura, vendedor, children}: {n: number; total: number; oscura: boolean; vendedor: string; children: React.ReactNode}) {
  return (
    <div className={`lamina ${oscura ? 'bg-[#111a2e] text-white' : 'bg-white text-[#171717]'}`} aria-label={`Lámina ${n} de ${total}`}>
      <div className="lamina-in">
        {children}
        {n > 1 && (
          <div className={`relative mt-auto flex items-end justify-between pt-[1.5em] text-[0.95em] ${oscura ? 'text-[#9aa3b8]' : 'text-[#737373]'}`}>
            <span>Te lo presenta {vendedor}</span>
            <span className="num">
              {n} / {total}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Lo que va entre la cabecera y el pie, centrado en el alto que queda: así ninguna lámina deja un hueco abajo. */
function Cuerpo({children, className = ''}: {children: React.ReactNode; className?: string}) {
  return <div className={`flex min-h-0 flex-1 flex-col justify-center pt-[1.5em] ${className}`}>{children}</div>;
}

function Titulo({children, oscura, className = ''}: {children: React.ReactNode; oscura: boolean; className?: string}) {
  return <h2 className={`max-w-[18em] text-[2.9em] leading-[1.08] font-bold tracking-[-0.035em] text-balance ${oscura ? 'text-white' : 'text-[#111a2e]'} ${className}`}>{children}</h2>;
}

export function laminasPresentacion(d: DatosPresentacion): React.ReactNode[] {
  const total = 8;
  const comun = {total, vendedor: d.vendedor};
  const pasos = [
    {t: 'Diagnóstico', x: 'Ves tu puntaje estimado y qué temas reforzar.'},
    {t: 'Lecciones cortas', x: 'Aprendes solo lo que te falta, a tu ritmo.'},
    {t: 'Práctica y prueba', x: 'Con 80 % en la prueba, el tema queda dominado.'},
    {t: 'Repaso y simulacro', x: 'Lo que fallas vuelve, y cierras con el simulacro.'},
  ];

  return [
    // 1. Portada
    <Lamina key={1} n={1} oscura {...comun}>
      <span aria-hidden className="absolute right-[1.2em] -bottom-[5em] h-[31em] w-[31em] rounded-full bg-[linear-gradient(150deg,#ff7a4d_0%,#f0360a_55%,#c62a04_100%)]" />
      <span aria-hidden className="absolute -right-[1.3em] -bottom-[7.5em] h-[36em] w-[36em] rounded-full border-[0.12em] border-dashed border-white/20" />
      <Image src={fotoPortada} alt="" loading="eager" sizes="560px" className="absolute right-[2.5em] bottom-0 h-[39em] w-auto max-w-none drop-shadow-[0_1.2em_2em_rgba(0,0,0,0.35)]" />
      <div className="relative flex h-full max-w-[44em] flex-col">
        <Marca oscuro />
        <div className="my-auto">
          <h1 className="max-w-[12.5em] text-[3.9em] leading-[1.04] font-bold tracking-[-0.04em] text-balance">Prepárate para la Evaluación del Desempeño Docente 2027</h1>
          <p className="mt-[1.1em] max-w-[24em] text-[1.4em] leading-[1.45] text-[#c4cadb]">Diagnóstico, lecciones cortas, práctica tipo examen y simulacros. Todo desde tu celular.</p>
        </div>
        <div className="flex items-center gap-[1.2em]">
          <div>
            <p className="text-[0.95em] text-[#9aa3b8]">Te lo presenta</p>
            <p className="text-[1.35em] font-semibold">{d.vendedor}</p>
          </div>
          <span className="num rounded-[0.7em] border border-white/20 bg-white/10 px-[1em] py-[0.5em] text-[1.1em] font-bold tracking-[0.06em]">{d.codigo}</span>
        </div>
      </div>
    </Lamina>,

    // 2. La prueba
    <Lamina key={2} n={2} oscura={false} {...comun}>
      <Marca oscuro={false} />
      <Cuerpo>
        <Titulo oscura={false}>Así es la prueba que vas a rendir</Titulo>
        <div className="mt-[2em] grid grid-cols-2 gap-[1.5em]">
          {[
            {n: d.generales.preguntas, min: d.generales.minutos, parte: 'Conocimientos generales', nota: 'Pedagógicos y digitales. Los rinden todos los docentes.', color: 'text-[#111a2e]'},
            {n: d.especialidad.preguntas, min: d.especialidad.minutos, parte: 'Conocimientos de tu especialidad', nota: 'La de tu nombramiento: es la única en la que te evalúan.', color: 'text-[#d42d06]'},
          ].map((x) => (
            <div key={x.parte} className="rounded-[1.25em] border border-[#e5e5e5] p-[2.4em]">
              <p className="flex items-baseline gap-[0.4em]">
                <b className={`num text-[6.2em] leading-[0.9] tracking-[-0.05em] ${x.color}`}>{x.n}</b>
                <span className="text-[1.3em] font-semibold text-[#171717]">preguntas en {x.min} minutos</span>
              </p>
              <p className="mt-[1.1em] text-[1.35em] font-semibold text-[#111a2e]">{x.parte}</p>
              <p className="mt-[0.3em] text-[1.1em] leading-[1.45] text-[#525252]">{x.nota}</p>
            </div>
          ))}
        </div>
        <p className="mt-[1.6em] text-[1em] text-[#737373]">Dimensión 1 de la evaluación. Datos de la ficha técnica pública del Ineval.</p>
      </Cuerpo>
    </Lamina>,

    // 3. El método
    <Lamina key={3} n={3} oscura {...comun}>
      <Marca oscuro />
      <Cuerpo>
        <Titulo oscura>Pragma te prepara en cuatro pasos</Titulo>
        <ol className="relative mt-[2.6em] grid grid-cols-4 gap-[1.75em]">
          <span aria-hidden className="absolute top-[1.6em] right-[12%] left-[1.6em] h-[0.12em] bg-white/15" />
          {pasos.map((p, i) => (
            <li key={p.t} className="relative">
              <span className={`num grid h-[3.2em] w-[3.2em] place-items-center rounded-[0.9em] text-[1em] font-bold ${i % 2 ? 'bg-[#f0360a] text-white' : 'bg-white text-[#111a2e]'}`}>
                <span className="text-[1.35em]">{i + 1}</span>
              </span>
              <p className="mt-[1.1em] text-[1.4em] font-semibold">{p.t}</p>
              <p className="mt-[0.4em] text-[1.08em] leading-[1.5] text-[#c4cadb]">{p.x}</p>
            </li>
          ))}
        </ol>
        <p className="mt-[2.4em] text-[1.2em] text-[#c4cadb]">
          <b className="num font-semibold text-white">{d.totales.temas}</b> temas, <b className="num font-semibold text-white">{d.totales.lecciones}</b> lecciones y{' '}
          <b className="num font-semibold text-white">{d.totales.preguntas}</b> preguntas con su explicación.
        </p>
      </Cuerpo>
    </Lamina>,

    // 4. Una pregunta de verdad
    <Lamina key={4} n={4} oscura={false} {...comun}>
      <Marca oscuro={false} />
      <div className="flex min-h-0 flex-1 flex-col justify-center pt-[1.5em]">
        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-[3em]">
        <div>
          <h2 className="text-[2.6em] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-[#111a2e]">Practicas con preguntas como las del examen</h2>
          <ul className="mt-[1.4em] flex flex-col gap-[0.9em]">
            {['Los cinco formatos del Ineval: simple, completamiento, selección, ordenamiento y emparejamiento', 'Cuatro opciones y una sola correcta', 'Cada respuesta trae su explicación'].map((t) => (
              <li key={t} className="flex gap-[0.6em] text-[1.15em] leading-[1.4] text-[#525252]">
                <CircleCheck className="mt-[0.1em] h-[1.2em] w-[1.2em] shrink-0 text-[#15803d]" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.25em] border border-[#e5e5e5] bg-[#fafafa] p-[1.75em] shadow-[0_1.5em_3em_-2em_rgba(17,26,46,0.35)]">
          <span className="inline-flex rounded-full bg-[#fff3ee] px-[0.9em] py-[0.3em] text-[0.95em] font-semibold text-[#c92e06]">{d.muestra.tema}</span>
          <p className="mt-[0.8em] text-[1.25em] leading-[1.4] font-semibold text-[#171717]">{d.muestra.enunciado}</p>
          <ul className="mt-[1em] flex flex-col gap-[0.55em]">
            {d.muestra.opciones.map((o, i) => {
              const ok = i === d.muestra.correcta;
              return (
                <li key={o} className={`flex items-center gap-[0.75em] rounded-[0.7em] border px-[0.8em] py-[0.55em] text-[1.05em] ${ok ? 'border-[#15803d] bg-[#e8f6ee] font-semibold text-[#14532d]' : 'border-[#e5e5e5] bg-white text-[#333]'}`}>
                  <span className={`grid h-[1.7em] w-[1.7em] shrink-0 place-items-center rounded-[0.45em] text-[0.9em] font-bold ${ok ? 'bg-[#15803d] text-white' : 'bg-[#f2f2f2] text-[#525252]'}`}>
                    {ok ? <Check className="h-[1em] w-[1em]" strokeWidth={3} /> : 'ABCD'[i]}
                  </span>
                  {o}
                </li>
              );
            })}
          </ul>
          <p className="mt-[0.9em] text-[1em] leading-[1.45] text-[#14532d]">{d.muestra.explicacion}</p>
        </div>
      </div>
      </div>
    </Lamina>,

    // 5. Cursos
    <Lamina key={5} n={5} oscura {...comun}>
      <Marca oscuro />
      <Cuerpo>
        <Titulo oscura>Cursos disponibles</Titulo>
        <div className="mt-[1.8em] grid grid-cols-2 gap-[1.5em]">
          {d.cursos.map((c) => (
            <article key={c.id} className="overflow-hidden rounded-[1.25em] bg-[#1b2742]">
              <Image src={c.foto} alt="" loading="eager" sizes="560px" className="h-[11.5em] w-full object-cover" />
              <div className="p-[1.5em]">
                <p className="text-[1.55em] font-bold tracking-[-0.02em]">{c.nombre}</p>
                <p className="mt-[0.15em] text-[1.05em] text-[#c4cadb]">{c.nivel}</p>
                <p className="mt-[0.8em] text-[1.05em] text-[#c4cadb]">
                  <b className="num font-semibold text-white">{c.temas}</b> temas y <b className="num font-semibold text-white">{c.lecciones}</b> lecciones, con los Conocimientos generales incluidos
                </p>
              </div>
            </article>
          ))}
        </div>
      </Cuerpo>
    </Lamina>,

    // 6. Precio
    <Lamina key={6} n={6} oscura={false} {...comun}>
      <Marca oscuro={false} />
      <Cuerpo>
        <Titulo oscura={false}>Empieza gratis y sigue cuando quieras</Titulo>
        <div className="mt-[1.8em] grid grid-cols-2 gap-[1.5em]">
          <div className="rounded-[1.25em] border border-[#e5e5e5] p-[1.9em]">
            <p className="text-[1.3em] font-semibold text-[#111a2e]">Cuenta gratis</p>
            <p className="mt-[0.4em] flex items-baseline gap-[0.5em]">
              <b className="num text-[3.6em] leading-none tracking-[-0.04em] text-[#111a2e]">$0</b>
              <span className="text-[1.05em] text-[#737373]">para conocer Pragma</span>
            </p>
            <ul className="mt-[1.2em] flex flex-col gap-[0.6em] border-t border-[#e5e5e5] pt-[1.1em]">
              {['Diagnóstico completo y tu puntaje', 'Tu ruta y el repaso de lo que fallaste', `${d.leccionesGratis[0].toUpperCase()}${d.leccionesGratis.slice(1)} a tu elección`].map((t) => (
                <li key={t} className="flex gap-[0.6em] text-[1.12em] text-[#171717]">
                  <CircleCheck className="mt-[0.12em] h-[1.15em] w-[1.15em] shrink-0 text-[#15803d]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.25em] p-[1.9em] text-white" style={{background: MARINO}}>
            <p className="text-[1.3em] font-semibold">Acceso completo</p>
            <p className="mt-[0.4em] flex items-baseline gap-[0.5em]">
              <b className="num text-[3.6em] leading-none tracking-[-0.04em]">{d.precio}</b>
              <span className="text-[1.05em] leading-snug text-[#c4cadb]">
                con el código <b className="font-semibold tracking-[0.04em] text-white">{d.codigo}</b>
                <br />
                en la página, <s className="num">{d.precioPagina}</s>
              </span>
            </p>
            <ul className="mt-[1.2em] flex flex-col gap-[0.6em] border-t border-white/15 pt-[1.1em]">
              {['Todas las lecciones de tu curso', 'Práctica y prueba de cada tema', 'Simulacros como el examen real', 'Repaso de lo que fallas, hasta dominarlo'].map((t) => (
                <li key={t} className="flex gap-[0.6em] text-[1.12em]">
                  <CircleCheck className="mt-[0.12em] h-[1.15em] w-[1.15em] shrink-0 text-[#ff8a5c]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-[1.4em] text-[1.1em] text-[#525252]">
          Pago único, hasta {d.accesoHasta}
          {d.medios.length > 0 ? `, con ${lista(d.medios)}` : ''}. Sin mensualidades.
        </p>
      </Cuerpo>
    </Lamina>,

    // 7. Preguntas
    <Lamina key={7} n={7} oscura={false} {...comun}>
      <Marca oscuro={false} />
      <Cuerpo>
        <Titulo oscura={false}>Lo que siempre preguntan</Titulo>
        <dl className="mt-[2em] grid grid-cols-2 gap-x-[3.5em] gap-y-[2.2em]">
          {[
            {p: '¿Es del Ineval?', r: 'No. Pragma es independiente y prepara con el temario público de su ficha técnica.'},
            {p: '¿Qué curso me toca?', r: 'El de tu nombramiento: el Ineval te evalúa solo en esa especialidad.'},
            {p: '¿Necesito instalar algo?', r: 'No. Entras desde el navegador y, si quieres, la agregas a tu celular como una app.'},
            {p: '¿Cuánto cuesta?', r: `Un solo pago de ${d.precio} con el código ${d.codigo}, hasta ${d.accesoHasta}. En la página cuesta ${d.precioPagina}.`},
          ].map((x) => (
            <div key={x.p} className="border-t-[0.12em] border-[#111a2e] pt-[0.9em]">
              <dt className="text-[1.55em] font-semibold text-[#111a2e]">{x.p}</dt>
              <dd className="mt-[0.45em] text-[1.25em] leading-[1.5] text-[#525252]">{x.r}</dd>
            </div>
          ))}
        </dl>
      </Cuerpo>
    </Lamina>,

    // 8. Empieza hoy, con el QR del vendedor
    <Lamina key={8} n={8} oscura {...comun}>
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-[4em]">
        <div className="flex h-full flex-col">
          <Marca oscuro />
          <div className="my-auto">
            <h2 className="text-[3.1em] leading-[1.06] font-bold tracking-[-0.035em]">Escanea y empieza gratis hoy</h2>
            <ol className="mt-[1.6em] flex flex-col gap-[0.9em]">
              {['Escanea el código con la cámara', 'Crea tu cuenta con Google', 'Haz tu diagnóstico y mira tu puntaje'].map((t, i) => (
                <li key={t} className="flex items-center gap-[0.9em] text-[1.25em]">
                  <span className={`num grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-[0.55em] text-[0.85em] font-bold ${i % 2 ? 'bg-[#f0360a] text-white' : 'bg-white text-[#111a2e]'}`}>{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <p className="mt-[1.8em] text-[1.05em] text-[#c4cadb]">
              Con el código <b className="num font-bold tracking-[0.06em] text-white">{d.codigo}</b> pagas {d.precio} en vez de {d.precioPagina}. Si ya tienes cuenta, escríbelo antes de pagar.
            </p>
          </div>
        </div>
        <div className="w-[21em] rounded-[1.5em] bg-white p-[1.4em] text-center shadow-[0_2em_4em_-2em_rgba(0,0,0,0.5)]">
          <div className="aspect-square w-full [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{__html: d.qr}} />
          <p className="mt-[0.6em] text-[0.95em] font-semibold break-all text-[#111a2e]">{d.enlace.replace(/^https?:\/\//, '')}</p>
        </div>
      </div>
    </Lamina>,
  ];
}
