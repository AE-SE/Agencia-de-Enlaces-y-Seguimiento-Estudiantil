# Carga por lotes de la oferta oficial (lote 1)

Guía paso a paso para generar, probar y cargar la oferta de Mineduc (matrícula 2026) en la base de datos. El lote 1 carga instituciones, carreras genéricas, títulos, variantes (sede y jornada) y aranceles.

**No incluye todavía:** indicadores del SIES (empleabilidad, ingreso, retención), vacantes, requisitos y ponderaciones del DEMRE, ni acreditación detallada (esa es el lote 4, sección 13). Son lotes posteriores (sección 9).

## 0. Resumen

| Paso | Qué hace | Dónde |
|---|---|---|
| 1 | Revisar el archivo de entrada | computador del líder |
| 2 | Generar los lotes SQL | computador del líder |
| 3 | Revisar el informe | computador del líder |
| 4 | Probar en una base de prueba | computador del líder |
| 5 | Comprobar la base de producción antes | editor SQL de Supabase (solo lectura) |
| 6 | Cargar los lotes en producción, en orden | computador del líder con `psql` (sección 6) |
| 7 | Comprobar los conteos después | editor SQL de Supabase (solo lectura) |

## 1. Archivo de entrada

Entrada: `datos/procesados/carga.csv`, producido por `datos/preparar_carga.py`. Cada fila es una variante (sede y jornada) de una carrera.

`datos/procesados/` no está en git: en una copia nueva del proyecto viene vacía y hay que producir `carga.csv`. Primero, descargar los tres archivos oficiales que indica [el registro de descargas](../../datos/registro_descargas.md): la matrícula 2026 de Mineduc, el buscador de empleabilidad del SIES y la oferta definitiva del DEMRE. Guardarlos en `datos/crudos/` e instalar las dependencias con `python -m pip install -r scripts/requirements.txt`. Luego, en este orden:

1. `datos/cargar_oferta.py` crea `oferta.csv`. Va primero porque los dos siguientes la leen. El comando completo, con el valor de la UF y su fecha, está al inicio del script. En Windows, ejecutarlo en `cmd` y en una sola línea: PowerShell 5.1 altera los datos que pasan por `|`.
2. Los otros tres:

```bash
python datos/cargar_empleabilidad.py datos/crudos/Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx --oferta datos/procesados/oferta.csv --fecha-descarga AAAA-MM-DD
python datos/cargar_demre.py datos/crudos/2027-26-09-24-oferta-definitiva-carreras-p2027.pdf --oferta datos/procesados/oferta.csv --fecha-descarga AAAA-MM-DD
python datos/preparar_carga.py
```

`--fecha-descarga` es el día en que se bajó cada archivo. Sin `--oferta`, los cargadores no escriben los cruces que necesita `preparar_carga.py`.

Comprobar que tiene 11.364 filas de datos:

```bash
python -c "import csv; print(len(list(csv.DictReader(open('datos/procesados/carga.csv', encoding='utf-8')))))"
```

## 2. Modelo de datos que usa el lote

Según las migraciones aplicadas (`20261104000000` y `20261105000000`) y ADR 0011 y 0014:

| Tabla | Qué es | Clave única |
|---|---|---|
| `institucion` | universidad, IP o CFT | `codigo_oficial` |
| `programa_generico` | carrera genérica SIES de una institución | (institución, nombre normalizado) |
| `programa` | título o carrera nombrada en una institución; conserva el nombre Mineduc y su estado de verificación | (institución, nombre normalizado) |
| `programa_variante` | sede y jornada, con su código SIES | `codigo_sies`, `codigo_demre` |
| `arancel_variante` | arancel anual de cada variante | (variante, periodo) |

El nombre normalizado quita tildes, pasa a minúsculas y colapsa espacios (`normalizar()` en el generador). Es la misma regla que usa la base. Si cambia, hay que regenerar los lotes.

La clave de programa **ya está resuelta por el esquema**: un programa es un título único por institución. No hace falta una clave inventada.

## 3. Generar los lotes

Desde la raíz del repositorio:

```bash
python datos/generar_lotes.py
```

Salida en `datos/procesados/lotes/` (fuera de git):

