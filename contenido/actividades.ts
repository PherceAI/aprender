import type {Leccion, Seccion} from './tipos';

// Piezas didácticas que salen solas de lo que ya enseñan las lecciones (como las tarjetas: contenido/tarjetas.ts).
// No se escriben a mano: si el docente experto corrige una lección, cambian solas.
// - pasosDeEjemplo: la explicación de un ejemplo, frase por frase, para revelarla paso a paso.
// - actividadDeLeccion: una actividad por lección (ordenar, clasificar o unir), al final, antes de la pregunta de control.
// - mapaDeTema: el tema completo en un esquema (para ver) y con huecos (para completar).

// ───────────── Ejemplo paso a paso ─────────────

export interface Paso {
  /** «Distancia» en «Distancia: 400 m». */
  titulo?: string;
  texto: string;
  /** El texto en trozos: los cálculos («400 ÷ 80 = 5 m/s») se resaltan; el resto de la frase, no. */
  trozos: {texto: string; calculo: boolean}[];
}

const MAX_TITULO_PASO = 40;

/** Parte la explicación en frases. Un punto seguido de mayúscula o número corta; «9,8» o «1.ª» no. */
export function pasosDeEjemplo(explicacion: string): Paso[] {
  return explicacion
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡0-9])/u)
    .map((f) => f.trim())
    .filter(Boolean)
    .map((f) => {
      const corte = f.indexOf(': ');
      const conTitulo = corte > 0 && corte <= MAX_TITULO_PASO;
      const texto = conTitulo ? mayuscula(f.slice(corte + 2)) : f;
      return {...(conTitulo ? {titulo: f.slice(0, corte)} : {}), texto, trozos: trozosDeCalculo(texto)};
    });
}

/** Palabras de una o dos letras que son de la frase y no del cálculo. */
const PALABRAS_CORTAS = new Set(['a', 'al', 'de', 'el', 'la', 'lo', 'en', 'y', 'e', 'o', 'u', 'es', 'un', 'se', 'su', 'si', 'no', 'ni', 'le', 'da', 'va', 'ya', 'mi', 'tu']);
const UNIDADES = new Set(['mol', 'atm', 'cal', 'kcal']);
const PUNTUACION_FINAL = /[.,;:]+$/u;
/** Una palabra que es parte de un cálculo: lleva número u operador, es una fórmula o unidad (PV, nRT, mol) o un símbolo (n, l, s, A). */
const esDeCalculo = (palabra: string) => {
  const w = palabra.replace(PUNTUACION_FINAL, '');
  return (
    w !== '' &&
    (/[\d₀-₉⁰-⁹²³=×·+\-−÷/()%°]/u.test(w) ||
      /\p{Lu}/u.test(w.slice(1)) ||
      /^\p{Lu}$/u.test(w) ||
      (w.length <= 2 && !PALABRAS_CORTAS.has(w.toLocaleLowerCase('es'))) ||
      UNIDADES.has(w))
  );
};

/** Alrededor de cada «=», las palabras del cálculo hasta donde la frase sigue con palabras o cierra con puntuación. */
export function trozosDeCalculo(texto: string): Paso['trozos'] {
  const palabras = [...texto.matchAll(/\S+/gu)].map((m) => ({w: m[0], ini: m.index!}));
  const rangos: [number, number][] = [];
  palabras.forEach((p, i) => {
    if (!p.w.includes('=')) return;
    let a = i;
    while (a > 0 && esDeCalculo(palabras[a - 1].w) && !PUNTUACION_FINAL.test(palabras[a - 1].w)) a--;
    let b = i;
    while (!PUNTUACION_FINAL.test(palabras[b].w) && b + 1 < palabras.length && esDeCalculo(palabras[b + 1].w)) b++;
    // «p = estudio»: si después del «=» siguen palabras y no un valor, no es un cálculo.
    if (b === i && p.w === '=') return;
    const ultima = palabras[b];
    rangos.push([palabras[a].ini, ultima.ini + ultima.w.replace(PUNTUACION_FINAL, '').length]);
  });
  const trozos: Paso['trozos'] = [];
  let desde = 0;
  for (const [ini, fin] of rangos) {
    if (fin <= desde) continue;
    const i = Math.max(ini, desde);
    if (i > desde) trozos.push({texto: texto.slice(desde, i), calculo: false});
    if (i === desde && trozos.at(-1)?.calculo) trozos.at(-1)!.texto += texto.slice(i, fin);
    else trozos.push({texto: texto.slice(i, fin), calculo: true});
    desde = fin;
  }
  if (desde < texto.length) trozos.push({texto: texto.slice(desde), calculo: false});
  return trozos;
}

