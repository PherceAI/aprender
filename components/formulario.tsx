'use client';

import {startTransition, type ComponentProps} from 'react';

/**
 * Un <form> para las acciones del servidor que no borra lo escrito. Con action={…}, React vacía los campos al terminar
 * aunque el servidor responda con un error («Revisa tu número de WhatsApp»), y hay que escribir todo de nuevo.
 * Aquí el envío pasa por onSubmit: los campos quedan como estaban y el «enviando» de useActionState sigue igual.
 * Para vaciarlo después de guardar (crear otro), cámbiale la key.
 */
export function Formulario({accion, ...props}: Omit<ComponentProps<'form'>, 'action' | 'onSubmit'> & {accion: (datos: FormData) => void}) {
  return (
    <form
      {...props}
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
        startTransition(() => accion(datos));
      }}
    />
  );
}
