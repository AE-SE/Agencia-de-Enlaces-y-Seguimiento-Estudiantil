# Diccionario de datos oficiales

Actualizado: 2026-11-06.

Este documento mapea los campos públicos del esquema vigente después de las migraciones `20261103000000_esquema_base.sql` y `20261104000000_variantes_de_programa.sql`. No cubre tablas de personas, beneficios ni plazos.

## Fuentes y archivos intermedios

| Nombre corto | Archivo oficial | Salida del cargador | Cobertura |
|---|---|---|---|
| Mineduc | `Matricula-Ed-Superior-2026.rar` | `datos/procesados/oferta.csv` | Instituciones, programas, variantes, arancel, matrícula y acreditación institucional |
| SIES | `Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx` | `datos/procesados/empleabilidad.csv` | Empleabilidad, ingreso, retención, duración real y área por carrera genérica e institución |
| DEMRE | `2027-26-09-24-oferta-definitiva-carreras-p2027.pdf` | `datos/procesados/demre.csv` | Ponderaciones, requisitos y vacantes de la Admisión 2027 |

Las URL, fechas de descarga, períodos y condiciones de uso están en [`datos/registro_descargas.md`](../../datos/registro_descargas.md) y [`docs/fuentes.md`](../fuentes.md).

Los campos `id` y las referencias terminadas en `_id` son llaves internas. No reemplazan los códigos oficiales.

## `fuente`

| Nuestro campo | Fuente | Columna original | Tipo | Unidad | Transformación | Ejemplo |
|---|---|---|---|---|---|---|
| `id` | Sistema | No aplica | UUID | No aplica | Generado por PostgreSQL | UUID generado |
| `organismo` | Catálogo `docs/fuentes.md` | Nombre del organismo | Texto | No aplica | Se usa el nombre oficial del organismo | `Ministerio de Educación` |
| `nombre` | Archivo o página oficial | Título del conjunto | Texto | No aplica | Se conserva el título publicado | `Matrícula en educación superior 2026` |
| `url` | Registro de descargas | `url_archivo` | URL | No aplica | URL exacta del archivo; si es temporal, página estable y nombre exacto | URL de Datos Abiertos Mineduc |
| `terminos_de_uso` | `docs/fuentes.md` | Resumen verificado | Texto o nulo | No aplica | Copia del resumen vigente; no se deduce una licencia ausente | `Sin licencia explícita; citar la fuente` |
| `terminos_revisados_el` | `docs/fuentes.md` | Fecha de revisión | Fecha | No aplica | ISO 8601, `AAAA-MM-DD` | `2026-11-03` |
| `creada_el` | Sistema | No aplica | Fecha y hora | No aplica | Generada por PostgreSQL | Fecha y hora de carga |

## `institucion`

| Nuestro campo | Fuente | Columna original | Tipo | Unidad | Transformación | Ejemplo |
|---|---|---|---|---|---|---|
| `id` | Sistema | No aplica | UUID | No aplica | Generado por PostgreSQL | UUID generado |
| `codigo_oficial` | Mineduc | `cod_inst` → `institucion_codigo` | Texto | Código | Se conserva como texto para no perder ceros a la izquierda | `100` |
| `nombre` | Mineduc | `nomb_inst` → `institucion_nombre` | Texto | No aplica | Se recortan extremos y espacios repetidos; no se cambia el significado | `IP INACAP` |
| `tipo` | Mineduc | `tipo_inst_1` → `institucion_tipo` | Enum | No aplica | `Universidades`, `Institutos Profesionales` y `Centros de Formación Técnica` se normalizan a los tres valores del esquema | `instituto_profesional` |
| `anios_acreditacion` | Mineduc | `acre_inst_anio` → `acreditacion_anios` | Entero pequeño o nulo | Años | Se acepta de 0 a 7; vacío queda nulo con motivo en la salida intermedia | `6` |
| `acreditada_hasta` | Mineduc | `acre_inst_desde_hasta` → `acreditacion_hasta` | Fecha o nulo | No aplica | Se separa el intervalo y se convierte de `DD/MM/AAAA` a ISO 8601 | `2027-11-20` |
| `fuente_acreditacion_id` | Mineduc | Fuente de `acre_inst_anio` y `acre_inst_desde_hasta` | UUID o nulo | No aplica | Referencia a la fila de `fuente` de Matrícula 2026 | UUID de Mineduc |
| `actualizada_el` | Mineduc | `fecha_descarga` | Fecha y hora | No aplica | Fecha de la carga basada en el archivo descargado | `2026-11-04` |