// ───────────── Actividades de la lección ─────────────

export type Actividad =
  | {tipo: 'ordenar'; titulo: string; elementos: string[]}
  | {tipo: 'clasificar'; titulo: string; grupos: [string, string]; fichas: {texto: string; grupo: 0 | 1}[]}
  | {tipo: 'unir'; titulo: string; izquierda: string[]; derecha: string[]};

/** Solo una lista que el título presenta como secuencia se ordena: el orden de la lista es la respuesta. */
const SECUENCIA = /\b(fases?|etapas?|pasos?|secuencia|orden)\b/i;
const MAX_ELEMENTO = 70;
const MAX_FICHA = 90;
const MAX_TERMINO = 40;
const MAX_EXPLICACION = 110;
const MAX_FICHAS = 8;
const MAX_PAREJAS = 4;

const terminos = (s: Extract<Seccion, {tipo: 'puntos'}>) =>
  s.puntos.flatMap((p) => {
    const corte = p.indexOf(': ');
    return corte > 0 ? [{termino: p.slice(0, corte).trim(), explicacion: mayuscula(p.slice(corte + 2).trim())}] : [];
  });

function ordenar(s: Seccion): Actividad | null {
  if (s.tipo !== 'puntos' || !s.titulo || !SECUENCIA.test(s.titulo)) return null;
  if (s.puntos.length < 3 || s.puntos.length > 6) return null;
  // Sin el número de orden («1.º Agrupación» → «Agrupación»): si no, se regala la respuesta.
  const elementos = s.puntos.map((p) => {
    const corte = p.indexOf(': ');
    const e = corte > 0 && corte <= MAX_TERMINO ? p.slice(0, corte) : p;
    return mayuscula(e.replace(/^\s*\d+\s*\.?\s*[ºª°]?\s*[,.)-]?\s*/u, '').trim());
  });
  if (elementos.some((e) => e.length > MAX_ELEMENTO) || new Set(elementos).size !== elementos.length) return null;
  return {tipo: 'ordenar', titulo: s.titulo, elementos};
}

/**
 * Una columna que es una pregunta o un atributo («Qué propone», «Función», «Ejemplos») no es un grupo:
 * clasificar entre «Qué propone» y «Quién la sostuvo» no enseña nada. Solo se clasifica cuando las dos
 * columnas son cosas comparables (Diamante y Grafito, Lamarck y Darwin, Saturadas e Insaturadas).
 */
