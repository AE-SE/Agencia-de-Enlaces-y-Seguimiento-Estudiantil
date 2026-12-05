import { InstitucionesElegidas } from './InstitucionesElegidas';
import Link from 'next/link';
import { SlidersHorizontal } from 'lucide-react';
import { JORNADAS, REGIONES, TIPOS, type FiltrosBusqueda, nombreDeRegion } from '@/lib/datos/consultas';
import estilos from './FiltrosCarreras.module.css';

type Props = { filtros: FiltrosBusqueda; quitarHref: string; instituciones?: string[] };
const nombresTipo = {
  universidad: 'Universidad',
  instituto_profesional: 'Instituto profesional (IP)',
  centro_formacion_tecnica: 'Centro de formación técnica (CFT)',
};

export function FiltrosCarreras({ filtros, quitarHref, instituciones = [] }: Props) {
  const activos = filtros.regiones.length + filtros.tipos.length + filtros.jornadas.length + (filtros.instituciones?.length ?? 0);
  return <details className={estilos.filtros} open={activos > 0}>
    <summary><SlidersHorizontal aria-hidden="true" /> Filtros{activos ? ` (${activos} ${activos === 1 ? 'activo' : 'activos'})` : ''}</summary>
    <p className={estilos.ayuda}>Elige una opción por filtro o deja «Todas». Puedes combinarlos para acotar la búsqueda.</p>
    <div className={estilos.cuerpoFiltros}>
      <div className={estilos.campo}>
        <label htmlFor="filtro-institucion">Institución</label>
        <InstitucionesElegidas key={(filtros.instituciones ?? []).join('|')} opciones={instituciones} iniciales={filtros.instituciones ?? []} />
      </div>
      <div className={estilos.campo}>
        <label htmlFor="filtro-tipo">Tipo de institución</label>
        <select id="filtro-tipo" name="tipo" defaultValue={filtros.tipos[0] ?? ''}>
          <option value="">Todos los tipos</option>
          {TIPOS.map(tipo => <option key={tipo} value={tipo}>{nombresTipo[tipo]}</option>)}
        </select>
      </div>
      <div className={estilos.campo}>
        <label htmlFor="filtro-region">Región</label>
        <select id="filtro-region" name="region" defaultValue={filtros.regiones[0] ?? ''}>
          <option value="">Todas las regiones</option>
          {REGIONES.map(region => <option key={region} value={region}>{nombreDeRegion(region)}</option>)}
        </select>
      </div>
      <div className={estilos.campo}>
        <label htmlFor="filtro-jornada">Jornada</label>
        <select id="filtro-jornada" name="jornada" defaultValue={filtros.jornadas[0] ?? ''}>
          <option value="">Todas las jornadas</option>
          {JORNADAS.map(jornada => <option key={jornada} value={jornada}>{jornada}</option>)}
        </select>
      </div>
      <div className={estilos.acciones}>
        <button className={estilos.aplicar} type="submit">Aplicar filtros</button>
        {activos || filtros.texto ? <Link className={estilos.quitar} href={quitarHref}>Quitar filtros</Link> : null}
      </div>
    </div>
  </details>;
}
