# Prueba de carga: 300 docentes a la vez (30 nov 2026)

La prueba corrió con `npm run carga`, usando el script `scripts/carga.mjs`. Se hizo contra la app compilada en modo producción, en la PC de desarrollo, con Postgres 16 en Docker. **No se tocó producción.**

Cada docente simulado hace el recorrido completo:
1. Entra a la portada.
2. Se registra; uno de cada tres llega por el enlace `/r/CODIGO`.
3. Elige su especialidad.
4. Hace el diagnóstico completo de 40 preguntas.
5. Recorre Inicio, Ruta, Mi progreso, Repaso, Tu evaluación y Acceso.
6. Elige una lección gratis, la marca como vista y hace su práctica.
7. La mitad hace el simulacro.
8. Uno de cada cinco avisa un pago.
9. Sale y vuelve a entrar. Como la entrada es solo con Google (9 dic), la prueba crea la cuenta en la base y firma la cookie de sesión con el mismo `SESSION_SECRET` del servidor, como lo hace el regreso de Google.

Los docentes simulados piensan entre 0,8 y 2,5 s por pregunta. Un docente real tarda de 20 a 60 s, así que estos 300 equivalen a unos 1.500 docentes reales en cuanto a peticiones por segundo.

## Antes y después

| | Antes | Después |
|---|---|---|
| Docentes que terminaron | 214 de 300 | **300 de 300** |
| Errores | 86 (el cierre del diagnóstico pasó de 60 s) | **0** |
| Duración total | 341 s | 223 s |
| Peticiones por segundo | 64 | 110 |
| Terminar diagnóstico (mediana / p95) | 30 s / más de 60 s | 7,7 s / 11 s |
| Inicio (mediana / p95) | 8 s / 44 s | 6,6 s / 7,6 s |
| Mi progreso (p95) | 42 s | 6,5 s |
| Registrarse (mediana) | 5,1 s | 1,1 s |
| 30 docentes con el mismo WiFi | solo 6 podían registrarse | 30 de 30 |

El momento más pesado es cuando los 300 terminan el diagnóstico en la misma ventana de 20 s. Con docentes reales eso no pasa, porque cada uno avanza a su ritmo.

## Qué se corrigió

1. **Cierre del diagnóstico.** Se hacían unas 300 consultas una por una: una por tema y otra por cada pregunta fallada. Ahora son pocas, en lote (`fijarNiveles` y `actualizarRepasoLote`). El simulacro y el repaso también van en lote.
2. **Contraseñas.** `scryptSync` congelaba el servidor en cada registro e ingreso. Ahora es asíncrono.
3. **Registro por IP.** El límite era 6 cuentas cada 15 minutos por conexión, y en una escuela todos comparten la IP, así que la vendedora no podía inscribir a un colegio entero. Ahora el límite es 60.
4. **Conexiones a Postgres.** Pasaron de 10 a 20 (se puede ajustar con `DB_POOL`). Además, si Postgres se reinicia, una conexión caída ya no tumba la app.
5. **Temario en memoria.** El temario de cada especialidad se armaba con un join en cada página; ahora se arma una vez por proceso. El usuario se lee una sola vez por petición (`cache` de React).
6. **Índice nuevo.** Se agregó el índice `respuestas(usuario_id, creado)` para la racha, la actividad y Mi progreso (migración 0011).
7. **Una consulta menos por respuesta.** El índice único ya impide responder dos veces la misma pregunta.

## Lo que limita ahora

Postgres no es el límite: sumó unos 10 s de trabajo en toda la prueba. El límite es armar las páginas en Node, que usa un solo núcleo y llegó a unas 110 páginas por segundo. Si algún día hace falta más, la salida es correr dos o más copias de la app en Coolify.

## No se probó

- **El tutor (Gemini).** No hay clave en local y cada mensaje cuesta. Hay que revisar en Google AI Studio el límite de peticiones por minuto del plan.
- **La subida de fotos de comprobantes.**
- **El VPS real.** Comparte la máquina con otros 8 servicios y su núcleo puede ser más lento que el de la PC de prueba.
