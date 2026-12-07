"use client";

import { Aviso } from "@/app/_componentes/Aviso";
import { Enlace } from "@/app/_componentes/Enlace";
import { useHoyEnChile } from "@/app/_componentes/useHoyEnChile";
import { fechaLarga } from "@/lib/datos/fechas";

import { primerPeriodoCerrado, type Plazo } from "./beneficios/beneficios";
import estilos from "./Portada.module.css";

// Aviso de la portada cuando el primer período del FUAS ya cerró. La fecha de hoy se toma en el navegador
// (useHoyEnChile): la portada es estática.
export function AvisoFuasCerrado({ plazos }: { plazos: Plazo[] }) {
  const hoy = useHoyEnChile();
  // Sin fecha (HTML estático) no se afirma que el período cerró.
  const cerrado = hoy ? primerPeriodoCerrado(plazos, hoy) : null;
  if (!cerrado) return null;
  return (
    <div className={estilos.avisoFuas} data-aviso-plazo>
      <Aviso tipo="plazo" titulo="el primer período de postulación ya cerró">
        <div className={estilos.textoAviso}>
          <p>La postulación al Formulario Único de Acreditación Socioeconómica (FUAS) cerró el <time dateTime={cerrado.cierre}>{fechaLarga(cerrado.cierre)}</time>, con su extensión incluida.</p>
          {cerrado.nivelSocioeconomico ? <p>Si ya postulaste, el Ministerio de Educación (Mineduc) informa tu nivel socioeconómico el <time dateTime={cerrado.nivelSocioeconomico}>{fechaLarga(cerrado.nivelSocioeconomico)}</time>.</p> : null}
          {cerrado.segundoPeriodo ? <p>Si no alcanzaste a postular, Mineduc informa un segundo período de {cerrado.segundoPeriodo}. Aún no publica las fechas exactas.</p> : null}
          <p>Fuente: <Enlace href={cerrado.url}>{cerrado.fuente}</Enlace>. Consultada el <time dateTime={cerrado.fechaConsulta}>{fechaLarga(cerrado.fechaConsulta)}</time>.</p>
        </div>
      </Aviso>
    </div>
  );
}
