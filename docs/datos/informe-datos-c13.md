# C13 · Informe de datos para el entregable

**Borrador de trabajo, 1 de diciembre de 2026.** No constituye el informe final ni acredita el cumplimiento total de I-OE1a. Se completará con la revisión del 11 de diciembre y las correcciones aprobadas.

## Objetivo y alcance

Documentar la procedencia, los controles y las limitaciones de los datos de las fichas del portal. La responsabilidad de datos corresponde a Cristóbal; Rafael aprueba el trabajo, según [la guía del equipo](../equipo/guia-cristobal.md).

## Fuentes y nivel de los datos

| Información | Fuente | Período o proceso | Alcance y cautelas |
|---|---|---|---|
| Oferta, duración formal, arancel y matrícula | [Oferta Académica SIES](https://www.mifuturo.cl/bases-de-datos-de-oferta-academica/) y [Datos Abiertos Mineduc](https://datosabiertos.mineduc.cl/) | Oferta y matrícula 2026 | La variante identifica institución, sede, carrera y jornada. Ver condiciones y registro de las descargas en [fuentes](../fuentes.md) y [registro de descargas](../../datos/registro_descargas.md). |
| Empleabilidad, duración real, ingreso y otros indicadores | [Buscador SIES 2025–2026](https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx) | Según indicador y cohorte | Los datos son de carrera genérica e institución; no se atribuyen por defecto a una sede. La definición y los períodos se documentan en el [diccionario](diccionario.md) y las [fuentes](../fuentes.md). |
| Ponderaciones, vacantes y puntajes | [DEMRE](https://demre.cl/publicaciones) | Admisión 2027 y selección anterior cuando corresponda | Las cifras calculadas por el equipo se identifican como «elaboración propia». Los datos abiertos tienen restricciones y pueden diferir de las estadísticas oficiales; consultar [fuentes](../fuentes.md). |
| Beneficios y fechas | [Beneficios Estudiantiles](https://portal.beneficiosestudiantiles.cl/) y [FUAS](https://www.fuas.cl/) | Proceso indicado en cada dato | Las fechas y los requisitos se atribuyen a la fuente y vigencia respectivas. Una fecha no confirmada permanece sin publicar. |

## Método de verificación de fichas

El [registro C12](verificacion-de-fichas.md) describe la primera revisión del 26 de noviembre en el sitio publicado. Se sortearon 30 posiciones con semilla `20261126` entre las primeras 11.350 posiciones. El listado tenía 11.364 fichas: las 14 últimas quedaron fuera de ese sorteo. Para cada variante se compararon duración formal, arancel y matrícula contra la Oferta Académica 2026 y se corroboraron con Matrícula en Educación Superior 2026. El costo del primer año se comprobó sumando arancel y matrícula cuando ambos eran visibles.

## Resultados de la primera pasada

- Duración formal: 30 de 30 valores de la muestra coincidieron con las fuentes contrastadas.
- Arancel anual: 30 de 30 coincidieron.
- Matrícula: coincidieron los 28 valores visibles; en dos fichas se mostró ausencia de cifra.
- Costo del primer año: las 28 sumas visibles coincidieron; en las dos fichas restantes no se publicó el total.

Estos resultados se refieren solo a los campos, fechas y muestra indicados; no demuestran que el resto de los indicadores o todas las fichas coincidan con sus fuentes. El detalle y los enlaces a las variantes están en [verificación de fichas](verificacion-de-fichas.md).

## Datos no disponibles y limitaciones

Una ausencia o supresión se presenta sin convertirla en cero y con el motivo correspondiente. La interpretación de las cifras debe respetar su nivel de origen, período y definición. Las comparaciones calculadas por el equipo requieren rótulo de elaboración propia y método.

La primera muestra no incluyó las 14 fichas de la última página y no cubrió todos los indicadores ni sus comparaciones. También falta completar la comprobación de la relación entre cada cifra, fuente y fecha. El [PR #379](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/pull/379) contiene una revisión complementaria y correcciones propuestas; mientras no se fusione y publique, no se consideran incorporadas al sitio.

## Pendientes para el cierre

1. Contrastar con sus archivos oficiales los indicadores y comparaciones que faltan en C12; registrar valores, ubicación, períodos, discrepancias y su tratamiento.
2. Completar la segunda pasada prevista para el 11 de diciembre con una selección que incluya todo el listado y documentar el procedimiento.
3. Verificar en el sitio publicado las correcciones aprobadas y dejar evidencia de los hallazgos y su estado.
4. Incorporar al informe final los resultados reales de la segunda pasada y la revisión independiente. No atribuir un resultado global de 100 % antes de contar con las comprobaciones.
5. Revisar vigencia y términos de las fuentes, y entregar este informe al responsable de integrar el entregable.
