'use client';

import { useEffect } from 'react';

export function IrAResultados({ destino }: { destino: string }) {
  useEffect(() => {
    if (new URLSearchParams(location.search).get('ver') !== 'resultados') return;
    const cuadro = requestAnimationFrame(() => {
      const elemento = document.getElementById(destino);
      if (!elemento) return;
      elemento.focus({ preventScroll: true });
      elemento.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(cuadro);
  }, [destino]);
  return null;
}
