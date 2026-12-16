# Restauración de prueba de la base (12 de diciembre de 2026)

Registro de la prueba que pide el Entregable II (13.17): reconstruir la base de datos del sitio desde cero, con el esquema del repositorio y los archivos oficiales, y medir el tiempo contra el objetivo de 24 horas que fijó la jefatura el 9 de diciembre.

**Quién:** Claude, a pedido de Rafael Jaque (jefe de proyecto), en el computador del jefe de proyecto.
**Cuándo:** 12 de diciembre de 2026, de 17:07:44 a 17:24:55 (hora de Chile).
**Resultado:** la base restaurada coincide con la de producción en todos los conteos y en el contenido comparado fila a fila. **Tiempo total: 17 min 11 s**, de los cuales unos 6 min fueron de máquina y el resto se usó en diagnosticar el PDF del DEMRE (ver «Hallazgos»). Cumple el objetivo de 24 h.

## Dónde se restauró

No se tocó la base del sitio (`fexzzwyhawawrmvchepd`). Se restauró en un **PostgreSQL 17.12 local** (binarios oficiales de EnterpriseDB, sin instalador ni servicio de Windows), en el puerto 5433 y con acceso solo desde el mismo equipo. Las piezas propias de Supabase (roles `anon`, `authenticated` y `service_role`, esquema `auth` y `auth.uid()`) se imitaron con `supabase/tests/_simular_supabase.sql`, el mismo archivo que usa la integración continua. Así la prueba no necesita un proyecto nuevo de Supabase ni gasta su cuota.

## Pasos y tiempos

| Hora | Paso | Resultado |
|---|---|---|
| 17:07:44 | Inicio. Base vacía, simulación de Supabase y las 15 migraciones de `supabase/migrations/` | Sin errores, 3 s; 26 tablas en `public` |
| 17:07:44 | Descarga de los archivos oficiales de `datos/registro_descargas.md` | Ver tabla de archivos |
| 17:08:28 | `datos/cargar_oferta.py` (RAR de Mineduc leído en flujo, sin guardar el CSV de las personas) | `oferta.csv` **idéntico** al del 5-nov, 30 s |
| 17:08:58 | `datos/cargar_empleabilidad.py` (XLSX del SIES) | `empleabilidad.csv` **idéntico** al del 5-nov, 1 s |
| 17:08:59 | `datos/cargar_demre.py` (PDF de la oferta DEMRE 2027) | **Falla**: 9 filas cargadas y 2.165 para revisar a mano (en noviembre fueron 2.168 y 6). Ver «Hallazgos» |
| 17:21:48 | Se usa el `demre.csv` del 10-nov que conserva el equipo; `datos/preparar_carga.py` | `carga.csv` armada |
| 17:22:30 | `datos/generar_lotes.py` y `datos/generar_lotes_sies.py` | Lotes 1 a 6, 12, 14, 15 y 16 **idénticos byte a byte** a los cargados en producción; 7 y 8 con los mismos datos (ver abajo), 3 s |
| 17:23:23 | Carga con `psql` de los lotes 1 a 10, 12 a 16 | Sin errores, 38 s |
| 17:24:55 | Verificación contra producción | Todo coincide |

Los lotes 7 y 8 solo se diferencian de los de producción en el envoltorio de transacción y el freno de período (`begin`, comprobación y `commit`), que se agregaron al generador el 25-nov (PR 329), después de cargarlos. Las filas de datos son las mismas.

## Archivos oficiales descargados

| Archivo | Bytes | SHA-256 | Coincide con lo registrado |
|---|---|---|---|
| `Matricula-Ed-Superior-2026.rar` (Datos Abiertos Mineduc) | 34.275.223 | `f3b1a496…5af19505` | Sí: el `oferta.csv` que produce es idéntico |
| `Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx` (SIES) | 297.026 | `d55d54eb…4a5b474` | Sí (huella del 1-dic). La dirección **sin `www`** del registro entrega una página HTML de 4.909 bytes: hay que bajarlo con `https://www.mifuturo.cl/...` |
| `2027-26-09-24-oferta-definitiva-carreras-p2027.pdf` (DEMRE) | 9.480.769 | `cb272c0b…f42d4b355` | Es el del 24-nov, **no el del 10-nov** que se procesó (ver «Hallazgos») |

