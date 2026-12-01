import {redirect} from 'next/navigation';
import {requerirUsuario} from '@/lib/auth/cookies';
import {FranjaDemo} from '@/components/franja-demo';

// Pantallas de concentración (elegir materia, diagnóstico, preguntas): sin menú, solo la tarea.
export default async function LayoutFoco({children}: {children: React.ReactNode}) {
  const u = await requerirUsuario();
  if (u.rol === 'vendedora') redirect('/ventas');
  return (
    <div className="min-h-dvh bg-surface">
      {u.demoDe !== null && <FranjaDemo fija />}
      {children}
    </div>
  );
}
