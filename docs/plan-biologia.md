# Plan: Biología (Bachillerato)

> **Terminado el 1 dic 2026:** los 22 temas escritos, diagnóstico de entrada, curso activo y en la portada. Lo de abajo queda como receta para los cursos que siguen.
> **Química, Filosofía y Emprendimiento y Gestión (Bachillerato) se hicieron con esta misma receta el 1 dic:** Química, 14 temas y 41 lecciones en `contenido/quimica-bgu/`; Filosofía, 18 temas y 55 lecciones en `contenido/filosofia-bgu/` (`antigua.ts`, `moderna.ts`, `contemporanea.ts`, `logica.ts`, `conocimiento.ts` y `diagnostico.ts`). Emprendimiento, 15 temas y 50 lecciones en `contenido/emprendimiento-bgu/` (`finanzas.ts`, `legal.ts`, `mercado.ts`, `economia.ts`, `formulacion.ts`, `evaluacion.ts` y `diagnostico.ts`). Estudios Sociales (EGB Superior), 17 temas y 59 lecciones en `contenido/estudios-sociales-egb-superior/` (`antigua.ts`, `america.ts`, `moderna.ts`, `contemporanea.ts`, `espacio.ts`, `convivencia.ts` y `diagnostico.ts`); como Filosofía ya exporta `PREGUNTAS_ANTIGUA`, `PREGUNTAS_MODERNA` y `PREGUNTAS_CONTEMPORANEA`, en `contenido/index.ts` se importan con alias (`SOC_ANTIGUA`…). Las cuatro activas y en la portada. Ya no quedan fichas sin curso; el ejemplo de «próximamente» en `tests/egb.test.mts` pasó a Matemática.

> Empezado el 1 dic 2026, a pedido del dueño («los cursos que faltan, Biología primero»). Va primero porque el cuñado, docente de Ciencias Naturales, puede revisarlo.
> Fuente: `fuentes/Ficha Biologia Bachillerato.pdf` (Ineval 2026, Fase 1), copiada en `public/ficha-tecnica-biologia.pdf`. Páginas en `lib/ficha.ts`.
> Una especialidad a la vez: las demás fichas (Química, Filosofía, Emprendimiento y Estudios Sociales) se hicieron después, en ese orden.

## Qué se prepara

Solo la **Dimensión 1** (examen 2027). Las dimensiones 2, 3 y 4 de la ficha (págs. 8 a 15) no se usan.

| Prueba | Preguntas | Tiempo |
|---|---|---|
| Conocimientos generales | 39 | 45 min |
| Conocimientos disciplinares de Biología | 60 | 120 min |

Los **generales** son los mismos de los otros cursos (págs. 3 a 5) y ya existen: no se escriben de nuevo.

## Temario disciplinar (págs. 6 a 8): 5 unidades, 22 temas, 54 lecciones

Estructura completa en `contenido/biologia-bgu/estructura.ts` (ids con «bio-»). Cada lección es un subtema de la ficha, en su orden.

| Unidad | Temas (lecciones) | Pág. | Escrito |
|---|---|---|---|
| Evolución de los seres vivos | Origen de la vida (1), Biomoléculas (4), Proceso evolutivo (2), Clasificación taxonómica (5), Procesos del ADN (1), Ciclo celular (2), Herencia y sus leyes (2), Mutaciones y cambios del ADN (3), Biomas y conservación (2) | 6 | Sí (`evolucion.ts`, `diversidad.ts`, `genetica.ts`) |
| Biología celular | Organelos celulares (2), Procesos metabólicos celulares (1) | 6–7 | Sí (`celular.ts`) |
| Biología animal y vegetal | Fisiología animal (4), Fisiología vegetal (6) | 7 | Sí (`animal-vegetal.ts`) |
| Cuerpo humano y salud | Aparatos digestivo, excretor, circulatorio y respiratorio (4), Sistema osteoartromuscular (2), Sistema nervioso (2), Sistema endocrino e inmune (2), Sistema reproductor y desarrollo embrionario (4), Anticonceptivos y ETS (2), Enfermedades por la alimentación (1) | 7–8 | Sí (`cuerpo-humano.ts`, `salud.ts`) |
| Biología en acción | Biotecnología (1), Crecimiento poblacional (1) | 8 | Sí (`accion.ts`) |

**Avance (1 dic):** 22 de 22 temas, 54 lecciones, 262 preguntas de práctica y prueba más 22 de diagnóstico (`diagnostico.ts`). Todas las lecciones tienen actividad y todos los temas, tarjetas.

## Cómo se escribe cada tema (mismo estándar que los otros cursos)

- Cada lección: 4 pantallas o más, a nivel de Bachillerato, con listas «término: explicación», una comparación y un ejemplo resuelto. De ahí salen solas las tarjetas, la actividad (ordenar, clasificar o unir) y el mapa del tema (`contenido/tarjetas.ts`, `contenido/actividades.ts`). Para que haya **clasificar**, las columnas de la comparación deben ser dos cosas comparables («Mitosis | Meiosis»), no preguntas («Qué es | Ejemplos»). Para **ordenar**, el título de la lista debe decir fases, etapas, pasos u orden y la lista ir en su orden real; si cada elemento empieza con un número que delata el orden («1s», «2s y 2p»), no sirve para ordenar: se escribe como lista «término: explicación». Antes de activar, revisar qué actividad sale en cada lección (si una clasificación queda trivial, cambiar las columnas) y que cada lección tenga 3 preguntas de práctica propias (`PP`), sin contar las de «¿Ya lo sabes?». Si una celda de comparación empieza con un nombre propio («Hegel.»), ese nombre debe aparecer también en el texto de la lección; si no, la ficha lo pondría en minúscula.
- Preguntas por tema: 3 o más de «¿Ya lo sabes?» (`D`) y 10 o más para la prueba; 3 de práctica por lección (`PP`). Mezclar los cinco formatos del Ineval. Cada opción con su explicación.
- Lo exige el validador y `npm test`.

## Cómo se activó (y cómo se activa el siguiente)

1. Diagnóstico de entrada: una pregunta con uso `diagnostico` por tema (`contenido/biologia-bgu/diagnostico.ts`).
2. Pasar `estado` a `'activa'` en la `estructura.ts` del curso. La elección de curso, el diagnóstico, la ruta y el simulacro lo toman solos.
3. A mano, porque no salen del contenido: la ficha y sus páginas (`public/ficha-tecnica-…pdf` y `lib/ficha.ts`), el color e ilustración de cada unidad (`lib/visual.ts`), la tarjeta de la portada (`CURSOS` en `app/page.tsx`), el enlace a la ficha en el pie (`components/portada.tsx`) y la foto de la presentación del vendedor (`FOTOS` en `lib/presentacion.ts`).
4. Pruebas: una de punta a punta como `tests/biologia.test.mts` (Química: `tests/quimica.test.mts`), ajustar los conteos de `tests/sembrar.test.mts` y, si el curso era el ejemplo de «próximamente» de `tests/egb.test.mts`, cambiarlo por otro que siga cerrado. Con un curso más en la portada, revisar que la grilla de tarjetas no deje una sola en su fila.
5. Revisión del cuñado antes de vender.
