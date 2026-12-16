# C13 · Informe de datos para el entregable

**Borrador actualizado el 5 de diciembre de 2026.** No constituye el informe final ni acredita el cumplimiento total de I-OE1a. La segunda pasada programada para el 11 de diciembre se adelantó al 4 de diciembre (sección «Segunda muestra adelantada»); al 15 de diciembre no hay otra pasada registrada en el repositorio. Faltan las correcciones aprobadas y la revisión independiente.

## Objetivo y alcance

Documentar la procedencia, los controles y las limitaciones de los datos de las fichas del portal. La responsabilidad de datos corresponde a Cristóbal; Rafael aprueba el trabajo, según [la guía del equipo](../equipo/guia-cristobal.md).

## Fuentes y nivel de los datos

| Información | Fuente | Período o proceso | Alcance y cautelas |
|---|---|---|---|
| Oferta, duración formal, arancel y matrícula | [Oferta Académica SIES](https://www.mifuturo.cl/bases-de-datos-de-oferta-academica/) y [Datos Abiertos Mineduc](https://datosabiertos.mineduc.cl/) | Oferta y matrícula 2026 | La variante identifica institución, sede, carrera y jornada. Ver condiciones y registro de las descargas en [fuentes](../fuentes.md) y [registro de descargas](../../datos/registro_descargas.md). |
| Empleabilidad, duración real, ingreso y otros indicadores | [Buscador SIES 2025–2026](https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx) | Según indicador y cohorte | Los datos son de carrera genérica e institución; no se atribuyen por defecto a una sede. La definición y los períodos se documentan en el [diccionario](diccionario.md) y las [fuentes](../fuentes.md). |
| Ponderaciones, vacantes y puntajes | [DEMRE](https://demre.cl/publicaciones) | Admisión 2027 y selección anterior cuando corresponda | Las cifras calculadas por el equipo se identifican como «elaboración propia». Los datos abiertos tienen restricciones y pueden diferir de las estadísticas oficiales; consultar [fuentes](../fuentes.md). |
| Beneficios y fechas | [Beneficios Estudiantiles](https://portal.beneficiosestudiantiles.cl/) y [FUAS](https://postulacion.beneficiosestudiantiles.cl/fuas/) | Proceso indicado en cada dato | Las fechas y los requisitos se atribuyen a la fuente y vigencia respectivas. Una fecha no confirmada permanece sin publicar. |

## Método de verificación de fichas

El [registro C12](verificacion-de-fichas.md) describe la primera revisión del 26 de noviembre en el sitio publicado. Se sortearon 30 posiciones con semilla `20261126` entre las primeras 11.350 posiciones. El listado tenía 11.364 fichas: las 14 últimas quedaron fuera de ese sorteo. Para cada variante se compararon duración formal, arancel y matrícula contra la Oferta Académica 2026 y se corroboraron con Matrícula en Educación Superior 2026. El costo del primer año se comprobó sumando arancel y matrícula cuando ambos eran visibles.

## Resultados de la primera pasada

- Duración formal: 30 de 30 valores de la muestra coincidieron con las fuentes contrastadas.
- Arancel anual: 30 de 30 coincidieron.
- Matrícula: coincidieron los 28 valores visibles; en dos fichas se mostró ausencia de cifra.
- Costo del primer año: las 28 sumas visibles coincidieron; en las dos fichas restantes no se publicó el total.

Estos resultados se refieren solo a los campos, fechas y muestra indicados; no demuestran que el resto de los indicadores o todas las fichas coincidan con sus fuentes. El detalle y los enlaces a las variantes están en [verificación de fichas](verificacion-de-fichas.md).

## Revisión complementaria del 1 de diciembre

La siguiente evidencia procede del [registro de trazabilidad C12](revision-trazabilidad-2026-12-01.md). Se consultó el [Buscador SIES 2025–2026](https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx) y las 30 fichas de la primera muestra. La revisión independiente y las correcciones propuestas siguen pendientes.

| Control | Resultado registrado | Alcance |
|---|---|---|
| Tramos de ingreso | En las 18 variantes con empleabilidad, coinciden 13 tramos visibles y 5 ausencias con las filas SIES asociadas | Dos variantes de INACAP usan cifras de la institución anterior según el ADR 0038; falta completar el cruce de oferta por variante. |
| Comparaciones de empleabilidad | Coinciden extremos, número de instituciones y medianas para los 14 grupos con comparación, presentados en 15 bloques. Otro grupo no alcanza el mínimo de dos instituciones comparables | Recalculado según el procedimiento de redondeo del proyecto, sobre las filas indicadas en el registro C12. |
| Promedios por área | Coinciden los promedios simples registrados para Tecnología, Administración y Comercio, Ciencias Sociales, Educación y Salud | No están ponderados por número de personas. |
| 12 fichas sin empleabilidad | No se encontró una fila con las claves exactas de institución y carrera genérica en el archivo consultado | La ausencia de coincidencia exacta no descarta otra denominación o una fuente posterior. |
| Admisión USACH | El contraste histórico identificó la carrera DEMRE 16005 | El ADR 0041 distingue la variante V1 sin estudiantes nuevos de V2. La comprobación del 4 de diciembre confirma que la ficha V1 publicada ya muestra el aviso; no se asigna el código DEMRE por coincidencia de nombre. |

## Avance comprobado el 4 de diciembre

La [revisión complementaria C12](revision-c12-2026-12-04.md) vuelve a leer las 30 fichas y registra 406 bloques: 275 con enlace oficial, período y fecha, y 131 sin cifra con explicación. Se contrastaron nuevamente 120 controles de oferta y costos y 90 de indicadores SIES, todos coincidentes dentro del alcance y redondeo documentados. Las dos planillas oficiales tienen las mismas huellas que en la revisión del 1 de diciembre.

El resultado no acredita la exactitud global: faltan otros indicadores, nueva comprobación de las comparaciones, revisión independiente y segunda pasada. Tampoco permite inferir el resultado de la medición con personas. El informe distingue tres evidencias: presencia de trazabilidad, coincidencia con la fuente y ejecución con personas; ninguna sustituye a las demás.

Se detectó que el enlace al Buscador sin `www` entrega HTML de fuera de servicio pese al HTTP 200; con `www` se obtiene el XLSX original. El PR #407 corrigió los enlaces en el código y el PR #379 incorporó la aclaración de nivel SIES. Falta comprobar la versión publicada. El aviso de la variante USACH V1 ya explica que no recibió estudiantes nuevos en 2026.

## Segunda muestra adelantada

El 4 de diciembre se seleccionaron 30 posiciones únicas sobre las 8.662 carreras que mostraba el explorador, incluyendo la última página parcial en el universo. La [segunda pasada parcial](segunda-pasada-c12-2026-12-04.md) registra estos controles:

- Coincidieron 120 controles de duración formal y costos con Oferta Académica 2026. Incluyen ausencias y sumas, no son 120 cifras independientes.
- Los 290 bloques con cifra mostraban fuente, período y fecha; los 117 sin cifra mostraban explicación. Es un control de presencia, no de la validez de cada enlace o explicación.
- Coincidieron 105 controles de cinco indicadores SIES en 21 fichas con correspondencia exacta. Las nueve restantes no tuvieron coincidencia exacta; los nombres similares no acreditan equivalencia.
- Coincidieron las ponderaciones, mínimos y cupos de las cinco fichas que los mostraban con la oferta DEMRE 2027, y los 30 conteos de matrícula con Datos Abiertos Mineduc 2026. El estado de acreditación coincide con esa fuente histórica, sin verificar su vigencia actual ante la CNA.
- Los rangos, medianas y promedios por área de 17 comparaciones reproducen los cálculos del proyecto; esto no valida independientemente el método.

Los resultados describen el sitio consultado el 4 de diciembre. Faltan controles y revisión independiente.

## Puntajes de corte: discrepancias pendientes

En las dos muestras se revisaron diez cortes visibles con archivos de Datos abiertos DEMRE descargados el 5 de diciembre. En siete, el mínimo calculado reproduce la cifra publicada, pero el número de seleccionados no coincide con la estadística oficial. Los otros tres cumplen ambos controles. El detalle y el método están en el [registro de la segunda pasada](segunda-pasada-c12-2026-12-04.md#contraste-de-cortes-demre--5-de-diciembre).

En el conjunto de 2.147 carreras con seleccionados oficiales, la combinación de archivos descargada el 5 de diciembre produce 1.030 recuentos coincidentes y 1.117 diferentes. La carga histórica del [PR #248](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/pull/248) registró 1.650 y 497, respectivamente. No se conservaron las huellas de los archivos originales, por lo que no se sabe si son las mismas versiones. Estos resultados no permiten estimar cuántos cortes publicados están afectados ni concluir que la carga original sea incorrecta.

La carga solo publica un corte cuando el número de seleccionados del archivo coincide con la estadística oficial ([`datos/generar_lotes_corte.py`](../../datos/generar_lotes_corte.py)). Las 497 carreras que no coincidían quedaron sin cifra y con el motivo a la vista: el DEMRE quita registros de sus datos abiertos para proteger la identidad de las personas. Por eso los siete cortes de la muestra coincidían en la carga del 17 de noviembre; la diferencia aparece con los archivos descargados el 5 de diciembre.

## Datos no disponibles y limitaciones

Una ausencia o supresión se presenta sin convertirla en cero y con el motivo correspondiente. La interpretación de las cifras debe respetar su nivel de origen, período y definición. Las comparaciones calculadas por el equipo requieren rótulo de elaboración propia y método.

La primera muestra no incluyó las 14 fichas de la última página y no cubrió todos los indicadores ni sus comparaciones. La revisión complementaria comprobó el contexto y la trazabilidad visible, pero no acredita por sí sola la coincidencia de todos los indicadores con sus fuentes. El [registro de trazabilidad](revision-trazabilidad-2026-12-01.md) y las correcciones del PR #379 están fusionados. Su presencia en el sitio publicado requiere comprobación.

## Pendientes para el cierre

1. Completar el contraste de los indicadores y cruces que aún faltan en C12, incluidas las nueve correspondencias SIES no resueltas, y registrar valores, ubicación, períodos y tratamiento.
2. Si se hace otra pasada, sortearla sobre todo el listado y documentar el procedimiento, como en la segunda muestra.
3. Verificar en el sitio publicado las correcciones aprobadas y dejar evidencia de los hallazgos y su estado.
4. Incorporar al informe final los resultados reales de la segunda pasada y la revisión independiente. No atribuir un resultado global de 100 % antes de contar con las comprobaciones.
5. Recuperar los archivos DEMRE originales o el informe agregado por carrera, y contrastar la carga publicada antes de decidir el tratamiento de los cortes.
6. Revisar vigencia y términos de las fuentes, y entregar este informe al responsable de integrar el entregable.
