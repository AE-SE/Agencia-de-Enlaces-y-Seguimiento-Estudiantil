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

## Pendiente para completar C12

Contrastar las nueve fichas sin correspondencia exacta y las demás fuentes para esta muestra, comprobar las comparaciones y validar semánticamente la fuente y explicación de cada bloque; registrar cualquier diferencia y su corrección. Otra persona debe revisar la muestra y el contraste. Si el equipo necesita conocer el estado del 11 de diciembre, tendrá que volver a verificar entonces: este adelanto no permite anticiparlo.
