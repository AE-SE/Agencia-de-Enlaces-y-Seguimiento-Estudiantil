# C12 · Segunda muestra, 4 de diciembre de 2026

**Avance parcial; revisión independiente pendiente.** Se adelantó la segunda pasada programada para el 11 de diciembre por instrucción de Cristóbal. Fecha real de consulta: 4 de diciembre, entre 23:57 y 23:58, hora de Chile. No se afirma que corresponda al estado del 11 de diciembre.

## Selección y método

El explorador publicado mostraba 8.662 carreras, 25 por página y 347 páginas. Se seleccionaron 30 posiciones distintas con `random.seed(20261204)` y `random.sample(range(1, 8663), 30)` de Python; la última página parcial entró en el universo y se sorteó una posición de ella. La [muestra](../../datos/verificacion/c12-segunda-pasada/muestra.csv) registra posiciones, página, orden y URL. El catálogo puede cambiar durante el muestreo; no se congeló la base ni se acreditó el commit publicado.

Las páginas de resultados respondieron HTTP 200, pero la consulta directa automatizada de las fichas devolvió 403. Se consultaron las 30 fichas con Firecrawl, `maxAge: 0`, HTML procesado y HTTP 200; los [identificadores de captura](../../datos/verificacion/c12-segunda-pasada/capturas.json) permiten identificarlas. Los HTML procesados se guardaron fuera de Git en `datos/crudos/c12-segunda-pasada/fichas/`; el CSV registra sus huellas, que no son huellas del HTML bruto.

## Resultados

- [407 bloques](../../datos/verificacion/c12-segunda-pasada/indicadores.csv): los 290 con cifra mostraban enlace a dominio oficial, período y fecha; los 117 marcados sin dato mostraban una explicación. La comprobación detecta presencia, no verifica el contenido ni la validez de cada enlace o explicación.
- [120 controles](../../datos/verificacion/c12-segunda-pasada/contraste-oferta.csv) coincidieron con la hoja `in` de Oferta Académica SIES 2026: duración formal, arancel, matrícula y costo del primer año, en 30 variantes. Se buscó cada código único; cuando había más de una fila se exigió coincidencia en los tres campos de origen. El total se verificó como suma cuando hay ambos valores; una ausencia se verificó como ausencia. La planilla tiene SHA-256 `6fd87f38d53747752d46ebb1f1bfda532c157297b1f1bc23b267887e46e87d56`, igual a la revisada el 1 de diciembre.
- La coincidencia cubre esos campos y esta muestra. No certifica todos los indicadores, comparaciones, ponderaciones, vacantes, matrícula total ni el indicador global I-OE1a. Los 120 controles incluyen ausencias y sumas, no son 120 cifras independientes.

## Contraste adicional SIES · 5 de diciembre

Se cruzaron las 30 variantes con Oferta 2026 por código único, y sus claves de institución y carrera genérica con el Buscador SIES. Se encontraron 21 correspondencias exactas, incluyendo el traspaso CFT a IP INACAP según ADR 0038; las nueve restantes no tienen coincidencia exacta; sus claves y resultado están en [el registro](../../datos/verificacion/c12-segunda-pasada/sin-correspondencia-sies.csv). No se concluye que no existan bajo otra denominación. Se contrastaron empleabilidad, retención, continuidad, duración real e ingreso en las 21: **105 de 105 controles coincidieron**, incluyendo ausencias y redondeos. Las [correspondencias](../../datos/verificacion/c12-segunda-pasada/correspondencias-sies.csv) y el [detalle](../../datos/verificacion/c12-segunda-pasada/contraste-sies.csv) registran la fila y el valor observado. No sustituye el contraste de ponderaciones, vacantes, matrícula, acreditación ni la revisión independiente.

## Contraste DEMRE · 5 de diciembre