| Archivo | Tabla | Sentencias |
|---|---|---|
| `01_fuentes.sql` | `fuente` | 1 |
| `02_instituciones.sql` | `institucion` | 116 |
| `03_programas_genericos.sql` | `programa_generico` | 3.205 |
| `04_programas.sql` | `programa` | 3.974 |
| `05_variantes.sql` | `programa_variante` | 11.364 |
| `06_aranceles.sql` | `arancel_variante` | 11.364 |
| `12_acreditaciones.sql` | `acreditacion_institucion` | 116 (ver sección 13) |
| `informe.json` | resumen | — |

Si el generador termina con `ERROR:`, no escribió lotes completos. Corrige la causa y repite.

## 4. Revisar el informe

`datos/procesados/lotes/informe.json` debe mostrar:

- `filas_leidas`: 11364
- `instituciones`: 116
- `programas_genericos`: 3205
- `programas`: 3974
- `variantes`: 11364
- `aranceles_con_monto`: 11349 y `aranceles_sin_monto`: 15 (esas 15 quedan nulas con el motivo oficial)
- `nombres_que_se_unifican`: 0

Si una cifra no coincide, el archivo de entrada cambió. No sigas hasta entender por qué.

## 5. Prueba en una base de prueba

Esta prueba se hizo con **PGlite** (Postgres en WebAssembly, licencia Apache-2.0) sobre el mismo esquema de migraciones. Resultado del 9 de noviembre de 2026:

- Migraciones de datos oficiales: aplican sin error (21 tablas).
- Los seis lotes se cargan en orden sin error.
- Conteos: 116 instituciones, 3.205 genéricos, 3.974 programas, 11.364 variantes, 11.364 aranceles (15 sin monto).
- 16 regiones presentes.
- Sin filas huérfanas.
- 2.138 variantes con código DEMRE.
- 173 aranceles en UF con su valor de UF.

Limitación: PGlite no es el Postgres de Supabase; no tiene RLS ni roles reales. La carga en producción sí debe comprobarse con los conteos del paso 7.

Para repetir la prueba hace falta el shim de `auth` (esquema `auth`, tabla `auth.users`, funciones `auth.uid()` y `auth.role()`, roles `anon`, `authenticated` y `service_role`) y ejecutar las migraciones y los lotes en orden.

## 6. Carga en producción

El editor SQL de Supabase no admite archivos de 17 MB. La carga se hace con `psql` desde el computador del líder, con la cadena de conexión del proyecto (Supabase → Connect). **La cadena contiene la contraseña: no la pegues en chats ni en el repositorio.**

Orden (cada comando debe terminar sin error antes del siguiente):

```bash
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/01_fuentes.sql
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/02_instituciones.sql
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/03_programas_genericos.sql
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/04_programas.sql
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/05_variantes.sql
psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/06_aranceles.sql
```

Donde `CADENA` es la variable de entorno con la cadena de conexión, que tú defines en tu terminal.

Antes del paso 1, comprobar que la base está vacía de datos de oferta (paso 5 de la guía, consulta de conteos en el editor SQL). Si algún conteo no es 0, parar y revisar.

### Con el script, sin `psql`

Si no tienes `psql`, `scripts/cargar-lotes.mjs` hace lo mismo para cualquier lote (1 a 10 y 12 a 15), con tres cuidados más: comprueba que la base ya tiene la oferta (0 variantes: se niega a cargar), carga cada archivo en **una transacción** (si falla, ese lote se deshace y la carga se detiene) y muestra los conteos de antes y después. La cadena de conexión va en una variable de entorno; el script nunca la imprime.

```bash
npm install --no-save pg
export SUPABASE_DB_URL="postgresql://..."        # PowerShell: $env:SUPABASE_DB_URL = "postgresql://..."
node scripts/cargar-lotes.mjs --simular 12 13 14 15   # comprueba conexión y archivos; no escribe nada
node scripts/cargar-lotes.mjs 12 13 14 15             # carga en ese orden
```

Los lotes 12 a 15 (acreditación, puntaje de corte, matrícula de inscripción y matrícula total) se generan con `datos/generar_lotes.py` (12, 14 y 15) y `datos/generar_lotes_corte.py` (13). Van después de los lotes 1 a 6 y son repetibles. Probado el 17-nov-2026 con la oferta real sobre un Postgres en memoria: carga correcta, un error en un lote lo revierte entero y repetir la carga no duplica filas.

## 7. Comprobar después

En el editor SQL de Supabase, solo lectura:

