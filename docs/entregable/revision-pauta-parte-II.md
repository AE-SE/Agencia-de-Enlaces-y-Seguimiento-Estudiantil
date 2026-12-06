# Revisión del Entregable Parte II contra la plantilla

Revisión de contenido del 6 de diciembre de 2026, con apoyo de Codex. Base: `main`, commit `2d0944c`. No certifica cumplimiento ni reemplaza la evaluación docente.

## Documento recibido

El archivo «PEP801 Entregable Parte II.docx» proporcionado por Cristóbal contiene las instrucciones, espacios vacíos y una portada sin completar. Es la plantilla de entrega; no contiene el informe desarrollado. Se leyó su texto y las celdas del Word mediante su XML. No se modificó el original ni se evaluó su diseño visual.

El informe del proyecto está en [Entregable Parte II](Entregable_Parte_II.md). Ya existe un [inventario detallado de pendientes](pendientes-parte-II.md): esta revisión lo complementa con el contraste contra la plantilla, sin duplicar sus 211 líneas pendientes.

## Cobertura de las instrucciones

| Exigencia de la plantilla | Ubicación en el informe | Qué falta comprobar o cerrar |
|---|---|---|
| Organigrama, cargos y comunicación participativa | 8.2 | Horas efectivas y autoevaluación con evidencia; los diagramas deben quedar visibles al exportar. |
| Segmentación, identidad y proceso de ventas según corresponda | 8.3 | Mantener coherencia con la independencia y la recepción de encargos por iniciativa del cliente. |
| Factores de riesgo | 8.4 | Actualizar su estado con la evidencia real de cierre. |
| Gantt, periodicidad de controles e indicadores con fórmula | 8.5–8.6 | Lecturas efectivas, capturas del tablero y responsables de las medidas correctivas. |
| Macroentorno, microentorno y puntos críticos | 8.7 | Confirmar vigencia de las fuentes cambiantes antes de la entrega. Esta revisión no revalida esas fuentes. |
| Puesta en marcha, supervisión y monitoreo con registros | 9.1–9.3, 9.9 | Completar anexos 9.A y 9.B; no basta con describir el procedimiento. |
| Ajustes, riesgos, autoevaluación y contingencias | 9.5–9.8 | Lecturas K4/K5, horas, facturas y consumo real de proveedores. |
| Reporte de validación con método aplicado | 10.1–10.9 | Consolidar #394/#395, resolver observaciones de revisión y contrastar los registros; no inferir que una tarea completada demuestra todos los criterios de H4. |
| Proyección mediante evolución o transferencia | 10.10 | Vincular las decisiones con los resultados efectivamente validados y distinguir la etapa 2027. |
| Guion y presentación de pitch de máximo 120 segundos | 10.11 | Ensayo cronometrado, registro del tiempo y constancia de envío/presentación; #387 corrige el gancho. |
| Impacto social, económico, ambiental y cambios organizacionales | 11.1–11.7 | Sustituir proyecciones por observaciones respaldadas cuando existan y declarar lo no medido. |
| Socialización, sostenibilidad e implementación de cambios | 11.8–11.10 | Confirmar acuerdos y aportes; no describir compromisos futuros como ya obtenidos. |

La estructura cubre los apartados solicitados. Tener un apartado no demuestra que esté terminado.

## Prioridades de cierre

1. **Validación y conclusiones.** La base aún dice que la medición no ocurre y mantiene tablas sin llenar. #394/#395 proponen resultados; mientras no se revisen y fusionen, no se consideran incorporados. Conservar las desviaciones, la diferencia entre grupos y las limitaciones de exactitud. Las hojas originales y consentimientos permanecen fuera de Git.
2. **Datos oficiales.** C12 sigue abierto por las versiones DEMRE y la revisión independiente. #382 aporta el informe C13; #380 solo acredita una comprobación parcial de huellas. No declarar K4 ni I-OE1a al 100 % con esa evidencia parcial. #384 documenta la discrepancia FUAS.
3. **Gestión y operación.** Incorporar horas reales, capturas fechadas del tablero, lecturas de consumo, facturas y autoevaluación. Si un registro no existe, declararlo como no medido y explicar la limitación; no reconstruirlo como observación contemporánea.
4. **Impacto y sostenibilidad.** Completar eficacia, eficiencia y efecto observado por objetivo; no atribuir cambios en acceso a educación superior o salud mental. Confirmar compromisos económicos y acuerdos de difusión con quienes corresponda.
5. **Evidencia técnica.** El capítulo 13 aún pide resultados de pruebas manuales, restauración y seguimiento del manual por otra persona. Una CI aprobada no acredita Firefox/Safari, restauración de Supabase ni ejecución independiente de un manual.
6. **Entrega final.** Completar identificación académica, integrar los cambios aprobados y exportar el informe a Word/PDF. Revisar índice, referencias cruzadas, imágenes, tablas y páginas después de exportar. No entregar la plantilla vacía ni copiar Markdown sin convertir sus diagramas.

## Conteo reproducible de marcas en la base

Se contaron las apariciones literales de `[COMPLETAR`, incluidas leyendas y referencias; no son 303 tareas independientes.

| Capítulo | Marcas |
|---|---:|
| 8 | 6 |
| 9 | 29 |
| 10 | 105 |
| 11 | 58 |
| 12 | 26 |
| 13 | 78 |
| Introducción | 1 |
| **Total** | **303** |

El conteo corresponde solo al commit indicado, antes de incorporar los PR pendientes. Para repetirlo: leer el archivo con Python y contar `texto.count('[COMPLETAR')`.

## Límites de esta revisión

Se contrastaron instrucciones y contenido documental, junto con el estado conocido de los PR. No se comprobaron todas las fuentes externas, registros privados, cifras presupuestarias ni el resultado visual de una exportación final. No se creó una versión Word completada porque las evidencias faltantes no se pueden inventar.
