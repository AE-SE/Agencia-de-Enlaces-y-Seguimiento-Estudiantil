# Registro de descargas oficiales

Los archivos originales se guardan en `datos/crudos/` y no se suben al repositorio.

| Archivo local | Fuente | URL exacta | Fecha de descarga | Período | Observación |
|---|---|---|---|---|---|
| `db_31_0_text.zip` | O*NET (USDOL/ETA) | https://www.onetcenter.org/dl_files/database/db_31_0_text.zip | 2026-11-14 | Versión 31.0, agosto de 2026 | Base de texto con licencia CC BY 4.0 (https://www.onetcenter.org/license_db.html). Atribución: «con datos de O*NET 31.0 del U.S. Department of Labor, Employment and Training Administration (USDOL/ETA)». Alimenta `datos/cargar_onet_intereses.py` (perfil RIASEC por ocupación, escala OI). Títulos en inglés en este archivo; los títulos en español vienen de `spanish_taxonomy.zip`. |
| `spanish_taxonomy.zip` | O*NET (USDOL/ETA), Spanish Language Resources | https://www.onetcenter.org/dl_files/2019/spanish_taxonomy.zip | 2026-11-14 | Taxonomía O*NET-SOC 2019 (publicada en noviembre de 2020) | Títulos y descripciones en inglés y español para 1.016 ocupaciones. Licencia CC BY 4.0 (la página de licencia de la base cubre Spanish Language Resources). Alimenta `titulo_es` en `datos/cargar_onet_intereses.py`. Los 923 códigos del perfil RIASEC tienen título en español. |
| `01_BaseINDICES_Pregrado.xlsx` (eliminado) | INDICES Educación Superior, CNED | https://cned.cl/indices_New_~/bbdd/01_BaseINDICES_Pregrado.xlsx | 2026-11-03 | 2005-2026 | Eliminado de `datos/crudos/` el 2026-11-04. No usar hasta autorización escrita ([ADR 0009](../docs/decisiones/0009-fuente-de-oferta-academica.md)). |
| `Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx` | SIES / Mi Futuro | https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx | 2026-11-03 | 2025-2026 | XLSX. Reemplazada el 2026-12-13 por la base 2026-2027 (fila siguiente); ya no la usa ningún cargador. Al 12-dic-2026, la dirección sin `www` entrega una página HTML de 4.909 bytes; el XLSX (297.026 bytes, SHA-256 `d55d54eb…4a5b474`) se baja con `https://www.mifuturo.cl/...`. |
| `Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx` | SIES / Mi Futuro | https://www.mifuturo.cl/wp-content/uploads/2026/11/Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx | 2026-12-13 | 2026-2027 | XLSX de 201.254 bytes, SHA-256 `de5424379f43485d332f94db2ffcac1e1df3888c74d3d9e98cd203359a363966`. Publicado en mifuturo.cl el 2026-11-24 (Last-Modified del servidor). Hoja `Carreras e IES (2026-2027)`, 1.715 filas de datos. Reemplaza a la base 2025-2026. |
| `Metodologia-Buscador-Empleabilidad-e-Ingresos_2025-2026.pdf` | SIES / Mi Futuro | https://mifuturo.cl/wp-content/uploads/2025/12/Metodologia-Buscador-Empleabilidad-e-Ingresos_2025-2026.pdf | 2026-11-04 | 2025-2026 | Define los indicadores, períodos, agrupaciones y mínimos de casos usados por `datos/cargar_empleabilidad.py`. Reemplazada el 2026-12-13 por la metodología 2026-2027 (fila siguiente). |
| `Metodologia-Buscador-Empleabilidad-e-Ingresos_2026-2027.pdf` | SIES / Mi Futuro | https://www.mifuturo.cl/wp-content/uploads/2026/11/Metodologia-Buscador-Empleabilidad-e-Ingresos_2026-2027.pdf | 2026-12-13 | 2026-2027 | PDF de 337.683 bytes, SHA-256 `de6c3abbfe675006450525a531faf68a5afb24da3dcf5c19999d7fc4aab9da2e`. Define los indicadores, períodos, agrupaciones y mínimos de casos usados por `datos/cargar_empleabilidad.py`. Omite este año Física y astronomía, Historia, Filosofía, y Matemática y/o Estadística (pág. 2). |
| `Metodologia-Estadisticas-por-Carrera_2025-2026.pdf` | SIES / Mi Futuro | https://mifuturo.cl/wp-content/uploads/2025/12/Metodologia-Estadisticas-por-Carrera_2025-2026.pdf | 2026-11-04 | 2025-2026 | Metodología complementaria por carrera genérica y tipo de institución. |
| `Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx` | SIES / Mi Futuro | https://www.mifuturo.cl/wp-content/uploads/2026/06/Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx | 2026-11-20 | Oferta 2026 | Hoja `in`, duración formal en «Duración Estudios». Consultado para N1; este archivo se comparte como insumo de N2. |
| `Glosario_Oferta_Academica_2010_al_2026_SIES_WEB_EE-1.pdf` | SIES / Mi Futuro | https://www.mifuturo.cl/wp-content/uploads/2026/06/Glosario_Oferta_Academica_2010_al_2026_SIES_WEB_EE-1.pdf | 2026-11-20 | Oferta 2010–2026 | Define «Duración Estudios», «Duración Titulación» y «Duración Total». |
| `Matricula-Ed-Superior-2026.rar` | Datos Abiertos Mineduc | https://datosabiertos.mineduc.cl/wp-content/uploads/2026/09/Matricula-Ed-Superior-2026.rar | 2026-11-04 | 2026 | Conjunto “Matrícula en educación superior”. El CSV trae `valor_arancel` y `valor_matricula`; no trae vacantes. La matrícula por carrera no viene agregada: puede calcularse contando registros por `codigo_unico` o carrera, con una regla de agregación documentada. Contiene registros por estudiante: C5 debe descartar identificadores y atributos personales y cargar solo datos agregados de instituciones y programas. |
| `2027-26-09-24-oferta-definitiva-carreras-p2027.pdf` | DEMRE / Acceso Mineduc | https://demre.cl/publicaciones/pdf/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf | 2026-11-03 | Admisión 2027 | Solo PDF; requiere revisión manual adicional al extraer ponderaciones y vacantes. Reconfirmado el 2026-11-10 con la misma URL (se usa para las carreras nuevas de 2027). Descargado de nuevo el 2026-11-24 (9.480.769 bytes, SHA-256 `cb272c0b…f42d4b355`) a `datos/crudos/demre/` para leer el índice de universidades: tildes de los nombres de instituciones. **Ojo:** el DEMRE reeditó el archivo el 13-nov-2026 con la misma dirección (metadatos y `Last-Modified`); el que se procesó el 10-nov ya no está publicado (ver `docs/datos/restauracion-prueba-2026-12-12.md`). Desde el 12-dic, `cargar_demre.py` lee la edición del 13-nov. |
| `PROCESO-DE-ADMISIÓN-2026-POSTULACIÓN-19-01-2026T11-16-18.rar` | Datos abiertos DEMRE | https://portal-transparencia.demre.cl/portal-base-datos | 2026-11-03 | Admisión 2026 | RAR “Estadísticas de Selección”; el portal genera una URL firmada temporal, por eso se registra la página estable y el nombre exacto. Informa el promedio de pruebas obligatorias del último seleccionado, no el puntaje ponderado del último matriculado. |
| `ArchivoD_Adm2026REG.csv` | Datos abiertos DEMRE | https://portal-transparencia.demre.cl/portal-base-datos | 2026-11-17 | Admisión 2026 | «Archivo D» (postulación y selección), con el nombre que usa `datos/generar_lotes_corte.py`; 12,6 MB, 1.686.689 filas: una por preferencia de cada postulante anónimo, con estado, tipo y puntaje ponderado. Se bajó el mismo día que las «Estadísticas de Selección» (88 KB), con permiso del líder, desde el mismo portal de URL firmada temporal. Con ambos se calcula el puntaje de la última persona seleccionada por la vía regular (elaboración propia, lote 13); el detalle está en `docs/datos/diccionario.md` («Puntaje de corte») y en `docs/fuentes.md` (registro del 2026-11-17). Contiene datos por postulante: solo se agrega por carrera, sin identificar a nadie ni publicar grupos de menos de 8 personas. |
| `Matricula_2007_2026_WEB_10_07_2026.zip` (contiene un RAR y dentro un CSV) | SIES / Mi Futuro | https://www.mifuturo.cl/wp-content/uploads/2026/07/Matricula_2007_2026_WEB_10_07_2026.zip (enlace de «Base Matrícula Histórica 2007 – 2026», página https://www.mifuturo.cl/bases-de-datos-de-matriculados/) | 2026-11-10 | 2007-2026 | Archivo agregado por año, institución, sede y carrera; no trae datos por estudiante. La página pide inicio de sesión; el archivo se bajó directo, sin cuenta. Alimenta `datos/pronosticos/nombres_celdas.py` y reproduce la validación de `datos/pronosticos/entrada_carrera_sede.py` (11,9 %). Términos de uso: revisados legalmente el 2026-11-10 y confirmados por el líder. No se guarda en el repositorio. |