```sql
select
  (select count(*) from institucion) as instituciones,
  (select count(*) from programa_generico) as genericos,
  (select count(*) from programa) as programas,
  (select count(*) from programa_variante) as variantes,
  (select count(*) from arancel_variante) as aranceles,
  (select count(distinct region) from programa_variante) as regiones;
```

Resultado esperado: 116, 3205, 3974, 11364, 11364 y 16.

## 8. Deshacer la carga

Solo si el líder lo confirma. Orden inverso, en el editor SQL:

```sql
delete from programa_variante
 where fuente_id = (select id from fuente where organismo = 'Mineduc' and nombre = 'Datos Abiertos Mineduc');
delete from programa
 where fuente_id = (select id from fuente where organismo = 'Mineduc' and nombre = 'Datos Abiertos Mineduc');
delete from programa_generico
 where fuente_id = (select id from fuente where organismo = 'Mineduc' and nombre = 'Datos Abiertos Mineduc');
delete from institucion
 where id not in (select institucion_id from programa)
   and id not in (select institucion_id from programa_generico);
delete from fuente where organismo = 'Mineduc' and nombre = 'Datos Abiertos Mineduc';
```

Los aranceles se borran solos (`on delete cascade`).

## 9. Lo que no cubre el lote 1

- Indicadores del SIES: empleabilidad, ingreso al 4.º año, retención, duración real. Lote 2.
- Vacantes, requisitos y ponderaciones del DEMRE. Lote 3.
- Acreditación detallada (`acreditacion_institucion`). Lote 4.

## 10. Pruebas automáticas

`tests/datos/test_generar_lotes.py` cubre 13 casos con datos inventados: unificación de programas, tildes, aranceles en UF, aranceles sin monto, códigos repetidos, tipos inválidos, acreditación inconsistente, comillas simples, idempotencia de las sentencias y la interfaz de línea de comandos. Se corren con:

```bash
python -m unittest tests.datos.test_generar_lotes
```

## 11. Lote 2: indicadores e ingresos del SIES

Se carga después de los lotes 1 a 6, con el mismo procedimiento (secciones 3 a 7).

**Generar:**

```bash
python datos/generar_lotes_sies.py
```

Salida en `datos/procesados/lotes/`: `07_indicadores_sies.sql` (fuente y cinco indicadores por carrera genérica) y `08_ingresos_sies.sql` (tramo de ingreso al 4.º año), más `informe_sies.json`.

Resultado esperado del informe (Buscador 2026-2027, descargado el 13-dic-2026): 3.205 carreras genéricas, 1.668 con cruce SIES (28 con nota de traspaso, ADR 0038), 8.340 indicadores (775 sin dato, con su motivo), 1.668 tramos (589 sin dato) y 1.537 sin cruce SIES (no se les asigna nada).

`generar_lotes_sies.py` lee `carga.csv`. Si cambia `empleabilidad.csv`, regenera antes `carga.csv` con `datos/preparar_carga.py`.

**Cada lote borra y carga.** Por decisión del líder del 13-dic-2026 («borrar y cargar»), `07_indicadores_sies.sql` y `08_ingresos_sies.sql` empiezan, dentro de su transacción y antes de los inserts, borrando solo las filas de la fuente `SIES, Mineduc` / `Buscador de Empleabilidad e Ingresos (Mi Futuro)` (en `indicador`, solo los cinco tipos del SIES). La fila de `fuente` se actualiza con la URL nueva. Es una excepción al [ADR 0039](../decisiones/0039-periodo-vigente-de-los-datos.md) opción B (`vigente_hasta`), que todavía no está implementado: el SIES 2026-2027 reemplaza entero al 2025-2026. Si algo falla (un insert o el freno de período), la transacción se deshace y la base queda como estaba. No hay que borrar nada a mano antes.

**Cargar** (en orden, después del lote 6):

```powershell
psql "$env:CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/07_indicadores_sies.sql
psql "$env:CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/08_ingresos_sies.sql
```

**Comprobar:**

```powershell
psql "$env:CADENA" -c "select tipo, count(*) from indicador group by tipo order by tipo;"
psql "$env:CADENA" -c "select count(*) from tramo_ingreso_sies;"
```

Esperado: 1.668 de cada tipo de indicador y 1.668 tramos, todos con el período «titulados 2022 a 2024…» (o los de Derecho, desplazados un año) y «pesos de septiembre de 2026».

