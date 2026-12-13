'use client';

import { nombreDeRegion } from '@/lib/datos/consultas';
import Link from 'next/link';
import { useRef, useState } from 'react';

import { Aviso } from '@/app/_componentes/Aviso';
import { Boton } from '@/app/_componentes/Boton';
import { Enlace } from '@/app/_componentes/Enlace';
import { bajar, quitar, subir } from '@/lib/meta/preferencias';
import { textoParaLectura } from '@/lib/datos/texto';

import estilos from './meta.module.css';
import { usePreferencias } from './almacen';
import { Alternativas } from './Alternativas';
import { AvisoSinAlmacenamiento } from './BotonesMeta';
import { ProximoPlazo } from './ProximoPlazo';

const ROTULOS = ['Tu meta', '2.ª preferencia', '3.ª preferencia'];

export function ListaMeta() {
  const { lista, listo, bloqueado, guardar, borrar } = usePreferencias();
  const [borrado, setBorrado] = useState(false);
  const [anuncio, setAnuncio] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);

  // Tras quitar o borrar el botón desaparece: el foco pasa al título de la lista para no perderlo.
  const alQuitar = (codigo: string, nombre: string) => {
    guardar(quitar(lista, codigo));
    setAnuncio(`Quitaste ${nombre}.`);
    setBorrado(false);
    titulo.current?.focus();
  };
  // Al llegar a un extremo desaparece el botón tocado (no hay «Subir» en la primera ni «Bajar» en la última): el foco
  // pasa al otro botón de la misma tarjeta o, si no hay, a su enlace, para no perderse (WCAG 2.4.3).
  const alMover = (nueva: typeof lista, codigo: string, nombre: string, accion: 'Subir' | 'Bajar') => {
    guardar(nueva);
    window.setTimeout(() => {
      const tarjeta = document.getElementById(`meta-${codigo}`);
      const destino = tarjeta?.querySelector<HTMLElement>(`[data-mover="${accion}"]`)
        ?? tarjeta?.querySelector<HTMLElement>('[data-mover]')
        ?? tarjeta?.querySelector<HTMLElement>('a');
      destino?.focus();
    }, 0);
    const lugar = nueva.findIndex((p) => p.codigo_sies === codigo) + 1;
    setAnuncio(`${nombre} quedó en el lugar ${lugar}.`);
    setBorrado(false);
  };
  const alBorrar = () => {
    borrar();
    setAnuncio('');
    setBorrado(true);
    titulo.current?.focus();
  };

  return (
    <div className={estilos.lista}>
      {bloqueado ? <AvisoSinAlmacenamiento /> : null}
      <section className={estilos.bloque} aria-labelledby="titulo-lista">
        <h2 id="titulo-lista" tabIndex={-1} ref={titulo}>Tu meta y tus preferencias</h2>
        {!listo ? (
          <>
            <p>Cargando lo que guardaste en este dispositivo.</p>
            {/* Sin JavaScript no se puede leer lo guardado: sin este aviso, «Cargando» quedaría para siempre. */}
            <noscript><p>Tu navegador tiene JavaScript desactivado. Sin él no podemos mostrar ni borrar tu meta, porque se guarda solo en este dispositivo. Puedes buscar y comparar carreras en el <Enlace href="/carreras">explorador</Enlace> y en el <Enlace href="/comparador">comparador</Enlace>, que funcionan sin JavaScript.</p></noscript>
          </>
        ) : lista.length ? (
          <ol className={estilos.items}>
            {lista.map((item, i) => {
              const nombre = textoParaLectura(item.carrera);
              return (
                <li key={item.codigo_sies} id={`meta-${item.codigo_sies}`} className={estilos.item}>
                  <p className={estilos.rotulo}>{ROTULOS[i]}</p>
                  {/* Como en la ficha y la hoja: el HTML en minúsculas (el lector de pantalla no deletrea) y el CSS en mayúsculas. */}
                  <h3><Link className={`${estilos.enlace} ${estilos.mayusculas}`} href={item.href} prefetch={false}>{nombre}</Link></h3>
                  <p className={estilos.mayusculas}>{textoParaLectura(item.institucion)}</p>
                  <p><span className={estilos.mayusculas}>{textoParaLectura(item.sede)}</span> · Región: {nombreDeRegion(item.region)}</p>
                  <div className={estilos.acciones}>
                    {/* Sin «Subir» en la primera ni «Bajar» en la última: un botón «(No disponible)» en cada tarjeta solo agregaba ruido. */}
                    {i > 0 ? <Boton variante="secundario" aria-label={`Subir ${nombre}`} data-mover="Subir" onClick={() => alMover(subir(lista, item.codigo_sies), item.codigo_sies, nombre, 'Subir')}>Subir</Boton> : null}
                    {i < lista.length - 1 ? <Boton variante="secundario" aria-label={`Bajar ${nombre}`} data-mover="Bajar" onClick={() => alMover(bajar(lista, item.codigo_sies), item.codigo_sies, nombre, 'Bajar')}>Bajar</Boton> : null}
                    <Boton variante="secundario" aria-label={`Quitar ${nombre}`} onClick={() => alQuitar(item.codigo_sies, nombre)}>Quitar</Boton>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className={estilos.vacia}>
            <p>Todavía no tienes una meta. Abre la ficha de una carrera y elige «Fijar como mi meta». Puedes sumar hasta dos preferencias más con «Agregar a mis preferencias».</p>
            <Boton variante="principal" href="/carreras">Buscar una carrera</Boton>
          </div>
        )}
      </section>

      {listo && lista.length ? <ProximoPlazo meta={lista[0]} /> : null}
      {listo && lista.length ? <Alternativas meta={lista[0]} codigos={lista.map((p) => p.codigo_sies)} /> : null}

      <p role="status" className={estilos.anuncio}>{anuncio}</p>
      {borrado ? (
        <Aviso tipo="exito" titulo="borramos tus datos de este dispositivo" anunciar>
          <p>Tu meta y tus preferencias ya no están guardadas aquí.</p>
        </Aviso>
      ) : null}

      <section className={estilos.bloque} aria-labelledby="titulo-borrar">
        <h2 id="titulo-borrar">Tus datos en este dispositivo</h2>
        <p>Puedes borrarlos cuando quieras. Se borran de inmediato, sin pedirte confirmación.</p>
        <Boton variante="secundario" onClick={alBorrar}>Borrar mis datos de este dispositivo</Boton>
      </section>
    </div>
  );
}
