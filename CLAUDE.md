# Pragma (academia docente)

Este es un proyecto aparte de PherceStudio y no se mezcla con él. Responde siempre en español. Lee VISION.md, PRODUCT.md y DESIGN.md antes de trabajar.
**Si eres un chat nuevo, lee primero `docs/CONTEXTO.md`: tiene el estado actual y lo pendiente.**
`AGENTS.md` es una copia exacta de este archivo para otras IA: si cambias uno, copia el otro.


## Qué es
Es una academia en línea para que los **docentes** de Ecuador (no los estudiantes) se preparen para la Evaluación del Desempeño Docente del Ineval.
- La idea es del cuñado del dueño, docente de Ciencias Naturales en Riobamba. La competencia vende cursos a unos $200; aquí la idea es ser más barato, más didáctico y más interactivo.
- Solo la Dimensión 1. **El examen es en 2027**; las dimensiones 2, 3 y 4 ya se aplicaron, así que no se preparan.
- **Cursos activos y completos (1 dic):** Ciencias Naturales EGB Superior, Estudios Sociales EGB Superior, EGB 2.º a 7.º, Biología, Química, Filosofía y Emprendimiento y Gestión (Bachillerato): todas las especialidades que tienen ficha en fuentes/. Cada curso trae adentro los Conocimientos generales (pedagógicos y digitales); no son cursos aparte. Las demás especialidades dicen «Muy pronto» y se agregan sobre el mismo núcleo (`contenido/`).
- **Biología, Química, Filosofía y Emprendimiento y Gestión (Bachillerato) y Estudios Sociales (EGB Superior), completas y activas desde el 1 dic:** Biología, 5 unidades, 22 temas, 54 lecciones y 284 preguntas (22 de diagnóstico) en `contenido/biologia-bgu/`; Química, 3 unidades, 14 temas, 41 lecciones y 202 preguntas (14 de diagnóstico) en `contenido/quimica-bgu/`; Filosofía, 6 unidades, 18 temas, 55 lecciones y 266 preguntas (18 de diagnóstico) en `contenido/filosofia-bgu/`; Emprendimiento y Gestión, 6 unidades, 15 temas, 50 lecciones y 220 preguntas (15 de diagnóstico) en `contenido/emprendimiento-bgu/`, con normas de Ecuador (RUC y comprobantes del SRI, Código Tributario, art. 300 de la Constitución); Estudios Sociales, 3 unidades, 17 temas, 59 lecciones y 255 preguntas (17 de diagnóstico) en `contenido/estudios-sociales-egb-superior/` (historia universal, de América y del Ecuador; geografía, economía, población y geopolítica; diversidad, derechos de la Constitución de 2008 y funciones del Estado). Cada una con su ficha (`public/ficha-tecnica-….pdf`) y su tarjeta en la portada (con su ilustración 3D, ADN, átomo, templo griego, foco y globo terráqueo, mientras no tengan foto propia). El estándar de escritura y los pasos para activar un curso están en `docs/plan-biologia.md`: es la receta de los que siguen. Ya no queda ninguna ficha sin curso: Matemática y Lengua siguen en «Muy pronto» hasta que el Ineval publique su ficha; «listo» para el dueño es completo, habilitado y en producción.
- VISION.md manda. En fuentes/ están las fichas del Ineval.
- Es un clon de la app de exámenes del Hotel Zeus (evaluaciones-zeus). **La app del hotel no se toca.**
- Inspiración: la UX de Platzi, y la racha y el repaso estilo Duolingo. **Sin videos** (ver abajo).
- Entrada con correo y contraseña **o con Google** (docentes y vendedores; el administrador solo con contraseña). Es una PWA que se instala en el teléfono.

## Cómo trabaja el dueño
- Va por partes y toma él las decisiones importantes: preséntale opciones con tu recomendación.
- Tiene pocos créditos, así que trabaja en tandas cortas y termina lo que se pueda entregar.
- No le digas que algo está resuelto si no lo probaste donde él lo ve (por ejemplo, en su teléfono): di qué comprobaste y qué no.