Limitación: el esquema no tiene un `fuente_id` para el nombre, código y tipo de la institución. `fuente_acreditacion_id` solo respalda la acreditación.

## `programa`

Después del ADR 0011, un programa representa una carrera en una institución. La sede y la jornada viven en `programa_variante`.

| Nuestro campo | Fuente | Columna original | Tipo | Unidad | Transformación | Ejemplo |
|---|---|---|---|---|---|---|
| `id` | Sistema | No aplica | UUID | No aplica | Generado por PostgreSQL | UUID generado |
| `institucion_id` | Mineduc | `institucion_codigo` | UUID | No aplica | Cruce con `institucion.codigo_oficial` | UUID de `IP INACAP` |
| `nombre` | Mineduc | `nomb_carrera` → `carrera_nombre_oficial` | Texto | No aplica | Se agrupan bajo un programa las filas con la misma institución y el mismo nombre oficial; no se usa el nombre para cruzar entre instituciones | `INGENIERIA EN CONSTRUCCION` |
| `area` | SIES | `area` | Texto o nulo | No aplica | Cruce por institución y `carrera_generica`; queda nulo si no hay cruce inequívoco | `Tecnología` |
| `fuente_id` | Mineduc | `fuente` | UUID | No aplica | Referencia a Matrícula 2026, fuente base del programa | UUID de Mineduc |
| `actualizada_el` | Mineduc | `fecha_descarga` | Fecha y hora | No aplica | Fecha de la carga basada en el archivo descargado | `2026-11-04` |

Limitación: `area` puede venir del SIES, pero `programa` admite un solo `fuente_id`. Hasta que el líder defina trazabilidad por campo, `area` debe quedar nula cuando se perdería el origen SIES.

## `programa_variante`

Cada código SIES identifica una variante de institución, sede, carrera, jornada y versión. El código completo se mantiene como texto.

El diccionario oficial `ER_Matricula_Educacion_Superior_2007_2026_PUBL_MRUN.pdf`, incluido en el RAR de Matrícula 2026, define `CODIGO_UNICO` como el código que considera institución, sede, carrera, jornada y versión. Esa definición respalda que el código viva en `programa_variante` y no en `programa`.

| Nuestro campo | Fuente | Columna original | Tipo | Unidad | Transformación | Ejemplo |
|---|---|---|---|---|---|---|
| `id` | Sistema | No aplica | UUID | No aplica | Generado por PostgreSQL | UUID generado |
| `programa_id` | Mineduc | `institucion_codigo` + `carrera_nombre_oficial` | UUID | No aplica | Cruce con la pareja usada para crear `programa` | UUID del programa |
| `codigo_sies` | Mineduc | `codigo_unico` → `codigo_sies` | Texto | Código | Debe cumplir `I…S…C…J…V…`; no se convierte a número | `I100S10C111J4V1` |
| `sede` | Mineduc | `nomb_sede` → `sede` | Texto o nulo | No aplica | Se recortan extremos y espacios repetidos | `SEDE PUNTA ARENAS` |
| `comuna` | Mineduc | `comuna_sede` → `comuna` | Texto o nulo | No aplica | Se conserva el nombre oficial normalizado | `PUNTA ARENAS` |
| `region` | Mineduc | `region_sede` → `region` | Texto o nulo | No aplica | Se conserva el nombre oficial normalizado | `Magallanes` |
| `jornada` | Mineduc | `jornada` | Texto o nulo | No aplica | Se conserva la categoría oficial | `A Distancia` |
| `direccion` | Sin fuente disponible | No existe en Matrícula 2026 | Texto o nulo | No aplica | Queda nulo; no se infiere desde el nombre de la sede | `null` |
| `duracion_semestres` | Mineduc | `dur_estudio_carr` → `duracion_formal_semestres` | Entero pequeño | Semestres | Debe estar entre 1 y 24; la fuente excluye el proceso de titulación | `8` |
| `recibe_estudiantes_nuevos` | Mineduc | `vigencia` → `oferta_vigencia` | Booleano o nulo | No aplica | «VIGENTE CON ALUMNOS NUEVOS» → `true`; «VIGENTE SIN ALUMNOS NUEVOS» → `false`; otro valor detiene el generador. Nulo si no se conoce o si otra fuente oficial lo contradice (`datos/correcciones/vigencia_2026.csv`). Lote 16 (ADR 0041) | `false` |
| `fuente_id` | Mineduc | `fuente` | UUID | No aplica | Referencia a Matrícula 2026 | UUID de Mineduc |
| `actualizada_el` | Mineduc | `fecha_descarga` | Fecha y hora | No aplica | Fecha de la carga basada en el archivo descargado | `2026-11-04` |