**Reglas aplicadas:**
- Una carrera genérica con varias sedes debe tener los mismos datos SIES en todas sus filas; si no, el generador se detiene.
- La empleabilidad al 1.er año de carreras con excepción (Derecho y similares) queda nula con su motivo.
- El ingreso al 4.º año es un tramo de pesos, no un promedio: va a `tramo_ingreso_sies`.
- Un dato que la fuente no publica queda nulo con su motivo.

**Deshacer** (solo si el líder lo confirma; es lo mismo que hace el lote al empezar):

```sql
delete from tramo_ingreso_sies where fuente_id = (select id from fuente where organismo = 'SIES, Mineduc' and nombre = 'Buscador de Empleabilidad e Ingresos (Mi Futuro)');
delete from indicador where fuente_id = (select id from fuente where organismo = 'SIES, Mineduc' and nombre = 'Buscador de Empleabilidad e Ingresos (Mi Futuro)');
```

## 12. Lote 3: vacantes y requisitos de admisión del DEMRE

Se carga después de los lotes 1 a 8.

> **Edición del 13-nov del PDF (revisada el 12-dic-2026).** El DEMRE volvió a publicar la oferta 2027 el 13-nov con la misma dirección. En esa edición cada fila llega en dos trozos de texto: uno con el código, el nombre y el lugar, y otro con todas las cifras. Desde el 12-dic, `cargar_demre.py` la lee separando el nombre y el lugar por los bordes de la tabla. Resultado: 2.173 filas cargadas y 1 a revisar. Comparada con el `demre.csv` del 10-nov, que salió de la edición anterior:
>
> - En las 2.158 filas comunes que ya tenían ponderaciones (2.167 comunes menos las 9 antes partidas) no cambia ninguna ponderación, puntaje mínimo ni vacante.
> - Cambian 21 nombres de carrera, todos correcciones de lectura. En la edición anterior, una línea de un nombre largo quedaba pegada a la fila vecina (por ejemplo, 20007 se quedaba con el comienzo de 20022).
> - Cambian las notas al pie de 22021 y 22095: el DEMRE las renumeró.
> - La fila 12017 (Psicología, Pontificia Universidad Católica) trae «10 10» en historia y ciencias, sin la «o» de la edición anterior. Suma 110 y va a revisión a mano.
> - Entran con ponderaciones las 9 filas que antes estaban partidas (17000, 17003, 17029, 17033, 17054, 17831, 17833, 17837 y 17838). Entran también 6 filas que antes no se cargaban: 17854 y las 5 de la Universidad Gabriela Mistral (54101 a 54303).
>
> Con eso, `generar_lotes_demre.py` ya no se detiene. Sus lotes 9 y 10, con la fecha de consulta igualada, coinciden línea por línea con los de producción, salvo en 17 códigos. Sale 12017, y entran las 9 filas antes partidas, las 5 de la Gabriela Mistral, 17074 y 32012. Estas dos últimas tienen correcciones respaldadas por las universidades, posteriores a la carga del 5-nov. La migración `20261110160000` se aplicó en producción el 12-dic-2026 (ver `supabase/README.md`); y el lote 11 se cargó ese mismo día (ver «Comprobar», abajo).

> **Carga en producción del 12-dic-2026 (decisión del líder).** Solo entraron las filas nuevas: 80 vacantes y 16 requisitos de los 16 códigos que la edición anterior no traía, en una transacción con comprobación de totales. Antes se ensayó con `rollback` y se hizo una copia de la base (`base-2026-12-13_014518.dump`). Ninguna fila existente cambió, porque los lotes usan `on conflict do nothing`. Producción quedó con 10.510 vacantes y 2.102 requisitos: los 2.101 de esta edición más la **12017**, que conserva la ponderación de la edición del 10-nov («10 o 10») hasta que se confirme con la universidad. Por eso `/transparencia` dice 2.101 carreras con datos del DEMRE y producción tiene 2.102. Los archivos procesados del 10-nov quedan en `datos/procesados/antes-2026-12-12/`, fuera de git.

**Generar:**

```bash
python datos/generar_lotes_demre.py
```

Salida: `09_vacantes_demre.sql` (fuente DEMRE y cinco vías de cupos por variante), `10_requisitos_demre.sql` (ponderaciones, puntaje mínimo y página del PDF), `11_nombres_demre.sql` (tildes y mayúsculas verificadas) e `informe_demre.json`.

