import { SugerenciaBusqueda } from '@/app/_componentes/SugerenciaBusqueda';
import { IrAResultados } from '@/app/_componentes/IrAResultados';
import { Monto } from '@/app/_componentes/Monto';
import { AlertTriangle, ArrowUpRight, Search, X } from 'lucide-react';
import Link from 'next/link';

import { rutaDeLaHoja } from '@/lib/datos/hoja';
import { datoDeFila, filasDelGrupo, GRUPOS_DE_FILAS, type FilaIndicador } from '@/lib/datos/indicadores-vista';
import type { Carrera } from '@/lib/datos/carreras';
import { fechaLarga, periodoLegible } from '@/lib/datos/fechas';
import { nombreDeFuente, urlDeFuente } from '@/lib/datos/fuentes';
import { textoParaLectura } from '@/lib/datos/texto';
import { codigosRepetidos, textoDeVersion } from '@/lib/datos/version-plan';
import { aPreferencia } from '@/lib/meta/preferencias';
import { BotonesMeta } from '@/app/_componentes/meta/BotonesMeta';

import estilos from './comparador.module.css';
import { CabeceraInterior } from '@/app/_componentes/CabeceraInterior';
import { FiltrosCarreras } from '@/app/_componentes/FiltrosCarreras';
import type { FiltrosBusqueda } from '@/lib/datos/consultas';

type Resultado = { carrera: Carrera; href: string };
type Props = {
  seleccionadas: Carrera[];
  quitarHref: Record<string, string>;
  resultados: Resultado[];
  q: string;
  textoSugerido?: string;
  filtros: FiltrosBusqueda;
  instituciones?: string[];
  // Hay texto o algún filtro: solo entonces se listan resultados.
  hayBusqueda: boolean;
  // Total de coincidencias; la lista muestra solo las primeras.
  totalResultados: number;
  quitarFiltrosHref: string;
  carrerasActuales: string;
  error?: boolean;
  pagina?: number;
  paginas?: number;
  anteriorHref?: string;
  siguienteHref?: string;
};

// `repetidos`: ofertas que en pantalla tendrían el mismo nombre, sede y jornada; solo ellas suman su versión del plan.
type Repetidos = Set<string>;

function descripcionDeCarrera(carrera: Carrera, repetidos: Repetidos) {
  const partes = [carrera.carrera, carrera.institucion.nombre, carrera.sede, carrera.jornada];
  if (repetidos.has(carrera.codigo_sies)) partes.push(textoDeVersion(carrera.codigo_sies));
  return partes.map(textoParaLectura).join(' · ');
}

function DescripcionDeCarrera({ carrera, repetidos }: { carrera: Carrera; repetidos: Repetidos }) {
  return <span className={estilos.descripcionCarrera}>{descripcionDeCarrera(carrera, repetidos)}</span>;
}

function Celda({ carrera, fila, repetidos }: { carrera: Carrera; fila: FilaIndicador; repetidos: Repetidos }) {
  const dato = datoDeFila(carrera, fila, false);
  const sinDato = dato.texto === null;

  return (
    <div className={estilos.celda} data-sin-dato={sinDato || undefined} role="group" aria-label={descripcionDeCarrera(carrera, repetidos)}>
      <p className={sinDato ? estilos.sinDato : estilos.valor}>{sinDato ? 'Sin datos suficientes' : <Monto texto={dato.texto!} />}</p>
      {sinDato ? (
        <p>{dato.motivo}</p>
      ) : (
        <>
          <p>{dato.nivel === 'programa' ? 'Toda la carrera en esta institución.' : 'Esta sede y jornada.'}</p>
          <div className={estilos.metadatos}>
            <p>Período: {periodoLegible(dato.periodo)}</p>
            {dato.nota ? <p>{dato.nota}</p> : null}
            <p>Fuente: <a href={urlDeFuente(dato.url)}>{nombreDeFuente(dato.fuente)}</a> · Consultada el <time dateTime={dato.fecha_consulta}>{fechaLarga(dato.fecha_consulta)}</time>.</p>
          </div>
        </>
      )}
    </div>
  );
}

function FilaComparacion({ carreras, fila, repetidos }: { carreras: Carrera[]; fila: FilaIndicador; repetidos: Repetidos }) {
  const periodos = carreras
    .map((carrera) => datoDeFila(carrera, fila, false))
    .filter((dato) => dato.texto !== null)
    .map((dato) => dato.periodo);
  const hayPeriodosDistintos = new Set(periodos).size > 1;

  return (
    <section className={estilos.fila} aria-labelledby={`indicador-${fila.tipo}`} data-reveal="fila">
      <div className={estilos.etiqueta}>
        <h3 id={`indicador-${fila.tipo}`}>{fila.titulo}</h3>
        <p>Unidad: {fila.unidad}</p>
        <p>{fila.queMide}</p>
      </div>
      <div className={estilos.celdas}>
        {carreras.map((carrera) => (
          <Celda key={carrera.codigo_sies} carrera={carrera} fila={fila} repetidos={repetidos} />
        ))}
      </div>
      {hayPeriodosDistintos ? (
        <p className={estilos.aviso}><AlertTriangle aria-hidden="true" /><span><strong>Aviso</strong>. Los períodos no son iguales. Revísalos antes de comparar.</span></p>
      ) : null}
    </section>
  );
}