`modalidad` y los datos originales de conversión de UF existen en `oferta.csv`, pero el esquema todavía no tiene campos para conservarlos. `carrera_codigo` y `codigo_demre` se guardan desde el lote 1, y la vigencia desde el lote 16 (`recibe_estudiantes_nuevos`, ADR 0041).

## `indicador`

Un indicador corresponde al programa completo cuando el SIES publica por institución y carrera genérica. Corresponde a una variante cuando Mineduc o DEMRE distinguen el código SIES.

| Nuestro campo | Fuente | Columna original | Tipo | Unidad | Transformación | Ejemplo |
|---|---|---|---|---|---|---|
| `id` | Sistema | No aplica | UUID | No aplica | Generado por PostgreSQL | UUID generado |
| `programa_id` | Mineduc + cruce | Institución y carrera | UUID | No aplica | Referencia al programa al que pertenece el dato | UUID del programa |
| `variante_id` | Cruce por código | `codigo_sies` o `codigo_demre` | UUID o nulo | No aplica | Variante para arancel, matrícula y datos DEMRE; nulo para indicadores SIES de programa completo | UUID o `null` |
| `tipo` | Regla de carga | Columna de origen | Enum | No aplica | Se asigna según la correspondencia de indicadores de abajo | `empleabilidad_1er_anio` |
| `valor` | Fuente del indicador | Columna indicada abajo | Número o nulo | Según `unidad` | Se valida el rango; ausencia queda nula con motivo, nunca cero | `87.50` |
| `unidad` | Regla de carga | No aplica | Enum | No aplica | Constante según el tipo: porcentaje, pesos, puntos, semestres o cupos | `porcentaje` |
| `periodo` | SIES, Mineduc o DEMRE | `periodo_*` o `periodo` | Texto | No aplica | Se conserva la cohorte, año de medición y moneda cuando corresponda | `estudiantes de primer año 2024 que siguen matriculados en 2025` |
| `fuente_id` | Fuente del indicador | `fuente` | UUID | No aplica | Referencia a la fuente que publicó el valor | UUID de SIES |
| `url` | Fuente del indicador | `url_archivo` | URL | No aplica | URL exacta del archivo oficial | URL del XLSX del SIES |
| `fecha_consulta` | Registro de descarga | `fecha_descarga` | Fecha | No aplica | Fecha en que se descargó y consultó el archivo | `2026-11-03` |
| `motivo_sin_dato` | Cargador | `motivo_*` | Texto o nulo | No aplica | Obligatorio cuando `valor` es nulo; vacío cuando existe valor | `Muestra insuficiente según SIES` |
| `nota` | Cargador | `TRASPASOS` de `cargar_empleabilidad.py` | Texto o nulo | No aplica | Se muestra junto a la cifra. Hoy solo la llevan las carreras que pasaron de CFT INACAP a IP INACAP, con cifras del SIES de CFT INACAP ([ADR 0038](../decisiones/0038-cifras-sies-de-la-institucion-anterior.md)). También existe en `tramo_ingreso_sies` | `Cifra que el SIES publica para CFT INACAP: …` |

### Correspondencia de indicadores

