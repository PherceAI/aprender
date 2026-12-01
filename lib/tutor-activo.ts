// Interruptor del tutor con IA (decisión del dueño, 30 nov): apagado para no gastar en IA, porque el acceso es un pago único.
// Cada pregunta ya trae escrita la explicación de cada opción. Apagado, no aparecen el chat de la lección ni el botón
// «¿Por qué me equivoqué?», y lib/tutor.ts no llama a Gemini aunque esté GEMINI_API_KEY. Para encenderlo, poner true.
// Va en su propio archivo para que también lo lean las pantallas del navegador.
export const TUTOR_ACTIVO = false;
