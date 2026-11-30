import {randomBytes, scrypt as scryptCb, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';

// scrypt asíncrono: corre en el pool de hilos de Node y no congela el servidor mientras calcula.
// Con la versión síncrona, 300 ingresos a la vez hacían esperar a todas las demás peticiones.
const scrypt = promisify(scryptCb) as (clave: string, sal: string, largo: number) => Promise<Buffer>;

export function iguales(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** scrypt con sal propia: «sal:hash». */
export async function hashClave(clave: string): Promise<string> {
  const sal = randomBytes(16).toString('hex');
  return `${sal}:${(await scrypt(clave, sal, 64)).toString('hex')}`;
}

export async function verificarClave(clave: string, guardada: string): Promise<boolean> {
  const [sal, hash] = guardada.split(':');
  if (!sal || !hash) return false;
  return iguales((await scrypt(clave, sal, 64)).toString('hex'), hash);
}

// Límite simple de intentos por clave (en memoria del proceso): 6 en 15 minutos, salvo que se pida otro máximo.
const fallidos = new Map<string, {n: number; desde: number}>();
const VENTANA = 15 * 60_000;

export function bloqueado(llave: string, ahora = Date.now(), maximo = 6): boolean {
  const f = fallidos.get(llave);
  if (!f) return false;
  if (ahora - f.desde > VENTANA) {
    fallidos.delete(llave);
    return false;
  }
  return f.n >= maximo;
}

export function registrarFallo(llave: string, ahora = Date.now()) {
  // Que el mapa no crezca sin fin si alguien prueba miles de correos: se botan las ventanas vencidas.
  if (fallidos.size > 5000) for (const [k, f] of fallidos) if (ahora - f.desde > VENTANA) fallidos.delete(k);
  const f = fallidos.get(llave);
  if (!f || ahora - f.desde > VENTANA) fallidos.set(llave, {n: 1, desde: ahora});
  else f.n += 1;
}

export function limpiarFallos(llave: string) {
  fallidos.delete(llave);
}
