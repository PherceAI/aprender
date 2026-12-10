// Prueba de carga: N docentes usando Pragma a la vez, de punta a punta, contra un servidor de producción LOCAL.
// Registro → especialidad → diagnóstico completo → lección gratis → práctica → simulacro → aviso de pago → salir y volver a entrar.
// La entrada es solo con Google, que no se puede automatizar: la prueba crea la cuenta en la base y firma la cookie
// de sesión como lo haría el regreso de Google (por eso usa el mismo SESSION_SECRET del servidor).
// Nunca apuntar a producción: crea cuentas, intentos y pagos de prueba.
//
// Preparación (una vez): un Postgres local y la app compilada corriendo en modo producción.
//   docker run -d --name pragma-carga-pg -e POSTGRES_PASSWORD=carga -e POSTGRES_DB=pragma -p 54329:5432 postgres:16-alpine
//   npm run build && cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
//   cd .next/standalone && DATABASE_URL=postgres://postgres:carga@127.0.0.1:54329/pragma SESSION_SECRET=x PORT=3300 //     HOSTNAME=127.0.0.1 NODE_ENV=production node server.js
//
//   node scripts/carga.mjs                       300 docentes, rampa de 20 s
//   USUARIOS=50 RAMPA=5 node scripts/carga.mjs
//   MISMA_IP=1 USUARIOS=30 node scripts/carga.mjs  todos desde la misma conexión (una escuela con un solo WiFi)
//
// Variables: BASE (http://127.0.0.1:3300), DATABASE_URL (la misma base del servidor, para leer las preguntas de cada intento),
// PENSAR_MIN / PENSAR_MAX (ms entre respuestas), SALIDA (archivo .json con el detalle).

import {createRequire} from 'node:module';
import {execFile} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {createHmac, randomBytes} from 'node:crypto';
import pg from 'pg';

const require = createRequire(import.meta.url);
const {encodeReply} = require('next/dist/compiled/react-server-dom-webpack/client.node.js');
const manifiesto = require('../.next/server/server-reference-manifest.json');

const BASE = process.env.BASE || 'http://127.0.0.1:3300';
if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(BASE)) throw new Error('La prueba de carga solo corre contra un servidor local');
const USUARIOS = Number(process.env.USUARIOS || 300);
const RAMPA = Number(process.env.RAMPA || 20) * 1000;
const PENSAR_MIN = Number(process.env.PENSAR_MIN || 800);
const PENSAR_MAX = Number(process.env.PENSAR_MAX || 2500);
const MISMA_IP = process.env.MISMA_IP === '1';
const ESPECIALIDAD = process.env.ESPECIALIDAD || 'ccnn-egb-superior';
const SALIDA = process.env.SALIDA || 'carga-resultado.json';
// CONTAR=1 (con USUARIOS=1): cuántas consultas a Postgres hace cada paso. Necesita la extensión pg_stat_statements.
const CONTAR = process.env.CONTAR === '1';
const consultas = new Map();
const CORRIDA = randomBytes(3).toString('hex');

const SESSION_SECRET = process.env.SESSION_SECRET || 'x';
/** La misma cookie que firma lib/auth/sesion.ts al volver de Google. */
function cookieSesion(uid) {
  const cuerpo = Buffer.from(JSON.stringify({uid, rol: 'docente', iat: Math.floor(Date.now() / 1000)})).toString('base64url');
  return `${cuerpo}.${createHmac('sha256', SESSION_SECRET).update(cuerpo).digest('base64url')}`;
}

const db = new pg.Pool({connectionString: process.env.DATABASE_URL || 'postgres://postgres:carga@127.0.0.1:54329/pragma', max: 5});

const ACCION = {};
for (const [id, v] of Object.entries(manifiesto.node)) ACCION[v.exportedName] = id;

// ───── Medición ─────
const pasos = new Map(); // nombre → {ms: [], errores: [] }
function anotar(nombre, ms, error) {
  const p = pasos.get(nombre) ?? {ms: [], errores: []};
  p.ms.push(ms);
  if (error) p.errores.push(error);
  pasos.set(nombre, p);
}
const pct = (xs, q) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const pensar = () => esperar(PENSAR_MIN + Math.random() * (PENSAR_MAX - PENSAR_MIN));

