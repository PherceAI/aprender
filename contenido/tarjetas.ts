import type {Seccion, Tema} from './tipos';

// Las tarjetas de repaso salen solas de lo que ya enseñan las lecciones; no se escriben a mano.
// Tres fuentes, todas revisables por el docente experto en la propia lección:
// - las listas «término: explicación» (al frente el término, atrás la explicación);
// - las filas de una comparación (al frente la fila, atrás sus dos columnas);
// - los ejemplos de la vida real (al frente la situación, atrás la explicación).
// Se toman de todas las lecciones por turnos, hasta MAX_TARJETAS. El id sale del texto del frente:
// si una lección cambia de orden, la tarjeta y su repaso se conservan; si se reescribe, es otra tarjeta.

export const MIN_TARJETAS = 4;
export const MAX_TARJETAS = 10;
const MAX_TERMINO = 60;

export interface LineaReverso {
  etiqueta?: string;
  texto: string;
}

export interface Tarjeta {
  id: string;
  leccionId: string;
  /** De dónde sale: el título de la lista, la comparación o el ejemplo. */
  contexto: string;
  frente: string;
  /** Una línea, o dos con etiqueta (las columnas de una comparación: el frente las muestra como pista). */
  reverso: LineaReverso[];
}

type Candidata = Omit<Tarjeta, 'id' | 'leccionId'>;

function deSeccion(s: Seccion, titulo: string): Candidata[] {
  switch (s.tipo) {
    case 'puntos':
      return s.puntos.flatMap((p) => {
        const corte = p.indexOf(': ');
        if (corte < 1 || corte > MAX_TERMINO) return [];
        const frente = p.slice(0, corte).trim();
        const texto = p.slice(corte + 2).trim();
        if (!frente || !texto) return [];
        return [{contexto: s.titulo ?? titulo, frente, reverso: [{texto: mayuscula(texto)}]}];
      });
    case 'comparacion':
      return s.filas
        .filter((f) => f.aspecto.trim() && f.a.trim() && f.b.trim())
        .map((f) => ({
          contexto: s.titulo ?? titulo,
          frente: f.aspecto.trim(),
          reverso: [
            {etiqueta: s.columnas[0], texto: f.a.trim()},
            {etiqueta: s.columnas[1], texto: f.b.trim()},
          ],
        }));
    case 'ejemplo':
      return [{contexto: s.titulo ?? 'Ejemplo', frente: s.situacion.trim(), reverso: [{texto: s.explicacion.trim()}]}];
    default:
      return [];
  }
}

/** El mazo de un tema, en el orden en que se estudia. */
export function tarjetasDeTema(t: Tema): Tarjeta[] {
  const porLeccion = t.lecciones.map((l) => (l.contenido ?? []).flatMap((s) => deSeccion(s, l.titulo)).map((c) => ({...c, leccionId: l.id})));
  const mazo: Tarjeta[] = [];
  const vistos = new Set<string>();
  for (let ronda = 0; mazo.length < MAX_TARJETAS && porLeccion.some((cs) => cs.length > ronda); ronda++) {
    for (const cs of porLeccion) {
      const c = cs[ronda];
      if (!c || mazo.length >= MAX_TARJETAS) continue;
      const clave = normalizar(c.frente);
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      mazo.push({id: `${t.id}-${huella(clave)}`, ...c});
    }
  }
  return mazo;
}

const mayuscula = (s: string) => s.charAt(0).toLocaleUpperCase('es') + s.slice(1);
const normalizar = (s: string) => s.toLocaleLowerCase('es').replace(/\s+/g, ' ').trim();

/** FNV-1a de 32 bits en base 36: corto, estable y sin dependencias. */
function huella(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}