const COLUMNA_ATRIBUTO =
  /^(qu[eé]|c[oó]mo|qui[eé]n(es)?|a qui[eé]n|cu[aá]ndo|d[oó]nde|cu[aá]l(es)?|cu[aá]nt[oa]s?|para qu[eé]|por qu[eé]|funci[oó]n|funciones|ejemplos?|caracter[ií]sticas?|definici[oó]n|descripci[oó]n|significado|unidad|causas?|consecuencias?|fuentes?|tipos?|usos?|ventajas?|desventajas?|riesgos?|s[ií]ntomas?|prevenci[oó]n|tratamiento|importancia|fecha|altura|clima|lugar|[eé]poca|edad|duraci[oó]n|atribuciones|[oó]rganos?|cubierta|reproducci[oó]n|electrones|orbitales|n[uú]mero)(?=[\s,:(]|$)/iu;

function clasificar(s: Seccion, nombres: Set<string>): Actividad | null {
  if (s.tipo !== 'comparacion' || s.filas.length < 2) return null;
  if (s.columnas.some((c) => COLUMNA_ATRIBUTO.test(c.trim()))) return null;
  const fichas = s.filas
    .flatMap((f) => [
      {texto: `${f.aspecto}: ${tras2Puntos(f.a, nombres)}`, grupo: 0 as const},
      {texto: `${f.aspecto}: ${tras2Puntos(f.b, nombres)}`, grupo: 1 as const},
    ])
    .filter((x) => x.texto.length <= MAX_FICHA)
    .slice(0, MAX_FICHAS);
  const porGrupo = [0, 1].map((g) => fichas.filter((x) => x.grupo === g).length);
  if (porGrupo.some((n) => n < 2) || new Set(fichas.map((x) => x.texto)).size !== fichas.length) return null;
  return {tipo: 'clasificar', titulo: s.titulo ?? `${s.columnas[0]} o ${s.columnas[1]}`, grupos: s.columnas, fichas};
}

function unir(s: Seccion): Actividad | null {
  if (s.tipo !== 'puntos') return null;
  const pares = terminos(s)
    .filter((x) => x.termino.length <= MAX_TERMINO && x.explicacion.length <= MAX_EXPLICACION)
    .slice(0, MAX_PAREJAS);
  if (pares.length < 3 || new Set(pares.map((x) => x.termino)).size !== pares.length || new Set(pares.map((x) => x.explicacion)).size !== pares.length) return null;
  return {tipo: 'unir', titulo: s.titulo ?? 'Une cada idea con lo que significa', izquierda: pares.map((x) => x.termino), derecha: pares.map((x) => x.explicacion)};
}

/** Una comparación cuyas columnas son atributos: se une cada fila con lo que dice su primera columna. */
function unirFilas(s: Seccion): Actividad | null {
  if (s.tipo !== 'comparacion') return null;
  const pares = s.filas
    .map((f) => ({termino: f.aspecto.trim(), explicacion: mayuscula(f.a.trim())}))
    .filter((x) => x.termino.length <= MAX_TERMINO && x.explicacion.length <= MAX_EXPLICACION)
    .slice(0, MAX_PAREJAS);
  if (pares.length < 3 || new Set(pares.map((x) => x.termino)).size !== pares.length || new Set(pares.map((x) => x.explicacion)).size !== pares.length) return null;
  return {tipo: 'unir', titulo: s.titulo ?? `Une cada uno con ${minuscula(s.columnas[0])}`, izquierda: pares.map((x) => x.termino), derecha: pares.map((x) => x.explicacion)};
}

/**
 * La actividad de una lección: ordenar si hay una secuencia; si no, clasificar una comparación de dos cosas;
 * si no, unir una lista de términos; si no, unir las filas de una comparación con lo que dicen.
 */
export function actividadDeLeccion(l: Pick<Leccion, 'contenido'>): Actividad | null {
  const secciones = l.contenido ?? [];
  const nombres = nombresPropios(secciones);
  for (const generar of [ordenar, clasificar, unir, unirFilas]) {
    for (const s of secciones) {
      const a = generar(s, nombres);
      if (a) return a;
    }
  }
  return null;
}

/** Las palabras que la lección escribe con mayúscula en medio de una frase («en Francia», «(Kant)»): nombres propios. */
function nombresPropios(secciones: Seccion[]): Set<string> {
  const textos = secciones.flatMap((s): string[] => {
    switch (s.tipo) {
      case 'puntos':
        return [s.titulo ?? '', ...s.puntos];
      case 'comparacion':
        return [s.titulo ?? '', ...s.columnas, ...s.filas.flatMap((f) => [f.aspecto, f.a, f.b])];
      case 'ejemplo':
        return [s.titulo ?? '', s.situacion, s.explicacion];
      default:
        return 'texto' in s && typeof s.texto === 'string' ? [s.texto] : [];
    }
  });
  return new Set(textos.flatMap((t) => [...t.matchAll(/(?<=[\p{L}\p{N},)]\s+|\()\p{Lu}\p{L}+/gu)].map((m) => m[0])));
}

// ───────────── Mapa del tema ─────────────

export interface RamaMapa {
  leccionId: string;
  titulo: string;
  /** Los términos y aspectos que enseña la lección. */
  ideas: string[];
  /** Lo más importante de la lección (su pantalla «Para el examen»). */
  clave?: string;
}

export interface HuecoMapa {
  rama: number;
  /** La explicación que se muestra; el docente pone el término que le corresponde. */
  pista: string;
  respuesta: string;
}

export interface Mapa {
  ramas: RamaMapa[];
  /** Para completar el mapa: vacío si el tema no da suficientes huecos. */
  huecos: HuecoMapa[];
}

const MAX_IDEAS = 6;
const MAX_HUECOS_RAMA = 2;
const MAX_HUECOS = 6;
const MAX_PISTA = 160;
export const MIN_HUECOS = 3;

export function mapaDeTema(t: {lecciones: Pick<Leccion, 'id' | 'titulo' | 'contenido'>[]}): Mapa {
  const ramas: RamaMapa[] = [];
  const huecos: HuecoMapa[] = [];
  const usadas = new Set<string>();
  for (const [r, l] of t.lecciones.entries()) {
    const secciones = l.contenido ?? [];
    const ideas = [
      ...new Set(
        secciones.flatMap((s) => (s.tipo === 'puntos' ? terminos(s).map((x) => x.termino) : s.tipo === 'comparacion' ? s.filas.map((f) => f.aspecto.trim()) : []))
      ),
    ]
      .filter((x) => x.length <= MAX_TERMINO)
      .slice(0, MAX_IDEAS);
    const clave = secciones.find((s): s is Extract<Seccion, {tipo: 'clave'}> => s.tipo === 'clave')?.texto;
    ramas.push({leccionId: l.id, titulo: l.titulo, ideas, ...(clave ? {clave} : {})});

    const candidatos = secciones
      .flatMap((s) => (s.tipo === 'puntos' ? terminos(s) : []))
      .filter((x) => x.termino.length <= MAX_TERMINO && x.explicacion.length <= MAX_PISTA && !usadas.has(x.termino.toLowerCase()));
    for (const x of candidatos.slice(0, MAX_HUECOS_RAMA)) {
      usadas.add(x.termino.toLowerCase());
      huecos.push({rama: r, pista: x.explicacion, respuesta: x.termino});
    }
  }
  const elegidos = repartir(huecos, MAX_HUECOS);
  return {ramas, huecos: elegidos.length >= MIN_HUECOS ? elegidos : []};
}

/** Toma hasta n huecos, uno de cada rama por turno, para que el mapa entero participe. */
function repartir(hs: HuecoMapa[], n: number): HuecoMapa[] {
  const porRama = new Map<number, HuecoMapa[]>();
  for (const h of hs) porRama.set(h.rama, [...(porRama.get(h.rama) ?? []), h]);
  const out: HuecoMapa[] = [];
  for (let ronda = 0; out.length < n && [...porRama.values()].some((x) => x.length > ronda); ronda++) {
    for (const x of porRama.values()) if (x[ronda] && out.length < n) out.push(x[ronda]);
  }
  return out.sort((a, b) => a.rama - b.rama);
}

/**
 * Mezcla fija para las fichas de las actividades: sale de la cantidad y una semilla, así que es igual
 * en el servidor y en el teléfono y al recargar; nunca deja el orden correcto.
 */
export function mezclaFija(xs: number[], semilla = 3): number[] {
  const out = [...xs];
  let s = (out.length * 2654435761 + semilla) >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((x, i) => x === xs[i])) out.push(out.shift()!);
  return out;
}

