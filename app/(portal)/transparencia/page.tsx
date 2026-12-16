import type { Metadata } from "next";

import { CabeceraInterior } from "@/app/_componentes/CabeceraInterior";
import { Enlace } from "@/app/_componentes/Enlace";
import { Monto } from "@/app/_componentes/Monto";
import { ConSiglas } from "@/app/_componentes/Sigla";
import { fechaLarga, periodoLegible } from "@/lib/datos/fechas";
import datos from "@/lib/datos/transparencia.json";

import estilos from "./transparencia.module.css";

export const metadata: Metadata = {
  title: "Transparencia",
  description: "De dónde sale cada cifra del sitio: las fuentes oficiales, lo que hacemos con sus archivos, lo que verificamos a mano y lo que no sabemos.",
};

// Los números y las fechas salen de lib/datos/transparencia.json (lo genera datos/exportar_transparencia.py).
// Aquí solo está la descripción de cada paso, tomada de los cargadores de datos/ y de docs/datos/diccionario.md.
const PROCESOS: Record<string, { titulo: string; pasos: string[] }> = {
  oferta: {
    titulo: "Oferta académica",
    pasos: [
      "Leemos el archivo de matrícula de Datos Abiertos Mineduc sin guardar nada de ningún estudiante: las columnas personales ni siquiera se leen.",
      "Agrupamos las filas por código de carrera y dejamos una fila por carrera, con los datos de la carrera y de la institución.",
      "Descartamos las carreras que no son de pregrado y las que traen datos contradictorios o incompletos. Nunca elegimos un valor por nuestra cuenta.",
      "Los aranceles en Unidades de Fomento (UF) se pasan a pesos con el valor de la UF de una fecha fija. El monto en pesos es aproximado, porque la UF cambia cada día.",
      "Un dato que falta queda vacío, con su motivo. Nunca lo reemplazamos por 0.",
    ],
  },
  empleabilidad: {
    titulo: "Empleabilidad e ingresos",
    pasos: [
      "Leemos la hoja «Carreras e IES (2026-2027)» del Buscador de Empleabilidad e Ingresos del SIES: una fila por institución y carrera genérica (la agrupación de carreras de nombre parecido que usa el SIES).",
      "Validamos cada indicador: los porcentajes deben estar entre 0 y 100. Descartamos las filas sin código, carrera genérica o tipo de institución legibles.",
      "Cruzamos con la oferta por institución y carrera genérica, no por el nombre del título, porque así lo define la metodología del SIES. Una fila vale para todas las sedes y jornadas de esa carrera en esa institución: no es un dato de una sede.",
      "«Empleabilidad» es un indicador del SIES: el porcentaje de titulados con ingresos informados que ganó al menos el sueldo mínimo. No mide «tener trabajo».",
      "En Derecho, el SIES informa como «1.er año» el dato del 2.º año después de titularse. Lo respetamos y lo marcamos.",
    ],
  },
  comparaciones: {
    titulo: "Comparaciones de empleabilidad (elaboración propia)",
    pasos: [
      "Tomamos la empleabilidad al 1.er año ya validada, de cada institución, para la misma carrera genérica y el mismo período.",
      "Calculamos el mínimo, la mediana y el máximo entre instituciones, y repetimos el cálculo sin la institución de la ficha.",
      "Para el área calculamos la media simple de los pares carrera-institución que el SIES clasifica en ella. Cada par pesa igual, porque el archivo no informa cuántos casos hay detrás.",
      "Pedimos al menos dos instituciones. Con menos, no mostramos la cifra y decimos «Sin datos suficientes». Las tasas de Derecho quedan fuera.",
    ],
  },
  demre: {
    titulo: "Ponderaciones y vacantes del DEMRE",
    pasos: [
      "Leemos el PDF «Oferta definitiva de carreras» de la Admisión 2027 celda por celda, con sus coordenadas, porque el texto plano del PDF separa los datos de su código.",
      "Aceptamos una fila solo si las ponderaciones suman 100 y los requisitos y las vacantes son números coherentes.",
      "Lo que no cuadra no se carga: queda en una lista para revisarlo a mano. Nunca adivinamos.",
      "«---» significa que la celda no aplica y queda vacía. No es 0.",
      "Las correcciones respaldadas por otra fuente viven en archivos aparte, con su fuente, enlace y fecha de consulta.",
      "Cruzamos con la oferta por código DEMRE, nunca por parecido de nombres.",
    ],
  },
  cruce: {
    titulo: "Cruce final",
    pasos: [
      "Unimos la oferta, los indicadores del SIES y los datos del DEMRE en una fila por carrera de la oferta.",
      "Cada columna conserva el prefijo de su fuente (oferta, SIES o DEMRE), para saber de dónde viene cada cifra y a qué nivel.",
    ],
  },
};