Los archivos del portal de datos abiertos del DEMRE («Archivo D» y «Estadísticas de Selección», que alimentan el lote 13) **no se bajaron**: el portal exige un reCAPTCHA y sus condiciones de uso piden no guardar los archivos individuales. Se cargó el `13_puntajes_corte.sql` del 17-nov, que es el que está en producción.

## Verificación

Conteos en la base restaurada, iguales a los esperados en `docs/datos/carga-lotes.md` y a los de producción (API pública, mismo día):

| Tabla o dato | Restaurada | Producción |
|---|---|---|
| Instituciones | 116 | 116 |
| Carreras genéricas | 3.205 | 3.205 |
| Programas | 3.974 | 3.974 |
| Variantes | 11.364 | 11.364 |
| Aranceles | 11.364 | 11.364 |
| Regiones | 16 | — |
| Variantes que reciben estudiantes nuevos (sí / no / sin dato) | 8.642 / 2.702 / 20 | 8.642 / 2.702 / 20 (lote 16, 2-dic) |
| Vacantes DEMRE | 10.430 | 10.430 |
| Requisitos DEMRE | 2.086 | 2.086 |
| Acreditaciones | 116 | 116 |
| Tramos de ingreso SIES | 1.618 | 1.618 |
| Cada indicador SIES (cinco tipos) | 1.618 | 1.618 |
| Puntaje de corte | 2.138 | 2.138 |
| Matrícula de inscripción / total | 11.364 / 11.364 | 11.364 / 11.364 |

Comparación fila a fila con producción: las 11.364 variantes (código SIES, código DEMRE, sede, jornada, región y si reciben estudiantes nuevos), los 2.138 puntajes de corte, los 1.618 de empleabilidad al 1.er año y las 11.364 matrículas de inscripción (código SIES, valor y período) son **iguales**. No se abrió la ficha en el sitio: el sitio lee la base por la API de Supabase, que un PostgreSQL local no tiene. La comparación fila a fila cubre los datos que muestra la ficha.

## Hallazgos

1. **El DEMRE volvió a publicar el PDF de la oferta 2027 el 13-nov-2026, con la misma dirección.** Los metadatos del archivo dicen creado el 13-nov a las 13:36, y el servidor informa la última modificación ese día. Los datos del sitio salieron del PDF bajado el 10-nov. En la nueva edición, cada fila llega como un solo trozo de texto, y `cargar_demre.py` la trata como «fila partida» que se revisa a mano. No es por la versión de las librerías: se probó con pypdf 4.3.1, 5.0.0, 5.9.0, 6.0.0 y 6.21.4 y todas dan lo mismo. **Resuelto el mismo 12-dic:** el lector ya lee la edición del 13-nov, y esa edición no cambió ninguna vacante, ponderación ni puntaje de las filas comunes (detalle en `docs/datos/carga-lotes.md`, sección 12).
2. **`generar_lotes_demre.py` ya no genera los lotes 9 a 11** con el `demre.csv` del 10-nov: se detiene porque 9 carreras «no suman 100». Son las filas partidas leídas a mano (PR 144, 11-nov), cuyas ponderaciones no se cargan a propósito. Los lotes 9 y 10 de producción son del 9-nov, de antes de ese cambio.
3. **Producción no tiene la migración `20261110160000_nombres_verificados_programa.sql`**: la API responde que `programa.nombre_oficial` y `programa.nombre_verificado` no existen. Por eso el lote 11 (tildes de los nombres de carrera) nunca se cargó. El sitio no usa esas columnas, así que no falla nada. Las migraciones `20261119120000`, `20261120200000` y `20261120210000` sí están aplicadas (la API muestra sus columnas), pero el registro de `supabase/README.md` no las anotaba. Se corrigió el registro. Aplicar la que falta en producción lo decide la jefatura. **Aplicada el mismo 12-dic** (ver `supabase/README.md`); el lote 11 se cargó ese mismo día.
4. **Los productos intermedios del DEMRE solo existen en el computador del jefe de proyecto** (`datos/procesados/`, fuera de git): `demre.csv` del 10-nov y los lotes 9, 10 y 13. Desde que el lector lee el PDF reeditado, los lotes 9 y 10 se rehacen desde el archivo público. El lote 13 no: su «Archivo D» está detrás de un reCAPTCHA. La copia semanal de la base (decisión del 9-dic) cubre ese hueco si se pierde la base. No lo cubre si se pierde el computador, porque la copia y los archivos procesados quedan en el mismo equipo: un segundo lugar para la copia queda a decisión del jefe de proyecto.

