'use client';

import { Enlace } from '@/app/_componentes/Enlace';
import componentes from '@/app/_componentes/componentes.module.css';
import estilos from '@/app/no-encontrada.module.css';

// Si la base de datos falla al abrir la ficha, Next mostraba su página genérica en inglés.
// Esta dice qué pasó en el idioma del sitio, no muestra ningún dato y deja reintentar o seguir.
export default function ErrorDeFicha({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="contenido" tabIndex={-1} className={estilos.pagina}>
      <h1>No pudimos cargar esta carrera</h1>
      <p>Intenta de nuevo en unos minutos. No mostramos datos hasta poder leerlos de su fuente.</p>
      <p><button type="button" className={componentes.boton} onClick={reset}>Intentar de nuevo</button></p>
      <nav aria-label="Seguir en el sitio">
        <ul className={componentes.navegacion}>
          <li><Enlace href="/carreras">Explorar carreras</Enlace></li>
          <li><Enlace href="/">Volver al inicio</Enlace></li>
        </ul>
      </nav>
    </main>
  );
}
