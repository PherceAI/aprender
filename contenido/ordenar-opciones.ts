import type {Cuatro, Pregunta} from './tipos';

// Al escribir las preguntas es cómodo poner la correcta primero, y así quedaron casi todas las de Matemática,
// pedagógicos y el diagnóstico de EGB: el docente acertaba eligiendo siempre la A. La interfaz no mezcla las opciones,
// así que se ordenan aquí, una sola vez y siempre igual para cada pregunta (depende solo de su id):
// la correcta cae en cualquiera de las 4 posiciones y la explicación de cada opción viaja con ella.

/** FNV-1a de 32 bits: el mismo id da siempre el mismo número. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Posición nueva de cada opción: orden[k] = índice original de la opción que queda en el lugar k. */
export function ordenDeOpciones(p: Pick<Pregunta, 'id' | 'correcta'>): Cuatro<number> {
  const h = hash(p.id);
  const destino = h % 4;
  const distractores = [0, 1, 2, 3].filter((i) => i !== p.correcta);
  const giro = (h >>> 2) % 3;
  const resto = [...distractores.slice(giro), ...distractores.slice(0, giro)];
  resto.splice(destino, 0, p.correcta);
  return resto as Cuatro<number>;
}

export function ordenarOpciones(p: Pregunta): Pregunta {
  // En las de dibujo la opción i es la zona i del laboratorio: ya vienen mezcladas a mano.
  if (p.dibujo) return p;
  const orden = ordenDeOpciones(p);
  return {
    ...p,
    opciones: orden.map((i) => p.opciones[i]) as Cuatro<string>,
    explicaciones: orden.map((i) => p.explicaciones[i]) as Cuatro<string>,
    correcta: orden.indexOf(p.correcta) as 0 | 1 | 2 | 3,
  };
}