## Copia semanal

`scripts/copia_base.py` hace la copia decidida el 9-dic: `pg_dump` del esquema `public` a `~/copias-agencia` (o `--destino`, nunca dentro del repositorio), comprobación con `pg_restore --list`, huella SHA-256 y retención de las cuatro más recientes. Lee `SUPABASE_DB_URL` de `.env.local` y no la imprime. Ensayado el 12-dic contra la base restaurada: cinco copias seguidas (la quinta borró la más antigua), archivo de 4.004.605 bytes con 25 tablas, restaurado en 2 s con 11.364 variantes. **Primera copia de producción: 12-dic a las 20:06 (23:06 UTC).** Archivo `base-2026-12-12_230638.dump`, de 4.036.832 bytes, con 25 tablas y 11.364 variantes; tardó 11 s. SHA-256 `e7c93e89eb9053b7470bb6dbcf4823de14f06548efa9bd02d4a610d8c8b915cd`. Se restauró en local sobre `_simular_supabase.sql` y `scripts/antes_de_restaurar_copia.sql`. Dio:

- 11.364 variantes.
- Los mismos permisos de las 28 tablas, vistas y secuencias y de las 15 funciones que una base armada desde las migraciones.
- El mismo RLS en las 25 tablas y las mismas 30 políticas.

Los únicos errores fueron «schema public» y tres sobre `supabase_admin`, un rol que existe solo dentro de Supabase.

**Copias semanales fuera de la rotación.** El script también se usa para la copia previa a cada carga, y la rotación de cuatro solo mira la carpeta principal. Por eso, cada copia semanal se mueve con su `.sha256` a `~/copias-agencia/semanales/`, donde nunca se borra sola. La del 12-dic se movió esa misma noche, antes de que la borrara la rotación.

**Corrección de la revisión.** Una copia anterior, de las 20:00, se hizo con `--no-privileges` y se borró. Al restaurarla, `anon` quedaba con todos los permisos sobre todas las tablas, también `alerta_crisis`. RLS seguía activo, pero se perdía la capa de permisos de la migración `20261104010000`. El problema no se arregla solo con incluir los permisos: Supabase da todo por defecto a cada objeto nuevo, y `pg_restore` no lo quita. Por eso la restauración tiene un paso previo, `scripts/antes_de_restaurar_copia.sql`, que es el paso 3 de esa migración.

## Cómo repetirla

```powershell
# 1. Base local (una vez): binarios oficiales de PostgreSQL 17 en C:\Users\<usuario>\herramientas\pgsql
initdb -D <carpeta-datos> -U postgres --auth=trust --encoding=UTF8 --locale=C -c listen_addresses=localhost -c port=5433
pg_ctl -D <carpeta-datos> -l <registro.log> -w start
# 2. Esquema
psql -h localhost -p 5433 -U postgres -c "create database restauracion"
psql -h localhost -p 5433 -U postgres -d restauracion -v ON_ERROR_STOP=1 -f supabase/tests/_simular_supabase.sql
# y cada archivo de supabase/migrations/, en orden
# 3. Datos: docs/datos/carga-lotes.md, con --salida en una carpeta aparte para no pisar datos/procesados/
# 4. Al terminar
pg_ctl -D <carpeta-datos> stop
```

`datos/preparar_carga.py` escribe su reporte en `datos/procesados/carga_reporte.json` aunque se le dé otra `--salida`, y ese archivo alimenta `/transparencia`. En una prueba hay que pasarle también `--reporte` con otra ruta.
