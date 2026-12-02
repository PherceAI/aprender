// Piezas de la web pública que comparten la portada (/) y la página del equipo de ventas (/equipo):
// el logo, los estilos de botones y títulos, y el pie en azul marino.

export const MARINO = 'bg-[#111a2e]';
export const boton =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-6 text-[15px] font-semibold whitespace-nowrap transition-[transform,background-color] active:translate-y-px';
export const principal = `${boton} bg-[#d42d06] text-white hover:bg-[#b92705]`;
export const contorno = `${boton} border-[1.5px] border-[#111a2e] bg-surface text-[#111a2e] hover:bg-bg dark:border-line dark:text-ink`;
export const tarjeta = 'rounded-[16px] border border-line bg-surface';
export const tituloSeccion = 'text-[26px] leading-[1.15] font-bold tracking-[-0.03em] text-ink sm:text-[34px]';
export const tituloColumna = 'text-[22px] leading-tight font-bold tracking-[-0.03em] text-ink sm:text-[24px]';

function Simbolo({className = 'h-[34px] w-[34px]'}: {className?: string}) {
  const mascara = 'url(/marca/pragma-simbolo.png) center / contain no-repeat';
  return <span aria-hidden className={`shrink-0 bg-accent ${className}`} style={{WebkitMask: mascara, mask: mascara}} />;
}

export function Logo({oscuro = false}: {oscuro?: boolean}) {
  return (
    <span className="flex items-center gap-2.5">
      <Simbolo />
      <span className="leading-none">
        <span className={`block text-[21px] font-bold tracking-[-0.03em] ${oscuro ? 'text-white' : 'text-ink'}`}>Pragma</span>
        <span className={`mt-1 hidden text-[11.5px] min-[480px]:block ${oscuro ? 'text-[#9aa3b8]' : 'text-ink-3'}`}>Academia para docentes</span>
      </span>
    </span>
  );
}

function Columna({titulo, enlaces}: {titulo: string; enlaces: [string, string][]}) {
  return (
    <div>
      <h4 className="mb-3.5 text-[15px] font-semibold text-white">{titulo}</h4>
      {enlaces.map(([t, href]) => (
        <a key={t} href={href} className="block py-[5px] text-[14px] hover:text-white" {...(href.startsWith('http') || href.endsWith('.pdf') ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          {t}
        </a>
      ))}
    </div>
  );
}

export function PiePortada({whatsapp}: {whatsapp: string}) {
  return (
    <footer className={`${MARINO} mt-16 text-[#c4cadb]`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-8 py-14 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="col-span-2 lg:col-span-1">
            <Logo oscuro />
            <p className="mt-3.5 max-w-[36ch] text-[14px] leading-relaxed">
              Preparación para la Evaluación del Desempeño Docente 2027. Pragma no es el Ineval ni habla en su nombre: el temario sale de su ficha técnica pública.
            </p>
          </div>
          <Columna
            titulo="Plataforma"
            enlaces={[
              ['Cursos', '/#cursos'],
              ['Cómo funciona', '/#como-funciona'],
              ['Precio', '/#planes'],
              ['Preguntas', '/#preguntas'],
              ['Trabaja con nosotros', '/equipo'],
            ]}
          />
          <Columna titulo="Fichas oficiales" enlaces={[['EGB 2.º a 7.º (PDF)', '/ficha-tecnica-egb.pdf'], ['Ciencias Naturales (PDF)', '/ficha-tecnica-ccnn.pdf'], ['Biología (PDF)', '/ficha-tecnica-biologia.pdf'], ['Química (PDF)', '/ficha-tecnica-quimica.pdf'], ['Filosofía (PDF)', '/ficha-tecnica-filosofia.pdf'], ['Emprendimiento y Gestión (PDF)', '/ficha-tecnica-emprendimiento.pdf'], ['Estudios Sociales (PDF)', '/ficha-tecnica-sociales.pdf']]} />
          <Columna titulo="Tu cuenta" enlaces={[['Empieza gratis', '/registro'], ['Ingresar', '/ingresar'], ['WhatsApp', whatsapp]]} />
        </div>
        <div className="flex flex-col gap-1.5 border-t border-white/10 py-[18px] text-[13px] sm:flex-row sm:justify-between">
          <span>© 2026 Pragma. Todos los derechos reservados.</span>
          <span>Hecho en Ecuador para sus docentes</span>
        </div>
      </div>
    </footer>
  );
}
