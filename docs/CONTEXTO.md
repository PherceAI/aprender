# Pragma: contexto para un chat nuevo

Lee esto antes de trabajar. Después lee `CLAUDE.md`, `VISION.md`, `PRODUCT.md`, `DESIGN.md` y `docs/pulido-checklist.md`.

## Qué es
**Pragma** es una academia en línea para que los **docentes** de Ecuador preparen la Evaluación del Desempeño Docente del Ineval 2026, Dimensión 1:
- Conocimientos generales: 39 preguntas en 45 min.
- Conocimientos de la especialidad: 60 preguntas en 120 min.

**El examen es en 2027 y solo se trabaja la Dimensión 1**: las dimensiones 2, 3 y 4 ya se aplicaron (dato del dueño, 16 nov). El PDF de la ficha se titula «2026 - Fase 1»; en la plataforma se dice «ficha técnica oficial» sin año y «examen 2027».

**Cómo funciona la evaluación y por qué un curso = una especialidad:** `docs/investigacion-ineval.md` (26 nov). Cada docente rinde solo la especialidad de su nombramiento. **Cursos activos (1 dic): Ciencias Naturales EGB Superior, Estudios Sociales EGB Superior, EGB 2.º a 7.º, Biología, Química, Filosofía y Emprendimiento y Gestión (Bachillerato), los siete completos** (151 temas, 392 lecciones, 2009 preguntas; `npx tsx scripts/estado-contenido.mts` muestra el estado). Los Conocimientos generales (pedagógicos y digitales) van dentro de cada curso, no como cursos aparte. Planes en `docs/plan-egb.md` y `docs/plan-biologia.md`; las fichas de la Fase 1 están en `fuentes/`. El puntaje se muestra como el del Ineval (0 a 1000, `lib/puntaje.ts`). Es un negocio del dueño con su cuñado, docente de Ciencias Naturales en Riobamba. Compite con cursos de unos $200 que son solo videos. Es independiente: no es del Ineval.

## Dónde está
- **Carpeta:** `C:\Users\Keybe\Videos\academia-docente`. Es aparte de PherceStudio y no se mezclan.
- **Repo:** github.com/PherceAI/aprender (privado), rama `main`.
- **Producción:** https://pragma.automationpherce.cloud
- **Coolify:** panel.automationpherce.cloud, proyecto «Ruta Docente», app `awqesizwrfjoonek78fkjgwo`.
  - Para desplegar: push a `main` y luego `source ~/.coolify-api.sh; api POST /deploy -d '{"uuid":"awqesizwrfjoonek78fkjgwo"}'`.
- **Secretos:** la clave de Gemini y las contraseñas viven solo en las variables de Coolify y en `data-local/` (ignorado por git). Nunca van al chat ni al repo.
- **Local:** `npm run dev` en el puerto 3200. Pruebas: `npm test`; hoy pasan 156. Prueba de carga: `npm run carga` (ver `docs/prueba-de-carga.md`).
- **Stack:** Next.js 15, Drizzle, Postgres (PGlite en local), Tailwind v4. El tutor con Gemini (`gemini-3.8-flash`) está apagado desde el 30 nov (`TUTOR_ACTIVO` en lib/tutor-activo.ts).

