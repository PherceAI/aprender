import type {Db} from './db';
import {LECCIONES_GRATIS_TEXTO} from './acceso';
import {ACCESO_HASTA, datosCobro, precioConCodigoTexto, precioTexto} from './pagos';
import {configPayphone} from './payphone';
import {enlaceReferido, qrSvg} from './referido-web';
import type {Referidor} from './referidos';
import type {DatosPresentacion} from '@/components/presentacion';
import {CONTENIDO} from '@/contenido';
import type {Bloque} from '@/contenido/tipos';
import fotoEgb from '@/public/landing/cursos/egb.jpg';
import fotoCcnn from '@/public/landing/cursos/ccnn.jpg';

// Los datos de la presentación del vendedor (components/presentacion.tsx): su nombre, código y QR, y las cifras
// calculadas del contenido (nunca escritas a mano). Los usan /presentacion y la vista previa de «Mis ventas».

// Biología usa la foto del microscopio (ciencias) hasta tener una propia.
const FOTOS: Record<string, DatosPresentacion['cursos'][number]['foto']> = {'egb-elemental-media': fotoEgb, 'ccnn-egb-superior': fotoCcnn, 'biologia-bgu': fotoCcnn, 'quimica-bgu': fotoCcnn, 'filosofia-bgu': fotoEgb, 'emprendimiento-bgu': fotoEgb, 'estudios-sociales-egb-superior': fotoEgb};
const bloque = (id: string) => CONTENIDO.bloques.find((b) => b.id === id) as Bloque;
const temasDe = (b: Bloque) => b.unidades.flatMap((u) => u.temas);
const leccionesDe = (b: Bloque) => temasDe(b).flatMap((t) => t.lecciones).filter((l) => l.contenido?.length).length;

const CURSOS = CONTENIDO.especialidades
  .filter((e) => e.estado === 'activa')
  .sort((a, b) => a.orden - b.orden)
  .map((e) => {
    const bloques = e.bloques.map(bloque);
    return {
      id: e.id,
      nombre: e.nombre,
      nivel: e.nivel,
      temas: bloques.reduce((n, b) => n + temasDe(b).length, 0),
      lecciones: bloques.reduce((n, b) => n + leccionesDe(b), 0),
      foto: FOTOS[e.id] ?? fotoEgb,
    };
  });

const GENERALES = bloque('generales');
const ESPECIALIDAD = CONTENIDO.bloques.find((b) => !b.compartido) as Bloque;
const MUESTRA = (() => {
  const p = CONTENIDO.preguntas.find((x) => x.id === 'diag-gen-05')!;
  return {tema: 'Metodologías', enunciado: p.enunciado, opciones: p.opciones as string[], correcta: p.correcta, explicacion: (p.explicaciones as string[])[p.correcta] ?? ''};
})();
const TOTALES = {
  temas: CONTENIDO.bloques.reduce((n, b) => n + temasDe(b).length, 0),
  lecciones: CONTENIDO.bloques.reduce((n, b) => n + leccionesDe(b), 0),
  preguntas: CONTENIDO.preguntas.length,
};

/** Los medios de pago que el docente ve hoy: Deuna y transferencia si el administrador los cargó, tarjeta si Payphone está listo. */
export async function mediosDePago(db: Db): Promise<string[]> {
  const cobro = await datosCobro(db);
  return [cobro.deunaQr || cobro.deunaLink ? 'Deuna' : null, cobro.cuentas ? 'transferencia' : null, configPayphone() ? 'tarjeta' : null].filter((x): x is string => Boolean(x));
}

export async function datosPresentacion(db: Db, v: Referidor): Promise<DatosPresentacion> {
  const enlace = enlaceReferido(v.codigo);
  return {
    vendedor: v.nombre,
    codigo: v.codigo,
    enlace,
    qr: await qrSvg(enlace),
    precio: precioConCodigoTexto(),
    precioPagina: precioTexto(),
    accesoHasta: ACCESO_HASTA,
    leccionesGratis: LECCIONES_GRATIS_TEXTO,
    medios: await mediosDePago(db),
    generales: {preguntas: GENERALES.preguntasExamen, minutos: GENERALES.minutosExamen},
    especialidad: {preguntas: ESPECIALIDAD.preguntasExamen, minutos: ESPECIALIDAD.minutosExamen},
    cursos: CURSOS,
    totales: TOTALES,
    muestra: MUESTRA,
  };
}