Resultado esperado (edición del 13-nov): 2.101 carreras con DEMRE, 10.505 registros de vacantes (4.722 sin cupos publicados, nulos con su motivo), 2.101 requisitos, 1.801 nombres corregidos y 2.173 pendientes. Todas las ponderaciones suman 100; si una no suma, el generador se detiene y la muestra.

**Cargar** (en orden, después del lote 8):

```powershell
psql "$env:CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/09_vacantes_demre.sql
psql "$env:CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/10_requisitos_demre.sql
psql "$env:CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/11_nombres_demre.sql
```

**Comprobar:**

```powershell
psql "$env:CADENA" -c "select (select count(*) from vacante_admision) as vacantes, (select count(*) from requisito_admision) as requisitos, (select count(*) from programa where nombre_verificado) as nombres_corregidos, (select count(*) from programa where not nombre_verificado) as nombres_pendientes;"
```

Esperado en producción al 12-dic-2026: 10.510 vacantes y 2.102 requisitos (las 2.101 carreras de esta edición más la 12017 de la anterior). Lote 11 cargado el 12-dic-2026 (decisión del líder), después de un ensayo con `rollback` y de la copia `base-2026-12-13_020811.dump`: 1.801 nombres corregidos y 2.173 pendientes. Cada `update` tocó exactamente un programa. Antes se comprobó que las 1.801 direcciones de ficha (`slug` del nombre) no cambian, y que la búsqueda y el orden usan `nombre_normalizado`, que el lote no toca.

**Reglas aplicadas:**
- Una vía sin cupos publicados queda nula con el motivo «DEMRE no publica cupos para esta vía en esta carrera».
- El enlace y la fecha son los del PDF de la oferta definitiva (Admisión 2027).
- El nombre original de Mineduc siempre queda en `programa.nombre_oficial`. `programa.nombre` cambia solo cuando DEMRE contiene las mismas palabras y respalda la ortografía; si no, queda original con `nombre_verificado = false`.

## 13. Lote 4: acreditación fechada (archivo `12_acreditaciones.sql`)

`generar_lotes.py` también escribe `12_acreditaciones.sql`, con una fila por institución en la tabla `acreditacion_institucion` (estado, años, inicio, término, fecha de la fuente y fuente). Antes solo se guardaban los años y la fecha final dentro de `institucion`, sin estado ni fuente, y no se distinguía una institución no acreditada de una sin información.

- **Se carga después del lote 2** (necesita `fuente` e `institucion`). No hace falta repetir los demás lotes: `psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/12_acreditaciones.sql`.
- **Con la carga real del 5-nov-2026 genera 116 filas:** 82 acreditadas, 19 no acreditadas y 15 «bajo tutela», sin filas descartadas. Los 15 «bajo tutela» son los centros de formación técnica estatales; la Ley 20.910 (artículo tercero) dice que cada uno es tutelado y acompañado por una universidad del Estado.
- **`situacion_al` es la fecha de descarga del archivo de Mineduc**, la única fecha que la fuente da de esa situación. La acreditación cambia: la ficha lo dice y enlaza la CNA.
- **Sin estado, o «acreditada» sin años, no se inventa nada:** no hay fila, se anota en `informe.json` (`acreditaciones_sin_dato`) y la ficha dice que Mineduc no informa la acreditación. Años en una institución no acreditada, o un término anterior al inicio, detienen el generador.
- **Repetible:** `on conflict (institucion_id, situacion_al) do nothing`. Una descarga nueva trae otra fecha y agrega otra fila; la aplicación usa la más reciente. Corregir una fila de la misma fecha exige borrarla antes.
- **Probado en Postgres (17-nov-2026):** las migraciones y los lotes 1 a 6, 12, 13 y 14 se aplicaron en orden sobre un Postgres en memoria (PGlite) sin errores: 116 acreditaciones. Sigue conviniendo repetir la prueba en la base de prueba de la sección 5 antes de producción.

## 14. Lote 13: puntaje de corte (archivo `13_puntajes_corte.sql`)

`datos/generar_lotes_corte.py` calcula el puntaje del último seleccionado de cada carrera y escribe una fila de `indicador` por variante (`tipo = puntaje_corte`, `unidad = puntos`). Va después de los lotes 1 a 11.

