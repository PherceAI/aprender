# Pulido tras la prueba del cuñado (15 nov 2026)

Nombre de la plataforma: **Pragma** (logo del dueño en public/marca/).

Checklist de lo que pidieron el dueño y su cuñado después de probar la demo. Se hace **una parte a la vez**: cada parte se termina, se publica y se revisa antes de pasar a la siguiente.

## 1. Página de aterrizaje que venda
- [x] Explicar qué es la plataforma, para quién es y qué evalúa el Ineval (Dimensión 1: generales + disciplinares).
- [x] Mostrar el método paso a paso: diagnóstico → ruta → lecciones interactivas → práctica y repaso → simulacro.
- [x] Dejar claro que todo sale de la ficha técnica oficial, con un enlace a la página exacta del PDF.
- [x] Mostrar qué incluye (temario, formatos de pregunta, explicación de cada respuesta, celular), las preguntas frecuentes y que es pago único.
- [x] Landing rehecha con las referencias del dueño (fotos de stock de Unsplash, pasos con íconos, especialidades, banner final).
- [x] Botón de WhatsApp con el número del dueño (components/whatsapp.tsx o `CONTACTO_WHATSAPP`).

## 2. Autenticación y cuenta gratis
- [x] Correo y contraseña: está bien.
- [x] Registro abierto desde la landing («Empieza gratis»): cuenta gratis con diagnóstico y 1 lección a elección (2 dic; antes eran 3 lecciones y un simulacro); el resto se desbloquea con el pago único ($50, o $45 con el código de un vendedor).
- [x] Google: hecho (parte 8).

## 3. Diagnóstico más profundo
- [x] Pasar de 18 a 40 preguntas: al menos una por cada uno de los 31 temas de la ficha y una más en los temas con más subtemas (13 de generales y 27 de Ciencias Naturales).
- [x] Escribir las 22 preguntas nuevas a partir de los subtemas del PDF (contenido/diagnostico-ampliado.ts). Las debe revisar el docente experto.
- [x] Informe claro al terminar: aciertos totales y por prueba, los 31 temas, lo que ya trae, lo que debe reforzar y qué sigue en 3 pasos. El resultado se calcula tema por tema.
- [x] Lo que falla en el diagnóstico vuelve al día siguiente en su repaso, con la explicación.

## 4. Experiencia después del diagnóstico (lo que más confundió)
- [x] Flujo progresivo y obvio: el Inicio muestra un solo «siguiente paso» y «Así avanzas en cada tema» con «Estás aquí».
- [x] El método se explica donde se usa: en el informe del diagnóstico («Qué sigue ahora»), en el Inicio y en cada tema (pasos 1, 2 y 3).
- [x] Barra lateral nueva: Inicio, Mi ruta, Repaso (con pendientes), Simulacros, Mi progreso y Ficha oficial. Mi ruta separa «Disponible ahora» del temario completo, sin mezclar color y candado.
- [x] Estructura de academia: ruta → tema (1 lecciones, 2 prueba, 3 dominado) → lección por pantallas → práctica.

## 5. Lecciones de verdad interactivas
- [x] Lección por pantallas en modo concentración: tarjetas para descubrir, laboratorio con partes por encontrar, pregunta de control con explicación y cierre con lo más importante.
- [x] Laboratorio con meta (explorar al menos 3 partes), lista de partes que se marcan y nombres que también se pueden tocar.
- [x] Notas arregladas: se perdían al cambiar de pestaña y al salir rápido; ahora viven en la lección y se guardan al escribir, al cerrar y al salir.

## 6. Retroalimentación y progreso visible
- [x] Después de cada práctica, prueba o simulacro: «Tu avance» con el nivel del tema y la preparación antes y después (se guarda y no cambia al recargar).
- [x] «Mi progreso»: preparación, gráfico de evolución por día, nivel por prueba, temas en tres grupos (dominados, en camino, por empezar), lo que más se le complica e historial de pruebas y simulacros.
- [x] Simulacros, bienvenida e ingreso con el estilo nuevo; candado claro con cuenta gratis; «¿No tienes cuenta? Empieza gratis».
- [x] Lecciones con ejemplos de la vida real (situación → pensar por qué → explicación). Los 4 de Anatomía celular deben pasar por la revisión del docente experto.

## 7. Referencias al PDF oficial
- [x] El PDF de la ficha técnica dentro de la plataforma (barra lateral «Ficha oficial»).
- [x] Cada tema y cada lección con «Ver en la ficha oficial, pág. N» (páginas revisadas contra el PDF).

## 8. Google (al final)
- [x] Entrar solo con Google (docentes y vendedores, 9 dic); el administrador, con contraseña en /ingresar/admin.
