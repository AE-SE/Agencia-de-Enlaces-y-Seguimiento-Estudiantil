'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Tren } from './Tren';
import estilos from './TransicionExplorador.module.css';

export function TransicionExplorador({ children }: { children: ReactNode }) {
  const [fase, cambiarFase] = useState<'oculto' | 'cargando' | 'saliendo'>('oculto');
  const pendiente = useRef(false);

  useEffect(() => {
    function empezar(evento: MouseEvent) {
      if (evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      const enlace = evento.target instanceof Element ? evento.target.closest('a[href]') : null;
      if (!(enlace instanceof HTMLAnchorElement) || enlace.target === '_blank' || enlace.hasAttribute('download')) return;
      const destino = new URL(enlace.href);
      if (location.pathname === '/carreras' || destino.origin !== location.origin || destino.pathname !== '/carreras' ||
          destino.pathname + destino.search === location.pathname + location.search) return;
      pendiente.current = true;
      cambiarFase('cargando');
    }
    function terminar() {
      if (!pendiente.current) return;
      pendiente.current = false;
      cambiarFase(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'oculto' : 'saliendo');
    }
    function restaurar() { pendiente.current = false; cambiarFase('oculto'); }
    function tecla(evento: KeyboardEvent) { if (evento.key === 'Escape') restaurar(); }
    document.addEventListener('keydown', tecla);
    document.addEventListener('click', empezar, true);
    window.addEventListener('explorador-listo', terminar);
    window.addEventListener('pageshow', restaurar);
    window.addEventListener('popstate', restaurar);
    return () => {
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('click', empezar, true);
      window.removeEventListener('explorador-listo', terminar);
      window.removeEventListener('pageshow', restaurar);
      window.removeEventListener('popstate', restaurar);
    };
  }, []);

  function ocultar() {
    pendiente.current = false;
    cambiarFase('oculto');
    document.getElementById('contenido')?.focus({ preventScroll: true });
  }
  return <>
    <div inert={fase !== 'oculto'}>{children}</div>
    {fase !== 'oculto' ? <div className={estilos.fondo} role="dialog" aria-modal="true" aria-label="Abriendo el explorador de carreras" tabIndex={-1} ref={elemento => elemento?.focus({ preventScroll: true })} data-transicion-explorador data-fase={fase}
      onAnimationEnd={evento => { if (evento.target === evento.currentTarget && fase === 'saliendo') ocultar(); }}>
      <div className={estilos.escena} aria-hidden="true"><Tren compacto /></div>
      <button type="button" className={estilos.omitir} aria-label="Omitir animación" onClick={ocultar}><X aria-hidden="true" /></button>
      <p role="status" className={estilos.soloLectores}>{fase === 'cargando' ? 'Cargando el explorador de carreras…' : 'Carreras listas.'}</p>
    </div> : null}
  </>;
}