```bash
python datos/generar_lotes_corte.py [carga.csv] [ArchivoD.csv] [Estadisticas.csv] [carpeta_salida] [AAAA-MM-DD]
```

- **Entradas:** la carga de Mineduc (`datos/procesados/carga.csv`, para cruzar el código DEMRE con la variante) y, en `datos/crudos/demre/` (fuera de git), el «Archivo D» y las «Estadísticas de Selección» del proceso 2026, que se bajan del portal de datos abiertos del DEMRE. La fecha es la de descarga y va como fecha de consulta.
- **Reglas:** se publica el mínimo solo si el conteo de seleccionados del archivo es igual a `NUM_SELEC_REG` oficial y hay al menos 8; si no, queda nulo con su motivo. Una carrera sin variante en la carga, o que no está en las estadísticas, no recibe fila. El detalle y la validación están en `docs/datos/diccionario.md`.
- **Fuente nueva:** inserta (si no existe) la fuente «Datos abiertos DEMRE» y cita el portal. Hay que respetar sus condiciones de uso: citar «Datos abiertos DEMRE 2026», no identificar personas y no guardar ni subir los archivos individuales.
- **Informe:** `informe_corte.json` con solo conteos; nunca filas de personas.
- **Repetible:** `on conflict on constraint indicador_unico do nothing`. Un proceso nuevo trae otro `periodo` y agrega otra fila.
- **Probado en Postgres (17-nov-2026):** 2.138 filas, 1.591 con puntaje y el resto nulo con su motivo; `indicador_nivel_valido` se cumple. Repetir en la base de prueba (sección 5) antes de producción.
- **Pruebas:** `tests/datos/test_generar_lotes_corte.py` (17 casos con datos inventados).

## 15. Lote 14: matrícula de inscripción (archivo `14_matricula_inscripcion.sql`)

`generar_lotes.py` también escribe `14_matricula_inscripcion.sql`: una fila de `indicador` por variante (`tipo = matricula_inscripcion`, `unidad = pesos`, `periodo = año 2026`) con el valor de matrícula que informa Mineduc. El tipo ya existía en la base; faltaba el cargador.

- **Se carga después de los lotes 1 a 6** (necesita `fuente` y `programa_variante`): `psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/14_matricula_inscripcion.sql`. No hace falta repetir los demás.
- **Con la carga real del 5-nov-2026:** 10.914 variantes con monto y 450 sin él (Mineduc informa 0 o no informa); estas quedan nulas con ese motivo. Los montos van de $40.000 a $3.301.936.
- **Repetible:** `on conflict on constraint indicador_unico do nothing`.
- **La ficha** muestra «Costo de matrícula» junto a «Costo del arancel anual» y, con los dos, «Costo del primer año» (elaboración propia: su suma; `lib/datos/costo.ts`). Solo se calcula si Mineduc informa ambos montos.
- **Probado en Postgres (17-nov-2026):** 11.364 filas (10.914 con monto, de $40.000 a $3.301.936, y 450 nulas con motivo); una segunda carga no agrega filas. Repetir en la base de prueba (sección 5) antes de producción.
- **Definición confirmada el 17-nov-2026** en el diccionario oficial del RAR de Matrícula 2026 (`ER_Matricula_Educacion_Superior_2007_2026_PUBL_MRUN.pdf`, página 3): `VALOR_MATRICULA` es el «valor en pesos que el estudiante debe pagar para hacer efectiva su matrícula» y `VALOR_ARANCEL` es el «arancel anual de la carrera o programa». El diccionario no dice si la matrícula se repite cada año; sí dice que es lo que se paga para hacerla efectiva.

## 16. Lote 15: matrícula total (archivo `15_matricula_total.sql`)

`generar_lotes.py` también escribe `15_matricula_total.sql`: una fila de `indicador` por variante (`tipo = matricula`, `unidad = estudiantes`, `periodo = matrícula total 2026, todos los años de la carrera`). La unidad `estudiantes` ya existe en la base (migración `20261104000000`).

- **Se carga después de los lotes 1 a 6**: `psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/15_matricula_total.sql`.
- **Con la carga real del 5-nov-2026:** 11.364 filas, de 1 a 5.303 estudiantes. Un valor vacío, cero o que no sea un número detiene el generador.
- **Qué es:** el número de registros del archivo de Matrícula 2026 con el código de la carrera (`CODIGO_UNICO`), es decir, personas matriculadas sumando todos sus años. Es un recuento: no se guarda ni se muestra nada de ninguna persona.
- **Repetible:** `on conflict on constraint indicador_unico do nothing`.


