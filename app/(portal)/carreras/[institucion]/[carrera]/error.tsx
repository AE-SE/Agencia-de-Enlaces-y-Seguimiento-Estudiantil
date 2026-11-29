'use client';

import { useRouter } from 'next/navigation';
import { startTransition } from 'react';
import { Enlace } from '@/app/_componentes/Enlace';
import componentes from '@/app/_componentes/componentes.module.css';
import estilos from '@/app/no-encontrada.module.css';

// Si la base de datos falla al abrir la ficha, Next mostraba su página genérica en inglés.
// Esta dice qué pasó en el idioma del sitio, no muestra ningún dato y deja reintentar o seguir.
export default function ErrorDeFicha({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  // reset() solo vuelve a dibujar en el navegador: sin refresh() no se pide la ficha
  // al servidor y el error de la base de datos no puede recuperarse.
  const reintentar = () => startTransition(() => { router.refresh(); reset(); });
  return (
    <main id="contenido" tabIndex={-1} className={estilos.pagina}>
      {/* Un componente de error no puede exportar metadata; sin esto la pestaña queda sin título (WCAG 2.4.2). */}
      <title>No pudimos cargar esta carrera · Agencia de Enlace & Seguimiento Estudiantil</title>
      <h1>No pudimos cargar esta carrera</h1>
      <p>Intenta de nuevo en unos minutos. No mostramos datos hasta poder leerlos de su fuente.</p>
      <p><button type="button" className={componentes.boton} onClick={reintentar}>Intentar de nuevo</button></p>
      <nav aria-label="Seguir en el sitio">
        <ul className={componentes.navegacion}>
          <li><Enlace href="/carreras">Explorar carreras</Enlace></li>
          <li><Enlace href="/">Volver al inicio</Enlace></li>
        </ul>
      </nav>
    </main>
  );
}
