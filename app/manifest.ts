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
      // El normal lleva el símbolo 1,5 veces más grande que el enmascarable (scripts/iconos.py): en las pantallas de inicio de Android se ven del mismo tamaño.
      {src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
      {src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
      {src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
    ],
  };
}