## Diseño
- Igual que el sistema del hotel: fondo blanco y el naranja del hotel #f0360a como único acento.
- Bordes finos y limpio, con aspecto premium.
- Sin fondos crema y sin sombras pesadas.
- La barra lateral queda fija y la opción activa es una píldora naranja.
- **Nunca debe haber scroll horizontal en el teléfono.** En móvil las grillas usan `grid-cols-[minmax(0,1fr)]`, y en cada página `scrollWidth` debe ser igual al ancho de la pantalla.
- Ya se rechazaron dos versiones: una en cobalto y otra lima/crema estilo DoDo.
- Para diseñar: correr Impeccable completo y Taste Skill, y mostrar opciones o referencias antes de programar.

## Decisiones
- **Marca (15 nov):** la plataforma se llama **Pragma**. El logo del dueño está en public/marca/. Los íconos de la app salen de `scripts/iconos.py` (fondo naranja, símbolo blanco) y llevan versión en el nombre (`icon-512-v5.png`); si cambian, se sube la versión.
- **Portada:** academia con fotos de docentes (Unsplash, créditos en public/landing/CREDITOS.md), pasos con íconos, dos tarjetas de curso con «El curso incluye», especialidades, preguntas frecuentes y banner final. Poco texto. Las cifras se calculan del contenido: nunca escribirlas a mano.
- **Modelo de negocio (22 nov):** entra gratis (diagnóstico, 3 lecciones a su elección y un simulacro una vez). Todo lo demás se desbloquea con un **pago único hasta el examen de 2027: $50 en la página y $45 si llegó con el enlace o el código de un vendedor** (30 nov: sin IVA aparte, igual por cualquier medio; el descuento es el beneficio de entrar con el vendedor). El precio de cada docente lo da `precioDe` (lib/pagos.ts): Payphone cobra ese monto y el aviso de Deuna o transferencia lo guarda. El QR de Deuna no debe tener monto fijo, porque hay dos precios. Se paga por Deuna (QR/link que el admin sube en Panel → Pagos) o transferencia, y el admin aprueba el comprobante; o con tarjeta por Payphone, que abre todo al instante si están `PAYPHONE_TOKEN` y `PAYPHONE_STORE_ID`. Reglas en lib/acceso.ts, lib/pagos.ts y lib/payphone.ts.
- **Equipo de ventas (30 nov, con el cuñado):** solo los vendedores ganan comisión: **$10 por cada docente que paga** con su enlace (/r/CODIGO), su QR o su código (el docente lo escribe al pagar). Se quitaron el enlace de los docentes ($5) y cualquier comisión en varios niveles: no volver a ponerlos. Vale el primer vendedor y el docente paga el mismo precio. La comisión se anota al aprobar un pago; si el admin activa a alguien a mano, no hay comisión. Para entrar al equipo: la página /equipo («Trabaja con nosotros», enlazada en la portada y como aviso al docente que ya pagó, en Inicio y en Acceso) lleva a escribir por WhatsApp; el admin manda una invitación (Panel → Vendedores, vence en 7 días) y la persona la acepta con Google o correo (cuenta solo de ventas, rol «vendedora») o, si ya estudia, con su misma cuenta de docente, que suma «Mis ventas» al menú. El panel /ventas (opción A elegida por el dueño) pone primero el saldo; luego «Para tu visita» (abrir la demo, su QR en pantalla completa y la presentación), «Lo último» (lo nuevo desde su visita anterior, resaltado) y cada docente con fecha de registro, última actividad, avance, pago y lo que ganó por él. La **demo** es una cuenta de docente propia del vendedor (usuarios.demoDe, lib/demo.ts) con todo abierto y una franja para volver; no cuenta en las cifras del administrador. La **presentación** (/presentacion) son 8 láminas con su QR y su código, que se ven en la página y se descargan en PDF (components/presentacion.tsx). Reglas en lib/referidos.ts, lib/vendedoras.ts y lib/demo.ts.
- **Tutor de IA apagado (30 nov):** como el acceso es un pago único, no se gasta en IA. `TUTOR_ACTIVO = false` en lib/tutor-activo.ts oculta el chat de la lección y el botón «¿Por qué me equivoqué?», y lib/tutor.ts no llama a Gemini aunque esté la clave. Cada pregunta trae escrita la explicación de cada opción. Ya no se promete «tutor con IA» en ningún texto. Para encenderlo basta poner true.
- **Portada (30 nov):** en «Especialidades» van en grande solo los cursos activos; los que vienen, en una sola línea «Próximamente».
- **Videos apagados (30 nov):** la app funciona como Duolingo, sin videos. `VIDEOS_ACTIVOS = false` en lib/videos.ts los oculta en toda la app y las rutas responden 404. Las columnas de la base se conservan: para encenderlos basta poner true (cuando el dueño tenga los videos).
- **Piezas didácticas sin IA (30 nov, las 4 aprobadas en bocetos y hechas):** **ninguna se escribe a mano:** todas se generan de lo que ya enseñan las lecciones (listas «término: explicación», comparaciones, ejemplos y la pantalla «Para el examen»); si el docente experto corrige una lección, cambian solas. Preferencia del dueño: un núcleo que genere, no contenido tema por tema.
  1. **Tarjetas de repaso** (`contenido/tarjetas.ts`, tabla `tarjetas`, `lib/tarjetas.ts`, `components/tarjetas/mazo.tsx`): mazo «Repasa las ideas clave» (4 a 10) antes de la prueba, solo con acceso completo. «Me costó» la manda al Repaso de mañana; «La sabía» la sube de caja solo el día que le toca (idempotente: doble toque o dos pestañas dan lo mismo). Reintenta lo que no se guardó por la conexión y retoma al recargar.
  2. **Ejemplo paso a paso** (`pasosDeEjemplo` en `contenido/actividades.ts`): cada ejemplo de la lección muestra la situación, «piénsalo» y la explicación de a una frase, con los cálculos resaltados.
  3. **Ordenar, clasificar o unir** (`actividadDeLeccion`, `components/leccion/actividades.tsx`): una actividad por lección, antes de la pregunta de control, sin nota y hasta lograrlo. Ordenar solo con listas que el título llama fases, etapas, pasos u orden; clasificar solo con una comparación de dos cosas («Mitosis | Meiosis»; si las columnas son preguntas o atributos, como «Qué es | Ejemplos», no se clasifica); si no, unir una lista de términos o las filas de una comparación con lo que dicen. En el teléfono se toca y se coloca (los destinos quedan fijos arriba); en computadora también se arrastra. Las fichas de clasificar bajan la mayúscula después de los dos puntos, salvo siglas y fórmulas (CO₂, pH), listas de nombres («Berkeley y Hegel») y nombres que la lección escribe con mayúscula en medio de una frase («Platón»); por eso, si una ficha empieza con un nombre propio, ese nombre debe aparecer también en el texto de la lección. 375 de 392 lecciones tienen una (1 dic).
  4. **Mapa del tema** (`mapaDeTema`, `components/mapa.tsx`): «Mira el tema completo» arriba de la página del tema (todos) y «Completa el mapa del tema» (`/mapa/[tema]`, acceso completo) antes de la prueba, en los temas que dan 3 o más huecos.
