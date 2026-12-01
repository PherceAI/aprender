import type {MetadataRoute} from 'next';
import {URL_PUBLICA} from '@/lib/revision';

// Los buscadores ven la portada, el registro, el ingreso y «Trabaja con nosotros»; la plataforma por dentro, no.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent: '*', allow: ['/', '/registro', '/ingresar', '/equipo'], disallow: ['/api/', '/inicio', '/curso', '/leccion', '/practicar', '/diagnostico', '/repaso', '/simulacro', '/perfil', '/evaluacion', '/acceso', '/admin', '/ventas', '/presentacion', '/vendedora', '/bienvenida', '/revision']},
    sitemap: `${URL_PUBLICA}/sitemap.xml`,
  };
}