class Fallo extends Error {}

async function transacciones() {
  // pg_stat_statements cuenta cada consulta al terminar (pg_stat_database se actualiza con retraso).
  const {rows} = await db.query(`select coalesce(sum(calls), 0)::int as n from pg_stat_statements`);
  return rows[0].n;
}

// ───── Un navegador mínimo: cookies, páginas y acciones del servidor ─────
class Docente {
  constructor(n) {
    this.n = n;
    this.cookies = new Map();
    this.ip = MISMA_IP ? '181.199.10.10' : `10.${(n >> 16) & 255}.${(n >> 8) & 255}.${n & 255}`;
    this.correo = `carga-${CORRIDA}-${n}@prueba.local`;
    this.id = `u_carga_${CORRIDA}_${n}`;
  }
  cabeceras(extra = {}) {
    const h = {'x-forwarded-for': this.ip, 'user-agent': 'pragma-carga/1', ...extra};
    if (this.cookies.size) h.cookie = [...this.cookies].map(([k, v]) => `${k}=${v}`).join('; ');
    return h;
  }
  guardarCookies(res) {
    for (const c of res.headers.getSetCookie()) {
      const [par] = c.split(';');
      const i = par.indexOf('=');
      const k = par.slice(0, i).trim();
      const v = par.slice(i + 1).trim();
      if (!v || /max-age=0|expires=thu, 01 jan 1970/i.test(c)) this.cookies.delete(k);
      else this.cookies.set(k, v);
    }
  }
  async medir(nombre, fn) {
    const antes = CONTAR ? await transacciones() : 0;
    const t = performance.now();
    try {
      const r = await fn();
      anotar(nombre, performance.now() - t);
      if (CONTAR) consultas.set(nombre, (consultas.get(nombre) ?? 0) + (await transacciones()) - antes - 1);
      return r;
    } catch (e) {
      anotar(nombre, performance.now() - t, e instanceof Fallo ? e.message : `${e.name}: ${e.message}`);
      throw e;
    }
  }
  /** GET de una página. Sigue redirecciones normales (no las del login). */
  pagina(nombre, ruta, {esperado} = {}) {
    return this.medir(nombre, async () => {
      const res = await fetch(BASE + ruta, {headers: this.cabeceras(), redirect: 'manual', signal: AbortSignal.timeout(60_000)});
      this.guardarCookies(res);
      const cuerpo = await res.text();
      if (res.status >= 500) throw new Fallo(`${ruta} → ${res.status}`);
      if (res.status >= 300 && res.status < 400) {
        const a = res.headers.get('location') ?? '';
        if (esperado && !a.includes(esperado)) throw new Fallo(`${ruta} → redirige a ${a}`);
        return {status: res.status, destino: a, cuerpo};
      }
      if (res.status !== 200) throw new Fallo(`${ruta} → ${res.status}`);
      return {status: 200, cuerpo};
    });
  }
  /** Llama una acción del servidor como lo hace el navegador (POST con Next-Action). */
  accion(nombre, ruta, accion, args) {
    return this.medir(nombre, async () => {
      const id = ACCION[accion];
      if (!id) throw new Fallo(`No existe la acción ${accion}`);
      const cuerpo = await encodeReply(args);
      const h = this.cabeceras({accept: 'text/x-component', 'next-action': id});
      if (typeof cuerpo === 'string') h['content-type'] = 'text/plain;charset=UTF-8';
      const res = await fetch(BASE + ruta, {method: 'POST', headers: h, body: cuerpo, redirect: 'manual', signal: AbortSignal.timeout(60_000)});
      this.guardarCookies(res);
      const texto = await res.text();
      if (res.status >= 500) throw new Fallo(`${accion} → ${res.status}`);
      const destino = res.headers.get('x-action-redirect')?.split(';')[0] ?? null;
      return {status: res.status, destino, texto};
    });
  }
}

function exigir(cond, msj) {
  if (!cond) throw new Fallo(msj);
}

async function preguntasDe(intentoId) {
  const {rows} = await db.query('select pregunta_ids from intentos where id = $1', [intentoId]);
  return rows[0]?.pregunta_ids ?? [];
}

