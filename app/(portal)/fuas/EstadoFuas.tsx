"use client";

import { CircleCheck, CircleDashed, Clock, CalendarDays, type LucideIcon } from "lucide-react";

import { Aviso } from "@/app/_componentes/Aviso";
import { useHoyEnChile } from "@/app/_componentes/useHoyEnChile";
import { fechaLarga } from "@/lib/datos/fechas";

import { HITOS_DESPUES_DE_POSTULAR, hitosConEstado, primerPeriodoCerrado, type EstadoDeHito, type Plazo } from "../beneficios/beneficios";
import estilos from "./fuas.module.css";

// Partes de /fuas que dependen de la fecha de hoy. La página es estática; la fecha se toma en el navegador.
type Props = { plazos: Plazo[]; fechaDeCompilacion: string };

// Palabra + ícono, nunca solo color (docs/diseno.md).
const ETIQUETAS: Record<EstadoDeHito, { texto: string; Icono: LucideIcon }> = {
  paso: { texto: "Ya pasó", Icono: CircleCheck },
  en_curso: { texto: "Está en curso", Icono: Clock },
  proximo: { texto: "Próximo paso", Icono: Clock },
  mas_adelante: { texto: "Más adelante", Icono: CalendarDays },
  sin_fecha: { texto: "Fecha por confirmar", Icono: CircleDashed },
};

function Fechas({ plazo }: { plazo: Plazo }) {
  if (!plazo.inicio || !plazo.termino) return <p>{plazo.motivo_sin_fecha}</p>;
  if (plazo.inicio === plazo.termino) return <p><time dateTime={plazo.inicio}>{fechaLarga(plazo.inicio)}</time></p>;
  return (
    <p>
      Del <time dateTime={plazo.inicio}>{fechaLarga(plazo.inicio)}</time> al <time dateTime={plazo.termino}>{fechaLarga(plazo.termino)}</time>
    </p>
  );
}

export function PasosSiguientes({ plazos, fechaDeCompilacion }: Props) {
  const hoy = useHoyEnChile(fechaDeCompilacion);
  return (
    <ol className={estilos.pasos}>
      {hitosConEstado(plazos, HITOS_DESPUES_DE_POSTULAR, hoy).map(({ plazo, estado }) => {
        const { texto, Icono } = ETIQUETAS[estado];
        return (
          <li key={plazo.codigo} className={estado === "proximo" || estado === "en_curso" ? estilos.destacado : ""}>
            <p className={estilos.estado}><Icono aria-hidden="true" className={estilos.icono} /><strong>{texto}</strong></p>
            <h3>{plazo.proceso}</h3>
            <Fechas plazo={plazo} />
            <p>{plazo.descripcion}</p>
          </li>
        );
      })}
    </ol>
  );
}

export function EstadoPostulacion({ plazos, fechaDeCompilacion }: Props) {
  const hoy = useHoyEnChile(fechaDeCompilacion);
  const abierto = hitosConEstado(plazos, ["fuas_primer_periodo", "fuas_extension_primer_periodo"], hoy).find((hito) => hito.estado === "en_curso");
  const cerrado = primerPeriodoCerrado(plazos, hoy);
  if (abierto) {
    return (
      <Aviso tipo="exito" titulo="todavía estás a tiempo">
        <p>
          Puedes completar el formulario hasta el <time dateTime={abierto.plazo.termino ?? undefined}>{abierto.plazo.termino ? fechaLarga(abierto.plazo.termino) : ""}</time>.
        </p>
      </Aviso>
    );
  }
  if (cerrado) {
    return <p>El primer período de postulación cerró el <time dateTime={cerrado.cierre}>{fechaLarga(cerrado.cierre)}</time>, con su extensión incluida.</p>;
  }
  return <p>El primer período de postulación todavía no abre. Revisa sus fechas en el calendario.</p>;
}