## Cómo funciona la plataforma
1. **Entrada:** la landing lleva a registrarse gratis, **solo con Google** (9 dic: se quitaron correo y contraseña; quien tenía cuenta con correo entra con Google usando ese correo). El administrador entra con contraseña en `/ingresar/admin`, que no está enlazada. La app instalada entra por `/entrar`, que manda a cada rol a su pantalla (docente → /inicio, admin → /admin, vendedora → /ventas). La cuenta gratis (2 dic, a pedido del cuñado: solo una probadita) trae el diagnóstico con su resultado y su repaso, y 1 lección que el docente elige de cualquier tema (`LECCIONES_GRATIS` en lib/acceso.ts, tabla `lecciones_elegidas`); los simulacros y las pruebas de tema son del acceso completo. Con el pago no hay ningún orden obligatorio: todo tema abierto se estudia libremente. Lo demás se desbloquea con el **pago único: $50 en la página o $45 si llegó con el código de un vendedor o de un docente** (sin IVA aparte; `precioDe` en lib/pagos.ts): Deuna o transferencia (el admin aprueba el comprobante en Panel → Pagos) o tarjeta con Payphone (`lib/acceso.ts`, `lib/pagos.ts`, `lib/payphone.ts`).
2. **Diagnóstico:** el docente elige su especialidad (su curso) y hace un diagnóstico con al menos una pregunta por tema: 40 en Ciencias Naturales (31 temas) y 47 en EGB (44 temas). Al final ve un informe tema por tema.
3. **Inicio:** muestra un solo «siguiente paso», «Tu meta de hoy», los pasos del método y la actividad de la semana.
4. **Cada tema:**
   - «Mira el tema completo»: el mapa del tema, una rama por lección;
   - lecciones por pantallas: una idea a la vez, tarjetas, comparaciones, laboratorio de la célula, ejemplos de la vida real resueltos paso a paso, una actividad (ordenar, clasificar o unir) y una pregunta de control. **No hay videos** (apagados con `VIDEOS_ACTIVOS` en lib/videos.ts);
   - práctica;
   - antes de la prueba (acceso completo): tarjetas de repaso «Repasa las ideas clave» y «Completa el mapa del tema». Todo se genera solo de las lecciones; ver CLAUDE.md;
   - prueba del tema: con 80 % queda dominado.
5. **Retroalimentación:**
   - inmediata en cada pregunta, con la explicación escrita de cada opción (sin tutor de IA: está apagado);
   - «Tu avance» (nivel antes y después) en cada resultado;
   - **Repaso** espaciado: lo fallado vuelve a 1, 3, 7, 14 y 30 días; también las tarjetas marcadas «Me costó» (`/repaso/tarjetas`);
   - **Mi progreso**, con su evolución diaria.
6. **Simulacros:** como el examen real (4 opciones, reloj, corrección al final). El corto (15 preguntas, 20 min) mezcla las dos pruebas; los completos (7 dic) son cada prueba con su número de preguntas y su tiempo (39 en 45 min y 60 en 120 min), repartidas entre todos sus temas, y se retoman con «Continuar» mientras quede tiempo.
7. **Ficha oficial:** un PDF por curso (`public/ficha-tecnica-ccnn.pdf`, `public/ficha-tecnica-egb.pdf`) y cada tema enlaza a su página exacta (`lib/ficha.ts`).
8. **App instalable (PWA):** service worker (`public/sw.js`, no guarda íconos ni manifiesto), página sin conexión y el botón «Instalar la app». Íconos de `scripts/iconos.py` con versión en el nombre.

10. **Quién gana por recomendar (7 dic):** ver CLAUDE.md. $10 por cada docente que paga con un código: el vendedor se lleva los $10; el docente que ya pagó tiene su código («Recomienda y gana», en /ventas en versión simple: saldo, código, lo último, sus colegas y sus datos de cobro) y gana $10 si llegó solo o $5 (y $5 para quien lo trajo) si llegó con alguien; el tercer nivel no tiene código. Tabla `referidores` con `tipo` (vendedor o docente); `comisiones` admite una fila por persona y docente (migración 0016). «Trabaja con nosotros» (/equipo) lleva a pedir entrar por WhatsApp; Vendedores (menú del admin) manda la invitación, que va primero en la página; el panel del vendedor está en /ventas (cuenta de ventas o la misma del docente), con su saldo, su enlace arriba, sus docentes con fechas (y los que pagaron con el código de sus docentes), la demo (lib/demo.ts) y la presentación de 8 láminas en PDF (/presentacion).
11. **Panel del administrador (7 dic):** menú Docentes, Pagos, Vendedores y Masterclass. Docentes: lo de hoy, «Dónde está cada uno» (etapas que filtran), filtros, buscador y cada docente con quién lo trajo, su última actividad, su recorrido y dónde se quedó (`panelDocentes` en lib/admin.ts). Pagos: cada pendiente dice a quién se le anota cuánto al aprobar ($10, o $5 y $5; `repartoDe` en lib/referidos.ts).
12. **Masterclass (7 dic):** ver CLAUDE.md. Página `/masterclass` (antes, en vivo y después según la hora), inscritos en la tabla `inscritos_masterclass`, fecha y enlaces en `ajustes` (Panel → Masterclass) y el código MASTERCLASS ($45, sin comisión, tipo `pragma`). **Falta:** que el cuñado dé la fecha y que el dueño cree la reunión de Meet y el grupo de WhatsApp y los pegue en el panel.
13. **Prueba de carga (30 nov):** 300 docentes simultáneos sin errores (`npm run carga`, `docs/prueba-de-carga.md`).