- **Contenido:** cada tema tiene 3 o más de «¿Ya lo sabes?» y 10 o más de prueba y sus lecciones deben dar al menos 4 tarjetas de repaso; cada lección, 4 pantallas y 3 preguntas de práctica. Lo exige el validador; `npx tsx scripts/estado-contenido.mts` muestra el estado. La correcta se puede escribir primero: `contenido/ordenar-opciones.ts` la reparte entre A–D.
- El checklist de pulido está en docs/pulido-checklist.md.

## Producción
- URL: https://pragma.automationpherce.cloud (la vieja, aprender.…, redirige aquí).
- Repo: github.com/PherceAI/aprender (privado), rama main.
- Coolify en panel.automationpherce.cloud, proyecto "Ruta Docente" (nombre viejo en Coolify):
  - app awqesizwrfjoonek78fkjgwo
  - Postgres 53mtcwipdsyvonzdzlbx622y
  - volumen /data
- Para desplegar: push a main y luego `source ~/.coolify-api.sh; api POST /deploy -d '{"uuid":"awqesizwrfjoonek78fkjgwo"}'` (el GET ya no funciona).
- Tutor de IA: **apagado** (ver Decisiones). Si se enciende, usa Gemini (gemini-3.8-flash) con la clave de Coolify.
- La clave de Gemini y las contraseñas viven solo en las variables de entorno de Coolify, nunca en archivos del repo ni en el chat. Las credenciales están en data-local/credenciales-produccion.txt (ignorado por git).
- En local se usa `npm run dev`, en el puerto 3200. Los tests corren con `npm test`. La prueba de carga, con `npm run carga` (docs/prueba-de-carga.md).