## Archivos contrastados para el control de vigencia K4

Control parcial del 1 de diciembre de 2026. Las huellas identifican las copias consultadas. Para medir K4 hay que comprobar además qué versión de cada conjunto está publicada en producción.

| Archivo | Período | SHA-256 | Evidencia y alcance |
|---|---|---|---|
| Buscador de Empleabilidad e Ingresos, SIES | 2025–2026 | `d55d54ebf7c2cc471ec9d3bd370b4219d0dfa0558771058746cef20ec4a5b474` | El contraste de la muestra con el archivo está registrado en el [registro de trazabilidad C12](../docs/datos/revision-trazabilidad-2026-12-01.md). |
| Oferta Académica, SIES | 2026 | `6fd87f38d53747752d46ebb1f1bfda532c157297b1f1bc23b267887e46e87d56` | [Mi Futuro](https://www.mifuturo.cl/bases-de-datos-de-oferta-academica/) lista la edición 2026. Esta base sirve de contraste y su publicación no acredita la versión de Matrícula 2026 cargada en el sitio. |
| Oferta Definitiva de Carreras, Vacantes y Ponderaciones, DEMRE | Admisión 2027 | `cb272c0bdad3b352278a89e107f3f8eec712e7740cd0cbf7d005830f42d4b355` | PDF descargado del enlace de la [publicación oficial](https://demre.cl/publicaciones/2027/2027-26-09-24-oferta-carreras-vacantes-ponderaciones-p2027). La huella coincide con el prefijo y el sufijo anotados el 24 de noviembre. Es la edición del 13 de noviembre, que `cargar_demre.py` lee desde el 12 de diciembre (ver la fila del PDF más arriba). Los datos del sitio salieron de la edición del 10 de noviembre; la del 13 no cambió vacantes, ponderaciones ni puntajes en las filas comunes (`docs/datos/restauracion-prueba-2026-12-12.md`, «Hallazgos»). |

### Conjuntos que requieren contraste para K4

El [diccionario de datos](../docs/datos/diccionario.md) y la tabla de cobertura de este registro identifican las siguientes familias para iniciar el inventario. La lista es una base de revisión, no acredita por sí sola qué conjuntos están activos en producción.

| Familia | Fuente documentada | Comprobación pendiente en producción |
|---|---|---|
| Oferta, arancel y matrícula | Matrícula en Educación Superior 2026, Mineduc | Identificar la carga activa, su fecha y huella, y compararlas con la publicación oficial vigente. |
| Empleabilidad, ingresos, duración real y comparaciones | Buscador SIES 2025–2026 | Relacionar la carga activa con su archivo original y comprobar la edición oficial vigente. Las comparaciones se calculan a partir de este conjunto. |
| Vacantes y ponderaciones | Oferta Definitiva DEMRE, Admisión 2027 | Identificar lote aplicado y proceso publicado, y contrastarlos con la oferta oficial vigente. |
| Estadísticas de selección | Datos abiertos DEMRE, Admisión 2026 | Identificar la carga activa y contrastar el período y la definición del indicador con la fuente. |
| Ocupaciones | O*NET 31.0 y taxonomía en español | Confirmar qué versiones están publicadas y contrastar cada archivo con la edición que corresponda. |
| Beneficios y plazos | Fuentes oficiales registradas en [fuentes](../docs/fuentes.md) | Identificar los datos y procesos publicados y comprobar sus fuentes y vigencias. |

La jefatura aplica los lotes en producción y debe aportar el identificador o registro de cada carga; la persona responsable de datos realiza el contraste con la fuente. No se cuenta ningún conjunto como vigente sin ambas evidencias.

La lectura global de K4 queda sin dato hasta contar con un inventario de conjuntos publicados y comprobar, para cada uno, la versión de la carga activa frente a la publicación oficial vigente. Una descarga de referencia o una muestra de fichas no basta para calcular ese porcentaje.

## Pendiente de fuente

No se encontró una base oficial del DEMRE que publique literalmente el “puntaje de corte del último matriculado” para la Admisión 2026. La base descargada usa otra definición: promedio de pruebas obligatorias del último seleccionado. No se debe mostrar como puntaje de corte ni mezclar ambos indicadores sin confirmación del líder y una fuente oficial equivalente.

## Revisión de cobertura

Revisado el 2026-11-06: el registro incluye todos los archivos oficiales conservados en `datos/crudos/` y el archivo de INDICES eliminado por sus restricciones de uso. Los archivos usados por los cargadores actuales quedan cubiertos así:

| Proceso | Archivo de datos | Documento metodológico |
|---|---|---|
| Oferta académica (`datos/cargar_oferta.py`) | `Matricula-Ed-Superior-2026.rar` | Diccionario incluido dentro del RAR |
| Empleabilidad e ingresos (`datos/cargar_empleabilidad.py`) | `Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx` | `Metodologia-Buscador-Empleabilidad-e-Ingresos_2026-2027.pdf` |
| Comparaciones de empleabilidad N1 (`datos/comparar_empleabilidad.py`) | `datos/procesados/empleabilidad.csv`, generado con el XLSX del Buscador 2026-2027 registrado el 2026-12-13 | Misma metodología; el cálculo y la clasificación de área están descritos en el [diccionario](../docs/datos/diccionario.md#comparaciones-de-empleabilidad-n1) |
| Ponderaciones y vacantes (`datos/cargar_demre.py`) | `2027-26-09-24-oferta-definitiva-carreras-p2027.pdf` | El mismo PDF oficial contiene las definiciones y tablas |
| Tildes de los nombres de universidades (`datos/extraer_universidades_demre.py`, luego `datos/generar_tildes.py`) | El mismo PDF (índice, página 2) | No aplica: solo se leen los nombres |
| Estadísticas de selección 2026 | `PROCESO-DE-ADMISIÓN-2026-POSTULACIÓN-19-01-2026T11-16-18.rar` | Portal de Datos Abiertos DEMRE |
| Puntaje de la última persona seleccionada (`datos/generar_lotes_corte.py`, agregado el 2026-11-30) | `ArchivoD_Adm2026REG.csv` y las Estadísticas de Selección del 2026-11-17 | `docs/datos/diccionario.md`, «Puntaje de corte» |

`Metodologia-Estadisticas-por-Carrera_2025-2026.pdf` se conserva como respaldo complementario del SIES, aunque ningún cargador lo usa directamente.

Para repetir la muestra N2 desde la raíz del repositorio:

```sh
python datos/verificar_oferta_sies.py datos/crudos/Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx --fecha-descarga 2026-11-20
```

El script toma diez códigos únicos al azar, con semilla fija, entre las variantes de pregrado con al menos un cupo informado, ambas columnas de cupos numéricas y arancel positivo en pesos o UF. La salida `datos/procesados/muestra_oferta_sies_2026.csv` indica la fila exacta del XLSX, el código, la sede, la jornada, ambos semestres, el monto y su moneda original. Se lee el XLSX original sin modificarlo.

## Reconsulta C12 · 4 de diciembre de 2026

Sin modificar las fechas de las cargas originales, se descargaron para contraste local: [Buscador SIES 2025–2026](https://www.mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx), 297.026 bytes, SHA-256 `d55d54ebf7c2cc471ec9d3bd370b4219d0dfa0558771058746cef20ec4a5b474`; y [Oferta Académica 2026](https://www.mifuturo.cl/wp-content/uploads/2026/06/Oferta_Academica_2026_SIES_05_06_2026_WEB_E.xlsx), 8.456.705 bytes, SHA-256 `6fd87f38d53747752d46ebb1f1bfda532c157297b1f1bc23b267887e46e87d56`. Ambos son XLSX válidos y coinciden con las huellas documentadas el 1 de diciembre. Se conservan fuera de Git en `datos/crudos/c12-2026-12-04/`; no se hizo una carga en la base.

La dirección del Buscador sin `www` devolvió una página HTML de fuera de servicio, 4.909 bytes, SHA-256 de esa respuesta `a05e65ce86eeecd5b1d652f36f7b12cebe36d54abf68937d0e822fe50eda44a5`. Esta huella **no corresponde a una planilla SIES**. Véase [C12, revisión del 4 de diciembre](../docs/datos/revision-c12-2026-12-04.md).