9. **Modo revisión (temporal, antes del lanzamiento):**
   - Se enciende con la variable `REVISION_CLAVE` (8+ caracteres) y el enlace `/revision?clave=...`, que está en Panel → «Comentarios de revisión».
   - En ese navegador aparece el botón «Comentar» en todas las pantallas: el revisor toca una parte y deja «mejorar, quitar, agregar, error o me gusta».
   - Los comentarios se ven en `/admin/revision` (tabla `comentarios_revision`, lógica en `lib/revision.ts`).
   - Para apagarlo: borrar `REVISION_CLAVE` en Coolify y desplegar.

## Cómo trabaja el dueño (importante)
- **Siempre en español.** Va parte por parte y decide él lo importante. Tiene pocos créditos, así que hay que trabajar en tandas eficientes.
- **Diseño:**
  - estilo del hotel con el naranja `#f0360a` e Instrument Sans (fuente elegida por él);
  - modo claro por defecto;
  - **nunca scroll horizontal en el teléfono**.
  - Detecta enseguida el «diseño hecho por IA»: usa las skills **Impeccable**, **Taste** y **Superpowers** completas.
  - **Antes de programar una pantalla, muéstrale un boceto** y espera su visto bueno.
- **Lo que le gustó:**
  - la landing con fotos de docentes y pasos con íconos;
  - el panel con fondo gris claro y tarjetas blancas;
  - color e ilustración 3D por unidad (`lib/visual.ts`, Fluent Emoji con licencia MIT);
  - el logo de Pragma de marca de agua;
  - la barra lateral plegable;
  - las preguntas grandes como su referencia de IA.
- **Lo que rechazó:** las versiones planas, solo blancas o con mucho texto; los fondos crema; las sombras pesadas; las pantallas de solo texto.
- **Reglas:**
  - no inventar testimonios, cifras ni precios;
  - no agregar botones de funciones que no existen;
  - el contenido debe ser exacto, porque es material para docentes.
- **Al terminar:** probar en PC y teléfono, publicar y mostrarle capturas.

## Pendiente (30 nov)
**Estado:** las 4 piezas didácticas están desplegadas (30 nov). El dueño probó en local tarjetas, paso a paso, clasificar y ordenar y le gustaron. El ejemplo paso a paso no trae la «predicción con opciones» del boceto: no se puede generar sin escribir la pregunta; hoy pide pensarlo antes de abrir cada paso. Los bocetos quedaron en `public/bocetos/` (ignorado por git).

**Antes de vender (bloquea el lanzamiento):**
- **Revisión del docente experto** de todo el contenido escrito el 30 nov (Ciencias Naturales EGB Superior, Lengua, Ciencias Naturales y Ciencias Sociales de EGB) y de las 22 preguntas del diagnóstico ampliado. Como las piezas didácticas salen de las lecciones, revisar las lecciones revisa también tarjetas, actividades y mapas. Además: las dos listas de «La Independencia» (EGB), reescritas en formato «término: explicación» con los mismos datos, y «Las etapas en orden» del ciclo celular (G0 pasó al texto de introducción porque no es una etapa que siga a M).
- **Cobrar de verdad:** un pago real de prueba con Payphone (confirmar que las variables son de la cuenta de Pragma) y revisar que el QR de Deuna no tenga monto fijo (hay dos precios: $50 y $45).