| `tipo` | Nivel | Fuente y columna | `unidad` | Período | Regla |
|---|---|---|---|---|---|
| `empleabilidad_1er_anio` | Programa | SIES `empleabilidad_1er_anio_pct` | `porcentaje` | `periodo_empleabilidad_1er_anio` | Por institución y carrera genérica; Derecho usa el período desplazado declarado por el SIES |
| `empleabilidad_2do_anio` | Programa | SIES `empleabilidad_2do_anio_pct` | `porcentaje` | `periodo_empleabilidad_2do_anio` | Nulo con `motivo_empleabilidad_2do_anio` cuando no se publica |
| `retencion_1er_anio` | Programa | SIES `retencion_1er_anio_pct` | `porcentaje` | `periodo_retencion` | Nulo con `motivo_retencion` cuando no cumple el mínimo de casos |
| `duracion_real_semestres` | Programa | SIES `duracion_real_semestres` | `semestres` | `periodo_duracion_real` | No se confunde con la duración formal de Mineduc |
| `arancel_anual` | Variante | Mineduc `arancel_anual_pesos` | `pesos` | `periodo` | Pesos se conservan; UF se multiplica por la UF oficial del 2026-11-05 y se redondea al peso con `ROUND_HALF_UP` |
| `matricula_inscripcion` | Variante | Mineduc `matricula_inscripcion_pesos` (`valor_matricula` del archivo) | `pesos` | `periodo` | Lote 14 (`datos/generar_lotes.py`). Definición oficial (diccionario del RAR, página 3, confirmada el 17-nov-2026): «valor en pesos que el estudiante debe pagar para hacer efectiva su matrícula». Pesos se conservan; UF se convierte como el arancel. Nulo con el motivo oficial si Mineduc informa 0 o no informa. La ficha lo muestra como «Costo de matrícula» y, junto al arancel, como «Costo del primer año» (elaboración propia, solo si ambos existen) |
| `matricula` | Variante | Mineduc `matricula_total` | `estudiantes` | `periodo` | Lote 15 (`datos/generar_lotes.py`). Cantidad de personas matriculadas en la carrera, sumando todos sus años (recuento por código de carrera del archivo de Matrícula 2026) |
| `vacantes` | Variante | DEMRE `vacantes_regular` | `cupos` | Admisión 2027 | La ficha toma la vía `regular`; el lote 9 guarda por separado las vacantes regulares del segundo semestre y los cupos especiales. El contraste con la oferta del SIES se documenta en el [catálogo de fuentes](../fuentes.md#n2--oferta-2026-y-postulaciones-2026-11-20) |
| `puntaje_corte` | Variante | Elaboración propia con datos abiertos del DEMRE: puntaje ponderado mínimo de los seleccionados por la vía regular (Archivo D, estado 24, tipo REGULAR), validado contra `NUM_SELEC_REG` de las Estadísticas de Selección | `puntos` | `periodo` | Lote 13 (`datos/generar_lotes_corte.py`). Solo se publica si el conteo del archivo coincide con el oficial y hay al menos 8 seleccionados; si no, queda nulo con su motivo. Es el último **seleccionado**, no el último matriculado. Ver «Puntaje de corte» al final |
| `ingreso_promedio_4to_anio` | Programa | SIES `ingreso_4to_anio_desde_pesos` y `ingreso_4to_anio_hasta_pesos` | `pesos` | `periodo_ingreso` | **No se guarda como indicador:** el SIES publica un tramo en palabras, y se carga en `tramo_ingreso_sies` (lote 8). La ficha lo muestra tal cual; no se calcula un promedio ni un punto medio |

La continuidad de estudios del SIES (`continuidad_estudios`, porcentaje) se carga en el lote 7 y la ficha la muestra. La duración formal de Mineduc no es un indicador de la base: el mapeo (`lib/datos/oferta-mapeo.ts`) la arma desde `programa_variante.duracion_semestres` con la fuente del arancel de la misma variante.

### Comparaciones de empleabilidad N1

Desde la raíz del repositorio, corre `python datos/comparar_empleabilidad.py` después de generar `datos/procesados/empleabilidad.csv` con el cargador del SIES. El resultado local `datos/procesados/comparaciones_empleabilidad.json` incluye la fuente, la URL exacta, la fecha de descarga, el indicador y la atribución «elaboración propia».

| Campo | Cómo se interpreta |
|---|---|
| `por_carrera[generica][periodo].todas` | Mínimo, mediana y máximo en porcentaje de la misma carrera genérica, con una tasa válida por institución. La clave de carrera usa la misma normalización que `programa_generico.nombre_normalizado`. |
| `otras_por_institucion[codigo]` | El mismo cálculo dejando fuera a la institución de la ficha. Usa el código oficial de institución del SIES. |
| `por_area[periodo][area_sies]` | Media simple de las tasas por par carrera genérica–institución del área publicada por el SIES. Cada par válido pesa igual, porque el archivo no informa el número de casos que originó cada tasa. Se redondea a dos decimales. Se conservan tanto las instituciones distintas como el número de pares. |

El período conserva los años de titulación y de ingresos de la fuente. Para cada comparación se requieren al menos dos instituciones con cifras publicadas; con menos, las cifras quedan nulas y el motivo es «Sin datos suficientes». Las celdas ausentes o suprimidas se excluyen y los ceros publicados cuentan. El cargador original omite combinaciones que el SIES no publica, de modo que la ausencia de la combinación se informa como falta de tasa utilizable, sin inferir la causa concreta. Si no se informa el área, queda `TODO(fuente)` y se omite su referencia.

Para la ficha de carrera, `python datos/exportar_comparaciones.py [ruta]` (desde `datos/`; acepta la ruta del JSON de origen o la variable `COMPARACIONES_ORIGEN`) escribe `lib/datos/comparaciones-empleabilidad.json`, que se versiona: conserva la fuente, el método y, por carrera, solo `todas` y `otras_por_institucion`, sin los valores nulos. La ficha lo lee con `lib/datos/comparaciones.ts` y rotula el bloque «Elaboración propia».

Las tasas marcadas con `excepcion_derecho` se excluyen de los cálculos de carrera y área porque equivalen al segundo año según el SIES. La salida conserva las instituciones afectadas en `instituciones_con_excepcion_derecho` y la explicación oficial en `motivo_excepcion_derecho`.

Para contrastar la duración, la Oferta Académica 2026 informa «Duración Estudios» en semestres por código único. La ficha usa el campo equivalente de Matrícula 2026 para la variante. La duración real del buscador corresponde a titulados de 2024 y es común a las variantes de la misma carrera genérica en la institución. Los períodos y fuentes se conservan por separado.

## Transformaciones comunes

1. Los códigos se leen como texto. Nunca se abren y guardan con Excel ni se convierten a número.
2. Los textos pierden espacios repetidos, pero no se traducen ni se corrigen por semejanza.
3. Las fechas se convierten a `AAAA-MM-DD`.
4. Los porcentajes deben estar entre 0 y 100. Montos, semestres y cupos no pueden ser negativos.
5. Un dato ausente queda nulo con un motivo. No se convierte en cero.
6. Los aranceles informados en UF se convierten con el valor oficial del Servicio de Impuestos Internos y conservan en la salida intermedia el valor, unidad y fecha originales.
7. El cruce SIES usa institución y carrera genérica porque ese es el nivel publicado por su metodología. No atribuye la cifra a una sede.
8. El cruce DEMRE usa `codigo_demre`. Una fila que no valida o no cruza se revisa; no se empareja por parecido de nombres.
9. `lib/datos/tildes.json` (lo genera `datos/generar_tildes.py`) devuelve la tilde a los nombres que Mineduc guarda sin ella (ENFERMERIA a enfermería). Sale solo de los nombres que publican el DEMRE (`demre.csv`, columna `carrera`) y el SIES (`empleabilidad.csv`, columnas `carrera_generica` y `carrera_titulo_ejemplo`); descarta las palabras que alguna fuente escribe también sin tilde o con dos tildes distintas. Es solo presentación: `textoParaLectura()` lo aplica al mostrar y la base, la búsqueda y las rutas no cambian.

## Colisiones de nombre verificadas

La salida de Matrícula 2026 contiene **40 grupos** donde una institución usa el mismo nombre oficial para más de un `carrera_codigo`. También contiene **808 grupos** con más de un `codigo_sies` para la misma institución, nombre, sede y jornada. El último componente `V…` distingue versiones del plan, pero la fuente no entrega una etiqueta clara para mostrarlas al estudiante.

Ejemplos:

| Institución | Nombre oficial | Códigos distintos observados | Qué cambia |
|---|---|---|---|
| IP Santo Tomás | Administración Pública | `228`, `288` | Los códigos aparecen en sedes o modalidades distintas |
| IP Diego Portales | Contador Auditor | `7`, `101` | Semipresencial y a distancia |
| Universidad Gabriela Mistral | Ingeniería en Computación e Informática | `I1S1C250J4V2`, `I1S1C250J4V4` | Misma sede y jornada; cambia la versión `V` |
| Universidad Mayor | Administración Pública | `I10S7C380J4V2`, `I10S7C380J4V3`, `I10S7C380J4V5` | Misma sede y jornada; versiones y vigencias distintas |

No se deduplican estas filas. El esquema conserva cada `codigo_sies` como `programa_variante`.

**Cómo se distinguen en la interfaz** (decisión del líder, 24-nov-2026; `lib/datos/version-plan.ts`): la versión se lee del final del código (`V2` → «Versión 2 del plan de estudios»), sin interpretarla. En el explorador, el comparador y la hoja se muestra solo en las ofertas que en esa misma lista tienen una gemela (igual carrera, institución, sede y jornada, normalizadas como en pantalla), y el explorador agrega una nota que lo explica. La ficha la muestra siempre, porque dos fichas gemelas se verían idénticas.

## Brechas que requieren decisión

- Agregar trazabilidad de fuente para los datos base de `institucion` y para campos de `programa` que vengan de otra fuente.
- ~~Decidir cómo representar versiones de plan con igual institución, nombre, sede y jornada.~~ Resuelto el 24-nov-2026 (ver `programa_variante`).
- Decidir si se guarda la modalidad. ~~Vigencia y código DEMRE~~: resuelto (código DEMRE desde el lote 1; vigencia el 2-dic-2026, ADR 0041).
- Modelar ponderaciones, requisitos mínimos y los distintos tipos de vacantes del DEMRE.
- ~~Mantener `puntaje_corte` sin datos hasta encontrar una fuente oficial que publique esa definición exacta.~~ Resuelto el 17-nov-2026: el DEMRE no publica el dato agregado, pero sí los datos desde los que se calcula, y el cálculo se valida (ver abajo).

### Puntaje de corte (17-nov-2026)

**Qué es:** el puntaje ponderado de la última persona seleccionada por la vía regular en la selección del 19 de enero de 2026. No es el último matriculado: la lista de espera lo baja un poco. Es elaboración propia, rotulada así en la ficha, con «Datos abiertos DEMRE 2026».

**Fuentes** (portal `portal-transparencia.demre.cl/portal-base-datos`, proceso de admisión 2026, descargadas el 17-nov-2026):

- *Archivo D* (postulación y selección): una fila por preferencia de cada postulante anónimo, con `ESTADO_PREF` (24 = «estás seleccionada/o para esta carrera»), `TIPO_PREF` (REGULAR, BEA, PACE, GENERO) y `PTJE_PREF` (puntaje ponderado). 1.686.689 filas.
- *Estadísticas de Selección* (oficial, por carrera): `NUM_SELEC_REG`, el número de seleccionados por la vía regular, con el que se valida. Trae además `PROM_OBLIGATORIAS_ULTIMO_SELEC`, que es el promedio de dos pruebas del último seleccionado y **mide otra cosa**.

**Validación:** el número de seleccionados que sale del Archivo D coincide con `NUM_SELEC_REG` en 1.650 de 2.147 carreras (77 %). En las otras 497 faltan entre 1 y 7 registros, que el DEMRE retira para proteger identidades, y ahí el mínimo podría estar sobrestimado. Medicina de la UDD da 956,4 y su sitio publica «puntaje de corte de 956,4 puntos»; Ingeniería Civil en Biomedicina da 881,4 y la UDD publica 881,4.

**Con la carga del 17-nov** (`informe_corte.json`): de 2.138 carreras con variante, 1.591 se publican, 497 quedan sin dato por no coincidir con el conteo oficial, 47 por tener menos de 8 seleccionados y 3 por no tener seleccionados regulares. Otras 12 carreras de las estadísticas no están en la carga de Mineduc.

**Límites:** (1) el puntaje es de la selección de 2026 y la ficha es de la admisión 2027, por eso dice «del año anterior»; (2) las ponderaciones de una carrera pueden cambiar de un año a otro, así que el corte no es comparable si cambiaron; (3) un puntaje de corte no es una predicción: depende de quiénes postulen cada año; (4) las condiciones de uso exigen citar «Datos abiertos DEMRE XXXXX», prohíben identificar personas y piden no interpretar los resultados como calidad de la educación escolar; (5) Resulta publica «cortes» que coinciden con este cálculo, pero esa página no cita fuente ni método y no es fuente del proyecto.