async function responderTodo(d, ruta, intentoId, paso, {seguridad} = {}) {
  const ids = await preguntasDe(intentoId);
  exigir(ids.length, `${paso}: intento sin preguntas`);
  for (const p of ids) {
    await pensar();
    const r = await d.accion(paso, ruta, 'accionResponder', [intentoId, p, {elegida: Math.floor(Math.random() * 4), seguridad, segundos: 5 + Math.random() * 30}]);
    exigir(r.texto.includes('"registrada":true'), `${paso}: ${r.texto.match(/"error":"[^"]+"/)?.[0] ?? 'respuesta inesperada'}`);
  }
}

// ───── El recorrido de un docente ─────
async function recorrido(n, ctx) {
  const d = new Docente(n);
  await d.pagina('GET portada', '/');
  if (n % 3 === 0) await d.pagina('GET enlace /r/CODIGO', `/r/${ctx.codigo}`, {esperado: '/registro'});
  await d.pagina('GET registro', '/registro');
  await pensar();
  // Vuelve de Google con su cuenta nueva y gratis (como ingresarConGoogle).
  await d.medir('registrarse', () =>
    db.query(`insert into usuarios (id, nombre, correo, clave_hash, rol, plan) values ($1, $2, $3, 'google', 'docente', 'gratis')`, [d.id, `Docente Carga ${n}`, d.correo])
  );
  d.cookies.set('rd_sesion', cookieSesion(d.id));

  await d.pagina('GET bienvenida', '/bienvenida');
  await pensar();
  const esp = await d.accion('elegir especialidad', '/bienvenida', 'accionElegirEspecialidad', [ESPECIALIDAD]);
  exigir(esp.destino === '/diagnostico', `especialidad → ${esp.destino}`);

  // Diagnóstico de entrada completo.
  await d.pagina('GET diagnóstico', '/diagnostico');
  const ini = await d.accion('iniciar diagnóstico', '/diagnostico', 'accionIniciar', ['diagnostico']);
  exigir(ini.destino?.startsWith('/diagnostico/'), `iniciar diagnóstico → ${ini.destino} ${ini.texto.slice(0, 120)}`);
  const diag = ini.destino.split('/')[2];
  await d.pagina('GET pregunta diagnóstico', `/diagnostico/${diag}`);
  await responderTodo(d, `/diagnostico/${diag}`, diag, 'responder diagnóstico', {seguridad: 'creo'});
  const fin = await d.accion('terminar diagnóstico', `/diagnostico/${diag}`, 'accionTerminar', [diag, 'diagnostico']);
  exigir(fin.destino?.endsWith('/resultado'), `terminar diagnóstico → ${fin.destino}`);
  await d.pagina('GET resultado diagnóstico', fin.destino);

  // Recorre la plataforma.
  for (const [nombre, ruta] of [
    ['GET inicio', '/inicio'],
    ['GET curso', '/curso'],
    ['GET mi progreso', '/perfil'],
    ['GET repaso', '/repaso'],
    ['GET evaluación', '/evaluacion'],
    ['GET acceso', '/acceso'],
  ]) {
    await pensar();
    await d.pagina(nombre, ruta);
  }

  // Una lección gratis y su práctica.
  const l = ctx.lecciones[n % ctx.lecciones.length];
  await d.pagina('GET tema', `/curso/${l.tema}`);
  const el = await d.accion('elegir lección gratis', `/curso/${l.tema}`, 'accionElegirLeccion', [l.id]);
  exigir(el.destino === `/leccion/${l.id}`, `elegir lección → ${el.destino}`);
  await d.pagina('GET lección', `/leccion/${l.id}`);
  await pensar();
  const vista = await d.accion('marcar lección vista', `/leccion/${l.id}`, 'accionMarcarLeccion', [l.id]);
  exigir(vista.texto.includes('"ok":true'), 'marcar lección: sin ok');
  const pr = await d.accion('iniciar práctica', `/leccion/${l.id}`, 'accionIniciar', ['practica', l.id]);
  exigir(pr.destino?.startsWith('/practicar/'), `iniciar práctica → ${pr.destino} ${pr.texto.match(/"error":"[^"]+"/)?.[0] ?? ''}`);
  const prId = pr.destino.split('/')[2];
  await d.pagina('GET práctica', `/practicar/${prId}`);
  await responderTodo(d, `/practicar/${prId}`, prId, 'responder práctica');
  const finPr = await d.accion('terminar práctica', `/practicar/${prId}`, 'accionTerminar', [prId, 'practicar']);
  await d.pagina('GET resultado práctica', finPr.destino);

  // La mitad hace su simulacro gratis.
  if (n % 2 === 0) {
    await d.pagina('GET simulacros', '/simulacro');
    const si = await d.accion('iniciar simulacro', '/simulacro', 'accionIniciar', ['simulacro']);
    exigir(si.destino?.startsWith('/practicar/'), `iniciar simulacro → ${si.destino} ${si.texto.match(/"error":"[^"]+"/)?.[0] ?? ''}`);
    const siId = si.destino.split('/')[2];
    await d.pagina('GET simulacro', `/practicar/${siId}`);
    await responderTodo(d, `/practicar/${siId}`, siId, 'responder simulacro');
    const finSi = await d.accion('terminar simulacro', `/practicar/${siId}`, 'accionTerminar', [siId, 'practicar']);
    await d.pagina('GET resultado simulacro', finSi.destino);
  }

  // Uno de cada cinco avisa su pago por Deuna.
  if (n % 5 === 0) {
    await d.pagina('GET acceso', '/acceso');
    await pensar();
    const fp = new FormData();
    fp.set('metodo', 'deuna');
    fp.set('referencia', `DEUNA-${CORRIDA}-${n}`);
    const pago = await d.accion('avisar pago', '/acceso', 'accionAvisarPago', [undefined, fp]);
    exigir(pago.texto.includes('Recibimos tu aviso'), `avisar pago: ${pago.texto.match(/"error":"[^"]+"/)?.[0] ?? 'sin confirmación'}`);
  }

  // Sale y vuelve a entrar con Google.
  const salir = await d.accion('salir', '/inicio', 'accionSalir', []);
  exigir(salir.destino === '/', `salir → ${salir.destino}`);
  d.cookies.delete('rd_sesion');
  await d.pagina('GET ingresar', '/ingresar');
  await pensar();
  d.cookies.set('rd_sesion', cookieSesion(d.id));
  await d.pagina('GET inicio (de vuelta)', '/inicio');
}

