# Design · Pragma

Dirección fijada por el dueño el 15 nov: sus referencias de Pinterest (Vektora Academy, Edulearn, Quest, DoDo, AdsVoice) más el estilo limpio de sus apps del hotel. Por eso no se sorteó un mundo visual: lo eligió él (ver PRODUCT.md, Brand Commitments). Tokens en `app/globals.css`; piezas en `components/`.

## Mundo

15 nov (segunda revisión del dueño): descartó la paleta lima/crema. Quiere el estilo de su sistema del hotel: blanco, limpio, premium, profesional, con el **naranja del hotel** (#f0360a) como único acento, líneas finas y nada recargado. Modo claro y oscuro. **Nunca desplazamiento horizontal en el teléfono.**

## Color

- Claro: fondo y tarjetas blancos, `surface-2` #fafafa, texto #171717 / #525252 / #737373, líneas #e5e5e5.
- Acento: #f0360a (texto de acento #d42d06, fondo suave #fff3ee). Botón principal naranja con texto blanco.
- Oscuro: fondo #0a0a0a, tarjetas #121212, acento #ff5a2e.
- Escala de dominio: de gris #f0f0f0 a naranja #f0360a.
- Estados: verde, rojo y ámbar del hotel.

## Tipo

Una sola familia: **Instrument Sans** (decisión del dueño). Cifras con `tabular-nums`.
- Títulos de pantalla 28–34 px, peso 600, tracking −0.03em.
- Cifras grandes (preparación) 44–56 px, peso 600.
- Cuerpo 15–16 px; etiquetas 13 px en `ink-3`, sin mayúsculas sostenidas.

## Forma

- Tarjetas: radio 14 px, borde de 1 px y sombra mínima.
- Controles (botones, campos, opciones): radio 8 px. Chips y pastillas: radio completo.
- Botón principal: naranja con texto blanco, 44–48 px de alto. Al presionar baja 1 px.

## Piezas

- **Cascarón:** barra lateral blanca de 272 px con línea fina a la derecha y la persona arriba en computadora (marca, Inicio, Curso, Simulacro, Perfil; Admin para administración; abajo, tema claro/oscuro y cuenta). En teléfono, barra inferior de 4 pestañas y cabecera compacta.
- **Mapa de dominio (movimiento distintivo):** todos los temas del curso (31 en Ciencias Naturales, 44 en EGB) como un mosaico de baldosas agrupadas por unidad, cada una teñida por su nivel en la escala de dominio. Aparece en el resultado del diagnóstico (se «revela» baldosa por baldosa), en Inicio y en Perfil. Es dato real, no decoración.
- **Anillo de preparación:** un solo anillo grande con el % de preparación (dato real, pedido en las referencias).
- **Laboratorio:** célula animal y vegetal dibujadas en SVG con zonas tocables. Es el único dibujo a mano y se justifica porque es contenido interactivo.
- **Ejemplo paso a paso (30 nov):** la situación en una tarjeta gris claro; debajo, los pasos aparecen de a uno en una línea de tiempo (círculo naranja con el número y una línea fina que los une; el último en verde). Solo el cálculo («n = 3», «400 ÷ 80 = 5 m/s») va en una pastilla naranja suave dentro de la frase (7 dic; antes se resaltaba la frase entera y, si todos los pasos tenían «=», el resaltado no destacaba nada). El botón dice «Ver el paso 2 de 3».
- **Actividades de la lección (30 nov):** ordenar (lugares numerados con borde punteado y las fichas abajo), clasificar (los dos grupos fijos arriba con su contador, las fichas en lista debajo; al terminar, cada grupo con sus fichas) y unir (los términos fijos arriba; cada explicación es una tarjeta con su espacio). Fichas de radio 12 px; la elegida en naranja suave con anillo. Bien en verde suave, mal en rojo suave con una sacudida corta; «Volver a intentar» conserva lo correcto.
- **Mapa del tema (30 nov):** el tema en una barra naranja y una rama por lección colgando con una línea fina en L; cada rama se abre para ver sus ideas en chips y lo clave en naranja suave. Para completar: los huecos son espacios punteados naranja y los términos quedan abajo, fijos, como teclado.
- **Tarjetas de curso en la portada (1 dic):** una columna en el teléfono, dos desde 768 px y tres desde 1024 px (hasta 1200 px de ancho); las tarjetas van centradas, así que si la última fila queda incompleta se ve al centro y no pegada a la izquierda. Un curso sin foto propia lleva su ilustración 3D sobre el degradado de su color (Biología: ADN sobre lila; Química: átomo sobre azul; Filosofía: templo griego sobre rosa; Emprendimiento: foco sobre ámbar; Estudios Sociales: globo terráqueo sobre azul), con el mismo alto que las fotos.
- **Mazo de tarjetas (30 nov, ajustado con el dueño):** el mismo cascarón de la lección (X, barra de avance en segmentos, fondo blanco), con el contenido **centrado en el alto** que queda entre la barra y los botones (sin hueco abajo) y 32 px entre el título y la tarjeta. La tarjeta mide hasta la mitad de la pantalla y gira en 3D al tocarla (500 ms, salida exponencial; sin giro con movimiento reducido). El frente y el reverso deben distinguirse de un vistazo: **frente blanco** con borde fino, sombra mínima y la etiqueta gris «Pregunta», el contexto, el término grande y la pista «Recuerda:» en chips; **reverso naranja lleno** (degradado #b52a07 a #dc3a0c, texto blanco que pasa AA) con la etiqueta «Respuesta». Abajo fija, «Voltear la tarjeta» y luego «Me costó» (borde, texto rojo) y «La sabía» (naranja). Al final, el resultado en una tarjeta naranja suave y la prueba del tema como acción principal. En la página del tema va dentro del paso 2, en una franja gris con el ícono de capas.
- **Pantallas de foco centradas (1 dic):** la lección, las preguntas (diagnóstico, práctica, prueba y simulacro), el mazo y el mapa ponen el contenido **centrado en el alto** que queda entre la barra de arriba y los botones de abajo, un poco sobre el centro; así no queda un hueco abajo. Si el contenido no cabe, empieza arriba y se desplaza. En las preguntas, al salir la explicación (más alta), el espacio de abajo crece en 300 ms y la pregunta sube para que el panel no tape las opciones (sin animación con movimiento reducido).
- **Estado del pago (7 dic):** con el pago en revisión, el botón naranja «Desbloquear» de la barra de arriba pasa a una píldora naranja suave con reloj, «Pago en revisión» (igual en el menú «Más» y en la tarjeta de la barra lateral). En Inicio, aprobado va en verde suave y rechazado en rojo suave con el motivo, arriba de «Tu siguiente paso».
- **Toques de 40 px o más:** los enlaces sueltos («Volver a tu ruta», «Ver en la ficha oficial», «Abrir todo») tienen al menos 40 px de alto aunque se vean como texto.
- **Pregunta:** una pregunta por pantalla, opciones de 56 px, retroalimentación en un panel inferior (verde/rojo suave + explicación).

## Movimiento

Un momento con autor: la revelación del mapa de dominio tras el diagnóstico (baldosas que se tiñen en cascada). Lo demás, transiciones cortas de 160–240 ms con salida exponencial. Todo se apaga con `prefers-reduced-motion`.

## Panel con color (16 nov, pedido del dueño: «muy plano, muy blanco»)

- **Fondo:** en el panel (todo lo que tiene barra lateral), gris azulado claro (#f4f5f8), para que las tarjetas blancas resalten. La portada, las lecciones y las preguntas siguen sobre blanco.
- **Barra lateral:** se pliega a solo íconos, con el logo centrado y dos grupos, «Aprender» y «Seguimiento». Se recuerda en la cookie `barra`.
- **Color e ilustración por unidad** (`lib/visual.ts`). Cada unidad tiene su color y una ilustración 3D de Microsoft Fluent Emoji (licencia MIT, en `public/ilustraciones`). Los mismos se repiten en Inicio, Mi ruta y Mi progreso.
- **Tarjetas «héroe» en naranja degradado:** llevan la ilustración a la derecha y, en el Inicio, el símbolo de Pragma de fondo como marca de agua (al dueño le gustó).
- **Preguntas:** siguen la referencia del dueño:
  - barra superior en píldora con el tema y «1 / N»;
  - «Pregunta N» y un título grande;
  - opciones de 64 px con la letra en un cuadro;
  - el dibujo en una tarjeta grande a la izquierda;
  - abajo, «Consejo» y «Comprobar».

## Panel de ventas y presentación (30 nov)

- **Panel /ventas (opción A, elegida por el dueño entre tres bocetos):** primero el saldo en una tarjeta héroe naranja con la marca de agua; al lado (abajo en el teléfono) «Para tu visita» con tres acciones (demo, QR en pantalla completa, presentación); «Lo último» con lo nuevo resaltado en naranja suave; la lista de docentes pasa de filas a tabla según el ancho de su tarjeta (consulta de contenedor), con el avance en tres paradas (registro, diagnóstico, pago).
- **Franja de la demo:** azul marino arriba de todo, con «Volver a mis ventas» en blanco.
- **Presentación (/presentacion):** láminas 16:9 en el mundo de la portada, alternando azul marino y blanco, con la foto de la docente sobre el círculo naranja en la portada. Medidas en em sobre una base que escala con el ancho (globals.css, `.lamina`): márgenes de 5em a los lados y 4em arriba y abajo, logo arriba, pie con el vendedor y el número, y el cuerpo centrado en el alto que queda. Se imprime una lámina por hoja para guardarla en PDF.
- **Panel del administrador (7 dic, boceto aprobado):** cifras de hoy en tarjetas; las etapas («Dónde está cada uno») son tarjetas que filtran, la activa en naranja suave con borde naranja y «Pagó» en verde; cada docente es una fila con el recorrido de puntos del panel del vendedor y una línea «Se quedó en…». Sin tablas anchas: en el teléfono todo va en una columna y el menú de abajo tiene Docentes, Pagos, Vendedores y Masterclass.
- **Masterclass (/masterclass, 7 dic, boceto aprobado):** el mundo de «Trabaja con nosotros»: portada con degradé naranja suave, chip «Masterclass gratis y en vivo», título grande y, a la derecha (abajo en el teléfono), una tarjeta que cambia con la hora: cuenta regresiva en cuatro casillas e inscripción; «En vivo ahora» con punto naranja y el botón a Meet; o el agradecimiento con «Empezar mi diagnóstico gratis». Luego cuatro tarjetas «Lo que vas a ver», tres pasos numerados en marino y naranja, el beneficio en una tarjeta marino con el código en naranja y las preguntas frecuentes. En la portada, la barra marino de arriba anuncia la fecha («10 ene, 19:00» en el teléfono).

