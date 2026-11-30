import type { Metadata } from "next";
import Link from "next/link";

import { Enlace } from "@/app/_componentes/Enlace";
import { CabeceraInterior } from "@/app/_componentes/CabeceraInterior";
import plazos from "@/datos/beneficios/plazos_2027.json";
import { fechaLarga } from "@/lib/datos/fechas";

import { hoyEnChile, type Plazo } from "../beneficios/beneficios";
import { EstadoPostulacion, PasosSiguientes } from "./EstadoFuas";
import estilos from "./fuas.module.css";

export const metadata: Metadata = {
  title: "Tu próximo paso del FUAS",
  description: "Según si ya enviaste el Formulario Único de Acreditación Socioeconómica o no, mira qué sigue y cuándo.",
};

// Estática: se genera al compilar. Lo que depende de la fecha de hoy (qué paso sigue, si el período
// está abierto) se decide en el navegador, en EstadoFuas.tsx (ADR 0003).

export default function GuiaFuas() {
  // Fecha de la compilación: el navegador la cambia por la de hoy (useHoyEnChile).
  const hoy = hoyEnChile();
  const todos = plazos.plazos as Plazo[];
  const segundo = todos.find((plazo) => plazo.codigo === "fuas_segundo_periodo");

  return (
    <div data-pagina-interior>
      <CabeceraInterior pagina="fuas" titulo="Tu próximo paso del FUAS">
        <p>
          El Formulario Único de Acreditación Socioeconómica (FUAS) es el que pide el Estado para saber a qué beneficios podrías acceder:
          gratuidad, becas y créditos. Elige tu situación.
        </p>
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina" className={estilos.guia}>

        <section className={estilos.situacion} aria-labelledby="ya-envie">
          <h2 id="ya-envie">Ya envié el formulario</h2>
          <p>Estos son los pasos que siguen, con las fechas que informa el Ministerio de Educación (Mineduc).</p>
          <PasosSiguientes plazos={todos} fechaDeCompilacion={hoy} />
          <p>Cumplir los requisitos no asegura un beneficio: podrías acceder si Mineduc confirma tus antecedentes.</p>
          <p><Enlace href={plazos.url_resultados}>Ver los resultados en el sitio oficial</Enlace></p>
        </section>

        <section className={estilos.situacion} aria-labelledby="no-alcance">
          <h2 id="no-alcance">No alcancé a postular</h2>
          <EstadoPostulacion plazos={todos} fechaDeCompilacion={hoy} />
          {segundo?.periodo_referencial ? (
            <p>Mineduc informa un segundo período de {segundo.periodo_referencial}, pero todavía no publica las fechas exactas.</p>
          ) : null}
          <p>Las fechas exactas se publican en el sitio oficial del FUAS. Vuelve a revisarlas cuando se acerque ese período.</p>
          <ul className={estilos.enlaces}>
            <li><Enlace href={segundo?.url ?? plazos.url}>Preguntas frecuentes del FUAS</Enlace></li>
            <li><Link className={estilos.enlace} href="/beneficios">Revisar qué beneficios existen y sus requisitos</Link></li>
          </ul>
        </section>

        <section className={estilos.situacion} aria-labelledby="no-se">
          <h2 id="no-se">No sé si lo envié</h2>
          <p>Entra al sitio oficial del FUAS para comprobar si tu postulación quedó registrada.</p>
          <p><Enlace href={plazos.url}>Ir al sitio oficial del FUAS</Enlace></p>
        </section>

        <p className={estilos.fuente}>
          Fuente: <Enlace href={plazos.url}>{plazos.fuente}</Enlace>. Consultada el <time dateTime={plazos.fecha_consulta}>{fechaLarga(plazos.fecha_consulta)}</time>.
          Las fechas pueden cambiar: confírmalas en el sitio oficial antes de actuar.
        </p>
      </main>
    </div>
  );
}