// ───── Sonda: qué tan rápido responde el servidor a algo trivial mientras está cargado ─────
function sonda() {
  const ms = [];
  let activa = true;
  (async () => {
    while (activa) {
      const t = performance.now();
      try {
        await fetch(`${BASE}/api/health`, {signal: AbortSignal.timeout(30_000)}).then((r) => r.text());
        ms.push(performance.now() - t);
      } catch {
        ms.push(30_000);
      }
      await esperar(250);
    }
  })();
  return {ms, parar: () => (activa = false)};
}

// Memoria del proceso del servidor (Windows: tasklist por el puerto).
function memoriaServidor() {
  return new Promise((res) => {
    execFile('powershell', ['-NoProfile', '-Command', `(Get-Process -Id (Get-NetTCPConnection -LocalPort ${new URL(BASE).port} -State Listen).OwningProcess).WorkingSet64`], (e, out) =>
      res(e ? null : Math.round(Number(out.trim()) / 1048576))
    );
  });
}

async function main() {
  // Un vendedor para el enlace /r/CODIGO y las lecciones con práctica de la especialidad.
  const codigo = `CARGA${CORRIDA.toUpperCase()}`;
  await db.query(`insert into referidores (codigo, nombre) values ($1, 'Vendedor de carga')`, [codigo]);
  const {rows: lecciones} = await db.query(
    `select l.id, l.tema_id as tema from lecciones l
       join temas t on t.id = l.tema_id join unidades u on u.id = t.unidad_id
       join especialidad_bloques eb on eb.bloque_id = u.bloque_id
     where eb.especialidad_id = $1 and t.abierto
       and (select count(*) from preguntas p where p.leccion_id = l.id and p.estado = 'aprobada' and p.usos && array['practica','prueba']) >= 3
     order by l.id`,
    [ESPECIALIDAD]
  );
  if (!lecciones.length) throw new Error('No hay lecciones con práctica para esa especialidad');
  const ctx = {codigo, lecciones};

  console.log(`Corrida ${CORRIDA}: ${USUARIOS} docentes en ${RAMPA / 1000} s${MISMA_IP ? ', todos desde la misma IP' : ''}, pensando ${PENSAR_MIN}–${PENSAR_MAX} ms. ${lecciones.length} lecciones.`);
  const memoria = [];
  const reloj = setInterval(async () => {
    const m = await memoriaServidor();
    if (m) memoria.push(m);
  }, 3000);
  const s = sonda();
  const t0 = performance.now();
  let listos = 0;
  let fallidos = 0;
  const motivos = new Map();
  const avance = setInterval(() => {
    const seg = Math.round((performance.now() - t0) / 1000);
    console.log(`  ${seg}s · terminaron ${listos} · fallaron ${fallidos} · sonda p95 ${Math.round(pct(s.ms.slice(-20), 0.95))} ms`);
  }, 10_000);

  await Promise.all(
    Array.from({length: USUARIOS}, async (_, i) => {
      await esperar((RAMPA * i) / USUARIOS);
      try {
        await recorrido(i + 1, ctx);
        listos++;
      } catch (e) {
        fallidos++;
        const m = e instanceof Fallo ? e.message : `${e.name}: ${e.message}`;
        const clave = m.replace(/[a-z]_[A-Za-z0-9_-]{6,}/g, '…').slice(0, 140);
        motivos.set(clave, (motivos.get(clave) ?? 0) + 1);
      }
    })
  );
  const total = (performance.now() - t0) / 1000;
  clearInterval(avance);
  clearInterval(reloj);
  s.parar();

  const filas = [...pasos].map(([nombre, p]) => ({
    paso: nombre,
    n: p.ms.length,
    errores: p.errores.length,
    p50: Math.round(pct(p.ms, 0.5)),
    p95: Math.round(pct(p.ms, 0.95)),
    p99: Math.round(pct(p.ms, 0.99)),
    max: Math.round(Math.max(...p.ms)),
  }));
  const peticiones = filas.reduce((a, f) => a + f.n, 0);
  const {rows: conexiones} = await db.query(`select count(*)::int as n from pg_stat_activity where datname = current_database()`);
  const resumen = {
    corrida: CORRIDA,
    usuarios: USUARIOS,
    terminaron: listos,
    fallaron: fallidos,
    segundos: Math.round(total),
    peticiones,
    porSegundo: Math.round(peticiones / total),
    sonda: {p50: Math.round(pct(s.ms, 0.5)), p95: Math.round(pct(s.ms, 0.95)), max: Math.round(Math.max(...s.ms))},
    memoriaMB: memoria.length ? {inicio: memoria[0], max: Math.max(...memoria), fin: memoria.at(-1)} : null,
    conexionesPg: conexiones[0].n,
    motivos: Object.fromEntries(motivos),
    pasos: filas.map((f) => (CONTAR ? {...f, consultas: consultas.get(f.paso)} : f)),
    errores: Object.fromEntries([...pasos].filter(([, p]) => p.errores.length).map(([k, p]) => [k, [...new Set(p.errores)].slice(0, 5)])),
  };
  writeFileSync(SALIDA, JSON.stringify(resumen, null, 2));

  console.log(`\n${listos}/${USUARIOS} docentes terminaron su recorrido en ${Math.round(total)} s · ${peticiones} peticiones (${resumen.porSegundo}/s)`);
  console.log(`Sonda /api/health: p50 ${resumen.sonda.p50} ms · p95 ${resumen.sonda.p95} ms · máx ${resumen.sonda.max} ms`);
  if (resumen.memoriaMB) console.log(`Memoria del servidor: ${resumen.memoriaMB.inicio} → máx ${resumen.memoriaMB.max} MB`);
  console.table(resumen.pasos);
  if (motivos.size) console.log('Por qué fallaron:', Object.fromEntries(motivos));
  await db.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