const numero = (n: number) => new Intl.NumberFormat("es-CL").format(n);
const fecha = (iso: string) => <time dateTime={iso}>{fechaLarga(iso)}</time>;
const fechas = (isos: string[]) => (isos.length === 0 ? null : isos.length === 1 ? fecha(isos[0]) : <>del {fecha(isos[0])} al {fecha(isos[isos.length - 1])}</>);

export default function Transparencia() {
  const { verificacion: v, limites } = datos;
  const cruce = datos.procesos.find((p) => p.id === "cruce");
  const indices = limites.retiradas[0];
  return (
    <div data-pagina-interior>
      <CabeceraInterior pagina="transparencia" titulo="Transparencia">
        <p>
          Aquí ves de dónde sale cada cifra del sitio y qué hacemos con los archivos oficiales antes de mostrártela. Los datos son de organismos oficiales, como el Servicio de Información de Educación Superior (<ConSiglas texto="SIES" />), el Departamento de Evaluación, Medición y Registro Educacional (<ConSiglas texto="DEMRE" />) y el Ministerio de Educación (<ConSiglas texto="Mineduc" />). Nosotros no los producimos.
        </p>
        <p>
          Las cifras que calculamos nosotros dicen «elaboración propia». Esta página se generó el {fecha(datos.generado)}.
        </p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina" className={estilos.pagina}>
        <section className={estilos.seccion} aria-labelledby="fuentes">
          <h2 id="fuentes">Fuentes</h2>
          <p>
            Estos son los archivos oficiales de los que salen los datos del sitio, según nuestro registro de descargas, con su enlace original.
          </p>
          <ul className={estilos.lista}>
            {datos.fuentes.map((f) => (
              <li key={f.archivo}>
                <article className={estilos.ficha}>
                  <h3><Enlace href={f.url}>{f.archivo}</Enlace></h3>
                  <dl className={estilos.datos}>
                    <div><dt>Organismo</dt><dd><ConSiglas texto={f.organismo} /></dd></div>
                    <div><dt>Descargado el</dt><dd>{fecha(f.fecha_descarga)}</dd></div>
                    <div><dt>Período</dt><dd>{f.periodo}</dd></div>
                    <div><dt>Condiciones de uso</dt><dd>{f.terminos ? f.terminos.map((trozo, i) => (trozo.url ? <Enlace key={i} href={trozo.url}>{trozo.texto}</Enlace> : <span key={i}>{periodoLegible(trozo.texto)}</span>)) : "No están registradas en nuestro catálogo de fuentes."}</dd></div>
                    <div><dt>Qué parte del sitio alimenta</dt><dd>{f.alimenta ?? "No está registrado."}</dd></div>
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.seccion} aria-labelledby="proceso">
          <h2 id="proceso">Proceso</h2>
          <p>
            Para cada proceso, los pasos entre el archivo original y la cifra, con lo que se leyó, lo que se cargó y lo que no. Solo hay conteos: no mostramos nombres de instituciones ni de carreras. Cada bloque cuenta lo de su última corrida, así que las fechas pueden diferir.
          </p>
          <ul className={estilos.lista}>
            {datos.procesos.map((p) => (
              <li key={p.id}>
                <article className={estilos.ficha} aria-labelledby={`proceso-${p.id}`}>
                  <h3 id={`proceso-${p.id}`}>{PROCESOS[p.id].titulo}</h3>
                  <p className={estilos.nota}>Corrida del {fecha(p.corrida)}.</p>
                  <ol>
                    {PROCESOS[p.id].pasos.map((paso) => <li key={paso}><ConSiglas texto={paso} /></li>)}
                  </ol>
                  {p.uf ? <p className={estilos.nota}>Valor de la UF usado: <Monto texto={`$${new Intl.NumberFormat("es-CL", { minimumFractionDigits: 2 }).format(Number(p.uf.valor))}`} />, al {fecha(p.uf.fecha)}.</p> : null}
                  <dl className={estilos.cifras}>
                    {p.conteos.map((c) => <div key={c.etiqueta}><dt>{c.etiqueta}</dt><dd>{numero(c.valor)}</dd></div>)}
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.seccion} aria-labelledby="verificacion">
          <h2 id="verificacion">Verificación</h2>
          <p>
            Esto lo revisamos a mano contra el documento oficial. Lo hizo una persona del equipo: no es una auditoría externa.
          </p>
          <article className={estilos.ficha}>
            <h3>Muestra de la carga del DEMRE</h3>
            <p>
              El {fechas(v.muestra_demre.fechas)} revisamos {numero(v.muestra_demre.filas)} filas de la carga del <ConSiglas texto="DEMRE" />
              {v.muestra_demre.porcentaje && v.muestra_demre.filas_procesadas ? <>, de las {numero(v.muestra_demre.filas_procesadas)} filas procesadas entonces ({v.muestra_demre.porcentaje} %)</> : null}
              , contra el PDF oficial de la Admisión 2027. Coinciden {numero(v.muestra_demre.coinciden)} de {numero(v.muestra_demre.filas)}.
            </p>
            <p>
              Además revisamos {numero(v.revision_humana_demre.filas)} filas que la carga marcó para revisión humana. Coinciden {numero(v.revision_humana_demre.coinciden)} de {numero(v.revision_humana_demre.filas)}.
            </p>
          </article>
          <article className={estilos.ficha}>
            <h3>Correcciones</h3>
            <p>
              Hay {numero(v.correcciones_con_respaldo)} correcciones respaldadas por la página de admisión de la institución. El PDF del DEMRE omite el indicador «o» (la persona usa la prueba de Historia y Ciencias Sociales o la de Ciencias, la de mayor puntaje). Esas páginas no declaran el año ni la fecha del proceso, así que solo respaldan ese indicador: no son la fuente única de la ponderación.
            </p>
            <p>
              Otras {numero(v.correcciones_filas_partidas)} filas, partidas en el PDF, se leyeron del texto de su página según la posición de cada columna.
            </p>
          </article>
          {"n2" in v ? (
            <article className={estilos.ficha}>
              <h3>Muestra de la oferta académica del SIES</h3>
              <p>
                Descargamos la Oferta Académica 2026 del SIES el {fecha(v.n2.fecha_descarga)}. De ahí se arma una muestra al azar de {v.n2.codigos} códigos de carrera, con semilla fija para poder repetirla, que anota la fila exacta del archivo original, la sede, la jornada y el monto del arancel con su moneda, para poder contrastarlos. El registro no anota el resultado de esa comparación.
              </p>
            </article>
          ) : null}
        </section>

        <section className={estilos.seccion} aria-labelledby="limites">
          <h2 id="limites">Límites</h2>
          <article className={estilos.ficha}>
            <h3>Puntaje de corte del último matriculado</h3>
            <p>{limites.sin_fuente ?? "No tiene una fuente oficial registrada."}</p>
            <p>
              Lo que sí mostramos en la ficha es otro dato: el puntaje ponderado de la última persona seleccionada por la vía regular en la selección de 2026. Lo calculamos nosotros («elaboración propia») con dos archivos de Datos abiertos DEMRE 2026: el «Archivo D» (postulación y selección) y las «Estadísticas de Selección». No lo mostramos cuando el número de seleccionados no coincide con el conteo oficial ni cuando hay menos de 8.
            </p>
          </article>
          <article className={estilos.ficha}>
            <h3>Base retirada</h3>
            <p>
              La base INDICES del Consejo Nacional de Educación (CNED) se descargó el {fecha(indices.fecha_descarga)}.
              {indices.fecha_retiro ? <> La retiramos el {fecha(indices.fecha_retiro)}</> : <> La retiramos</>} por sus restricciones de uso y no la usamos mientras no tengamos autorización escrita.
            </p>
          </article>
          <article className={estilos.ficha}>
            <h3>Carreras sin cruce</h3>
            <p>
              De las {numero(limites.carreras_de_oferta)} carreras de la oferta{cruce ? <> (corrida del {fecha(cruce.corrida)})</> : null}, {numero(limites.sin_cruce_sies)} no tienen indicadores del SIES: no hay una fila del SIES para su institución y carrera genérica. Otras {numero(limites.sin_cruce_demre)} carreras no tienen datos del DEMRE: no tienen código DEMRE o su código no aparece en la oferta definitiva.
            </p>
            <p>
              Aparte, {numero(limites.codigos_demre_fuera_del_pdf)} códigos DEMRE de la oferta no están en el PDF del DEMRE (son códigos, no carreras).
            </p>
            <p>En esas fichas decimos «Sin datos suficientes» y por qué. No mostramos un 0.</p>
          </article>
          {limites.sin_estudiantes_nuevos ? (
            <article className={estilos.ficha}>
              <h3>Carreras sin estudiantes nuevos</h3>
              <p>
                Según la matrícula 2026 de <ConSiglas texto="Mineduc" />, {numero(limites.sin_estudiantes_nuevos.ocultas)} carreras de la oferta siguen vigentes pero no recibieron estudiantes nuevos en 2026. No aparecen en la búsqueda ni en las alternativas, y su ficha lo avisa arriba (carga del {fecha(limites.sin_estudiantes_nuevos.corrida)}).
              </p>
              <p>
                Otras {numero(limites.sin_estudiantes_nuevos.sin_dato)} se siguen mostrando, porque otra fuente oficial, como la oferta de la Admisión 2027 del <ConSiglas texto="DEMRE" />, las incluye: cuando las fuentes no coinciden, no ocultamos la carrera.
              </p>
            </article>
          ) : null}
          <article className={estilos.ficha}>
            <h3>Sin pronósticos</h3>
            <p>
              En esta versión no publicamos pronósticos ni estimaciones de matrícula. El tablero de pronóstico que hicimos antes se retiró.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
