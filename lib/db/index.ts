import {promises as fs} from 'node:fs';
import path from 'node:path';
import type {PgDatabase, PgQueryResultHKT} from 'drizzle-orm/pg-core';
import * as schema from './schema';

// Postgres en producción (DATABASE_URL, Coolify). Sin DATABASE_URL: PGlite, un Postgres
// dentro del proceso, guardado en data-local/pg (o en DATA_DIR/pg). Las pruebas lo usan en memoria.

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

const MIGRACIONES = path.join(process.cwd(), 'drizzle');

const global = globalThis as unknown as {__rutaDocenteDb?: Promise<Db>};

/**
 * Marca las bases cuyo contenido (especialidades, bloques, unidades, temas) solo cambia al arrancar, con sembrar().
 * Ahí se puede guardar en memoria el temario armado. Las bases de las pruebas no se marcan: las pruebas lo cambian.
 * Va como propiedad del objeto (Symbol.for) porque Next empaqueta este módulo más de una vez y un WeakSet no se compartiría.
 */
const FIJO = Symbol.for('pragma.contenidoFijo');
const marcarFijo = (db: object) => Object.defineProperty(db, FIJO, {value: true});
export const contenidoFijo = (db: object): boolean => (db as Record<symbol, unknown>)[FIJO] === true;

/** La base de la aplicación. Se abre y migra una sola vez por proceso. */
export function getDb(): Promise<Db> {
  global.__rutaDocenteDb ??= abrir().catch((err) => {
    global.__rutaDocenteDb = undefined;
    throw err;
  });
  return global.__rutaDocenteDb;
}

async function abrir(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const {Pool} = await import('pg');
    const {drizzle} = await import('drizzle-orm/node-postgres');
    const {migrate} = await import('drizzle-orm/node-postgres/migrator');
    // 20 conexiones: con 10, cientos de docentes a la vez hacían cola esperando una conexión libre (prueba de carga).
    // Postgres acepta 100 por defecto. DB_POOL permite ajustarlo sin tocar el código.
    const pool = new Pool({connectionString: url, max: Number(process.env.DB_POOL) || 20});
    // Si Postgres se reinicia, las conexiones libres dan error: se descartan solas y no deben tumbar la app.
    pool.on('error', (err) => console.error('[db] conexión perdida:', err.message));
    const db = drizzle(pool, {schema, casing: 'snake_case'});
    await migrate(db, {migrationsFolder: MIGRACIONES});
    marcarFijo(db);
    return db as unknown as Db;
  }
  const dir = path.join(process.env.DATA_DIR || path.join(process.cwd(), 'data-local'), 'pg');
  await fs.mkdir(dir, {recursive: true});
  const db = await abrirPglite(dir);
  marcarFijo(db);
  return db;
}

/** PGlite en una carpeta, o en memoria si no se da carpeta. Siempre migrado. */
export async function abrirPglite(dir?: string): Promise<Db> {
  const {PGlite} = await import('@electric-sql/pglite');
  const {drizzle} = await import('drizzle-orm/pglite');
  const {migrate} = await import('drizzle-orm/pglite/migrator');
  const db = drizzle(new PGlite(dir), {schema, casing: 'snake_case'});
  await migrate(db, {migrationsFolder: MIGRACIONES});
  return db as unknown as Db;
}

/** Base nueva y vacía en memoria, para las pruebas. */
export function crearDbPrueba(): Promise<Db> {
  return abrirPglite();
}
