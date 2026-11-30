import type { Metadata } from "next";

import beneficios from "@/datos/beneficios/beneficios_2027.json";
import plazos from "@/datos/beneficios/plazos_2027.json";
import admision from "@/datos/calendario/plazos_2027.json";

import { hoyEnChile } from "./beneficios";
import { BeneficiosCalendario } from "./BeneficiosCalendario";

// Estática: se genera al compilar con archivos de datos del repositorio. El calendario separa lo que ya
// pasó con la fecha de hoy en Chile, que se calcula en el navegador (useHoyEnChile).

export const metadata: Metadata = {
  title: "Beneficios y plazos 2027",
  description: "Busca beneficios estudiantiles y revisa los plazos oficiales de postulación y el calendario de admisión universitaria.",
};

export default function PaginaBeneficios() {
  return <BeneficiosCalendario beneficios={beneficios.beneficios} plazos={plazos.plazos} admision={admision.plazos} fechaDeCompilacion={hoyEnChile()} />;
}
