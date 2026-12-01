'use client';

import {useEffect} from 'react';
import {accionPanelVisto} from '@/app/acciones';

/** Al abrir el panel de ventas: lo que pase desde ahora será lo «nuevo» de la próxima visita. No dibuja nada. */
export function MarcarVisto() {
  useEffect(() => {
    accionPanelVisto().catch(() => {});
  }, []);
  return null;
}