function BloqueCarrera({ carrera, repetidos }: { carrera: Carrera; repetidos: Repetidos }) {
  return (
    <article className={estilos.bloqueCarrera}>
      <h2><DescripcionDeCarrera carrera={carrera} repetidos={repetidos} /></h2>
      {GRUPOS_DE_FILAS.map((grupo) => (
        <section className={estilos.grupo} key={grupo.id} aria-labelledby={`grupo-${carrera.codigo_sies}-${grupo.id}`}>
          <h3 id={`grupo-${carrera.codigo_sies}-${grupo.id}`} className={estilos.tituloDeGrupo}>{grupo.titulo}</h3>
          {filasDelGrupo(grupo).map((fila) => (
            <section className={estilos.indicadorMovil} key={fila.tipo} aria-labelledby={`indicador-${carrera.codigo_sies}-${fila.tipo}`}>
              <div className={estilos.etiqueta}>
                <h4 id={`indicador-${carrera.codigo_sies}-${fila.tipo}`}>{fila.titulo}</h4>
                <p>Unidad: {fila.unidad}</p>
                <p>{fila.queMide}</p>
              </div>
              <Celda carrera={carrera} fila={fila} repetidos={repetidos} />
            </section>
          ))}
        </section>
      ))}
    </article>
  );
}

// La institución va junto al nombre: el uso principal es comparar la misma
// carrera en dos instituciones, y sin ella las opciones se leerían iguales.
function nombreConInstitucion(carrera: Carrera) {
  return `${textoParaLectura(carrera.carrera)} (${textoParaLectura(carrera.institucion.nombre)})`;
}

function SelectorDeColumnas({ carreras }: { carreras: Carrera[] }) {
  if (carreras.length !== 3) return null;
  const [a, b, c] = carreras.map(nombreConInstitucion);

  return (
    <fieldset className={estilos.selectorColumnas}>
      <legend>Elige dos carreras para comparar</legend>
      <label><input className={estilos.parejaUno} type="radio" name="carreras-visibles" defaultChecked />{a} y {b}</label>
      <label><input className={estilos.parejaDos} type="radio" name="carreras-visibles" />{a} y {c}</label>
      <label><input className={estilos.parejaTres} type="radio" name="carreras-visibles" />{b} y {c}</label>
    </fieldset>
  );
}