## 16 bis. Lote 16: carreras sin estudiantes nuevos (archivo `16_vigencia.sql`)

`generar_lotes.py` también escribe `16_vigencia.sql`: llena `programa_variante.recibe_estudiantes_nuevos` por código SIES desde la vigencia de Matrícula 2026 (ADR 0041). No inserta filas: solo actualiza variantes que ya existen.

- **Antes**: la migración `20261202120000_vigencia_variante.sql` (agrega la columna y vuelve a crear la vista `variante_busqueda`).
- **Se carga después de los lotes 1 a 6**: `psql "$CADENA" -v ON_ERROR_STOP=1 -f datos/procesados/lotes/16_vigencia.sql`.
- **Con la carga real del 5-nov-2026:** 8.642 variantes `true`, 2.702 `false` y 20 nulas. Las 20 nulas son las de `datos/correcciones/vigencia_2026.csv`: otra fuente oficial contradice «sin alumnos nuevos» (ADR 0041). Un valor de vigencia distinto de los dos conocidos, o una corrección que ya no aplica, detiene el generador. Para probar con otra carga: `python datos/generar_lotes.py <carga.csv> <salida> <correcciones.csv>`.
- **Efecto en el sitio**: las variantes `false` salen del explorador, el comparador, el simulador, la hoja y las alternativas; su ficha sigue abriendo, con un aviso. Mientras el lote no se cargue la columna queda nula y no se oculta nada.
- **Comprobar después** (solo lectura): `select recibe_estudiantes_nuevos, count(*) from programa_variante group by 1;` debe dar 8.642 `true`, 2.702 `false` y 20 nulos.
- **Repetible**: volver a cargarlo deja los mismos valores.
- **Cargado en producción el 2-dic-2026** desde el editor SQL, en una versión compacta equivalente (las mismas 2.702 `false` y 20 nulas; el resto `true`), con la huella SHA-256 del texto pegado comprobada contra el archivo. Resultado: 8.642 / 2.702 / 20. Por la API pública: 8.662 variantes pasan el filtro `not.is.false`.

## 17. Freno de período (un solo período por dato)

Cada lote que guarda un período va **en una transacción** (`begin;` … `commit;`) y, justo antes del `commit`, revisa que **ninguna carrera haya quedado con dos períodos del mismo dato**. Si alguna quedó así, la transacción se deshace entera y la carga se detiene con «Una carrera quedaría con dos períodos del mismo dato en …; no se cargó nada». Lo llevan los aranceles (06), los indicadores del SIES (07), los tramos de ingreso (08), las vacantes (09), los requisitos (10), el puntaje de corte (13) y las matrículas (14 y 15). La acreditación (12) no: guarda su historia por fecha a propósito y el sitio ya elige la más reciente.

- **Por qué:** el sitio toma el primer dato de cada tipo sin mirar el período. El período es texto libre («selección del 19 de enero de 2026, vía regular») y no se puede ordenar. Con dos períodos para una carrera, la ficha, el comparador, el simulador, la meta y las alternativas mostrarían uno de los dos sin criterio.
- **Se revisa carrera por carrera, después de insertar:** repetir el lote, o cargar solo una parte, pasa; un lote que traiga otro período para cualquier carrera, aunque las demás conserven el suyo, se deshace. Qué es «el mismo dato» en cada tabla está en `CLAVES_DE_PERIODO` (`datos/generar_lotes.py`).
- **Funciona con `psql` y con `scripts/cargar-lotes.mjs`:** el archivo trae su propia transacción. Con el script, que ya abre una, Postgres avisa «there is already a transaction in progress» y sigue: es esperable.
- **Cuando llegue un período nuevo** (el corte de la admisión 2027, en enero; el SIES de cada año), el lote se deshace. Antes de cargarlo hay que aplicar el [ADR 0039](../decisiones/0039-periodo-vigente-de-los-datos.md) (aceptado): columna `vigente_hasta` en cada tabla con período, filas viejas cerradas en el mismo lote y el sitio filtrando por la vigente. No borres el período anterior solo para que el lote pase.
- **Probado el 25-nov-2026** en el editor SQL de Supabase, sin escribir nada: los 8 frenos pasan sobre la base de producción (hoy ninguna carrera tiene dos períodos), y el mismo freno sobre una lista de valores con una carrera en dos períodos y otra en uno se detiene con el mensaje.
- **Pruebas:** `tests/datos/test_generar_lotes*.py` comprueban la transacción, el freno de cada lote y su clave.

