import Link from 'next/link';
import type { FiltrosBusqueda } from '@/lib/datos/consultas';
import { textoParaLectura } from '@/lib/datos/texto';

export function SugerenciaBusqueda({ texto, filtros, ruta, carreras }: { texto: string; filtros: FiltrosBusqueda; ruta: string; carreras?: string }) {
  const params = new URLSearchParams({ q: texto });
  for (const region of filtros.regiones) params.append('region', region);
  for (const tipo of filtros.tipos) params.append('tipo', tipo);
  for (const jornada of filtros.jornadas) params.append('jornada', jornada);
  for (const institucion of filtros.instituciones ?? []) params.append('institucion', institucion);
  if (carreras) params.set('carreras', carreras);
  return <p role="status">No encontramos coincidencias exactas. ¿Buscabas <Link href={`${ruta}?${params}`}>{textoParaLectura(texto)}</Link>? Mostramos resultados para esa búsqueda con tus filtros.</p>;
}
