import {CONTENIDO} from '../contenido/index.ts';
import {validarContenido} from '../contenido/validar.ts';
import {tarjetasDeTema} from '../contenido/tarjetas.ts';
import {actividadDeLeccion, mapaDeTema} from '../contenido/actividades.ts';
const e = validarContenido(CONTENIDO); console.log('errores', e.length); for (const x of e) console.log(' -', x);
const temas = CONTENIDO.bloques.find(b=>b.id==='bio-disciplinares')!.unidades.flatMap(u=>u.temas);
console.log('abiertos', temas.filter(t=>t.abierto).length, 'de', temas.length, 'preguntas bio', CONTENIDO.preguntas.filter(p=>p.temaId.startsWith('bio-')).length);
for (const t of temas.filter(t=>t.abierto)) console.log(t.id, 'tarjetas', tarjetasDeTema(t).length, 'act', t.lecciones.map(l=>actividadDeLeccion(l)?.tipo ?? '-').join(','), 'huecos', mapaDeTema(t).huecos.length);
