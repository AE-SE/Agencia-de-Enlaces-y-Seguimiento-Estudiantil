'use client';

import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import estilos from './FiltrosCarreras.module.css';

export function InstitucionesElegidas({ opciones, iniciales }: { opciones: string[]; iniciales: readonly string[] }) {
  const [elegidas, guardar] = useState([...new Set(iniciales)]);
  const [texto, escribir] = useState('');
  const [anuncio, anunciar] = useState('');
  const entrada = useRef<HTMLInputElement>(null);

  function agregar(valor: string) {
    const nombre = opciones.find(opcion => opcion.toLocaleLowerCase('es-CL') === valor.trim().toLocaleLowerCase('es-CL'));
    entrada.current?.setCustomValidity(valor.trim() && !nombre ? 'Elige una institución de las sugerencias.' : '');
    if (!nombre) { escribir(valor); return; }
    guardar(actuales => actuales.includes(nombre) ? actuales : [...actuales, nombre]);
    escribir('');
    anunciar(`${nombre} agregada a tus filtros.`);
  }
  function quitar(nombre: string) {
    guardar(actuales => actuales.filter(actual => actual !== nombre));
    anunciar(`${nombre} quitada de tus filtros.`);
    entrada.current?.focus();
  }
  return <>
    <div className={estilos.entradaInstituciones}>
      {elegidas.map(nombre => <span key={nombre} className={estilos.etiqueta}>
        <input type="hidden" name="institucion" value={nombre} />
        <span>{nombre}</span>
        <button type="button" aria-label={`Quitar ${nombre}`} onClick={() => quitar(nombre)}><X aria-hidden="true" /></button>
      </span>)}
    <input ref={entrada} id="filtro-institucion" name="institucion" list="instituciones-catalogo" value={texto}
      onChange={evento => agregar(evento.target.value)} autoComplete="off" placeholder="Añadir institución"
      aria-describedby="ayuda-institucion" />
    </div>
    <datalist id="instituciones-catalogo">{opciones.filter(nombre => !elegidas.includes(nombre)).map(nombre => <option key={nombre} value={nombre} />)}</datalist>
    <p id="ayuda-institucion" className={estilos.ayuda}>{opciones.length ? 'Elige una sugerencia para fijarla. Puedes añadir más instituciones o quitarlas con la ×.' : 'La lista no está disponible. Puedes usar los otros filtros.'}</p>
    <noscript><p>Puedes escribir una institución de la lista y aplicar filtros. «Quitar filtros» limpia las elecciones.</p></noscript>
    <p role="status" className={estilos.soloLectores}>{anuncio}</p>
  </>;
}