export function Comparador({ seleccionadas, quitarHref, resultados, q, filtros, hayBusqueda, totalResultados, quitarFiltrosHref, carrerasActuales, textoSugerido, error, pagina = 1, paginas = 1, anteriorHref, siguienteHref, instituciones = [] }: Props) {
  // Elegidas y resultados juntos: un resultado gemelo de una carrera ya elegida también debe distinguirse.
  const repetidos = codigosRepetidos([...seleccionadas, ...resultados.map(({ carrera }) => carrera)]);
  return (
    <div className={estilos.comparador} data-pagina-interior>
      <CabeceraInterior pagina="comparador" titulo="Compara carreras">
        <p>Revisa los datos de hasta tres opciones. Esta página no ordena ni recomienda instituciones.</p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina">
        <div className={estilos.contenido}>
          {error ? <div role="alert" className={estilos.error}><AlertTriangle aria-hidden="true" /><p>No pudimos cargar las carreras en este momento. Intenta de nuevo en unos minutos.</p></div> : null}

          <section className={estilos.selector} aria-labelledby="elige-carreras">
            <h2 id="elige-carreras">Elige hasta tres carreras</h2>
            {seleccionadas.length ? (
              <ul className={estilos.seleccionadas}>
                {seleccionadas.map((carrera) => (
                  <li key={carrera.codigo_sies} data-reveal="tarjeta" data-panel>
                    <div>
                      <strong>{textoParaLectura(carrera.carrera)}</strong>
                      <span>{[carrera.institucion.nombre, carrera.sede, carrera.jornada, ...(repetidos.has(carrera.codigo_sies) ? [textoDeVersion(carrera.codigo_sies)] : [])].map(textoParaLectura).join(' · ')}</span>
                    </div>
                    <Link href={quitarHref[carrera.codigo_sies]}><X aria-hidden="true" />Quitar carrera</Link>
                    <BotonesMeta item={aPreferencia(carrera)} soloMeta />
                  </li>
                ))}
              </ul>
            ) : <p>Agrega carreras para comparar sus datos oficiales.</p>}

            {seleccionadas.length ? <Link className={estilos.usarEnHoja} href={rutaDeLaHoja(seleccionadas)}>Usar estas carreras en mi hoja</Link> : null}
            {seleccionadas.length < 3 ? (
              <form method="get" action="/comparador" className={estilos.buscarCarrera}>
                {carrerasActuales ? <input type="hidden" name="carreras" value={carrerasActuales} /> : null}
                <label htmlFor="buscar-carrera">Busca una carrera para agregar</label>
                <div className={estilos.entrada}>
                  <input type="hidden" name="ver" value="resultados" />
                  <input id="buscar-carrera" name="q" defaultValue={q} />
                  <button type="submit" className={seleccionadas.length ? estilos.buscarSecundario : undefined}><Search aria-hidden="true" />Buscar</button>
                </div>
                <FiltrosCarreras instituciones={instituciones} filtros={filtros} quitarHref={quitarFiltrosHref} />
              </form>
            ) : <p>Ya elegiste tres carreras. Quita una para agregar otra.</p>}

            {textoSugerido ? <SugerenciaBusqueda texto={textoSugerido} filtros={filtros} ruta="/comparador" carreras={seleccionadas.map(c => c.codigo_sies).join(',')} /> : null}
            {hayBusqueda && !error && seleccionadas.length < 3 ? <IrAResultados destino="resultados-busqueda" /> : null}
            <div id="resultados-busqueda" tabIndex={-1}>
            {hayBusqueda && !error && seleccionadas.length < 3 ? (
              pagina > paginas && totalResultados > 0 ? (
                <p className={estilos.vacio}>Esta página de resultados no existe. <Link href={anteriorHref!}>Volver a la primera página</Link></p>
              ) : resultados.length ? (
                <>
                <p>{totalResultados > resultados.length ? `Mostramos ${resultados.length} de ${totalResultados.toLocaleString('es-CL')}. Puedes afinar la búsqueda con palabras o filtros.` : `${totalResultados.toLocaleString('es-CL')} ${totalResultados === 1 ? 'carrera encontrada' : 'carreras encontradas'}.`}</p>
                <ul className={estilos.resultadosComparador} aria-label="Resultados para agregar">
                  {resultados.map(({ carrera, href }) => (
                    <li key={carrera.codigo_sies} data-reveal="tarjeta">
                      <Link href={href}><span>Agregar: <DescripcionDeCarrera carrera={carrera} repetidos={repetidos} /></span><ArrowUpRight aria-hidden="true" /></Link>
                    </li>
                  ))}
                </ul>
                </>
              ) : <p className={estilos.vacio}>{q ? `No encontramos carreras con «${q}».` : 'No encontramos carreras con esos filtros.'} {filtros.regiones.length + filtros.tipos.length + filtros.jornadas.length + (filtros.instituciones?.length ?? 0) ? 'Prueba quitando algunos filtros o con otra palabra.' : 'Prueba con otra palabra.'}</p>
            ) : null}

            {hayBusqueda && !error && paginas > 1 && pagina <= paginas ? <nav className={estilos.paginasResultados} aria-label="Páginas de resultados">
              {anteriorHref ? <Link href={anteriorHref}>Página anterior</Link> : null}
              <p>Página {pagina} de {paginas}</p>
              {siguienteHref ? <Link href={siguienteHref}>Página siguiente</Link> : null}
            </nav> : null}

            </div>
            {seleccionadas.length ? <p className={estilos.compartir}>La dirección de esta página guarda solo las carreras elegidas. Puedes copiarla para compartir esta comparación.</p> : null}
          </section>

          {seleccionadas.length ? <div className={estilos.accionesComparacion}><a className={estilos.accionComparar} href="#datos-comparados">Ver comparación de carreras</a></div> : null}
          <div id="datos-comparados" tabIndex={-1}>
          {seleccionadas.length ? (
            <div className={estilos.vistaComparacion}>
              <SelectorDeColumnas carreras={seleccionadas} />
            <section className={estilos.tabla} aria-label="Datos comparados">
              <div className={estilos.columnas}>
                {seleccionadas.map((carrera) => (
                  <p key={carrera.codigo_sies}>
                    <strong>{textoParaLectura(carrera.carrera)}</strong>
                    <span>{textoParaLectura(carrera.institucion.nombre)}</span>
                    <span>{textoParaLectura(carrera.sede)} · {textoParaLectura(carrera.jornada)}</span>
                    {repetidos.has(carrera.codigo_sies) ? <span>{textoDeVersion(carrera.codigo_sies)}</span> : null}
                  </p>
                ))}
              </div>
              {GRUPOS_DE_FILAS.map((grupo) => (
                <section className={estilos.grupo} key={grupo.id} aria-labelledby={`grupo-${grupo.id}`}>
                  <h2 id={`grupo-${grupo.id}`} className={estilos.tituloDeGrupo}>{grupo.titulo}</h2>
                  {filasDelGrupo(grupo).map((fila) => <FilaComparacion key={fila.tipo} carreras={seleccionadas} fila={fila} repetidos={repetidos} />)}
                </section>
              ))}
            </section>
            <section className={estilos.bloquesMoviles} aria-label="Datos comparados por carrera">
              {seleccionadas.map((carrera) => <BloqueCarrera key={carrera.codigo_sies} carrera={carrera} repetidos={repetidos} />)}
            </section>
            </div>
          ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