**Biología, Química, Filosofía y Emprendimiento y Gestión (Bachillerato) y Estudios Sociales (EGB Superior) completas y activas (1 dic).** Biología: 22 temas, 54 lecciones y 284 preguntas. Química: 14 temas, 41 lecciones y 202 preguntas, con cada cálculo revisado dos veces. Filosofía: 18 temas, 55 lecciones y 266 preguntas (de los presocráticos a la filosofía latinoamericana, lógica, ética y teoría del conocimiento; tablas de verdad y silogismos revisados dos veces). Emprendimiento y Gestión: 15 temas, 50 lecciones y 220 preguntas (finanzas y contabilidad, RUC, comprobantes y principios tributarios de Ecuador, investigación de mercado y estadística, administración y economía, formulación y evaluación del proyecto; cálculos revisados dos veces). Estudios Sociales: 17 temas, 59 lecciones y 255 preguntas (de la hominización al Ecuador de 2021, la Gran Colombia y la Revolución liberal; geografía física, sectores económicos, indicadores de población, migración, integración y geopolítica; grupos étnicos, 14 nacionalidades y 18 pueblos, derechos de la Constitución de 2008 y las cinco funciones del Estado). Cada una con su diagnóstico de entrada y validada de punta a punta (`tests/biologia.test.mts`, `tests/quimica.test.mts`, `tests/filosofia.test.mts`, `tests/emprendimiento.test.mts`, `tests/sociales.test.mts` y, en Química, Filosofía, Emprendimiento y Estudios Sociales, recorrido en la app con una cuenta nueva desde el teléfono: registro, elegir curso, diagnóstico, tema, lección con actividad y práctica). Falta que las revise un docente experto, como el resto del contenido; Química, Filosofía, Emprendimiento y Estudios Sociales conviene que las mire un docente de cada especialidad, porque el cuñado es de Ciencias Naturales; en Emprendimiento, revisar además que las normas tributarias sigan vigentes. **Ya tienen curso todas las fichas de `fuentes/`.** Matemática y Lengua siguen en «Muy pronto»: se hacen con la receta de `docs/plan-biologia.md` cuando el Ineval publique su ficha.

**Después (no bloquea):**
- **Espacios en la plataforma (hecho el 1 dic):** la lección y las preguntas ahora centran el contenido en el alto disponible, como el mazo y el mapa (ver DESIGN.md, «Pantallas de foco centradas»). Probado en local en vista de teléfono y de computadora; falta que el dueño lo vea en su teléfono.
- **Los cursos que faltan:** se cargan sobre el mismo núcleo (`contenido/`); las tarjetas, actividades y mapas salen solos si las lecciones usan listas «término: explicación», comparaciones y ejemplos.
- **Reparto de las 60 preguntas de EGB** entre las 4 asignaturas: la ficha no lo dice; hoy pesa igual cada tema. Preguntar al cuñado.
- **Payphone:** las variables están en Coolify, pero falta confirmar que son de la cuenta de Pragma y hacer un pago real de prueba.
- **Logo que «salta» al abrir la app instalada en Android:** el 30 nov se probó sin ícono enmascarable (commit 7faf03f) y el dueño dice que sigue saltando. Las tres pantallas de inicio son de Android y Chrome, no nuestras. Falta que elija: acceso directo sin logo (con la barra de Chrome), volver a poner el ícono enmascarable, o Play Store (TWA).
- **Ingreso con Google desde la invitación al equipo de ventas:** probado con la cuenta de docente abierta; con una cuenta de Google real, falta.
- **Detalles menores que quedaron anotados:**
  - dos pestañas terminando la misma prueba;
  - una cuenta sin especialidad;
  - la barra de avance cuando la nota baja;
  - los finales de línea CRLF.