## 18. Lote 17: acreditación vigente según la CNA (archivo `17_acreditacion_cna.sql`)

La matrícula 2026 de Mineduc trae, para 21 instituciones, una fecha de término de acreditación que ya pasó (entre el 22-sep-2025 y el 4-nov-2026). La ficha las mostraba «Terminada». El 12-dic-2026 el buscador de la CNA las informaba a todas acreditadas: 10 con un período nuevo (por ejemplo, la Pontificia Universidad Católica de Chile, 7 años desde el 5-ago-2026) y 11 «acreditada (en proceso)». Según la Ley 20.129 (artículo 16 bis), la acreditación vigente se prorroga desde el inicio del proceso hasta la resolución final.

- **Antes, en este orden:** (1) aplicar en producción la migración `20261212120000_acreditacion_en_proceso.sql`; (2) cargar este lote; (3) recién entonces fusionar el código que lee `en_proceso`. La consulta del sitio pide esa columna: si el código se publica antes de la migración, PostgREST responde con error y la oferta de carreras no carga.
- **Fuente:** el buscador público de la CNA, consultado a mano el 12-dic-2026. La CNA no publica términos de reutilización (`docs/fuentes.md`), así que no se automatiza ni se descarga: lo leído queda versionado en `datos/acreditacion/cna_2026-12-12.json`.
- **Generar:** `python datos/generar_lote_acreditacion_cna.py datos/acreditacion/cna_2026-12-12.json`. Escribe 22 instrucciones en una transacción: la fuente «CNA, Buscador de acreditaciones» y una fila por institución en `acreditacion_institucion`, con `situacion_al = 2026-12-12`. Revisa antes de escribir que no haya instituciones repetidas, que las fechas sumen los años y que la vigencia incluya el día de la consulta.
- **Mismo código, misma institución:** el lote une por `codigo_oficial`. El 12-dic-2026 se comparó en producción el nombre de Mineduc de cada uno de los 21 códigos con el nombre de la CNA del archivo: coinciden los 21 (solo cambian tildes, siglas y «Cardenal Raúl» en la Silva Henríquez). Repetir esa comparación con cada archivo nuevo.
- **En proceso:** la CNA no publica años ni fechas. Esas filas van sin años ni fechas y con `en_proceso = true`, la columna que agrega la migración `20261212120000_acreditacion_en_proceso.sql`. Por eso **la migración va antes del lote**. La ficha dice «En renovación», lo explica y enlaza la ley.
- **Convive con la fila de Mineduc:** la aplicación usa la fila más reciente de cada institución (`oferta-mapeo.ts`), así que la del 5-nov queda como historia. Repetible: `on conflict (institucion_id, situacion_al) do nothing`.
- **Una fecha pasada ya no dice «Terminada»:** si una fila trae una fecha de término ya pasada, la ficha dice «Por confirmar» y pide confirmarla en la CNA. La fecha sola no distingue una acreditación terminada de una en renovación.
- **Es una foto del 12-dic-2026:** «En renovación» sigue en la ficha hasta el próximo lote, aunque la CNA decida antes. La tarjeta muestra la fecha de consulta y enlaza la CNA. Conviene repetir la consulta de las 11 en proceso cada mes.
- **Cargado en producción el 13-dic-2026** (decisión del líder), junto con la migración y en la misma transacción, después de un ensayo con `rollback` y de la copia `base-2026-12-13_170009.dump`: 22 inserciones, 137 filas en la tabla y ninguna institución que muestre una fecha de término ya pasada como vigente. Con el código anterior, la PUC ya muestra «7 años» y las 11 en proceso, «Acreditada».
- **No cubre:** las otras 95 instituciones siguen con el dato de Mineduc del 5-nov (61 acreditadas con fecha futura, 19 no acreditadas y 15 bajo tutela). Tampoco guarda el nivel que publica la CNA (básico, avanzado o de excelencia).
- **Pruebas:** `tests/datos/test_acreditacion_cna.py` (tres valores leídos en la CNA y los rechazos de validación) y `tests/datos/acreditacion.test.ts` (cómo se lee cada estado en la ficha).

