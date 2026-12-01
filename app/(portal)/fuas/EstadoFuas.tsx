"use client";

import Link from "next/link";
import { CircleCheck, CircleDashed, Clock, CalendarDays, type LucideIcon } from "lucide-react";

import { Aviso } from "@/app/_componentes/Aviso";
import { useHoyEnChile } from "@/app/_componentes/useHoyEnChile";
import { fechaLarga } from "@/lib/datos/fechas";

import { HITOS_DESPUES_DE_POSTULAR, hitosConEstado, primerPeriodoCerrado, type EstadoDeHito, type Plazo } from "../beneficios/beneficios";
import estilos from "./fuas.module.css";

// Partes de /fuas que dependen de la fecha de hoy. La página es estática; la fecha se toma en el navegador.
type Props = { plazos: Plazo[] };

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

export function PasosSiguientes({ plazos }: Props) {
  const hoy = useHoyEnChile();
  // Sin fecha (HTML estático, antes de hidratar) se muestran los pasos con sus fechas, sin decir cuál sigue.
  const pasos: { plazo: Plazo; estado: EstadoDeHito | null }[] = hoy
    ? hitosConEstado(plazos, HITOS_DESPUES_DE_POSTULAR, hoy)
    : HITOS_DESPUES_DE_POSTULAR.flatMap((codigo) => plazos.filter((plazo) => plazo.codigo === codigo).map((plazo) => ({ plazo, estado: null })));
  return (
    <ol className={estilos.pasos}>
      {pasos.map(({ plazo, estado }) => {
        const etiqueta = estado ? ETIQUETAS[estado] : null;
        return (
          <li key={plazo.codigo} className={estado === "proximo" || estado === "en_curso" ? estilos.destacado : ""}>
            {etiqueta ? <p className={estilos.estado}><etiqueta.Icono aria-hidden="true" className={estilos.icono} /><strong>{etiqueta.texto}</strong></p> : null}
            <h3>{plazo.proceso}</h3>
            <Fechas plazo={plazo} />
            <p>{plazo.descripcion}</p>
          </li>
        );
      })}
    </ol>
  );
}

// Va dentro de una región role="status" presente desde el HTML: el texto cambia al hidratar y el lector lo anuncia.
export function EstadoPostulacion({ plazos }: Props) {
  return <div role="status"><TextoDeEstado plazos={plazos} /></div>;
}

function TextoDeEstado({ plazos }: Props) {
  const hoy = useHoyEnChile();
  if (!hoy) return <p>Revisa en el <Link className={estilos.enlaceEnTexto} href="/beneficios#calendario-plazos">calendario de plazos</Link> si el período de postulación está abierto.</p>;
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
  return <p>El primer período de postulación todavía no abre. Revisa sus fechas en el <Link className={estilos.enlaceEnTexto} href="/beneficios#calendario-plazos">calendario de plazos</Link>.</p>;
}
