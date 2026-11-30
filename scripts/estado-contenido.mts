// Estado del contenido: errores del validador y temas abiertos por curso. npx tsx scripts/estado-contenido.mts
import {CONTENIDO} from '../contenido/index.ts';
import {validarContenido} from '../contenido/validar.ts';

const errores = validarContenido(CONTENIDO);
console.log(errores.length ? `${errores.length} errores:\n- ${errores.join('\n- ')}` : 'Contenido sin errores');
for (const b of CONTENIDO.bloques) {
  const porGrupo = new Map<string, {abiertos: number; total: number; lecciones: number}>();
  for (const u of b.unidades) {
    const g = u.asignatura ?? b.nombre;
    const x = porGrupo.get(g) ?? {abiertos: 0, total: 0, lecciones: 0};
    for (const t of u.temas) {
      x.total++;
      if (t.abierto) x.abiertos++;
      x.lecciones += t.lecciones.length;
    }
    porGrupo.set(g, x);
  }
  for (const [g, x] of porGrupo) console.log(`${x.abiertos === x.total ? '✔' : '·'} ${g}: ${x.abiertos} de ${x.total} temas (${x.lecciones} lecciones)`);
}
console.log(`${CONTENIDO.preguntas.length} preguntas en total`);

// Estándar de cada lección abierta: 4 piezas o más y 3 preguntas o más para practicar (la práctica toma 3).
const cortas: string[] = [];
for (const b of CONTENIDO.bloques) for (const u of b.unidades) for (const t of u.temas.filter((x) => x.abierto)) {
  for (const l of t.lecciones) {
    const n = CONTENIDO.preguntas.filter((p) => p.leccionId === l.id && p.usos.some((x) => x === 'practica' || x === 'prueba')).length;
    const piezas = l.contenido?.length ?? 0;
    if (n < 3 || piezas < 4) cortas.push(`${l.id}: ${n} preguntas, ${piezas} piezas`);
  }
}
console.log(cortas.length ? `${cortas.length} lecciones bajo el estándar:\n- ${cortas.join('\n- ')}` : 'Todas las lecciones abiertas cumplen el estándar');
