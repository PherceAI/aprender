import type {Cuatro, Formato, Pregunta, Seccion, Uso} from './tipos';

// Piezas para escribir un tema abierto: sus lecciones (por número) y sus preguntas en una línea cada una.
// La correcta se puede escribir en cualquier posición: contenido/ordenar-opciones.ts las reparte al cargar.

export type TemaAbierto = {abierto: true; contenido: Record<number, Seccion[]>; minutos?: Record<number, number>};

/** Diagnóstico del tema («¿Ya lo sabes?») y prueba del tema. */
export const D: Uso[] = ['diagnostico-tema', 'prueba'];
/** Práctica de la lección y prueba del tema. */
export const PP: Uso[] = ['practica', 'prueba'];

type Extra = {formato?: Formato; elementos?: Pregunta['elementos']; solucion?: number[]};

export const q = (
  id: string,
  leccionId: string,
  usos: Uso[],
  dificultad: 1 | 2 | 3,
  enunciado: string,
  opciones: Cuatro<string>,
  correcta: 0 | 1 | 2 | 3,
  explicaciones: Cuatro<string>,
  extra: Extra = {}
): Pregunta => ({
  id,
  temaId: leccionId.replace(/-\d+$/, ''),
  leccionId,
  formato: extra.formato ?? 'simple',
  dificultad,
  usos: [...usos],
  enunciado,
  opciones,
  correcta,
  explicaciones,
  ...(extra.elementos ? {elementos: extra.elementos} : {}),
  ...(extra.solucion ? {solucion: extra.solucion} : {}),
});
