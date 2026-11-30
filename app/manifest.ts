import type {MetadataRoute} from 'next';

// Para instalar la plataforma como app en el teléfono («Agregar a pantalla de inicio»).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pragma',
    short_name: 'Pragma',
    description: 'Prepárate para la Evaluación del Desempeño Docente con un método que se adapta a ti.',
    lang: 'es-EC',
    // id fijo (el que tenían las apps ya instaladas) y entrada por /entrar, que redirige sin pintar nada.
    id: '/inicio',
    start_url: '/entrar',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    // Naranja como el ícono: la pantalla de inicio de Android queda pareja (logo blanco sobre naranja) hasta que abre la app.
    background_color: '#f0360a',
    theme_color: '#f0360a',
    icons: [
      // Nombres con versión (-v5): ni el service worker ni Google pueden servir un ícono viejo guardado.
      // Prueba del 30 nov: sin ícono enmascarable. Con él, Android abre con tres pantallas naranjas y una lo dibuja
      // sin agrandar (255 px) mientras las otras dos lo agrandan 1,5 veces (387 y 384 px): el logo salta.
      // Sin él, las tres usan este mismo ícono. Si en el teléfono queda mal, volver a poner maskable-512-v5.png.
      {src: '/icons/icon-192-v5.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
      {src: '/icons/icon-512-v5.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
    ],
  };
}