/**
 * Una sigla, una fórmula, una unidad o un símbolo no cambia de mayúscula: después de la inicial, su primera palabra
 * lleva otra mayúscula, un número, un subíndice o un paréntesis (ADN, CO₂, Na₂O, Mg(OH)Cl, pH, sp³), o es una
 * consonante sola (el subnivel s, el nivel n: «S» sería el azufre). Las vocales y la «y» solas son palabras («a la…»).
 */
const esSiglaOFormula = (s: string) => {
  const p = s.trim().split(/[\s,.;:]/u)[0] ?? '';
  return /^\S+?[A-ZÁÉÍÓÚÑ0-9₀-₉⁰-⁹²³()]/u.test(p) || /^[b-df-hj-np-tv-xz]$/u.test(p);
};
export const mayuscula = (s: string) => (esSiglaOFormula(s) ? s : s.charAt(0).toLocaleUpperCase('es') + s.slice(1));
/** La explicación de la opción correcta sin su «Correcto:» (ya lo dice la pantalla), con su mayúscula. */
export const explicacionCorrecta = (s: string) => mayuscula(s.replace(/^Correcto:\s*/u, ''));
const minuscula = (s: string) => {
  const t = s.trim();
  return esSiglaOFormula(t) ? t : t.charAt(0).toLocaleLowerCase('es') + t.slice(1);
};
/**
 * «Locke, Berkeley y Hume», «Meinong y Christian von Ehrenfels»: dos o más nombres con mayúscula unidos por «y», «e»,
 * «o» o comas. No cuenta si empieza con un artículo («La Idea o Espíritu») ni una sola palabra («Polar»).
 */
const LISTA_DE_NOMBRES =
  /^(?!(?:El|La|Los|Las|Lo|Un|Una|Unos|Unas)\s)(?=.*(?:,\s|\s[yeo]\s))\p{Lu}\p{Ll}[\p{L}-]*(?:(?:,\s|\s[yeo]\s|\svon\s|\s)\p{Lu}\p{Ll}[\p{L}-]*)+\.?$/u;
/**
 * Lo que va después de «Aspecto:» en una ficha baja su mayúscula, salvo una sigla o fórmula, una lista de nombres
 * o un nombre que la lección escribe con mayúscula en medio de una frase («Platón», «Hegel», «México»).
 */
const tras2Puntos = (s: string, nombres: Set<string>) => {
  const t = s.trim();
  const primera = t.match(/^\p{L}+/u)?.[0];
  if (!primera || esSiglaOFormula(t) || LISTA_DE_NOMBRES.test(t) || nombres.has(primera)) return t;
  return minuscula(t);
};
