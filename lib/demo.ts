import {randomBytes} from 'node:crypto';
import {eq} from 'drizzle-orm';
import type {Db} from './db';
import {usuarios} from './db/schema';
import {crearUsuario, type UsuarioPublico} from './usuarios';
import type {Referidor} from './referidos';

// La demo del vendedor (decisión del 30 nov): con un botón de su panel pasa a una cuenta de docente de muestra,
// con todo abierto, para mostrar Pragma en la escuela; una franja arriba la regresa a «Mis ventas».
// La cuenta queda marcada con demoDe: no aparece en el panel del administrador ni en sus cifras, no puede quedar
// anotada a un vendedor y nadie entra a ella con correo o con Google (el correo es interno y la clave, al azar).

export const COOKIE_VUELTA = 'rd_demo_vuelta';
const DOMINIO_DEMO = 'demo.pragma.invalid';

/** La cuenta demo del vendedor; se crea la primera vez que la abre. Empieza sin curso: elige el de la escuela que visita. */
export async function demoDeVendedor(db: Db, v: Referidor): Promise<UsuarioPublico> {
  const [ya] = await db.select().from(usuarios).where(eq(usuarios.demoDe, v.id));
  if (ya) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {claveHash, ...publico} = ya;
    return publico;
  }
  const u = await crearUsuario(db, {
    nombre: 'Docente de muestra',
    correo: `demo-${v.id}-${randomBytes(4).toString('hex')}@${DOMINIO_DEMO}`,
    clave: randomBytes(24).toString('base64url'),
    rol: 'docente',
    plan: 'completo',
  });
  const [marcada] = await db.update(usuarios).set({demoDe: v.id}).where(eq(usuarios.id, u.id)).returning();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {claveHash, ...publico} = marcada!;
  return publico;
}

/** Borra la demo con todo su avance; la próxima vez que la abra empieza de cero. */
export async function reiniciarDemo(db: Db, referidorId: number) {
  await db.delete(usuarios).where(eq(usuarios.demoDe, referidorId));
}