Las cinco fichas de la muestra que muestran ponderaciones y cupos se contrastaron con la [Oferta Definitiva DEMRE 2027](https://demre.cl/publicaciones/pdf/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf), descargada el 5 de diciembre, SHA-256 `cb272c0bdad3b352278a89e107f3f8eec712e7740cd0cbf7d005830f42d4b355`. La asociación SIES–DEMRE se tomó del código DEMRE en Oferta Académica 2026 y se cotejó nombre y sede. Las páginas indicadas son páginas físicas del PDF. Se revisaron NEM, ranking, Lectora, M1, electiva, M2 cuando aplica, promedio mínimo y cupos regulares.

| Variante | Código DEMRE | Página | Cupos en fuente y ficha | Resultado |
|---|---:|---:|---:|---|
| I89S3C24J1V2 | 14034 | 49 | 30 | Coinciden ponderaciones, mínimo y cupos |
| I89S1C430J1V1 | 14104 | 51 | 85 | Coinciden ponderaciones, mínimo y cupos |
| I81S1C60J1V1 | 23056 | 152 | 20 | Coinciden ponderaciones, mínimo y cupos |
| I72S5C543J1V1 | 19035 | 423 | 40 | Coinciden ponderaciones, mínimo y cupos |
| I39S2C26J1V1 | 50126 | 524 | 90 | Coinciden ponderaciones, mínimo y cupos |

La extracción textual orientó la revisión; queda pendiente la lectura independiente del PDF. Esto no certifica la ausencia de oferta en las otras 25 fichas, ni el puntaje de corte, matrícula total o acreditación.

## Matrícula, acreditación y comparaciones · 5 de diciembre

Se consultó [Matrícula en Educación Superior 2026 de Datos Abiertos Mineduc](https://datosabiertos.mineduc.cl/wp-content/uploads/2026/09/Matricula-Ed-Superior-2026.rar), SHA-256 `f3b1a496a8b96e0cf977a642fa7bfb4f477e7eb181e1568649b021455af19505`. El archivo contiene registros individuales: se procesó en memoria y solo se guardaron conteos por código de carrera e información institucional, sin filas de personas. Los 30 conteos de matrícula coinciden con las fichas. Los 30 estados de acreditación coinciden: 28 acreditadas con sus años y ambas fechas coincidentes, una no acreditada y una bajo tutela. Son los estados informados en la fuente de matrícula 2026, no una verificación de vigencia actual ante la CNA. [Detalle agregado](../../datos/verificacion/c12-segunda-pasada/contraste-matricula-acreditacion.csv).

Se recalcularon con la planilla SIES las comparaciones de empleabilidad de las 17 fichas que las muestran. Sus mínimos, máximos y medianas visibles coinciden con el cálculo del proyecto cuando hay rango; [detalle](../../datos/verificacion/c12-segunda-pasada/contraste-comparaciones.csv). Esta comprobación usa los mismos algoritmos del proyecto y no constituye una validación independiente del método, del promedio por área ni de todos los conteos.

## Cruces adicionales · 5 de diciembre

Los promedios de área visibles en las 17 comparaciones coinciden con los resultados del cálculo del proyecto, generado nuevamente desde la planilla SIES. [Detalle](../../datos/verificacion/c12-segunda-pasada/contraste-promedios-area.csv). Es una reproducción con el mismo algoritmo, no una auditoría independiente del método ni de los conteos.

Para las nueve variantes sin correspondencia exacta se consultaron las denominaciones de la misma institución y del CFT INACAP cuando corresponde. El [listado de candidatos](../../datos/verificacion/c12-segunda-pasada/alternativas-denominacion-sies.csv) es orientativo: la similitud de nombres no acredita equivalencia ni justifica publicar un indicador. Se mantienen sin asociación confirmada.

El contraste posterior de los cinco cortes y sus discrepancias se registra más abajo.

## Contraste de cortes DEMRE · 5 de diciembre

Se procesaron en memoria los dos archivos oficiales descargados por Cristóbal desde [Datos abiertos DEMRE](https://portal-transparencia.demre.cl/portal-base-datos), sin conservar registros de personas. Archivo Postulación SHA-256 `a363c71610503ad8e3a0970a61f2decdb4f3902deb1fcbe4fd3ec900fbaa88d0`; Estadísticas de Selección SHA-256 `454061065e0788bdc39346da26903e4b3bc81251356b9076f6eced37e31d498c`. Se contó la vía regular con estado 24 y se comparó con `NUM_SELEC_REG`; el mínimo es el puntaje ponderado del último seleccionado, no del último matriculado.

De cinco cortes publicados, uno cumple el control de recuento y coincide con el mínimo. En cuatro, el mínimo calculado coincide con la cifra publicada pero los recuentos difieren: 97/100, 23/24, 26/27 y 47/49. Según la regla del cargador, esas cuatro cifras **no quedan validadas** y requieren investigar la versión de los archivos y la carga publicada antes de concluir si corresponde ocultarlas. El [detalle agregado](../../datos/verificacion/c12-segunda-pasada/contraste-cortes-demre.csv) no incluye identificadores personales. Las versiones de los archivos descargados podrían diferir de las usadas en la carga original; no se atribuye la discrepancia a una causa sin comprobarla.

## Ampliación del contraste de cortes

Se contrastaron además los cinco cortes visibles de la primera muestra de 30 fichas con la misma combinación de archivos descargada el 5 de diciembre. En tres de ellos el número de seleccionados difiere de la estadística (48/50, 28/29 y 46/47), aunque los mínimos reproducen el valor publicado. En los otros dos los conteos y mínimos coinciden. [Detalle por carrera](../../datos/verificacion/c12-2026-12-04/contraste-cortes-demre.csv).

Entre las dos muestras hay **siete cortes con recuentos discrepantes de diez cortes visibles examinados**. Esto no estima cuántos hay en todo el portal: las muestras no se diseñaron para ese indicador y las versiones de los archivos pueden diferir de las de la carga original. La comprobación se realizó contra capturas del 4 de diciembre, no contra una nueva lectura de cada ficha.

## Investigación de versiones · 5 de diciembre

El [PR #248](https://github.com/AE-SE/Agencia-de-Enlaces-y-Seguimiento-Estudiantil/pull/248) registra que el Archivo D original y las estadísticas fueron descargados el 17 de noviembre y que los archivos individuales se borraron de la carpeta temporal; no se versionaron. El informe agregado tampoco aparece en el historial Git ni en las copias locales revisadas. El registro no aporta huellas originales, así que no es posible comprobar identidad de archivos.

Se reprodujo el control de recuentos para todas las 2.147 carreras con seleccionados oficiales usando los archivos descargados el 5 de diciembre: **1.030** coinciden y **1.117** difieren. El PR #248 había registrado **1.650** coincidencias y **497** diferencias para las mismas 2.147 carreras. Esto demuestra que el resultado de la combinación actual no reproduce el resultado histórico; por sí solo no identifica cuál archivo cambió ni demuestra un error de la carga original. Las diferencias actuales van de 1 a 14 registros; no se guardaron registros individuales.

El corte de las cinco fichas publicadas indica consulta el 17 de noviembre. Para decidir si mantenerlos o corregirlos hay que recuperar los dos originales o el informe por carrera de esa carga y comparar sus huellas y conteos. Se conservan intactas las cifras originales y la evidencia nueva; no se usa la descarga posterior como prueba de que la anterior era incorrecta.

## Pendiente para completar C12

Contrastar las nueve fichas sin correspondencia exacta y las demás fuentes para esta muestra, comprobar las comparaciones y validar semánticamente la fuente y explicación de cada bloque; registrar cualquier diferencia y su corrección. Otra persona debe revisar la muestra y el contraste. Si el equipo necesita conocer el estado del 11 de diciembre, tendrá que volver a verificar entonces: este adelanto no permite anticiparlo.
