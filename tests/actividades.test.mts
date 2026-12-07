import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CONTENIDO} from '../contenido/index.ts';
import {actividadDeLeccion, mapaDeTema, MIN_HUECOS, mezclaFija, pasosDeEjemplo} from '../contenido/actividades.ts';

const temasAbiertos = () => CONTENIDO.bloques.flatMap((b) => b.unidades.flatMap((u) => u.temas)).filter((t) => t.abierto);
const leccionesAbiertas = () => temasAbiertos().flatMap((t) => t.lecciones);

test('el ejemplo se parte en pasos por frase, sin cortar decimales ni ordinales', () => {
  const p = pasosDeEjemplo('Distancia: 400 m. Desplazamiento: 0 m, porque llegó al mismo punto. Rapidez media: 400 ÷ 80 = 5 m/s.');
  const resaltado = (x: (typeof p)[number]) => x.trozos.filter((t) => t.calculo).map((t) => t.texto);
  assert.deepEqual(
    p.map((x) => [x.titulo, resaltado(x)]),
    [
      ['Distancia', []],
      ['Desplazamiento', []],
      ['Rapidez media', ['400 ÷ 80 = 5 m/s']],
    ]
  );
  // Solo el cálculo se resalta, no la frase entera; y el subnivel «s» no pasa a «S» (el azufre).
  assert.deepEqual(resaltado(pasosDeEjemplo('Orientación: con l = 0 hay un solo orbital, así que m = 0.')[0]), ['l = 0', 'm = 0']);
  assert.equal(pasosDeEjemplo('Subnivel: s corresponde a l = 0.')[0].texto, 's corresponde a l = 0.');
  assert.deepEqual(resaltado(pasosDeEjemplo('Sean p = estudio y q = apruebo.')[0]), [], '«p = estudio» no es un cálculo');
  assert.equal(pasosDeEjemplo('En la Tierra pesa 70 × 9,8 = 686 N y la 1.ª ley no cambia.').length, 1);
  for (const l of leccionesAbiertas())
    for (const s of l.contenido ?? []) if (s.tipo === 'ejemplo') assert.ok(pasosDeEjemplo(s.explicacion).length >= 1, `${l.id}: ejemplo sin pasos`);
});

test('cada actividad generada se puede resolver y no regala la respuesta', () => {
  let con = 0;
  for (const l of leccionesAbiertas()) {
    const a = actividadDeLeccion(l);
    if (!a) continue;
    con++;
    if (a.tipo === 'ordenar') {
      assert.ok(a.elementos.length >= 3 && new Set(a.elementos).size === a.elementos.length, `${l.id}: ordenar`);
      for (const e of a.elementos) assert.doesNotMatch(e, /^\d/, `${l.id}: «${e}» trae su número de orden`);
    }
    if (a.tipo === 'clasificar') {
      for (const g of [0, 1]) assert.ok(a.fichas.filter((f) => f.grupo === g).length >= 2, `${l.id}: grupo con menos de 2 fichas`);
      assert.equal(new Set(a.fichas.map((f) => f.texto)).size, a.fichas.length, `${l.id}: fichas repetidas`);
    }
    if (a.tipo === 'unir') {
      assert.equal(a.izquierda.length, a.derecha.length);
      assert.ok(a.izquierda.length >= 3, `${l.id}: unir con menos de 3 parejas`);
      assert.equal(new Set(a.derecha).size, a.derecha.length, `${l.id}: explicaciones repetidas`);
    }
  }
  assert.ok(con >= 100, `solo ${con} lecciones tienen actividad`);
});

test('el mapa tiene una rama por lección y sus huecos tienen respuesta única', () => {
  for (const t of temasAbiertos()) {
    const m = mapaDeTema(t);
    assert.equal(m.ramas.length, t.lecciones.length, t.id);
    assert.ok(m.huecos.length === 0 || m.huecos.length >= MIN_HUECOS, `${t.id}: ${m.huecos.length} huecos`);
    assert.equal(new Set(m.huecos.map((h) => h.respuesta.toLowerCase())).size, m.huecos.length, `${t.id}: dos huecos con la misma respuesta`);
    for (const h of m.huecos) assert.ok(h.rama >= 0 && h.rama < m.ramas.length && h.pista.trim() && h.respuesta.trim(), t.id);
  }
});

test('la mezcla de las fichas es fija, completa y nunca deja el orden correcto', () => {
  for (let n = 2; n <= 8; n++) {
    const xs = [...Array(n).keys()];
    const m = mezclaFija(xs);
    assert.deepEqual([...m].sort((a, b) => a - b), xs);
    assert.notDeepEqual(m, xs);
    assert.deepEqual(mezclaFija(xs), m);
  }
});
