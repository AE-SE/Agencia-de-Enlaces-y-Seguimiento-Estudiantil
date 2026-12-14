import type { ReactNode } from 'react';

import { montosParaLectura } from '@/lib/datos/pesos';

import estilos from './componentes.module.css';

// La vista sigue mostrando «$6.740.000»; el lector de pantalla lee «6.740.000 pesos» (WCAG 2.2, 1.3.1 y 3.1.3: «$» se anuncia como dólares).
// «children» permite pasar una versión visible distinta del mismo texto (la hoja parte las cifras en grupos).
export function Monto({ texto, children }: { texto: string; children?: ReactNode }) {
  const lectura = montosParaLectura(texto);
  if (lectura === texto) return <>{children ?? texto}</>;
  return (
    <>
      <span aria-hidden="true">{children ?? texto}</span>
      <span className={estilos.soloLectores}>{lectura}</span>
    </>
  );
}
